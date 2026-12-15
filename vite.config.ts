import { defineConfig } from 'vite';

// Local HTTP preview headers mirror deployment configs (public/_headers, vercel.json,
// deploy/nginx-security-headers.conf.example, public/.htaccess).
// HSTS & upgrade-insecure-requests are intentionally omitted on plain HTTP localhost preview
// so local tooling never fails TLS upgrades; HTTPS production configs enforce both.
const LOCAL_SECURITY_HEADERS: Record<string, string> = {
  'Content-Security-Policy':
    "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'",
  'Content-Security-Policy-Report-Only':
    "require-trusted-types-for 'script'; trusted-types 'none'",
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy':
    'accelerometer=(), camera=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), payment=(), usb=(), interest-cohort=()',
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Resource-Policy': 'same-origin',
};

export default defineConfig({
  server: {
    host: '0.0.0.0',
    port: 5173,
    allowedHosts: true,
    strictPort: false,
    headers: LOCAL_SECURITY_HEADERS,
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
    allowedHosts: true,
    strictPort: false,
    headers: LOCAL_SECURITY_HEADERS,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    target: 'es2022',
  },
});
