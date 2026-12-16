/* Cloudflare Pages Function — the upstream source endpoints live HERE, server-side.
   They are never shipped inside the JS bundle, so scrapers cannot read them.
   Override without a redeploy via dashboard env vars: SOURCE_GLOBAL / SOURCE_TARBOOSH. */
export async function onRequest(context){
  const e = (context && context.env) || {};
  const j = {
    global:   e.SOURCE_GLOBAL  || 'https://hdhub.thevolecitor.qzz.io/eyJ0b3Jib3giOiJ1bnNldCIsInF1YWxpdGllcyI6IjIxNjBwLDEwODBwLDcyMHAiLCJzb3J0IjoiZGVzYyJ9',
    tarboosh: e.SOURCE_TARBOOSH|| 'https://tarboosh.wixct.cc'
  };
  return new Response(JSON.stringify(j), { headers: {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store'
  }});
}
