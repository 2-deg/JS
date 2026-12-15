# Deployment Guide — Trace JavaScript Learning Platform

Trace is a **100% static, zero-backend, zero-learner-code-execution** site. It requires no database, no API keys, no environment variables, and no server-side runtime.

> **Release status:** Ready for static hosting once live-HTTPS verification and real-browser E2E pass. **Do not deploy publicly without explicit authorization.**

## 1. Build Specification

| Setting | Value |
| --- | --- |
| Node.js | `>= 20` (release candidate built & verified on Node `v22.22.3`, npm `10.9.8`) |
| Install | `npm ci` |
| Build command | `npm run build` (runs `tsc --noEmit`, `validate-content.mjs`, `vite build`, and `prerender-routes.mjs`) |
| Output directory | `dist/` (`1.7M`, includes 27 prerendered routes, `404.html`, and injected `dist/sw.js`) |
| Full local gate | `npm run check` (adds all 11 Vitest suites — 50 tests) |
| Runtime env vars | None |
| Backend / runner | None (never add one — strict zero-learner-code-execution invariant) |

## 2. Recommended Static Hosting Options

All four recommended hosts serve HTTPS automatically (or via certbot) and enforce the strict HTTP security header policy verified by `tests/security-headers.test.ts`:

| Host | Config file (auto-copied or root) | Notes |
| --- | --- | --- |
| **Cloudflare Pages** | `public/_headers` → `dist/_headers` | HTTPS default. Verify `/assets/*` does not emit duplicate `Cache-Control` values; if it does, add `! Cache-Control` above its `Cache-Control` line. |
| **Netlify** | `public/_headers` → `dist/_headers` | HTTPS default. Applies the most specific `Cache-Control` rule automatically. |
| **Vercel** | `vercel.json` (repo root) | HTTPS default. Framework preset: Vite, output dir `dist`. Duplicate header keys resolve to the most specific path block. |
| **Nginx** | `deploy/nginx-security-headers.conf.example` | Terminate TLS (`TLSv1.2+`) before enabling HSTS. Security headers are repeated in every `location` block so `add_header Cache-Control` never drops them. |
| **Apache** | `public/.htaccess` → `dist/.htaccess` | Requires `mod_headers` and `mod_rewrite`. HSTS fires only when `HTTPS == 'on'`; `sw.js` is explicitly excluded from immutable caching. |

*Note on GitHub Pages:* GitHub Pages cannot emit custom HTTP response headers (`Content-Security-Policy`, `frame-ancestors 'none'`, `Strict-Transport-Security`, `X-Frame-Options`, `Permissions-Policy`), so it is **not** recommended as the primary production host unless fronted by a reverse proxy / CDN that injects those headers.

## 3. Routing, Caching & Service Worker Behavior

- **Routing:** `scripts/prerender-routes.mjs` emits static `index.html` shells for all **27** non-root routes (9 top-level routes + 18 chapters `ch01`–`ch18`) alongside `dist/index.html` (`/`) and `404.html`. Unknown paths fall back to `/index.html` on Apache/Nginx (or host SPA fallback) so the client router renders its in-app 404 screen cleanly.
- **Cache-Control policy:**
  - HTML shells (`/` and prerendered routes): `public, max-age=0, must-revalidate`
  - Hashed Vite bundles (`/assets/*`): `public, max-age=31536000, immutable`
  - Service Worker (`/sw.js`): `no-cache, no-store, must-revalidate` (ensures browsers always check for a new cache hash)
- **Service Worker (`dist/sw.js`):** Each build hashes the JS/CSS/font assets into `CACHE_VERSION` (`tracejs-static-<12-hex-sha256>`) and injects the complete precache manifest (**42** hashed assets). On activation, old `tracejs-static-*` caches are automatically evicted.

## 4. Security Headers: Local vs Live-HTTPS Status

| Control | Local HTTP preview | Live HTTPS production host |
| --- | --- | --- |
| Strict `CSP` (`default-src 'self'`, `script-src 'self'`, `object-src 'none'`, `base-uri 'self'`, `frame-ancestors 'none'`) | Verified (`verify-headers.mjs`) | Confirm after deploy |
| `CSP-Report-Only` (`require-trusted-types-for 'script'; trusted-types 'none'`) | Header verified | Inspect real Chromium console for violations before enforcing |
| `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, `COOP`, `CORP` | Verified | Confirm after deploy |
| `Strict-Transport-Security: max-age=31536000; includeSubDomains` | Intentionally omitted on plain HTTP | Required & verified only over live HTTPS |
| `upgrade-insecure-requests` & HTTP→HTTPS `301` redirect | Intentionally omitted on plain HTTP | Required & verified only over live HTTPS |

## 5. Post-Deploy Verification Checklist

```bash
# 1. Verify live HTTPS security headers & HSTS (must pass with exit 0)
node scripts/verify-headers.mjs https://your-production-domain.example

# 2. Run the reproducible Playwright suite (from a machine with Chromium installed)
npm install -D @playwright/test && npx playwright install chromium
# (Configure baseURL or preview against the deployed URL)
npx playwright test

# 3. Check response headers for /assets/*.js (immutable) and /sw.js (no-cache, no-store)
curl -sI https://your-production-domain.example/sw.js | grep -i cache-control
curl -sI https://your-production-domain.example/assets/index-*.js | grep -i cache-control
```

Also manually confirm in a real browser:
- Zero console errors, zero `Content-Security-Policy-Report-Only` Trusted Types violations
- Offline reload works after Service Worker activation on `/` and `/chapters/ch01`
- Lighthouse Accessibility / Performance / Best Practices baseline check

## 6. Rollback Procedure

- **Hosted static platforms (Cloudflare Pages / Netlify / Vercel):** Promote the previous green deployment in the host dashboard (instant atomic swap).
- **Self-hosted Nginx / Apache:** Swap the symlink `/var/www/trace/dist` back to the prior release directory (or rebuild from the previous Git tag/commit).
- **Client cache recovery:** Every release produces a distinct `CACHE_VERSION` hash inside `dist/sw.js`; because `/sw.js` is served with `no-cache, no-store, must-revalidate`, returning browsers automatically install the rolled-back build's SW and delete the superseded `tracejs-static-*` cache on activation.
