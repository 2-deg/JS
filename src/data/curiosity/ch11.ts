import { makeExperience } from './experience';
import type { CuriosityJourney } from '../../types/schema';

export const CH11_CURIOSITY: Record<string, CuriosityJourney> = {
  'LES-11-01': makeExperience(
    'The Eight-Megabyte Preference',
    'A theme flag belongs in a tiny synchronous store; eight megabytes of offline articles do not. Follow the data size, access pattern, and security lifecycle.',
    'gallery',
    [
      ['Exhibit A · small and synchronous', 'localStorage is a small-preference tool', 'localStorage stores strings synchronously and is convenient for small UI preferences. It is not a general megabyte-scale structured database, and quota behavior varies by browser and storage policy.', 'Wrap access in error handling and avoid serializing large object graphs on every save.', 'A synchronous API can still block interaction when used with large data.', 'vault', 'DIAG-STORAGE-MATRIX'],
      ['Exhibit B · structured and asynchronous', 'IndexedDB fits larger records', 'IndexedDB stores structured data through asynchronous requests and transactions. It is a better fit for larger offline datasets, while the Cache API stores HTTP requests and responses for service-worker use.', 'Asynchronous storage does not make parsing, serialization, or transaction work free on the main thread.', 'Browser eviction and persistence policies mean offline data is not guaranteed durable.', 'arbor', 'DIAG-STORAGE-MATRIX'],
      ['Exhibit C · observers', 'Measure the long task', 'PerformanceObserver can observe long tasks, including buffered entries when supported. That evidence can show whether a storage read or another operation delayed rendering.', 'A storage choice should be based on measured access patterns and data lifecycle, not a universal size number.', 'A quota error is an exception to handle, not a reason to ignore storage limits.', 'pip', 'DIAG-STORAGE-MATRIX'],
    ],
    ['Preference versus offline database', 'localStorage is synchronous string storage suited to small values.', 'IndexedDB and Cache API serve larger structured data and HTTP asset caching respectively.', 'Choose storage by access pattern, size, durability, and security rather than one quota figure.'],
    ['Store a theme and a large article collection', 'Compare synchronous and asynchronous access.', 'Simulate a quota error and handle it.', 'Use a long-task observer to inspect the delay.'],
    ['DIAG-STORAGE-MATRIX'],
    'LAB-IDB',
  ),

  'LES-11-02': makeExperience(
    'The Pixel Buffer That Changed Owners',
    'A worker can process pixels off the main thread, but postMessage normally copies a large buffer. Transferring ownership moves the buffer without copying it.',
    'timeline',
    [
      ['Stop 1 · the copy', 'Structured clone has a cost', 'postMessage without a transfer list clones the message data. A large ArrayBuffer can therefore be copied between the main thread and worker even though the computation moved off the UI thread.', 'Moving computation and moving data are separate performance decisions.', 'A copy can still be faster than repeated synchronization in some designs; measure the actual workload.', 'heap', 'DIAG-WORKER-TRANSFER'],
      ['Stop 2 · transfer', 'Ownership moves and the sender detaches', 'Passing an ArrayBuffer in the transfer list transfers ownership to the worker and detaches it in the sender. The sender should not read the detached buffer afterward.', 'Transfer is useful for large binary buffers when only one side needs to own them at a time.', 'A detached buffer has byteLength 0; code that reuses it must allocate or copy a new buffer.', 'courier', 'DIAG-WORKER-TRANSFER'],
      ['Stop 3 · shared memory', 'Sharing needs isolation and synchronization', 'SharedArrayBuffer allows shared memory between agents, but browsers require cross-origin isolation for it and coordinated access needs Atomics or another synchronization protocol.', 'Shared memory can introduce race conditions and timing side channels; it is not a default replacement for transfer.', 'Check crossOriginIsolated and the required COOP/COEP headers before relying on it.', 'vault', 'DIAG-WORKER-TRANSFER'],
    ],
    ['Copying a buffer versus transferring it', 'Structured clone copies data between agents.', 'Transfer moves ownership and detaches the sender’s buffer.', 'Choose transfer for single-owner binary work and shared memory only with isolation and synchronization.'],
    ['Send a large buffer to a worker', 'Compare structured clone with a transfer list.', 'Read the sender buffer after transfer and inspect its state.', 'Check crossOriginIsolated before using SharedArrayBuffer.'],
    ['DIAG-WORKER-TRANSFER'],
    'LAB-SAB',
  ),

  'LES-11-03': makeExperience(
    'The Link That Broke Ctrl+Click',
    'An SPA intercepts every anchor click and prevents the browser default. Modified clicks, external links, downloads, and history events need different treatment.',
    'investigation',
    [
      ['Clue 1 · the guard', 'Intercept only the intended navigation', 'A router should handle an unmodified primary left-click on a same-origin link without a download or target that asks the browser to do something else. Otherwise let the browser perform its native behavior.', 'Ctrl, meta, shift, and alt clicks can request new tabs or windows; preventing them breaks expected behavior.', 'A same-origin URL is not enough if the link has download or an explicit target.', 'vault', 'DIAG-NAV-API'],
      ['Clue 2 · history', 'pushState does not emit popstate', 'pushState and replaceState update the URL and history entry without firing popstate. Back and forward navigation do fire popstate, and the application must update its UI and accessible title.', 'A client-side route change is not a full document navigation.', 'A static host must serve the route on a refresh or direct visit; history API alone does not create server routes.', 'arbor', 'DIAG-NAV-API'],
      ['Clue 3 · URL state', 'The URL is a public contract', 'Query parameters, path segments, and fragments can represent shareable state. Treat them deliberately, avoid putting sensitive tokens in URLs, and preserve meaningful history entries.', 'A router should distinguish user navigation from programmatic state updates.', 'A wrong title or focus after Back can make an accessible SPA feel broken even when the URL is correct.', 'pip', 'DIAG-NAV-API'],
    ],
    ['Native link behavior versus router interception', 'The browser handles modified clicks, downloads, and external navigation.', 'A router should intercept only the navigation it intentionally owns.', 'Update UI, title, focus, and server fallback behavior as part of routing.'],
    ['Ctrl+click and external-link clicks', 'Inspect which events a router prevents.', 'Call pushState and listen for popstate.', 'Refresh a deep route and verify the host fallback and document title.'],
    ['DIAG-NAV-API'],
  ),

  'LES-11-04': makeExperience(
    'The Token Beside the Offline Inbox',
    'A prototype puts a JWT and thousands of email records in localStorage. The storage choice creates both a performance problem and an XSS exposure.',
    'comparison',
    [
      ['Choice 1 · session cookies', 'HttpOnly changes script access', 'An HttpOnly session cookie is not readable through document.cookie, reducing exposure to ordinary XSS theft. It does not prevent CSRF or every browser storage attack, so use CSRF defenses and secure cookie attributes.', 'A JWT in localStorage is readable by same-origin script and can be exfiltrated if XSS occurs.', 'Cookie security depends on the complete authentication and request design.', 'vault', 'DIAG-COOKIES-AUTH'],
      ['Choice 2 · preferences', 'Small values, explicit failures', 'localStorage is suitable for tiny non-sensitive preferences when synchronous access is acceptable. Handle quota, privacy-mode, and serialization errors instead of assuming unlimited storage.', 'Do not put access tokens or large offline datasets there as a convenience.', 'The actual quota and persistence behavior is browser-dependent.', 'arbor', 'DIAG-STORAGE-MATRIX'],
      ['Choice 3 · structured data and assets', 'IndexedDB and Cache API have different jobs', 'IndexedDB can store larger structured offline records; the Cache API stores HTTP requests and responses for service workers. Neither is a session-token vault by default.', 'Persistent storage requests and eviction policies affect durability.', 'Choose storage after identifying what needs to survive, who can read it, and how it will be cleared.', 'pip', 'DIAG-STORAGE-MATRIX'],
    ],
    ['Readable script storage versus HttpOnly cookies', 'localStorage and most JavaScript-readable storage expose values to same-origin script.', 'HttpOnly cookies reduce document.cookie access but do not solve CSRF or all XSS risks.', 'Separate session authentication from preferences, offline data, and asset caches.'],
    ['Compare token storage with an HttpOnly cookie', 'Inspect document.cookie and XSS exposure.', 'Store a large offline collection and simulate eviction or quota failure.', 'Choose the correct store for an app-shell asset.'],
    ['DIAG-STORAGE-MATRIX', 'DIAG-COOKIES-AUTH'],
    'LAB-STORAGE-SEC',
  ),

  'LES-11-05': makeExperience(
    'The Service Worker Waiting for a Quiet Tab',
    'A new worker installs but the page still behaves like v1. The waiting state protects open tabs from mixing application versions.',
    'timeline',
    [
      ['Stop 1 · install', 'A new worker prepares in the background', 'A service worker is downloaded, installed, and may enter waiting when an existing worker controls clients. Install work can precache assets, but the new version does not automatically take over every open page.', 'The lifecycle is asynchronous and event-driven; registration success is not the same as immediate control.', 'A failed install can leave the previous worker active.', 'arbor', 'DIAG-SW-LIFE'],
      ['Stop 2 · activate', 'Waiting protects version coherence', 'The waiting worker can activate when old clients close, or earlier through deliberate lifecycle controls such as skipWaiting with a considered migration strategy. Immediate activation can strand a page that lazily loads old chunks.', 'skipWaiting and clients.claim change control behavior; they are not free upgrades.', 'A new cache name must be chosen deliberately and old caches cleaned up without deleting the active cache.', 'vault', 'DIAG-SW-LIFE'],
      ['Stop 3 · offline', 'The worker is a network proxy', 'A service worker can intercept fetches and provide cached or offline responses. It has no DOM access, requires a secure context in normal browser use, and cannot use synchronous Web Storage APIs.', 'Serve the worker script with appropriate update caching headers and test updates in a real browser.', 'An offline fallback is a product decision, not a guarantee that every API will work offline.', 'pip', 'DIAG-SW-LIFE'],
    ],
    ['Installing versus activating', 'A downloaded worker can wait while old clients remain open.', 'Activation changes which worker controls subsequent fetches and clients.', 'Plan cache versioning, client migration, and offline behavior together.'],
    ['Install a second service worker', 'Inspect waiting and active states with open tabs.', 'Test skipWaiting and cache cleanup deliberately.', 'Go offline and verify the fallback in a secure context.'],
    ['DIAG-SW-LIFE'],
    'LAB-SW',
  ),

  'LES-11-06': makeExperience(
    'The Blurry Canvas and the Locked Slider',
    'A 400-pixel canvas looks fuzzy on a high-density display, and sorting 200,000 rows freezes the page. Fix the bitmap scale and the thread separately.',
    'comparison',
    [
      ['Problem 1 · backing store', 'CSS size and bitmap size differ', 'A canvas with width 400 and height 200 has a 400×200 backing bitmap regardless of its CSS display size. On a high-DPI screen, scale the bitmap by devicePixelRatio and scale the drawing transform accordingly.', 'Setting only CSS width can stretch a low-resolution bitmap and make it blurry.', 'Changing canvas width or height resets the drawing state, so set transforms after resizing.', 'arbor', 'DIAG-HIDPI-CANVAS'],
      ['Problem 2 · main thread', 'Sorting is still JavaScript work', 'Moving a 200,000-row sort into a worker keeps the main thread available, but transferring or cloning the data has a cost. Choose transfer when ownership can move and the sender no longer needs the buffer.', 'A worker does not make an algorithm faster; it changes where the work runs.', 'A detached sender buffer cannot be reused without allocating or copying.', 'courier', 'DIAG-WORKER-TRANSFER'],
      ['Problem 3 · media and sharing', 'Media APIs and shared buffers have contracts', 'Canvas, audio, and video APIs have their own decoding and lifecycle behavior. SharedArrayBuffer additionally requires cross-origin isolation and synchronization; it is not needed for ordinary HiDPI rendering.', 'Measure rendering, decoding, and data movement separately before adding shared memory.', 'A high devicePixelRatio can increase memory and drawing cost substantially.', 'vault', 'DIAG-HIDPI-CANVAS'],
    ],
    ['CSS pixels versus device pixels', 'CSS controls layout size; the canvas backing store controls bitmap resolution.', 'devicePixelRatio can guide a sharper backing store and drawing transform.', 'Move heavy computation to a worker only after measuring data-transfer costs.'],
    ['Draw the same chart at two pixel ratios', 'Inspect canvas width, height, and transform state.', 'Sort a large dataset on the main thread and in a worker.', 'Transfer a buffer and verify sender detachment.'],
    ['DIAG-HIDPI-CANVAS', 'DIAG-WORKER-TRANSFER'],
    'LAB-SAB',
  ),
};
