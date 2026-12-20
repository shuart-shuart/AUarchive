# Editorial register

Working drafts, not publication approvals.

## Project archive
- 16 seeded entries with draft descriptions and credited roles.
- Verify project dates, credits, organisations, outcomes and origin against source records.
- Distinguish founder's prior experience from studio commissions.
- No collaborator profile or implied studio affiliation without opt-in.

## Photography
- on paper: documentation, programmes, onsite work; retain folder-specific credits.
- Artist's Proof: quick select, installation and public engagement; retain photographer credits.
- The Forest Institute: installation, BTS and programmes; verify rights and credits.
- Keep originals in Drive. Only approved derivatives in public Git.

## Studio copy
- About and Work Together: editorial drafts.
- Commission / Convene / Translate / Steward: provisional copy implemented; awaiting founder wording.
- Notes: seven proposed editorial directions in NOTES-EDITORIAL.md; no invented articles or attributed quotations.

## Tallies
- 100+ artists: founder-confirmed, qualify as practice history.
- SGD 1.2M+ mobilised: provisional; verify non-overlap and shared fundraising attribution.
- Project value stewarded and collaborator count: awaiting reconciliation.
- No unsupported audience figures.

## Release gate
- Verify image permissions, credits, copy, mobile rendering, font loading, links and build.
- Preview branch is public; do not commit confidential material.

## Publishing rules added after the independent review
- **Drafts:** a project is public only when `published: true`. The preview build shows drafts, so it is marked `noindex`, has no sitemap, and `robots.txt` disallows crawling. This is a request to search engines, not access control: if drafts are sensitive, make the preview private in the repository's Pages settings or stop deploying the preview.
- **Credits:** names under `collaborators` and `partners` are hidden everywhere on the public site until a project has `creditsVerified: true`. Set it only after the credits are checked against source records and with the people and organisations named. In `npm run dev` unverified names show, labelled as editing view. Names written into a project's body text are not hidden by this setting.
- **Origin:** a published project must say `origin: studio` or `origin: prior-experience`. The site labels every project with it.
- **Markers:** a relation (Convene, Translate, Steward) is drawn only when `verbs` has a confirmed verb. With no verb, the square and circle stand apart with a gap, and the key on the Projects page says that means "not yet assigned".
- **About:** the founder has supplied and cleared her English profile, Chinese name, personal website and self-portrait for the public About page. The square WebP is credited to Hong Shu-ying; monochrome presentation is CSS-only. The supplied WebP has no EXIF/XMP location metadata.
- **Projects / Archive:** the founder has approved publication of the smoothed Chinese archive statement, alongside the existing English statement. The two statements appear once, woven through a short photo essay; the Chinese text is independent editorial copy, not a translation.
- **Archive gallery:** publication clearance is limited to the selected self-authored photographs: the dingdongbeep! truck exterior and the two on paper entrance views confirmed by the founder. All three are gallery-only documentation, credited, metadata-stripped responsive derivatives in their natural colour and aspect ratio. No identifiable people or individual third-party artworks are the subject. Other project photographs remain unapproved.

## Checks
- `npm run verify` runs type check, marker tests, content check, build and link check.
- `npm run check:a11y` runs axe on every built page at 1280 and 390 widths (needs `npx playwright install --with-deps chromium` once).
- For the preview build add `AU_PREVIEW=true PUBLIC_AU_PREVIEW=true` to the build and `AU_BASE=/AUarchive/` to the link and a11y checks.

## Practice vocabulary (three verbs)

- **Convene**: bring people, ideas and resources together to create shared ground.
- **Translate**: work across languages, contexts and ways of working, without losing the nuance.
- **Steward**: initiate, commission and carry artistic ideas into the world, caring for the conditions that sustain them.

Commission used to be a fourth verb. Where a project carried it, the verb is now Steward, and the list as first assigned is kept in `verbsBefore` in the project's front matter (reference only, never shown). To undo the merge, copy `verbsBefore` back into `verbs` and restore `commission` in `src/content.config.ts` and `src/lib/marker.ts`.
