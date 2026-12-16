# V2 handoff integration

The V2 overlay is integrated on `design/v2-handoff`. The supplied SVG assets and marker generator are unchanged. The content collections and editorial approvals are preserved. Project verbs remain empty until confirmed.

Run `npm install`, `npm run check` and `npm run build` for the public build. At integration, all 16 projects and the one note are drafts, so the public archive and search contain no entries.

Use `npm run dev` for local project review. To test the subpath build locally, run `AU_PREVIEW=true PUBLIC_AU_PREVIEW=true npm run build -- --outDir dist-preview` and serve that output at `/AUarchive/`. Keep preview output private. It includes draft projects, evidence and testimony placeholders, and provisional tallies. Notes still require publication approval.

The integration fixes reduced-motion handling and marker focus feedback, retains existing editorial copy and credit labels, and limits pending figures and the reconciliation date placeholder to preview. Review content and design before deployment.
