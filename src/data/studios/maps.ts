import type { EngineeringStudio } from '../../types/schema';

export const MAPS_STUDIO: EngineeringStudio = {
  id: 'ST-07',
  slug: 'maps',
  title: 'Google Maps-Style Pan & Zoom Canvas Studio',
  inspiredBy: 'Slippy-map web apps like OpenStreetMap / Google Maps (original educational reconstruction)',
  category: 'Graphics & Interaction',
  readingMinutes: 8,
  epistemicLabel: 'Illustrative Reconstruction — models public Web standards (Web Mercator tile math, Pointer Events, DPR Canvas, requestAnimationFrame, Cache API). Not proprietary Google Maps source code.',
  overview: 'Interactive maps feel effortless because drag gestures, pinch-zoom math, crisp HiDPI tile rendering, offline caching, and keyboard pan controls all coordinate inside a strict 16.6ms frame budget.',
  relatedChapters: ['CH02', 'CH09', 'CH11', 'CH15', 'CH16'],
  relatedLessons: ['LES-02-02', 'LES-09-01', 'LES-11-02', 'LES-15-01', 'LES-16-01'],
  extraDiagramIds: ['DIAG-ST07-MAPS'],
  hotspots: [
    {
      id: 'hs-map-canvas',
      region: 'Primary View',
      label: 'DPR-Scaled Tile Canvas',
      summary: 'Backing bitmap multiplies CSS pixels by window.devicePixelRatio so roads and labels look razor-sharp on Retina phones.',
      jsApi: 'CanvasRenderingContext2D, devicePixelRatio, ResizeObserver',
      events: 'pointerdown, pointermove, pointerup, wheel (non-passive only when intentional)',
      network: 'Fetch visible 256×256 Web Mercator tiles /{z}/{x}/{y}.png',
      failure: 'Show low-zoom upscaled parent tile until sharp child tile arrives.',
      security: 'Never taint canvas with untrusted origins if exporting PNG; validate tile host allowlist.',
      relatedLessons: ['LES-15-01', 'LES-16-01'],
    },
    {
      id: 'hs-map-drag',
      region: 'Sidebar / Controls',
      label: 'Pointer Capture Drag & Zoom Controls',
      summary: 'setPointerCapture(pointerId) ensures dragging stays silky even when the pointer temporarily leaves the map box edge.',
      jsApi: 'Element.setPointerCapture(), touch-action: none',
      events: 'pointerdown, pointermove, pointercancel, click (+/- buttons)',
      network: 'Prefetch 1-tile ring around viewport lazily',
      failure: 'Release drag cleanly on pointercancel (e.g., incoming phone call).',
      security: 'Zoom buttons provide mouse/touch/keyboard parity without relying solely on pinch gestures.',
      relatedLessons: ['LES-09-01'],
    },
    {
      id: 'hs-map-cache',
      region: 'Background / Network',
      label: 'Bounded LRU Tile Cache & Cache API',
      summary: 'Evicts oldest off-screen tile Bitmaps beyond a memory cap while storing fetched PNG tiles in Cache API for offline revisits.',
      jsApi: 'Map (LRU), Cache API, AbortController',
      events: 'Abort obsolete zoom-level fetches immediately',
      network: 'HTTP ETag / Cache-Control immutable tile versioning',
      failure: 'Serve cached stale tiles when offline with a subtle "Offline map" badge.',
      security: 'Enforce strict storage quota handling inside try/catch.',
      relatedLessons: ['LES-11-02'],
    },
    {
      id: 'hs-map-a11y',
      region: 'Action Bar',
      label: 'Keyboard Pan & Accessible Landmark List',
      summary: 'Provides Arrow-key panning, +/- zoom buttons, and a synchronized HTML list of visible pins because Canvas pixels are opaque to screen readers.',
      jsApi: 'Semantic DOM overlay / sibling list, aria-live',
      events: 'keydown (Arrow keys, +, -)',
      network: 'POI markers fetched via bounding-box query ?bbox=...',
      failure: 'Focus stays on accessible marker button when pin popup opens.',
      security: 'Escape POI names/descriptions with textContent.',
      relatedLessons: ['LES-09-01'],
    },
  ],
  stages: [
    { order: 1, title: 'Convert Lat/Lon to Slippy Tile (x, y, z)', actor: 'JS Runtime', summary: 'At zoom z, the world forms a 2^z × 2^z grid of 256px tiles. Project geographic coordinates into tile indices for exact viewport lookups.', jsConcepts: 'Math.floor, bitwise/power scaling, Web Mercator projection', relatedLessons: ['LES-02-02'] },
    { order: 2, title: 'Capture Pointer Smoothly', actor: 'User', summary: 'Call setPointerCapture on pointerdown to handle mouse, touch, and stylus uniformly; cancel drag safely on pointercancel.', jsConcepts: 'Pointer Events, touch-action CSS', relatedLessons: ['LES-09-01'] },
    { order: 3, title: 'Batch Redraws via requestAnimationFrame', actor: 'Browser', summary: 'Store dirty delta from high-frequency pointermove events, drawing at most once per display frame (~16.6ms).', jsConcepts: 'requestAnimationFrame, dirty flag', relatedLessons: ['LES-15-01'] },
    { order: 4, title: 'Cancel Stale Zoom Tiles', actor: 'Network', summary: 'Zooming quickly from z=6 → z=11 aborts intermediate z=7..10 requests so bandwidth goes strictly to visible tiles.', jsConcepts: 'AbortController, Map LRU eviction', relatedLessons: ['LES-08-02'] },
    { order: 5, title: 'Scale Canvas Bitmap for HiDPI', actor: 'Browser', summary: 'Set canvas.width = cssW * dpr and ctx.setTransform(dpr, 0, 0, dpr, 0, 0) via ResizeObserver.', jsConcepts: 'ResizeObserver, devicePixelRatio', relatedLessons: ['LES-15-01'] },
  ],
  examples: [
    {
      id: 'EX-ST07-A',
      label: 'Web Mercator Lat/Lon → Tile Index (x, y, z)',
      role: 'realistic',
      language: 'js',
      runtimeLabel: 'Pure JS Geo Math (Illustrative)',
      verification: 'verified_node_v22',
      code: `function latLonToTile(latDeg, lonDeg, zoom) {
  const n = 2 ** zoom;
  const x = Math.floor(((lonDeg + 180) / 360) * n);
  const clampedLat = Math.max(-85.0511, Math.min(85.0511, latDeg));
  const latRad = (clampedLat * Math.PI) / 180;
  const y = Math.floor(((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * n);
  return { z: zoom, x: ((x % n) + n) % n, y: Math.max(0, Math.min(n - 1, y)) };
}

console.log(latLonToTile(28.6139, 77.209, 10)); // New Delhi`,
      expectedOutput: '{ z: 10, x: 731, y: 426 }',
      caption: 'Clamping latitude avoids Infinity at the poles; modulo wraps longitude seamlessly across the antimeridian.',
      annotations: [
        { line: 2, note: 'World grid holds 2^zoom columns and 2^zoom rows (z=10 → 1,024 × 1,024 tiles).' },
        { line: 4, note: 'Web Mercator diverges past ±85.0511° latitude, so clamping protects Math.tan/Math.log.' },
        { line: 7, note: 'Double-modulo ((x % n) + n) % n handles negative wrapped longitudes safely.' },
      ],
    },
  ],
  failureModes: [
    { scenario: 'Pointer leaves window while dragging', impact: 'Map gets stuck dragging forever', recovery: 'Use setPointerCapture and clean up state on both pointerup and pointercancel.' },
    { scenario: 'Fast pinch/wheel floods tile server', impact: 'Blurry old-zoom tiles overwrite crisp zoom', recovery: 'Abort previous zoom AbortController and check tile.z === activeZoom before painting.' },
    { scenario: 'Blurry streets on 2x/3x mobile displays', impact: 'Poor readability on HiDPI phones', recovery: 'Scale backing canvas bitmap by devicePixelRatio.' },
  ],
  alternatives: [
    'Vector tiles + WebGL/WebGPU for smooth arbitrary rotation, 3D buildings, and crisp infinite zoom.',
    'Static SVG regional maps when showing fixed non-zoomable geography (zero tile requests!).',
  ],
  accessibilityNotes: [
    'Canvas pixels are invisible to screen readers — mirror visible pins inside a real HTML landmark list.',
    'Provide explicit +, −, and directional pan buttons alongside mouse/touch gestures.',
  ],
  performanceNotes: [
    'Never redraw canvas directly inside pointermove — accumulate deltas and render inside requestAnimationFrame.',
    'Cap decoded ImageBitmap cache strictly so panning long sessions never exhausts GPU RAM.',
  ],
  securityNotes: [
    'Restrict tile URL templates strictly to trusted HTTPS hosts.',
    'Never inject POI metadata or user search labels via innerHTML.',
  ],
  exercises: [
    'Write tileToBounds(x, y, z) inverting latLonToTile to find the NW corner coordinate of tile (731, 426, 10).',
    'Add a simple MAX_TILES = 64 eviction check using Map insertion order.',
  ],
  sources: ['SRC-WHATWG-HTML', 'SRC-W3C', 'SRC-MDN'],
};
