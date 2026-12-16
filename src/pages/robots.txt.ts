import type { APIRoute } from 'astro';
import { isPreviewBuild } from '../lib/records';

/**
 * Preview build: ask crawlers to stay away. Note that the real protection on the
 * GitHub Pages preview is the noindex meta tag in Base.astro, because crawlers
 * read robots.txt only from the root of a host, not from /AUarchive/.
 * Production build: allow everything and point to the sitemap.
 */
export const GET: APIRoute = ({ site }) => {
  const body = isPreviewBuild
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap-index.xml', site)}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
