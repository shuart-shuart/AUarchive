import type { APIRoute, GetStaticPaths } from 'astro';
import sharp from 'sharp';

// Two deposits per form, shared by the hero and every character study.
export const getStaticPaths: GetStaticPaths = () =>
  ['square', 'circle'].flatMap((shape) =>
    [0, 1].map((layer) => ({
      params: { field: shape + '-' + layer },
      props: { round: shape === 'circle', layer },
    })),
  );

export const GET: APIRoute = async ({ props }) => {
  const { round, layer } = props;
  const width = 640;
  const pixels = Buffer.alloc(width * width, 255);
  let seed = 7201 + layer * 83 + Number(round);
  const random = () => (seed = Math.imul(seed, 16807) >>> 0) / 4294967296;
  for (let i = 0; i < 52000; i++) {
    const x = random(),
      y = random();
    const radius = Math.hypot(x - 0.5, y - 0.5);
    if (round && radius > 0.49) continue;
    // Dense at the foot, streaked towards the open edge.
    const band =
      0.78 +
      0.16 * Math.sin(37 * y + 11 * x) +
      0.06 * Math.cos(84 * y + 23 * x);
    const pool = round
      ? y * y * (1 - x * 0.75)
      : (1 - x) ** 2 * (0.28 + 0.86 * y);
    const density = pool * band + (round && radius > 0.485 ? y * 0.36 : 0);
    if (random() > density * 1.45) continue;
    const drift = layer ? random() ** 5 * (1 - density) * 45 : 0;
    const u = x * 536 + 52 + drift,
      v = y * 536 + 52 - drift * 0.28;
    const opacity = 0.16 + random() * 0.62;
    const size = 0.6 + random() ** 3 * 2.2;
    const length = Math.round(size * (1 + random() * 0.85));
    for (let dx = 0; dx < length; dx++) {
      for (let dy = 0; dy < Math.round(size); dy++) {
        const index =
          Math.floor(v + dy - 0.28 * dx) * width + Math.floor(u + dx);
        pixels[index] -= (pixels[index] - 17) * opacity;
      }
    }
  }
  // Ink on transparent: the grey level becomes opacity, so no browser has a white box to hide.
  const rgba = Buffer.alloc(width * width * 4);
  for (let i = 0; i < width * width; i++) {
    rgba[i * 4] = rgba[i * 4 + 1] = rgba[i * 4 + 2] = 17;
    rgba[i * 4 + 3] = Math.round(((255 - pixels[i]) * 255) / (255 - 17));
  }
  const image = await sharp(rgba, {
    raw: { width, height: width, channels: 4 },
  })
    .webp({ quality: 82, alphaQuality: 100 })
    .toBuffer();
  return new Response(new Uint8Array(image), {
    headers: { 'Content-Type': 'image/webp' },
  });
};
