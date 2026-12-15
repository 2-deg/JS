import fs from 'node:fs';
import path from 'node:path';

const DIST = path.join(process.cwd(), 'dist');
const INDEX_HTML = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');

const ROUTES = [
  'roadmap',
  'story',
  'atlas',
  'case-studies',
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

console.log(`✓ Pre-rendered static route shells for ${ROUTES.length} routes + 404.html`);
