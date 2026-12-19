// Post-build: add the audit's 301 map, 410s for hack URLs and security headers
// to the Vercel Build Output config, ahead of Astro's own routes.
// Source of truth: seo/vercel-redirects.json (from the audit's url-map.csv).
import { readFileSync, writeFileSync } from 'node:fs';

const CONFIG = '.vercel/output/config.json';
const config = JSON.parse(readFileSync(CONFIG, 'utf8'));
const { redirects } = JSON.parse(readFileSync('seo/vercel-redirects.json', 'utf8'));

// Convert a path-to-regexp style source (with \( \) escapes and %20) into a
// Vercel route regex that matches with or without the trailing slash.
const toSrc = (source) => {
  let s = source.replace(/\\\(/g, '(').replace(/\\\)/g, ')');
  s = decodeURIComponent(s);
  const trail = s.endsWith('/');
  if (trail) s = s.slice(0, -1);
  const esc = s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/ /g, '(?: |%20)');
  return `^${esc}/?$`;
};

const redirectRoutes = redirects.map((r) => ({
  src: toSrc(r.source),
  headers: { Location: r.destination },
  status: r.permanent ? 301 : 302,
}));

const goneRoutes = [
  { src: '^/index\\.php$', has: [{ type: 'query', key: 'w' }], status: 410 },
  { src: '^/doc2\\.php$', status: 410 },
  { src: '^/xmlrpc\\.php$', status: 410 },
  { src: '^/wp-json(?:/.*)?$', status: 410 },
];

const headerRoute = {
  src: '/(.*)',
  headers: {
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'X-Frame-Options': 'SAMEORIGIN',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  },
  continue: true,
};

const seen = new Set();
for (const r of redirectRoutes) {
  if (seen.has(r.src)) throw new Error(`Duplicate redirect: ${r.src}`);
  seen.add(r.src);
}

config.routes = [headerRoute, ...goneRoutes, ...redirectRoutes, ...(config.routes ?? [])];
writeFileSync(CONFIG, JSON.stringify(config, null, 2));
console.log(`inject-routes: ${redirectRoutes.length} redirects, ${goneRoutes.length} x 410, headers`);
