/* Screenify+ — Cloudflare Worker: serves the app assets from dist/ and the /api endpoints.
   The upstream source endpoints live HERE, server-side. They are never bundled into the
   client JS, so view-source / bundle scraping only ever sees your own API.
   Override endpoints without a redeploy: dashboard → screenify → Settings →
   Variables and Secrets → SOURCE_GLOBAL / SOURCE_TARBOOSH / SOURCE_CINESRC. */

const DEFAULT_SOURCES = {
  global:   'https://hdhub.thevolecitor.qzz.io/eyJ0b3Jib3giOiJ1bnNldCIsInF1YWxpdGllcyI6IjIxNjBwLDEwODBwLDcyMHAiLCJzb3J0IjoiZGVzYyJ9',
  tarboosh: 'https://tarboosh.wixct.cc',
  cinesrc:  'https://cinesrc.st/embed'
};

/* ---- best-effort rate limiter (per isolate): 30 requests / minute / IP ---- */
const RL_WINDOW = 60000, RL_MAX = 30;
const rlHits = new Map();

function rlAllow(ip) {
  const now = Date.now();
  if (rlHits.size > 8000) { for (const [k, e] of rlHits) { if (now - e.t0 > RL_WINDOW) rlHits.delete(k); } }
  const e = rlHits.get(ip);
  if (!e || now - e.t0 > RL_WINDOW) { rlHits.set(ip, { t0: now, n: 1 }); return true; }
  e.n += 1;
  return e.n <= RL_MAX;
}

/* Only same-site calls (our own pages) may read the API. Absent headers are
   allowed (some TV webviews strip them); a mismatched Origin/Referer is blocked. */
function sameSite(request) {
  const host = new URL(request.url).host;
  try {
    const origin = request.headers.get('origin');
    if (origin && origin !== 'null' && new URL(origin).host !== host) return false;
    const referer = request.headers.get('referer');
    if (referer && new URL(referer).host !== host) return false;
  } catch (e) { return false; }
  return true;
}

const JSONH = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' };

/* ---- ad banner frame (ads.screenify.cv/banner.html) ----
   Served ONLY into frames embedded by screenify.cv pages. The document has a REAL
   origin (ads.screenify.cv) so the ad network's anti-fraud sees a normal https
   context — an opaque sandbox origin (about:srcdoc) gets script but no fill —
   while the sandbox on the embedding <iframe> keeps the ad powerless: it stays
   cross-origin to the page (can't touch our document) and has NO allow-popups,
   so window.open / target=_blank are hard-blocked by the browser itself.
   Only the ad key lives here; it is no longer present in the client bundle. */
const AD_KEY = 'b2acc71d3e91acfc157112dc732a909e';
const BANNER_HTML = '<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">'
 + '<style>html,body{margin:0;padding:0;background:transparent;width:100%;height:100%;overflow:hidden}body{display:flex;align-items:center;justify-content:center}</style></head><body>'
 + '<scr' + 'ipt>window.atOptions={key:"' + AD_KEY + '",format:"iframe",height:250,width:300,params:{}};</scr' + 'ipt>'
 + '<scr' + 'ipt data-cfasync="false" src="https://bancadeltempoidea.org/22/' + AD_KEY + '"></scr' + 'ipt>'
 + '<scr' + 'ipt>(function(){var T="";try{T=decodeURIComponent((location.search.match(/[?&]t=([^&]*)/)||[])[1]||"")}catch(e){}'
 + 'function rep(ok,fin){try{parent.postMessage({spAd:{id:T,src:"banner",ok:!!ok,fin:!!fin}},"*")}catch(e){}}'
 /* selector excludes a/button: if the SPA fallback ever rendered in this frame
    (stale worker), its language-switch buttons must not count as "ad filled" */
 + 'function chk(fin){var ok=false;try{ok=!!document.body.querySelector("iframe,img,ins,object,embed,video,canvas")}catch(e){ok=true}rep(ok,fin)}'
 + 'setTimeout(function(){chk(false)},5000);setTimeout(function(){chk(true)},12000)}())</scr' + 'ipt>'
 + '</body></html>';

