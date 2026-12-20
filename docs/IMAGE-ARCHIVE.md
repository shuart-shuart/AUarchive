# Image archive and comic presentation — working specification
Source: producer's On Paper image and comic reference, 16 December 2026. This is a specification, not publication approval.

## Confirmed direction
Three image classes: artwork (true colour, natural proportions, no shape cropping or filters); evidence (process and studio documentation; treatment undecided); drawn (comics and drawings, unaltered artwork, white background visually blends into page, Drawn by credit).
On Paper page order: marker/title, comic, formal blurb, credits, evidence, related projects. Retain artist-level cover, ARTWORK and DETAILS groupings in archive data.
Each image has stable ID, figure label, caption, credit, alt, rights status, approval, project relationship, optional artist/work relationship, display order, original aspect ratio and derivative paths. Optional annotations: at most two, normalized coordinates. Keep private original references outside public Git.
Comics: two A4 landscape PNG masters, 300 dpi, on-paper-comic-01.png and on-paper-comic-02.png. Desktop full page; mobile ordered panel crops, four and approximately six respectively, coordinates to be supplied from scans. One-sentence alt per page, no separate transcript requested; formal blurb must convey essential narrative. Preserve dimension labels. No stippling or redrawing.
Responsive photographic derivatives: AVIF/WebP at 400, 800, 1600 widths where source permits; reserve aspect ratio; lazy load below lead; strip GPS metadata; publish only cleared assets with nonempty credit and alt. Keep masters unchanged.
## Unresolved
Evidence stipple, corner registration marks, project origin, Chinese comics, hand-drawn relation marks. Do not implement as confirmed defaults. Comic names and chronology require producer verification. Existing project start year and role are provisional records; verbs remain empty.
## Technical sequencing
Add backward-compatible image metadata validation, then render approved image records, then test mobile panel display with actual scans. Do not fabricate panel coordinates, captions, credits, artist permissions or images. No private originals in public repository.

## Projects / Archive photo essay
The photo essay is curated through the `documentation` collection. Set `gallerySelected: true`, a unique `galleryOrder`, `approved: true` and `rights: cleared` for one image per project. Keep `galleryOnly: true` for images meant solely for the essay. To retire a photograph from the essay without removing its documentation record or cleared derivatives, set `gallerySelected: false`. The first six selected records are displayed in increasing order. Never commit the private masters or their source links. The public-facing project index is independent of these selections.
