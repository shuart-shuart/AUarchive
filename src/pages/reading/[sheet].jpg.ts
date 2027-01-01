import { editionDirectory } from '../../lib/editions';
import { readFileSync } from 'node:fs';
import { reading } from '../../lib/reading';
import type { APIRoute } from 'astro';
export function getStaticPaths() {
  return (reading()?.comics ?? []).map((_, i) => ({
    params: { sheet: String(i + 1) },
  }));
}
export const GET: APIRoute = ({ params }) => {
  const sheet = Number(params.sheet);
  if (!reading()?.comics[sheet - 1]) return new Response(null, { status: 404 });
  return new Response(
    new Uint8Array(readFileSync(editionDirectory + '/ZineExtracts_' + sheet + '.jpg')),
    { headers: { 'Content-Type': 'image/jpeg' } },
  );
};
