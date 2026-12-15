# Research Gap Analysis & Remediation Ledger

> **Audit Date:** December 15, 2026  
> **Branch:** `arena/671cd6f7-js` (reconciled through Task 9 commit `b54e01a`, plus Task 10 stale-label & doc sync)  
> **Scope:** Independent bidirectional reconciliation of `docs/JavaScript_Master_Research_Prompt.md` and `docs/Javascript_Complete_Master_Research.md` against actual code, UI routes, HTTP headers, Service Worker bundle, automated tests, and build outputs.

---

## 1. Defects & Gaps Discovered and FIXED Across Both Audit Passes

| ID | Severity | Issue Discovered | Fix Applied | Commit | Verification |
|---|---|---|---|---|---|
| **GAP-FIX-01** | **High** | **522 dangling source refs (`SRC-MDN-JS`)** across `src/data/qbank/ch*.ts` | Switched all 5 helpers to `'SRC-MDN'` and hardened `validate-content.mjs` to scan all `src/data/**` | `6f40e09` | `validate-content.mjs` green; `tests/interactions.test.ts` |
| **GAP-FIX-02** | **High** | Quiz Runner dropped `item.code` and `item.runtimeContext` | Rendered inert highlighted `createCodeBlock()` + `runtimeContext`; added `?mode=`/`?chapter=` params | `0933164` | `tests/interactions.test.ts` |
| **GAP-FIX-03** | **Medium** | `questionCard.ts` omitted `alternativeSolution`, `commonMistakes`, `references` | Rendered all schema fields (+ `modelAnswer`, `keyPoints`, `alternativeComparison` in Task 3/4) | `0933164`, `95e2dfc`, `73e2bfc` | `tests/interactions.test.ts`, `tests/regression.test.ts` |
| **GAP-FIX-04** | **Medium** | 2 Prompt §5 subtopics absent (`DataView`, client-side `routing`) | Added both to `CH05`, `CH15`, and `glossary.ts` (48 entries) | `7a7dd87` | 178/178 subtopic sweep |
| **GAP-FIX-05** | **Medium** | Keyboard focus loss on Engineering Lab Before/After toggle | Kept `beforeBtn`/`afterBtn` mounted and mutated `aria-pressed` in place | `8062616` | `tests/interactions.test.ts` |
| **GAP-FIX-06** | **Low** | Stale footer/home labels (`P01–P09`, `583`) | Updated footer & home badges (`P01–P21`, `/story`, `668` questions) | `7a7dd87`, Task 10 | `tests/render.test.ts` |
| **GAP-FIX-07** | **Low** | Missing CSS `::view-transition` rules | Added reduced-motion-safe `::view-transition-*` in `src/styles/base.css` | `7a7dd87` | Source inspection + Vite build |
| **GAP-FIX-08** | **High** | **(`REQ-Q-03`)** 180 `qbank` MCQs reused one shared `whyWrong` across all 3 distractors; legacy `MCQ-10-01` duplicated A/B rationale | Authored **720 bespoke option-specific rationales** (`rationales-part{1,2,3}.ts`), wired in `helpers.ts`, fixed `MCQ-10-01`, added validator + test checks across all 208 MCQs | `faa8fd8` | `validate-content.mjs` + `tests/qbank.test.ts` (0 duplicate/empty rationales) |
| **GAP-FIX-09** | **High** | **(`REQ-Q-02`)** Only 5 standalone open-ended `type: 'conceptual'` prompts existed | Authored **85 new standalone conceptual items** (`conceptual-part{1,2,3}.ts`) → **90 total (5/chapter across CH01–CH18)** with `modelAnswer`, `keyPoints`, rubrics, hints, examples, and `SRC-*` refs; kept all 208 MCQs; added `Open-ended conceptual (self-check)` filter in `/practice` | `95e2dfc` | `tests/qbank.test.ts` + `tests/regression.test.ts` |
| **GAP-FIX-10** | **Medium** | **(`REQ-Q-04`)** 61 legacy items lacked `references`; 9 legacy + 90 qbank coding items lacked `alternativeSolution` | Backfilled verified `references` for **all 61 legacy items** (**668/668 covered**); added **41 genuine `alternativeSolution` + `alternativeComparison`** entries (all 9 legacy + 32 substantive qbank coding items); added isolated Node `vm` test suite verifying actual snippets | `73e2bfc` | `tests/qbank.test.ts` + `tests/solutions.test.ts` |
| **GAP-FIX-11** | **Medium** | **(`REQ-SEC-01` code/local)** Only `<meta>` CSP existed (missing HTTP `frame-ancestors 'none'`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, Trusted Types, HSTS configs) | Shipped `public/_headers`, `vercel.json`, `public/.htaccess`, `deploy/nginx-security-headers.conf.example`, `vite.config.ts` local preview headers, `scripts/verify-headers.mjs`, and `tests/security-headers.test.ts` | `c414e27` | Local HTTP verified across `/`, `/chapters/ch01`, `/sw.js` (live HTTPS host still pending — see §2) |
| **GAP-FIX-12** | **Medium** | **(`REQ-OFF-01` build/VM)** `public/sw.js` only precached 10 HTML shells, missing hashed JS/CSS/font chunks & using brittle `cache.addAll` | Injected SHA-256 content-hashed version (`tracejs-static-e6fbf2a8e41f`) + **all 42 hashed `dist/assets/*` files** via `scripts/prerender-routes.mjs`; switched to resilient per-asset precaching, obsolete-cache deletion, and clean `503` uncached offline fallback | `2b303f7`, `64d03dd` | `tests/sw.test.ts` (3/3 isolated VM tests passing; real-browser SW reload still blocked) |
| **GAP-FIX-13** | **Low** | **Task 8 content thin spots:** `CH18` had 3 `theoryPoints`, 1 `misconception`, and stub `fixCode`; `CH16`/`CH17` had 2 checklist items; `CH14` CSP note said `TraceJS` | Enriched `CH18` (`5` theoryPoints, `2` misconceptions, full inline `fixCode`), `CH16`/`CH17` (`3` checklist items each), and updated `CH14` CSP wording; locked invariants in `tests/regression.test.ts` | `8013570`, `b54e01a` | `tests/regression.test.ts` (18/18 chapters, 10/10 Trace Crew cast) |

