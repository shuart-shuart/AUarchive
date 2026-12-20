// Content checks that the Astro schemas cannot do: references between collections,
// files that must exist, and rules for what may be published.
// Run: npm run check:content
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, basename } from 'node:path';
import { parse } from 'yaml';

const errors = [];
const warnings = [];
const err = (m) => errors.push(m);

function load(dir) {
  const full = join('src/content', dir);
  if (!existsSync(full)) return [];
  const out = [];
  const walk = (d) => {
    for (const name of readdirSync(d)) {
      const p = join(d, name);
      if (statSync(p).isDirectory()) walk(p);
      else if (name.endsWith('.md')) {
        const text = readFileSync(p, 'utf8');
        const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
        if (!m) continue; // README and similar notes without front matter
        out.push({ file: p, id: basename(p, '.md'), data: parse(m[1]) ?? {} });
      }
    }
  };
  walk(full);
  return out;
}

const projects = load('projects');
const documentation = load('documentation');
const plates = load('plates');
const ids = new Set(projects.map((p) => p.id));
const kebab = /^[a-z0-9]+(-[a-z0-9]+)*$/;

for (const p of projects) {
  if (!kebab.test(p.id)) err(`${p.file}: project file name must be lowercase kebab-case (it becomes the URL)`);
  if (p.data.published && (p.data.origin ?? 'unverified') === 'unverified')
    err(`${p.file}: published project needs origin: studio or prior-experience`);
  if (p.data.published && (p.data.collaborators?.length || p.data.partners?.length) && !p.data.creditsVerified)
    warnings.push(`${p.file}: published, but credits are not verified, so the names stay hidden`);
  if (p.data.yearEnd && p.data.yearEnd < p.data.yearStart) err(`${p.file}: yearEnd is before yearStart`);
}

const selectedProjects = new Set();
const selectedOrders = new Set();
for (const d of documentation) {
  if (!ids.has(d.data.project)) err(`${d.file}: project "${d.data.project}" does not exist`);
  if (d.data.gallerySelected) {
    if (!d.data.approved || d.data.rights !== 'cleared' || !Number.isInteger(d.data.galleryOrder) || d.data.galleryOrder < 1) err(`${d.file}: selected gallery image must be cleared, approved and ordered`);
    if (selectedProjects.has(d.data.project)) err(`${d.file}: select only one gallery image per project`);
    if (selectedOrders.has(d.data.galleryOrder)) err(`${d.file}: duplicate gallery order`);
    selectedProjects.add(d.data.project);
    selectedOrders.add(d.data.galleryOrder);
  }
  if (d.data.approved) {
    const files = [d.data.image, ...(d.data.derivatives ?? []).map((v) => v.src)];
    for (const f of files) if (!existsSync(join('public', f.replace(/^\/+/, '')))) err(`${d.file}: file not found in public/: ${f}`);
  }
}

for (const p of plates) {
  if (p.data.relatedProject && !ids.has(p.data.relatedProject)) err(`${p.file}: relatedProject "${p.data.relatedProject}" does not exist`);
}

for (const w of warnings) console.warn('warning: ' + w);
if (errors.length) {
  for (const e of errors) console.error('error: ' + e);
  process.exit(1);
}
console.log(`content ok: ${projects.length} projects, ${documentation.length} documentation records, ${plates.length} plates`);
