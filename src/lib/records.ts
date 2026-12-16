/**
 * One place that decides what is public.
 *
 * Before this file, the draft gate (`published || DEV || PUBLIC_AU_PREVIEW`)
 * was copied into seven places. Change the rule here and it changes everywhere.
 *
 * - `showDrafts`: true in `npm run dev` and in the preview build only.
 * - `isPublic`: a record is public when it is published, or when drafts are shown.
 * - `creditsVisible`: names are shown only when a project's credits have been
 *   verified (`creditsVerified: true`), or in `npm run dev` for editors.
 *   The preview build never shows unverified names.
 */
import { getCollection } from 'astro:content';

export const showDrafts: boolean =
  import.meta.env.DEV || import.meta.env.PUBLIC_AU_PREVIEW === 'true';

export const isEditing: boolean = import.meta.env.DEV;

/** True only in the public preview build. That build must never be indexed. */
export const isPreviewBuild: boolean =
  import.meta.env.PUBLIC_AU_PREVIEW === 'true';

export const isPublic = (data: { published: boolean }): boolean =>
  data.published || showDrafts;

export const creditsVisible = (data: { creditsVerified: boolean }): boolean =>
  data.creditsVerified || isEditing;

export async function getPublicProjects() {
  return getCollection('projects', ({ data }) => isPublic(data));
}

/** Formats a year range with a true en dash and no spaces: 2024–2025. */
export function formatYears(start: number, end?: number): string {
  return end && end !== start ? `${start}–${end}` : String(start);
}

export const originLabel = {
  studio: 'Studio',
  'prior-experience': 'Earlier experience',
  unverified: 'Origin to verify',
} as const;

/** Prefixes the site base path (needed on the GitHub Pages preview). Leaves full URLs alone. */
export function withBase(path: string): string {
  if (/^(https?:)?\/\//.test(path)) return path;
  return import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + path.replace(/^\//, '');
}
