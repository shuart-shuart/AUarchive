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

## Volume 03 editorial views

Home, About, Projects, project records and Come say hi use the Editorial layout.
The existing Notes, people archive, Orbit and search routes remain available.
The project index accepts q, year, origin and tag query parameters. It reads the
same visibility-filtered collection as the individual project pages.

Run `npm run dev` to review unpublished records and the design lab locally.
Optional private review material lives in the ignored `.private/` directory.
Keep this directory outside public assets and version control. Its reading.json
contains a prose array of lines and a comics array of objects with alt, caption,
text, width and height. Number the matching JPEGs ZineExtracts_1.jpg,
ZineExtracts_2.jpg and so on in reading order. Cleared archive documentation
takes precedence over review images.

For a private static review only, set AU_PREVIEW, PUBLIC_AU_PREVIEW,
AU_DESIGN_LAB and AU_LOCAL_REVIEW to true and run `npm run build`. Serve the
output under /AUarchive/ on a private host. Do not upload that output to Pages.
A normal production build excludes the private reading material and lab.
Keep the existing approval and rights checks in CONTENT.md for publication.
