import { readFileSync } from 'node:fs';
import { stories } from '../../lib/stories';

export function getStaticPaths() {
  return Object.values(stories).flatMap(s =>
    [s.lead, ...s.chapters.flatMap(c => c.photos)].map(({ file }) => {
      if (!/^[a-z0-9-]+\.webp$/.test(file)) throw new Error('Invalid story filename');
      return { params: { name: file.slice(0, -5) }, props: { file } };
    })
  );
}

export function GET({ props }: { props: { file: string } }) {
  const bytes = readFileSync('approved/stories/' + props.file);
  return new Response(new Uint8Array(bytes), { headers: { 'Content-Type': 'image/webp' } });
}
