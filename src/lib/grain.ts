/**
 * Grain: the moving dots on the logo, big display words, photo placeholders and marker hovers.
 * Everything here is deterministic (seeded) so builds are reproducible. Pure functions, no dependencies.
 *
 * Three seeds (0, 1, 2) are shown in turn, 0.2s each, so the dots seem to move at random.
 * A "hot" word also gives off a plume: dots that thin out as they rise away from the letters.
 */
export const SEEDS = [9, 21, 33] as const;

export function mulberry(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1) >>> 0;
    t = (t ^ ((t + (Math.imul(t ^ (t >>> 7), t | 61) >>> 0)) >>> 0)) >>> 0;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Random round dots on a tile that wraps at its edges (no visible seam). */
export function tileDots(seed: number, size = 64, dmin = 3.4, rMin = 1.0, rMax = 1.5) {
  const r = mulberry(seed);
  const pts: { x: number; y: number; r: number }[] = [];
  const tries = Math.floor((size * size) / 5);
  for (let i = 0; i < tries; i++) {
    const x = r() * size, y = r() * size;
    let ok = true;
    for (const p of pts) {
      const dx = Math.min(Math.abs(x - p.x), size - Math.abs(x - p.x));
      const dy = Math.min(Math.abs(y - p.y), size - Math.abs(y - p.y));
      if (dx * dx + dy * dy < dmin * dmin) { ok = false; break; }
    }
    if (ok) pts.push({ x, y, r: rMin + r() * (rMax - rMin) });
  }
  return pts;
}

interface Layer { blur: number; freq: number; seed: number; k2: number; k4: number; dy?: number; cap?: number; spread?: number }

/** One grain layer: dots appear where blurred letter shape beats noise. dy lifts the blurred shape (the plume). */
function layer(tag: string, l: Layer) {
  const off = l.dy ? `<feOffset in="b${tag}" dy="${l.dy}" result="o${tag}"/>` : '';
  const lifted = l.dy ? `o${tag}` : `b${tag}`;
  // cap < 1 keeps the dots sparse even right beside the letters, so a plume never turns solid
  const capped = l.cap && l.cap < 1
    ? `<feComponentTransfer in="${lifted}" result="c${tag}"><feFuncA type="linear" slope="${l.cap}"/></feComponentTransfer>`
    : '';
  const src = capped ? `c${tag}` : lifted;
  return (
    `<feGaussianBlur in="SourceAlpha" stdDeviation="${l.blur}" result="b${tag}"/>${off}${capped}` +
    `<feTurbulence type="fractalNoise" baseFrequency="${l.freq}" numOctaves="1" seed="${l.seed}" result="n${tag}"/>` +
    `<feColorMatrix in="n${tag}" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0" result="${l.spread ? 'r' : 'a'}${tag}"/>` +
    // spread stretches the noise so the dots thin out gradually with distance instead of stopping at an edge
    (l.spread ? `<feComponentTransfer in="r${tag}" result="a${tag}"><feFuncA type="linear" slope="${l.spread}" intercept="${(0.5 - 0.5 * l.spread).toFixed(2)}"/></feComponentTransfer>` : '') +
    `<feComposite in="${src}" in2="a${tag}" operator="arithmetic" k1="0" k2="${l.k2}" k3="-${l.k2}" k4="${l.k4}" result="d${tag}"/>` +
    `<feColorMatrix in="d${tag}" type="matrix" values="0 0 0 0 0.067 0 0 0 0 0.067 0 0 0 0 0.067 0 0 0 1 0" result="dots${tag}"/>`
  );
}

/**
 * Filter for a display word. scale 1 = about 100-130px type, 0.55 = about 64-72px type.
 * plumeOnly: dots only (no letters), for the logo, whose letters are drawn by another image.
 */
export function hotFilter(id: string, seed: number, scale = 1, plumeOnly = false) {
  const s = scale;
  const layers: [string, Layer][] = [
    ['P2', { blur: 34 * s, dy: -48 * s, freq: 1.1, seed: seed + 29, k2: 9, k4: -0.35, cap: 0.4, spread: 2.6 }],
    ['P1', { blur: 16 * s, dy: -24 * s, freq: 0.5, seed: seed + 21, k2: 9, k4: -0.3, cap: 0.55, spread: 2.6 }],
    ['B', { blur: 10.5 * s, freq: 1.25, seed: seed + 7, k2: 9, k4: 0.35, cap: 0.7 }],
  ];
  if (!plumeOnly) {
    layers.push(['C', { blur: 5 * s, freq: 0.36, seed: seed + 13, k2: 9, k4: 0.5 }]);
    layers.push(['A', { blur: 5 * s, freq: 0.8, seed, k2: 9, k4: 1.5 }]);
  }
  const body = layers.map(([t, l]) => layer(t, { ...l, blur: +l.blur.toFixed(1), dy: l.dy ? +l.dy.toFixed(1) : undefined })).join('');
  const merge = layers.map(([t]) => `<feMergeNode in="dots${t}"/>`).join('') + (plumeOnly ? '' : '<feMergeNode in="SourceGraphic"/>');
  const region = plumeOnly
    ? 'x="-10%" y="-45%" width="120%" height="160%"'
    : 'x="-30%" y="-190%" width="160%" height="320%"';
  return `<filter id="${id}" ${region} color-interpolation-filters="sRGB">${body}<feMerge>${merge}</feMerge></filter>`;
}

/** A centred halo of ink. The solid glyph is rendered separately and never moves. */
export function haloFilter(id: string, scale: number) {
  const fine = layer('Fine', { blur: 4 * scale, freq: .72, seed: 9, k2: 9, k4: .7, cap: .66 });
  const loose = layer('Loose', { blur: 11 * scale, freq: .48, seed: 38, k2: 9, k4: -.32, cap: .49, spread: 2.3 });
  return `<filter id="${id}" x="-25%" y="-50%" width="150%" height="200%" color-interpolation-filters="sRGB">
    ${fine}${loose}<feMerge><feMergeNode in="dotsFine"/><feMergeNode in="dotsLoose"/></feMerge>
  </filter>`;
}
