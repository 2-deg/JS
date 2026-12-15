# TRACE 2.0 — Real-World Website Engineering Studios Plan

> **Epistemic Integrity Rule:** Every studio explicitly labels **Verified Public Standards / Documented Facts** separately from **Hypothetical Educational Reconstructions**. We never claim access to proprietary source code, internal databases, or confidential architectures.

## Why Expand `/case-studies` → Engineering Studios

At `a63ff4a`, `CS-01`–`CS-08` average **89 words each** with **one 8–14 line snippet** and **7/8 lack any diagram**. TRACE 2.0 transforms them into **full end-to-end engineering walkthroughs** (`600–1,200+` words per studio, line-by-line annotated code, architecture/sequence/state SVG diagrams, client-vs-server responsibility maps, failure/retry traces, A11y/Perf/Security reviews, and practice links).

## Planned Studio Catalog (18 Studios)

### Batch 1 — Upgrade Existing 8 Reconstructions (Priority 1, Phase 8A)
| Studio ID | Title | Upgrades | Required End-to-End Stages & Diagrams |
| --- | --- | --- | --- |
| `ST-01` | **YouTube-Style Video Streaming Studio** *(Flagship)* | `CS-01` | Full URL → DNS → TCP/TLS → HTTP → HTML/CSS/JS → DOM → recommendations → debounced search → client-side routing → `HTMLMediaElement`/MSE segment buffering/ABR → captions/shortcuts/PiP/fullscreen → likes/comments/subscriptions state → retries/backoff → A11y/Perf/Security + sequence & player state-machine SVGs |
| `ST-02` | **Google-Style Search Suggestions Studio** | `CS-03` | Keystroke → IME composition guard → debounce → LRU `Map` cache → `AbortController` race guard → safe `<mark>`/`textContent` rendering → WAI-ARIA combobox keyboard matrix → fallback `<form>` + sequence diagram |
| `ST-03` | **Amazon-Style Shopping Cart & Checkout Studio** | `CS-02` | Integer-cents pricing → guest-to-auth cart merge → `BroadcastChannel` tab sync → optimistic UI + `Idempotency-Key` → HTTP `409` stock rollback → authoritative server recalculation + sequence diagram |
| `ST-04` | **Netflix-Style Adaptive Media Catalog Studio** | `CS-07` | Aspect-ratio CLS=0 skeletons → `IntersectionObserver` + `rootMargin` → responsive `srcset`/AVIF → horizontal virtual row windowing → roving-tabindex focus + sequence diagram |
| `ST-05` | **WhatsApp Web-Style Live Messaging Studio** | `CS-04` | `wss://` upgrade/heartbeat → IndexedDB offline queue → idempotent dedup IDs → reconnect exponential backoff + jitter → safe text rendering → pinned scroll math + lifecycle diagram |
| `ST-06` | **GitHub-Style Issue Filters & Deep-Link Studio** | `CS-05` | URL query parser → `pushState`/`popstate` → cursor pagination → server SQL vs client filtering → `aria-live` counts → zero-JS `<a href>` baseline + flow diagram |
| `ST-07` | **Google Maps-Style Pan & Zoom Canvas Studio** | `CS-06` | Slippy-map tile `(x, y, z)` math → `setPointerCapture` drag/pinch → DPR Canvas scaling → `requestAnimationFrame` throttling → Cache API tile fallback → keyboard pan/zoom + pipeline diagram |
| `ST-08` | **Multi-Step Accessible Online Form Studio** | `CS-08` | Constraint Validation API (`validity`, `setCustomValidity`) → `FormData` → draft persistence (`sessionStorage`, excluding secrets/CVV) → focus-to-error summary → CSRF server handshake + state diagram |

### Batch 2 — New High-Value Engineering Studios (Phase 8B)
| Studio ID | Title | Core JavaScript & Web Engineering Focus |
| --- | --- | --- |
| `ST-09` | **Gmail-Style Offline-First Mail Client** | IndexedDB sync engine, optimistic archive/undo toast, Service Worker caching, keyboard command palette, HTML email sandboxing/sanitization |
| `ST-10` | **Spotify-Style Persistent Audio Player** | SPA shell keeping `<audio>` alive across route changes, Media Session API, queue shuffling, cross-tab playback handoff |
| `ST-11` | **Instagram-Style Infinite Media Feed** | Cursor pagination, image decoding priority (`fetchpriority="high"`), `IntersectionObserver` impressions, double-tap/pointer gestures |
| `ST-12` | **Flipkart-Style Flash-Sale & Variant Selector** | Multi-attribute SKU matrix state, stock-countdown timer drift (`performance.now()` vs `setTimeout`), server-authoritative reservation locks |
| `ST-13` | **Online Payment Interface (PCI Boundary)** | Strict iframe/tokenization trust boundary, why client JS never sees raw card PANs, idempotent webhooks, 3DS redirect recovery |
| `ST-14` | **Food Delivery Live Order Tracker** | SSE/WebSocket state updates, state machine (`placed → cooking → picked_up → delivered`), fallback polling, push notification permissions |
| `ST-15` | **Online Document Editor (Undo/Redo & Collab)** | Immutable command history / undo stack, Selection & Range APIs, conflict handling concepts (OT/CRDT overview), debounced autosave |
| `ST-16` | **Learning Management System (Trace Itself)** | Local-first progress store with schema migration, chapter-pack dynamic code splitting, SW asset manifest, strict zero-execution CSP |
| `ST-17` | **AI Chat Streaming Interface** | `ReadableStream` + `TextDecoderStream` chunked SSE parsing, `AbortController` "Stop generating", safe incremental Markdown rendering, auto-scroll pinning |
| `ST-18` | **Real-Time Observability Dashboard** | Ring-buffer time-series memory caps, `requestAnimationFrame` chart batching, `Web Worker` aggregation, threshold alert throttling |

## Studio Template (Every Complete Studio)
1. **Epistemic banner** (reconstructed vs verified public standards)
2. **End-to-end journey timeline** (user action → browser → JS runtime → network → server → storage → pixels)
3. **Architecture & Sequence SVG diagram(s)** + Mermaid source + accessible text fallback
4. **Stage-by-stage JS theory breakdowns** (linking back to `LES-XX-YY` lessons)
5. **Annotated code walkthrough(s)** using the upgraded inert `AnnotatedCodeBlock`
6. **Failure modes, race conditions & recovery matrix**
7. **Accessibility, Performance & Security checklists**
8. **Alternatives** (zero-JS baseline, server-rendered, WebAssembly, native browser element)
9. **Transfer exercises** linked to `QUESTIONS` / `PROJECTS`
