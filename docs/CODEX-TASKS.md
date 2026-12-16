# Build tasks, in order

Work on a branch. Run `npm run check` and `npm run build` after each task. Report placeholders honestly. Do not deploy.

1. **Tokens and fonts.** Replace `src/styles/tokens.css` with the one in this pack. Remove the old accent and the plotted-grid variables. Load these fonts only: `@fontsource/atkinson-hyperlegible` (400, 700), `@fontsource/dm-mono` (400), `@fontsource-variable/fraunces` (italic), `@fontsource/noto-sans-sc`, `@fontsource/noto-serif-sc`. Remove IBM Plex Mono and Newsreader. Delete `another-unit-design.css` and rebuild global styles from tokens.
2. **Logo.** Copy `public/logo/*` and `public/favicon.svg`. Add `Logo.astro` and `logo.css`. Header uses `<Logo variant="header" />` (linked to home). The homepage hero uses `<Logo variant="hero" />`. Acceptance: grain animates; with reduced motion it is still; the header is solid; no layout shift (width and height set).
3. **Project markers.** Add `src/lib/marker.ts`, `ProjectMarker.astro`, `marker.css`. Add the `verbs` field to the projects schema (default empty). Use `<ProjectMarker slug={entry.id} verbs={entry.data.verbs} />` on the Projects index rows (120x70) and large at the top of each project page. Print the verbs as text next to the marker. Acceptance: same slug and verbs give the same drawing; a project without verbs shows a square and circle standing apart; hover and focus darken the line.
4. **Homepage.** Match `reference/HomeF.png` (desktop) and `reference/HomeFM.png` (mobile): header, hero lockup, studio line and Work Together link, three plates (placeholders), Practice with the four verbs, Selected projects, testimony slot, Tallies with their status labels, Notes, Work Together, footer with Orbit, Contact, Search. Orbit stays in the footer. All copy not in the brief is a `[PLACEHOLDER]`.
5. **Plates.** Placeholder blocks render as a faint striped box with `[PHOTO: …]` and a `FIG. 0N · [CAPTION]` line. Real images need alt text (the schema already enforces it).
6. **Remaining pages.** Projects index, project detail, About, Work Together, Notes, Orbit (footer-linked), Search. Same grammar: 1px rules, mono labels, plain reading text, no cards.
7. **Quality.** Sitemap, metadata, Open Graph image from the logo, alt text, keyboard focus, contrast check, Lighthouse on mobile. Report results truthfully.
8. **Do not** add dark mode, a spot colour, Lottie or any extra animation until asked.

Content rules
- Verbs and years are data the producer sets per project. Leave them empty or bracketed if unknown. Do not infer them.
- Tallies must show their status (`provisional`, `to be reconciled`, `to be verified`) and a `[DATE]` last-reconciled line until confirmed.
