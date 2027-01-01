import { defineConfig } from 'vite';

/* Dev/preview stand-in for the Cloudflare Worker at worker/index.js.
   Production serves /api/* from the Worker runtime — the endpoints below are
   NOT part of the client bundle; they only exist on the server side. */
const ENDPOINTS = {
  global:   'https://hdhub.thevolecitor.qzz.io/eyJ0b3Jib3giOiJ1bnNldCIsInF1YWxpdGllcyI6IjIxNjBwLDEwODBwLDcyMHAiLCJzb3J0IjoiZGVzYyJ9',
  tarboosh: 'https://tarboosh.wixct.cc',
  cinesrc:  'https://cinesrc.st/embed'
};

function apiMiddleware(middlewares) {
  middlewares.use('/api/sources', (_req, res) => {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store');
    res.end(JSON.stringify(ENDPOINTS));
  });
  middlewares.use('/api/health', (_req, res) => {
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ ok: true, ts: Date.now() }));
  });
}

const apiPlugin = {
  name: 'screenify-api',
  configureServer(server)      { apiMiddleware(server.middlewares); },
  configurePreviewServer(server){ apiMiddleware(server.middlewares); }
};

export default defineConfig({
  plugins: [apiPlugin],
  // es2019: Tizen/older TV browsers (Chromium 76+) without optional chaining etc.
  build: {
    target: 'es2019',
    cssCodeSplit: false,
    sourcemap: false,
    outDir: 'dist'
  }
});
