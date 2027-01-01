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
    const { pathname } = new URL(request.url);
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response(JSON.stringify({ error: 'method_not_allowed' }), { status: 405, headers: JSONH });
    }
    if (pathname === '/api/sources') return handleSources(request, env);
    if (pathname === '/api/health')  return handleHealth();
    /* every non-API path: static assets (SPA fallback handled by the ASSETS config) */
    if (env && env.ASSETS) return env.ASSETS.fetch(request);
    return new Response('Not found', { status: 404 });
  }
};
