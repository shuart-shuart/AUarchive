// Runs axe-core on every built page at desktop and mobile widths, and checks for
// horizontal overflow and exactly one h1. Run after a build: npm run check:a11y
// Needs a browser once:  npx playwright install --with-deps chromium
// For the preview build: AU_BASE=/AUarchive/ npm run check:a11y
import { createServer } from 'node:http';
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';
import { chromium } from 'playwright';

const dist = 'dist';
const base = (process.env.AU_BASE || '/').replace(/\/?$/, '/');
const axeSource = readFileSync(join('node_modules', 'axe-core', 'axe.min.js'), 'utf8');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.woff': 'font/woff', '.txt': 'text/plain', '.xml': 'application/xml' };

const pages = [];
(function walk(d) {
  for (const n of readdirSync(d)) {
    const p = join(d, n);
    if (statSync(p).isDirectory()) walk(p);
    else if (n === 'index.html') pages.push(p.slice(dist.length).replace(/index\.html$/, '').replace(/\\/g, '/'));
  }
})(dist);

const server = createServer((req, res) => {
  let path = decodeURIComponent((req.url || '/').split('?')[0]);
  if (!path.startsWith(base)) { res.writeHead(404).end(); return; }
  path = path.slice(base.length);
  let file = join(dist, path);
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
  if (!existsSync(file)) { res.writeHead(404).end(); return; }
  res.writeHead(200, { 'Content-Type': types[extname(file)] || 'application/octet-stream' }).end(readFileSync(file));
}).listen(0);
const port = server.address().port;

const browser = await chromium.launch();
const problems = [];
for (const [name, width] of [['desktop', 1280], ['mobile', 390]]) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  for (const path of pages) {
    await page.goto(`http://localhost:${port}${base}${path.replace(/^\//, '')}`);
    await page.addScriptTag({ content: axeSource });
    const r = await page.evaluate(async () => {
      const a = await window.axe.run(document, { resultTypes: ['violations'] });
      return {
        violations: a.violations.map((v) => `${v.id}: ${v.help} (${v.nodes.length})`),
        overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
        h1: document.querySelectorAll('h1').length,
      };
    });
    const where = `${name} ${path || '/'}`;
    r.violations.forEach((v) => problems.push(`${where}: ${v}`));
    if (r.overflow) problems.push(`${where}: horizontal overflow`);
    if (r.h1 !== 1) problems.push(`${where}: ${r.h1} h1 elements`);
  }
  await page.close();
}
await browser.close();
server.close();
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`a11y ok: ${pages.length} pages at 1280 and 390`);
