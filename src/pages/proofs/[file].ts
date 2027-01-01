import { editionDirectory } from '../../lib/editions';
import { readFileSync } from 'node:fs';
import { proofs, widths } from '../../lib/editions';
import type { APIRoute } from 'astro';
export function getStaticPaths() {
  return Object.keys(proofs()?.images ?? {}).flatMap((id) =>
    widths.map((width) => ({ params: { file: id + '-' + width + '.webp' } })),
  );
}
export const GET: APIRoute = ({ params }) => {
  const match = /^(I[0-9]+)-(\d+)\.webp$/.exec(params.file ?? '');
  if (
    !match ||
    !widths.includes(Number(match[2])) ||
    !proofs()?.images[match[1]]
  )
    return new Response(null, { status: 404 });
  return new Response(new Uint8Array(readFileSync(editionDirectory + '/' + match[0])), {
    headers: { 'Content-Type': 'image/webp' },
  });
};
