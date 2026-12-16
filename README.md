# Screenify+ — multi-file edition

The same app that lived in one `screenify-plus.html` file, restructured into a real
project: many files, bundled+minified builds, and the upstream source endpoints moved
**server-side** into a Cloudflare Pages Function so scrapers can never read them.

## Structure

```
index.html                  page shell (head, body markup, script tags)
src/
  main.js                   entry — imports styles + app engine
  app.js                    application engine (player, hub, rows, search, settings)
  i18n.js                   locale tables: English, العربية, Français, Türkçe
  styles/critical.css       ad-gate styles (loaded first)
  styles/main.css           main stylesheet
public/
  ad-wall.js                access wall (adblocker gate) — kept byte-for-byte
functions/
  api/sources.js            Cloudflare Pages Function — serves the source endpoints
  health.js                 liveness probe (/api/health)
vite.config.js              build config (es2019 target for TV browsers) + dev API stub
```

## Why this protects the app

- The client bundle no longer contains the upstream source URLs. At boot the app calls
  `/api/sources` (a server Function) which returns them — so view-source / bundle-scrape
  shows only your own API, not the real providers.
- `vite build` output is minified, with **no source maps**.
- Optional extra deterrent: `npx javascript-obfuscator dist/assets/*.js --output dist/assets`
  after building (slower page start; keeps functionality identical).

Note: nothing shipped to a browser is 100% unstealable — the UI code can always be
copied by a determined user. What matters (endpoints, and anything secret later) now
lives server-side, which *is* protected.

## Local development

```
npm install
npm run dev        # http://localhost:5173  (/api/* stubbed by vite.config.js)
```

`npm run build` → `dist/`, `npm run preview` → serves dist with the same API stub.

## Deploy: GitHub + Cloudflare Pages (auto-deploy on every push)

1. Create a GitHub repo and push this folder:
   ```
   git init
   git add -A
   git commit -m "Screenify+ multi-file"
   git remote add origin https://github.com/<you>/screenify.git
   git push -u origin main
   ```
2. Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git**,
   pick the repo:
   - Framework preset: `None`
   - Build command: `npm run build`
   - Build output directory: `dist`
3. Add your custom domain (e.g. screenify.cv) in the Pages project → Custom domains.
4. Every `git push` now builds and deploys automatically — no more stale uploads.
   Each branch also gets its own preview URL.

Changing the source endpoints later: edit `functions/api/sources.js`, or set env vars
`SOURCE_GLOBAL` / `SOURCE_TARBOOSH` in the Pages project settings (no code change).

## Notes

- The ad access wall (`public/ad-wall.js`) runs exactly as before, byte-for-byte.
- `index.html` keeps the tiny lang/theme boot script inline in `<head>` so RTL/theme
  apply before first paint.
- hls.js stays on its CDN (`hls.js@1`), same as the original file.
- The build targets `es2019` so Tizen/older TV browsers keep working.
