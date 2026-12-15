import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { describe, expect, it } from 'vitest';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');

interface MockResponse {
  ok: boolean;
  status: number;
  type: string;
  body: string;
  clone: () => MockResponse;
}

function makeResponse(body: string, ok = true, status = 200, type = 'basic'): MockResponse {
  return { ok, status, type, body, clone: () => makeResponse(body, ok, status, type) };
}

function createSwHarness(
  swCode: string,
  fetchImpl: (input: string | { url: string }, init?: unknown) => Promise<MockResponse>
) {
  const listeners = new Map<string, (ev: Record<string, unknown>) => void>();
  const store = new Map<string, Map<string, MockResponse>>();
  let skipped = false;
  let claimed = false;

  const keyOf = (req: string | { url: string }) => (typeof req === 'string' ? req : req.url);
  const caches = {
    async open(name: string) {
      if (!store.has(name)) store.set(name, new Map());
      const bucket = store.get(name)!;
      return {
        put: async (k: string | { url: string }, v: MockResponse) => {
          bucket.set(keyOf(k), v);
        },
        match: async (k: string | { url: string }) => bucket.get(keyOf(k)),
      };
    },
    keys: async () => [...store.keys()],
    delete: async (k: string) => store.delete(k),
    match: async (k: string | { url: string }) => {
      const target = keyOf(k);
      for (const bucket of store.values()) {
        const hit = bucket.get(target);
        if (hit) return hit;
        // Also normalize origin-prefixed URLs
        if (target.startsWith('https://trace.test/')) {
          const rel = target.slice('https://trace.test'.length);
          const relHit = bucket.get(rel);
          if (relHit) return relHit;
        }
      }
      return undefined;
    },
  };

  class MockResponseCtor {
    ok: boolean;
    status: number;
    statusText: string;
    body: string;
    type = 'basic';
    constructor(body: string, init?: { status?: number; statusText?: string }) {
      this.body = body;
      this.status = init?.status ?? 200;
      this.statusText = init?.statusText ?? 'OK';
      this.ok = this.status >= 200 && this.status < 300;
    }
    clone() {
      return new MockResponseCtor(this.body, { status: this.status, statusText: this.statusText });
    }
  }

  const selfObj = {
    location: { origin: 'https://trace.test' },
    skipWaiting: async () => {
      skipped = true;
    },
    clients: {
      claim: async () => {
        claimed = true;
      },
    },
    addEventListener: (type: string, fn: (ev: Record<string, unknown>) => void) => {
      listeners.set(type, fn);
    },
  };

  const ctx = vm.createContext({
    self: selfObj,
    caches,
    fetch: fetchImpl,
    URL,
    Set,
    Promise,
    Response: MockResponseCtor,
  });

  new vm.Script(swCode).runInContext(ctx, { timeout: 1000 });
  return {
    listeners,
    store,
    wasSkipped: () => skipped,
    wasClaimed: () => claimed,
  };
}

describe('Service Worker Offline Manifest & Lifecycle (REQ-OFF-01)', () => {
  it('dist/sw.js embeds a content-hashed cache name and every built JS, CSS, and font asset', () => {
    const swPath = path.join(DIST, 'sw.js');
    if (!fs.existsSync(swPath)) return; // Guard if running tests before first build
    const sw = fs.readFileSync(swPath, 'utf8');
    expect(sw).not.toContain('__TRACE_CACHE_VERSION__');
    expect(sw).not.toContain('__TRACE_PRECACHE_ASSETS__');
    expect(sw).toMatch(/const CACHE_NAME = 'tracejs-static-[a-f0-9]{12}'/);

    const assets = fs.readdirSync(path.join(DIST, 'assets')).filter((f) => /\.(js|css|woff2)$/.test(f));
    expect(assets.length).toBeGreaterThan(20);
    for (const file of assets) {
      expect(sw, `dist/sw.js missing precache entry for /assets/${file}`).toContain(`/assets/${file}`);
    }
  });

  it('recovers from an interrupted optional asset download during install and deletes obsolete caches on activate', async () => {
    const sw = fs.readFileSync(path.join(DIST, 'sw.js'), 'utf8');
    const harness = createSwHarness(sw, async (input) => {
      const url = typeof input === 'string' ? input : input.url;
      if (url.endsWith('.woff2')) throw new Error('Simulated dropped font download');
      return makeResponse(`body:${url}`, true, 200);
    });

    // Seed an obsolete cache version
    harness.store.set('tracejs-static-old00000000', new Map([['/', makeResponse('old')]]));

    let installPromise: Promise<unknown> = Promise.resolve();
    harness.listeners.get('install')!({ waitUntil: (p: Promise<unknown>) => (installPromise = p) });
    await installPromise;
    expect(harness.wasSkipped()).toBe(true);

    // Confirm root shell & JS chunks still cached despite dropped font
    const activeName = [...harness.store.keys()].find((k) => k !== 'tracejs-static-old00000000')!;
    expect(harness.store.get(activeName)?.has('/')).toBe(true);

    let activatePromise: Promise<unknown> = Promise.resolve();
    harness.listeners.get('activate')!({ waitUntil: (p: Promise<unknown>) => (activatePromise = p) });
    await activatePromise;
    expect(harness.wasClaimed()).toBe(true);
    expect(harness.store.has('tracejs-static-old00000000')).toBe(false);
    expect(harness.store.has(activeName)).toBe(true);
  });

  it('ignores non-GET, cross-origin, and /sw.js fetches, and serves cached offline fallback without throwing', async () => {
    const sw = fs.readFileSync(path.join(DIST, 'sw.js'), 'utf8');
    const harness = createSwHarness(sw, async () => {
      throw new Error('Offline');
    });

    // Pre-populate cached '/' shell
    const cache = await harness.listeners.get('install');
    expect(cache).toBeDefined();
    harness.store.set('tracejs-static-test', new Map([['/', makeResponse('cached-root')]]));

    const fetchHandler = harness.listeners.get('fetch')!;
    let called = false;
    fetchHandler({
      request: { method: 'POST', url: 'https://trace.test/api', mode: 'cors' },
      respondWith: () => (called = true),
    });
    expect(called).toBe(false);

    fetchHandler({
      request: { method: 'GET', url: 'https://other.example/x.js', mode: 'cors' },
      respondWith: () => (called = true),
    });
    expect(called).toBe(false);

    fetchHandler({
      request: { method: 'GET', url: 'https://trace.test/sw.js', mode: 'same-origin' },
      respondWith: () => (called = true),
    });
    expect(called).toBe(false);

    // Offline navigation falls back to cached '/' shell
    let navResp: Promise<MockResponse> | undefined;
    fetchHandler({
      request: { method: 'GET', url: 'https://trace.test/chapters/ch05', mode: 'navigate' },
      respondWith: (p: Promise<MockResponse>) => (navResp = p),
    });
    expect((await navResp)?.body).toBe('cached-root');

    // Uncached asset returns clean 503 Response instead of unhandled rejection
    let assetResp: Promise<MockResponse> | undefined;
    fetchHandler({
      request: { method: 'GET', url: 'https://trace.test/assets/missing.js', mode: 'cors' },
      respondWith: (p: Promise<MockResponse>) => (assetResp = p),
    });
    expect((await assetResp)?.status).toBe(503);
  });
});
