// Checks that every internal link and asset in the built site exists.
// Run after a build: npm run check:links
// For the preview build (served under /AUarchive/): AU_BASE=/AUarchive/ npm run check:links
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

const dist = 'dist';
const base = (process.env.AU_BASE || '/').replace(/\/?$/, '/');
const htmlFiles = [];
(function walk(d) {
  for (const n of readdirSync(d)) {
    const p = join(d, n);
    statSync(p).isDirectory() ? walk(p) : n.endsWith('.html') && htmlFiles.push(p);
  }
})(dist);

const missing = [];
let checked = 0;
for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  for (const m of html.matchAll(/\s(?:href|src)=["']([^"']+)["']/g)) {
    let url = m[1].split('#')[0].split('?')[0];
    if (!url || /^(https?:|mailto:|tel:|data:|javascript:|\/\/)/.test(url)) continue;
    if (!url.startsWith('/')) continue; // the site uses root-relative links only
    if (!url.startsWith(base)) { missing.push(`${file}: link outside base ${base}: ${m[1]}`); continue; }
    url = url.slice(base.length);
    const target = url === '' || url.endsWith('/') ? join(dist, url, 'index.html') : /\.[a-z0-9]+$/i.test(url) ? join(dist, url) : join(dist, url, 'index.html');
    checked++;
    if (!existsSync(target)) missing.push(`${file}: ${m[1]} -> ${target} not found`);
  }
}
if (missing.length) {
  console.error(missing.join('\n'));
  process.exit(1);
}
console.log(`links ok: ${checked} internal references across ${htmlFiles.length} pages`);
