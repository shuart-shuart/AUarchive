# AUarchive
Website and working archive for another unit / 拙研坊

## Checks and CI
Run `npm ci` once, then `npm run verify`. See CONTENT.md for publishing rules (drafts, verified credits, origin, markers) and the full list of checks. Commit `package-lock.json`; CI installs with `npm ci`.

## Grain and the homepage grid

- `src/lib/grain.ts` builds the grain: seeded dots and the SVG filters. `src/components/GrainDefs.astro` puts them in every page once.
- A display word is real text with the class `hot` (see `index.astro`). The filter draws grain and a rising plume around it; nothing is baked into an image.
- The logo's plume is `public/logo/lockup-text-ink.svg` (letters only) under the baked grain layers. Reversed tone has no plume yet.
- Photo placeholders get irregular round dots from `src/pages/grain/dots-[n].svg.ts`. Real photographs replace them; do not apply grain to artwork documentation.
- Three seeds show in turn (0.6s loop). Reduced motion shows one still seed. Layout lives in `src/styles/home.css`.
