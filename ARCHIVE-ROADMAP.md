# Public cultural archive — proposed requirements

The studio site and public archive should share structured records. The archive serves participants, researchers and future audiences, not only prospective clients. Preserve existing project slugs and content during migration.

## Proposed record types
- Projects: stable ID, original and translated titles, dates, locations, context, producing roles, outcomes, source references, record revision date.
- People and organisations: stable IDs, preferred names and languages, public links, role-specific relationships to projects; no implied studio affiliation.
- Works and events: titles, creators, dates, project links, documentation and rights.
- Resources: media, catalogues, interviews, audio, external URLs, authors, dates, language, coverage type, access status and provenance.
- Documentation: original storage reference (private), approved public derivative, caption, credit, alt text, rights and publication status.

## Editorial and preservation requirements
Separate public records from private working materials; the repository is public, so unpublished sensitive records must remain outside it. Preserve original-language names, distinguish unknown from absent, support corrections and credit requests, retain stable URLs and redirects, cite sources, record last verification dates, and export public metadata in portable JSON/CSV. Never infer ownership or affiliation from participation. Keep originals in controlled storage and publish only cleared derivatives. Consider accessible transcripts and bilingual metadata where available.

## Implementation order
1. Verify current preview deployment and test existing routes, mobile layouts, search and accessibility.
2. Audit current Astro collections and map three pilot projects to proposed record types without inventing data.
3. Design relationships, validation, public archive navigation, search and export; test against pilot records.
4. Evaluate Git-backed editorial interfaces and a private staging workflow before selecting a CMS.
5. Integrate approved images and media research; migrate remaining projects after founder content audit.

This is a proposed architecture, not an implemented schema or CMS. No production deployment, new public personal data, or publication approval is implied.