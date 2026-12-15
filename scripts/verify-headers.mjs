const target = process.argv[2] ?? 'http://127.0.0.1:4173';
const paths = ['/', '/chapters/ch01', '/sw.js'];

const REQUIRED = [
  ['content-security-policy', "frame-ancestors 'none'"],
  ['content-security-policy', "script-src 'self'"],
  ['content-security-policy', "object-src 'none'"],
  ['content-security-policy-report-only', "require-trusted-types-for 'script'"],
  ['x-content-type-options', 'nosniff'],
  ['x-frame-options', 'DENY'],
  ['referrer-policy', 'strict-origin-when-cross-origin'],
  ['permissions-policy', 'camera=()'],
  ['cross-origin-opener-policy', 'same-origin'],
  ['cross-origin-resource-policy', 'same-origin'],
];

let failed = false;
for (const p of paths) {
  const url = `${target.replace(/\/$/, '')}${p}`;
  const res = await fetch(url, { method: 'HEAD' });
  console.log(`\nHTTP ${res.status} ${url}`);
  for (const [header, expected] of REQUIRED) {
    const actual = res.headers.get(header) ?? '';
    const ok = actual.includes(expected);
    if (!ok) failed = true;
    console.log(`  ${ok ? '✓' : '✗'} ${header}: ${actual || '(MISSING)'}`);
  }
}

if (failed) {
  console.error('\nHeader verification FAILED.');
  process.exit(1);
}
console.log('\n✓ Local HTTP security headers verified across tested routes.');
console.log('ℹ Note: HSTS & upgrade-insecure-requests require live HTTPS host verification.');