/* Placeholder for every ads.* request that is NOT the banner document loaded by
   one of our frames (subdomain root, /index.html, direct tab visits, leeching
   iframes). Deliberately a friendly page instead of a blank error: this host
   must never render the app shell, and a human opening it must understand why
   it is empty. no-store so no browser ever keeps a stale copy of it. */
const PLACEHOLDER_HTML = '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Ad container — Screenify+</title>'
 + '<style>html,body{margin:0;min-height:100%;background:#0e1116;color:#e8eaed;font:15px/1.6 system-ui,-apple-system,Segoe UI,Roboto,sans-serif}body{display:flex;align-items:center;justify-content:center;text-align:center;padding:24px;box-sizing:border-box}b{color:#ff5a63;letter-spacing:.14em}h1{font-size:17px;margin:10px 0 4px}p{color:#9aa0a6;margin:6px 0 0}</style></head><body>'
 + '<div><b>SCREENIFY+</b><h1>Ad container</h1>'
 + '<p>This page holds the ad slot for screenify.cv and only shows content inside frames embedded by the site.</p>'
 + '<p>If you ever see the main website here, your browser served an old cached copy — hard-refresh with Ctrl+Shift+R.</p></div>'
 + '</body></html>';

function handleBanner(request) {
  /* run_worker_first=true (wrangler.toml) guarantees EVERY ads.* request lands
     here — no asset (not even index.html) can be served on this host anymore */
  const PH = {
    'content-type': 'text/html; charset=utf-8',
    'cache-control': 'no-store',
    'x-robots-tag': 'noindex'
  };
  if (new URL(request.url).pathname !== '/banner.html') {
    return new Response(PLACEHOLDER_HTML, { headers: PH });
  }
  /* referer guard: only frames embedded by our own site may load the ad document
     — otherwise third parties could monetize their traffic under this key */
  let okRef = false;
  try { okRef = /(^|\.)screenify\.cv$/.test(new URL(request.headers.get('referer') || '').hostname); } catch (e) {}
  if (!okRef) return new Response(PLACEHOLDER_HTML, { headers: PH });
  return new Response(BANNER_HTML, { headers: { ...PH,
    'content-security-policy': "frame-ancestors 'self' https://screenify.cv"
  }});
}

function handleSources(request, env) {
  if (!sameSite(request)) {
    return new Response(JSON.stringify({ error: 'forbidden' }), { status: 403, headers: JSONH });
  }
  if (!rlAllow(request.headers.get('cf-connecting-ip') || 'anon')) {
    return new Response(JSON.stringify({ error: 'rate_limited' }), { status: 429, headers: { ...JSONH, 'retry-after': '60' } });
  }
  const e = (env && typeof env === 'object') ? env : {};
  return new Response(JSON.stringify({
    global:   e.SOURCE_GLOBAL   || DEFAULT_SOURCES.global,
    tarboosh: e.SOURCE_TARBOOSH || DEFAULT_SOURCES.tarboosh,
    cinesrc:  e.SOURCE_CINESRC  || DEFAULT_SOURCES.cinesrc
  }), { headers: JSONH });
}

function handleHealth() {
  return new Response(JSON.stringify({ ok: true, ts: Date.now() }), { headers: JSONH });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response(JSON.stringify({ error: 'method_not_allowed' }), { status: 405, headers: JSONH });
    }
    if (url.hostname === 'ads.screenify.cv') return handleBanner(request);
    const { pathname } = url;
    if (pathname === '/api/sources') return handleSources(request, env);
    if (pathname === '/api/health')  return handleHealth();
    /* every non-API path: static assets (SPA fallback handled by the ASSETS config) */
    if (env && env.ASSETS) return env.ASSETS.fetch(request);
    return new Response('Not found', { status: 404 });
  }
};
