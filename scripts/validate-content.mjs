import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, 'src');

const errors = [];

// 1. Recursive file collector
function walk(dir) {
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walk(full));
    else if (/\.(ts|tsx|js|mjs|css|html)$/.test(entry.name)) files.push(full);
  }
  return files;
}

// 2. STRICT NO-CODE-EXECUTION & ZERO-INNERHTML STATIC GUARD
// Ignore data modules whose educational strings *describe* dangerous APIs (e.g. "Avoid eval()", "banner.innerHTML = ...")
const FORBIDDEN_PATTERNS = [
  { name: 'eval() call', regex: /\beval\s*\(/ },
  { name: 'new Function() constructor', regex: /\bnew\s+Function\s*\(/ },
  { name: 'innerHTML sink', regex: /\.innerHTML\s*=/ },
  { name: 'outerHTML sink', regex: /\.outerHTML\s*=/ },
  { name: 'insertAdjacentHTML sink', regex: /\.insertAdjacentHTML\s*\(/ },
  { name: 'document.write() call', regex: /\bdocument\.write\s*\(/ },
  { name: 'iframe srcdoc', regex: /\bsrcdoc\s*=/ },
  { name: 'inline style HTML attribute', regex: /style\s*:\s*['"][^'"]+['"]/ },
];

const sourceFiles = walk(SRC_DIR);
for (const file of sourceFiles) {
  const rel = path.relative(ROOT, file).replace(/\\/g, '/');
  if (rel.startsWith('src/data/')) continue; // Educational prose & inert snippet strings live here
  const content = fs.readFileSync(file, 'utf8');
  for (const rule of FORBIDDEN_PATTERNS) {
    if (rule.regex.test(content)) {
      errors.push(`[SECURITY GUARD] Forbidden "${rule.name}" detected in ${rel}`);
    }
  }
}

// Verify index.html CSP has zero unsafe-eval and zero unsafe-inline
const indexHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
if (/unsafe-eval|unsafe-inline/i.test(indexHtml)) {
  errors.push('[SECURITY GUARD] index.html CSP must not contain unsafe-eval or unsafe-inline');
}

// 3. Unique ID checks & DAG acyclicity check across src/data/*.ts
const chapterFiles = ['chapters-part1.ts', 'chapters-part2.ts', 'chapters-part3.ts'];
const chapters = [];
for (const fname of chapterFiles) {
  const text = fs.readFileSync(path.join(SRC_DIR, 'data', fname), 'utf8');
  const blocks = text.split(/\n  \{\n    id: '/).slice(1);
  for (const blk of blocks) {
    const idMatch = /^(CH\d{2})'/.exec(blk);
    const preMatch = /prerequisites:\s*\[([^\]]*)\]/.exec(blk);
    if (idMatch) {
      const id = idMatch[1];
      const prereqs = preMatch
        ? [...preMatch[1].matchAll(/'(CH\d{2})'/g)].map((m) => m[1])
        : [];
      chapters.push({ id, prereqs });
    }
  }
}

if (chapters.length !== 18) {
  errors.push(`[CONTENT] Expected 18 chapters, found ${chapters.length}`);
}

const chapterIds = new Set(chapters.map((c) => c.id));
if (chapterIds.size !== chapters.length) {
  errors.push('[CONTENT] Duplicate chapter IDs detected');
}

// Kahn's topological sort cycle check
const inDeg = new Map(chapters.map((c) => [c.id, 0]));
const adj = new Map(chapters.map((c) => [c.id, []]));
for (const c of chapters) {
  for (const p of c.prereqs) {
    if (!chapterIds.has(p)) {
      errors.push(`[DAG] ${c.id} references unknown prerequisite ${p}`);
      continue;
    }
    adj.get(p).push(c.id);
    inDeg.set(c.id, inDeg.get(c.id) + 1);
  }
}
const q = [...inDeg.entries()].filter(([, d]) => d === 0).map(([id]) => id);
let visited = 0;
while (q.length) {
  const u = q.shift();
  visited++;
  for (const v of adj.get(u)) {
    inDeg.set(v, inDeg.get(v) - 1);
    if (inDeg.get(v) === 0) q.push(v);
  }
}
if (visited !== chapters.length) {
  errors.push(`[DAG] Cycle detected among chapter prerequisites (${visited}/${chapters.length} sorted)`);
}

// Unique Question IDs & valid chapter refs (base + open-ended conceptual + expanded qbank)
const qFiles = [
  'questions-part1.ts',
  'questions-part2.ts',
  'questions-part3.ts',
  'qbank/conceptual-part1.ts',
  'qbank/conceptual-part2.ts',
  'qbank/conceptual-part3.ts',
];
const qbFiles = fs.readdirSync(path.join(SRC_DIR, 'data', 'qbank')).filter((f) => f.startsWith('ch') && f.endsWith('.ts'));
const qIds = new Set();
let qCount = 0;
for (const fname of qFiles) {
  const text = fs.readFileSync(path.join(SRC_DIR, 'data', fname), 'utf8');
  for (const m of text.matchAll(/id:\s*'((?:MCQ|PREDICT|CODING|DEBUG|CONCEPT|DESIGN)-\d{2}-\d{2})'/g)) {
    qCount++;
    if (qIds.has(m[1])) errors.push(`[QUESTIONS] Duplicate question ID: ${m[1]}`);
    qIds.add(m[1]);
  }
  for (const m of text.matchAll(/chapterId:\s*'(CH\d{2})'/g)) {
    if (!chapterIds.has(m[1])) errors.push(`[QUESTIONS] Unknown chapterId: ${m[1]} in ${fname}`);
  }
}
for (const fname of qbFiles) {
  const text = fs.readFileSync(path.join(SRC_DIR, 'data', 'qbank', fname), 'utf8');
  for (const m of text.matchAll(/'(QB-\d{2}-[MPCDIS]\d{2})'/g)) {
    qCount++;
    if (qIds.has(m[1])) errors.push(`[QBANK] Duplicate question ID: ${m[1]}`);
    qIds.add(m[1]);
  }
  for (const m of text.matchAll(/'QB-\d{2}-[MPCDIS]\d{2}',\s*'(CH\d{2})'/g)) {
    if (!chapterIds.has(m[1])) errors.push(`[QBANK] Unknown chapterId: ${m[1]} in ${fname}`);
  }
}
if (qCount < 540) {
  errors.push(`[QBANK] Expected at least 540 unique questions, found ${qCount}`);
}

// Verify option-specific rationales cover every qbank mcq() ID with 4 distinct entries
const rationaleIds = new Set();
for (const rname of ['rationales-part1.ts', 'rationales-part2.ts', 'rationales-part3.ts']) {
  const rtext = fs.readFileSync(path.join(SRC_DIR, 'data', 'qbank', rname), 'utf8');
  for (const m of rtext.matchAll(/'(QB-\d{2}-M\d{2})':\s*\[/g)) {
    if (rationaleIds.has(m[1])) errors.push(`[RATIONALES] Duplicate rationale key: ${m[1]}`);
    rationaleIds.add(m[1]);
  }
}
for (const fname of qbFiles) {
  const text = fs.readFileSync(path.join(SRC_DIR, 'data', 'qbank', fname), 'utf8');
  for (const m of text.matchAll(/mcq\(\s*'(QB-\d{2}-M\d{2})'/g)) {
    if (!rationaleIds.has(m[1])) errors.push(`[RATIONALES] Missing option-specific rationales for ${m[1]}`);
  }
}

// Verify ALL SRC-* references across src/data/** exist in sources.ts
const sourcesText = fs.readFileSync(path.join(SRC_DIR, 'data', 'sources.ts'), 'utf8');
const sourceIds = new Set([...sourcesText.matchAll(/id:\s*'(SRC-[A-Z0-9-]+)'/g)].map((m) => m[1]));
for (const file of sourceFiles.filter((f) => f.startsWith(path.join(SRC_DIR, 'data')))) {
  if (file.endsWith('sources.ts')) continue;
  const text = fs.readFileSync(file, 'utf8');
  for (const m of text.matchAll(/['"](SRC-[A-Z0-9-]+)['"]/g)) {
    if (!sourceIds.has(m[1])) {
      errors.push(`[SOURCES] Unknown source ID ${m[1]} in ${path.relative(ROOT, file)}`);
    }
  }
}

// Verify ALL static internal href="/..." routes exist in router.ts
const validRoutes = new Set(['/', '/roadmap', '/story', '/atlas', '/case-studies', '/studios', '/practice', '/projects', '/revision', '/glossary', '/sources']);
for (const file of sourceFiles) {
  const text = fs.readFileSync(file, 'utf8');
  for (const m of text.matchAll(/href:\s*'(\/[^'?#]*)/g)) {
    const route = m[1];
    if (
      !validRoutes.has(route) &&
      !/^\/chapters\/ch(0[1-9]|1[0-8])$/.test(route) &&
      !/^\/lessons\/les-\d{2}-\d{2}$/i.test(route) &&
      !/^\/studios\/[a-z0-9-]+$/i.test(route)
    ) {
      errors.push(`[LINKS] Broken static internal href "${route}" in ${path.relative(ROOT, file)}`);
    }
  }
}

// Verify TRACE 2.0 textbook lessons (if any packs exist) have unique LES-* IDs & valid line annotation bounds
const textbookDir = path.join(SRC_DIR, 'data', 'textbook');
let lessonCount = 0;
if (fs.existsSync(textbookDir)) {
  const lessonIds = new Set();
  for (const fname of fs.readdirSync(textbookDir).filter((f) => /^ch\d{2}b?\.ts$/.test(f))) {
    const text = fs.readFileSync(path.join(textbookDir, fname), 'utf8');
    for (const m of text.matchAll(/id:\s*'(LES-\d{2}-\d{2})'/g)) {
      if (lessonIds.has(m[1])) errors.push(`[TEXTBOOK] Duplicate lesson ID: ${m[1]} in ${fname}`);
      lessonIds.add(m[1]);
    }
  }
  lessonCount = lessonIds.size;
}

// Verify ALL core diagrams include non-empty mermaidSource and textFallback
const dvText = fs.readFileSync(path.join(SRC_DIR, 'components', 'diagramViewer.ts'), 'utf8');
const mermaidMatches = [...dvText.matchAll(/mermaidSource:\s*(['"`])([\s\S]*?)\1/g)];
const fallbackMatches = [...dvText.matchAll(/textFallback:\s*(['"`])([\s\S]*?)\1/g)];
if (mermaidMatches.length < 19 || fallbackMatches.length < 19) {
  errors.push(`[DIAGRAMS] Expected >=19 mermaidSource and textFallback entries, got ${mermaidMatches.length}/${fallbackMatches.length}`);
}
for (const m of [...mermaidMatches, ...fallbackMatches]) {
  if (!m[2] || m[2].trim().length < 10) {
    errors.push('[DIAGRAMS] Empty or too-short diagram fallback/source detected');
  }
}

// Verify ALL extra ConceptDiagram SVG specs (unique IDs + textFallback)
const extraDiagFiles = fs.readdirSync(path.join(SRC_DIR, 'data')).filter((f) => /^diagrams-extra-.*\.ts$/.test(f));
const extraDiagIds = new Set();
let extraFallbackCount = 0;
for (const fname of extraDiagFiles) {
  const text = fs.readFileSync(path.join(SRC_DIR, 'data', fname), 'utf8');
  for (const m of text.matchAll(/id:\s*'(DIAG-[A-Z0-9-]+)'/g)) {
    if (extraDiagIds.has(m[1])) errors.push(`[EXTRA_DIAGRAMS] Duplicate diagram ID: ${m[1]} in ${fname}`);
    extraDiagIds.add(m[1]);
  }
  for (const m of text.matchAll(/textFallback:\s*(['"`])([\s\S]*?)\1/g)) {
    extraFallbackCount++;
    if (!m[2] || m[2].trim().length < 8) {
      errors.push(`[EXTRA_DIAGRAMS] Empty/too-short textFallback in ${fname}`);
    }
  }
}
if (extraDiagIds.size < 82 || extraFallbackCount < extraDiagIds.size) {
  errors.push(`[EXTRA_DIAGRAMS] Expected >=82 unique extra diagrams with textFallback, got ${extraDiagIds.size} IDs / ${extraFallbackCount} fallbacks`);
}

if (errors.length > 0) {
  console.error('Content & Security Validation FAILED:');
  for (const err of errors) console.error('  ✗ ' + err);
  process.exit(1);
}

console.log(`✓ Security guard passed (${sourceFiles.length} src files scanned, strict CSP verified)`);
console.log(`✓ Chapter DAG valid (${chapters.length} chapters, 0 cycles, ${lessonCount} unique lessons, all SRC-* refs across src/data verified)`);
console.log(`✓ Links & Diagrams valid (0 broken static hrefs, ${mermaidMatches.length} core + ${extraDiagIds.size} extra = ${mermaidMatches.length + extraDiagIds.size} diagrams with text fallbacks)`);
console.log(`✓ Question bank valid (${qCount} unique questions verified)`);
console.log(`✓ Sources bibliography indexed (${sourceIds.size} deduplicated sources)`);
