import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const ROOT = process.cwd();

const REQUIRED_DIRECTIVES = [
  "default-src 'self'",
  "script-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'none'",
];

const HOST_FILES = [
  'public/_headers',
  'vercel.json',
  'public/.htaccess',
  'deploy/nginx-security-headers.conf.example',
];

describe('Deployment Security Header Config Consistency (REQ-SEC-01)', () => {
  it.each(HOST_FILES)('%s enforces strict CSP, framing, MIME, referrer, permissions, and HSTS directives', (rel) => {
    const content = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    for (const dir of REQUIRED_DIRECTIVES) {
      expect(content, `${rel} missing ${dir}`).toContain(dir);
    }
    expect(content).not.toContain('unsafe-eval');
    expect(content).not.toContain('unsafe-inline');
    expect(content).toContain("require-trusted-types-for 'script'");
    expect(content).toContain('nosniff');
    expect(content).toContain('DENY');
    expect(content).toContain('strict-origin-when-cross-origin');
    expect(content).toContain('Permissions-Policy');
    expect(content).toContain('Strict-Transport-Security');
    expect(content).toContain('max-age=31536000');
  });

  it('vercel.json parses as valid JSON with immutable /assets/* and no-store /sw.js rules', () => {
    const parsed = JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8')) as {
      headers: Array<{ source: string; headers: Array<{ key: string; value: string }> }>;
    };
    expect(parsed.headers.length).toBeGreaterThanOrEqual(3);
    const swRule = parsed.headers.find((h) => h.source === '/sw.js');
    expect(swRule?.headers.some((x) => x.key === 'Cache-Control' && x.value.includes('no-cache'))).toBe(true);
    const assetRule = parsed.headers.find((h) => h.source.includes('/assets/'));
    expect(assetRule?.headers.some((x) => x.key === 'Cache-Control' && x.value.includes('immutable'))).toBe(true);
  });

  it('vite.config.ts serves local security headers on preview & dev servers without breaking plain HTTP', () => {
    const viteCfg = fs.readFileSync(path.join(ROOT, 'vite.config.ts'), 'utf8');
    for (const dir of REQUIRED_DIRECTIVES) {
      expect(viteCfg).toContain(dir);
    }
    expect(viteCfg).toContain('headers: LOCAL_SECURITY_HEADERS');
    expect(viteCfg).toContain('nosniff');
    expect(viteCfg).toContain('Permissions-Policy');
  });

  it('Nginx repeats security headers inside every location block and Apache excludes sw.js from immutable caching', () => {
    const nginx = fs.readFileSync(path.join(ROOT, 'deploy/nginx-security-headers.conf.example'), 'utf8');
    expect(nginx.match(/add_header Content-Security-Policy "/g)?.length).toBe(3);
    expect(nginx.match(/add_header Strict-Transport-Security "/g)?.length).toBe(3);
    expect(nginx.match(/add_header X-Content-Type-Options "/g)?.length).toBe(3);

    const htaccess = fs.readFileSync(path.join(ROOT, 'public/.htaccess'), 'utf8');
    expect(htaccess).toContain('(?!sw\\.js$)');
    expect(htaccess).toContain('<Files "sw.js">');
  });
});
