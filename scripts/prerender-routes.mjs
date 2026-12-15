import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const DIST = path.join(process.cwd(), 'dist');
const INDEX_HTML = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');

const ROUTES = [
  'roadmap',
  'story',
  'atlas',
  'case-studies',
  'studios',
  'studios/youtube',
  'studios/search',
  'studios/checkout',
  'studios/netflix',
  'studios/whatsapp',
  'studios/github',
  'studios/maps',
  'studios/forms',
  'studios/gmail',
  'studios/spotify',
  'studios/instagram',
  'studios/flipkart',
  'studios/payments',
  'studios/delivery',
  'studios/doc-editor',
  'studios/trace-lms',
  'studios/ai-chat',
  'studios/observability',
  'practice',
  'projects',
  'revision',
  'glossary',
  'sources',
  ...Array.from({ length: 18 }, (_, i) => `chapters/ch${String(i + 1).padStart(2, '0')}`),
];

for (const route of ROUTES) {
  const targetDir = path.join(DIST, route);
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, 'index.html'), INDEX_HTML, 'utf8');
}

// Copy fallback 404.html for static hosts
fs.writeFileSync(path.join(DIST, '404.html'), INDEX_HTML, 'utf8');

// Inject deterministic cache version hash and complete hashed asset manifest into dist/sw.js
const assetsDir = path.join(DIST, 'assets');
const assetFiles = fs.existsSync(assetsDir)
  ? fs
      .readdirSync(assetsDir)
      .filter((f) => /\.(js|css|woff2|svg|png|webp)$/.test(f))
      .sort()
  : [];

const hasher = crypto.createHash('sha256');
hasher.update(INDEX_HTML);
for (const f of assetFiles) {
  hasher.update(f);
  hasher.update(fs.readFileSync(path.join(assetsDir, f)));
}
const versionHash = hasher.digest('hex').slice(0, 12);
const cacheName = `tracejs-static-${versionHash}`;
const precacheUrls = assetFiles.map((f) => `/assets/${f}`);

const swPath = path.join(DIST, 'sw.js');
if (fs.existsSync(swPath)) {
  let swCode = fs.readFileSync(swPath, 'utf8');
  swCode = swCode.replace('__TRACE_CACHE_VERSION__', cacheName);
  swCode = swCode.replace(
    '/* __TRACE_PRECACHE_ASSETS__ */ []',
    JSON.stringify(precacheUrls, null, 2)
  );
  fs.writeFileSync(swPath, swCode, 'utf8');
  console.log(`✓ Injected SW cache manifest (${cacheName}, ${precacheUrls.length} hashed assets)`);
}

console.log(`✓ Pre-rendered static route shells for ${ROUTES.length} routes + 404.html`);
