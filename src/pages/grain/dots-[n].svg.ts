/** Photo-placeholder dot tiles: three seeds of irregular round dots, wrapped so the tile repeats without a seam. */
import type { APIRoute, GetStaticPaths } from 'astro';
import { SEEDS, tileDots } from '../../lib/grain';

export const getStaticPaths: GetStaticPaths = () => [0, 1, 2].map((n) => ({ params: { n: String(n) } }));

export const GET: APIRoute = ({ params }) => {
  const n = Number(params.n);
  const size = 240;
  const dots = tileDots(SEEDS[n] * 7 + 1, size, 7.4, 1.3, 2.5);
  const body = dots.map((d) => `<circle cx="${d.x.toFixed(1)}" cy="${d.y.toFixed(1)}" r="${d.r.toFixed(2)}"/>`).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><g fill="#111111">${body}</g></svg>`;
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml' } });
};