---

## 2. Honest Remaining Gaps & Blockers (NOT Fabricated as Complete)

| ID | Status | Severity | Requirement | Exact Remaining Gap | Required Action Outside Sandbox |
|---|---|---|---|---|---|
| **GAP-REM-01** | **PARTIALLY IMPLEMENTED** | **Medium** | `REQ-SEC-01` (live HTTPS host verification & enforcing Trusted Types) | Header configs are **written** (`_headers`, `vercel.json`, `.htaccess`, `nginx.conf.example`) and **locally tested** against Vite preview HTTP (`verify-headers.mjs`). However, **`Strict-Transport-Security`** & **`upgrade-insecure-requests`** cannot be verified over plain HTTP `localhost`, and **`Content-Security-Policy-Report-Only: require-trusted-types-for 'script'`** must be checked for zero violations in real Chromium before promoting to enforcing CSP. | Deploy to HTTPS host → run `node scripts/verify-headers.mjs https://<host>` → confirm 0 Trusted Types console violations in Chromium → promote Trusted Types directive to enforcing CSP. |
| **GAP-REM-02** | **BLOCKED** | **High** | `REQ-TST-02` (real-browser E2E, responsive visual screenshots, Lighthouse, screen-reader audit) | Zero Chromium/Playwright binaries exist on disk; outbound downloads are restricted to package registries. Reproducible suite shipped at `playwright.config.ts`, `e2e/trace.spec.ts`, and `e2e/README.md` (`b4a8085`). `jsdom` and HTTP `200` checks are **never** substituted. | Outside sandbox: `npm install -D @playwright/test && npx playwright install chromium && npm run build && npx playwright test`, plus Lighthouse & VoiceOver/NVDA pass. |
| **GAP-REM-03** | **IMPLEMENTED AND VERIFIED (VM/build)** / **BLOCKED (browser)** | **Low** | `REQ-OFF-01` (recommended — Service Worker offline reload) | Build-time manifest (`tracejs-static-e6fbf2a8e41f`, 42 assets) and cache lifecycle verified in `tests/sw.test.ts` (3/3), but actual browser SW registration + offline page reload awaits Chromium. | Run offline test inside `e2e/trace.spec.ts` (Chromium). |
| **GAP-REM-04** | **Intentional Scope Note** | **Info** | `REQ-Q-04` (non-padded alternatives) | All 9 legacy coding items + 32 substantive `qbank` coding items (41 total across CH01–CH18) have genuine `alternativeSolution` + `alternativeComparison`. The remaining 58 trivial/DOM-stub qbank coding getters intentionally omit synthetic alternatives rather than padding filler. | None required unless a future chapter deepens those trivial utilities. |
| **GAP-REM-05** | **RESOLVED (`64d03dd`)** | **Low** | Lazy chunk size | Split `questions` (`516.31 kB` raw / `180.69 kB` gzip) into 3 aligned chapter packs (`pack1`: `165.47 kB`, `pack2`: `160.51 kB`, `pack3`: `159.17 kB`) + shared `legacy-enrichment` (`31.67 kB`). Opening `/chapters/ch01` dropped from `714.23 kB` raw (`251.72 kB` gzip) to `396.05 kB` raw (`140.05 kB` gzip) — **0 Vite warnings**. | None. |

---

## 3. Conflicts Resolved Between Research Sources

| Conflict | Lower-Priority / Superseded Statement | Higher-Priority Resolution |
|---|---|---|
| Single Markdown file vs full website | `Prompt.md` §1 (L8), §14 (L112) | Full zero-execution static site built while preserving `docs/Javascript_Complete_Master_Research.md` intact |
| Runtime `mermaid.js` vs CSP-safe SVGs | `Prompt.md` §8 (L82) & `Master.md` §7.1 | 19 first-party semantic SVGs + `<title>`/`<desc>` + text fallback + collapsible Mermaid source |
| `"macrotask"` vs `"task"` | Community blogs | Normative WHATWG HTML **"task"** (noting "macrotask") |
| `==` vs `===` | *YDKJSY* nuance | Default `===`, teach `IsLooselyEqual` & `x == null` idiom |
| Class vs Prototype | Anti-class tutorials | Teach prototypes first, then `class` as spec-enforced syntax with `#private`, `super`, `new`-only rules |
