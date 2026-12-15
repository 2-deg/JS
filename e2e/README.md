# Real-Browser E2E Verification Suite (`REQ-TST-02`)

**Status in sandbox:** `BLOCKED` — zero Chromium/Playwright binaries are installed and outbound downloads are restricted to package registries, so real-browser execution has **not** been run in this environment.

## How to Run Locally or in CI

```bash
# 1. Install Playwright and Chromium (requires internet access to Playwright CDN)
npm install -D @playwright/test
npx playwright install chromium

# 2. Build production output with prerendered routes & SW asset manifest
npm run build

# 3. Execute the full E2E matrix (1280x800 desktop, 768x1024 tablet, 390x844 mobile)
npx playwright test

# 4. Inspect HTML report and captured screenshots
npx playwright show-report
```

## Optional Accessibility, Lighthouse & Live Header Checks

```bash
# Lighthouse audit against built preview
npx lighthouse http://127.0.0.1:4173 --view

# Live HTTPS security header verification (after production deploy)
node scripts/verify-headers.mjs https://your-production-domain.example
```

## What This Suite Covers
- Zero console errors, zero uncaught `pageerror` exceptions, zero failed network requests
- All 10 top-level routes across 3 viewports (zero horizontal overflow)
- All 18 chapters (`/chapters/ch01`–`/chapters/ch18`)
- Visualizers on `/atlas` (including Engineering Lab `aria-pressed` state)
- All 21 projects (`P01`–`P21`) on `/projects`
- Practice Bank flows (open-ended conceptual filter, MCQ option-specific rationales, reload persistence)
- Keyboard skip-link focus, theme toggle, Service Worker activation, and offline reload
- Full-page screenshots saved to `e2e/screenshots/`
- **Trusted Types check:** inspect browser console for any `Content-Security-Policy-Report-Only` violations before promoting `require-trusted-types-for 'script'` to enforcing CSP.
