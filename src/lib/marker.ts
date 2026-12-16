/**
 * Project markers: a small square-and-circle drawing for each project.
 *
 * - The relation between the shapes comes from the project's `verbs`
 *   (commission, convene, translate, steward). Nothing else decides it.
 * - Sizes, side and stagger come from a seed made of the project slug,
 *   so the same slug and verbs always draw the same marker.
 * - Never feed figures, funding, headcount or anything provisional in here.
 *
 * Pure functions, no dependencies. Port of the design mockup generator.
 */
export type Verb = 'commission' | 'convene' | 'translate' | 'steward';
type Kind = 's' | 'c'; // square | circle
export interface Shape { t: Kind; x: number; y: number; e: number } // e = half side or radius

/** 32-bit string hash + mulberry32-style generator, deterministic across runtimes. */
export function rng(slug: string): () => number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < slug.length; i++) {
    h = Math.imul(h ^ slug.charCodeAt(i), 16777619) >>> 0;
  }
  return () => {
    h = (h + 0x6d2b79f5) >>> 0;
    let t = h;
    t = Math.imul(t ^ (t >>> 15), t | 1) >>> 0;
    t = (t ^ ((t + (Math.imul(t ^ (t >>> 7), t | 61) >>> 0)) >>> 0)) >>> 0;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const opp = (t: Kind): Kind => (t === 's' ? 'c' : 's');
const mk = (t: Kind, x: number, y: number, e: number): Shape => ({ t, x, y, e });

/** Shapes placed relative to A for one verb. */
function place(rel: Verb, A: Shape, r: () => number): Shape[] {
  const bt = opp(A.t), ea = A.e;
  if (rel === 'commission') {
    // grows out of: small shape sits inside, tangent to one inner side
    const eb = ea * (0.38 + 0.1 * r());
    const d = ea - eb * (A.t === 'c' && bt === 's' ? 1.414 : 1);
    let ang = r() * 2 * Math.PI;
    ang = Math.round(ang / (Math.PI / 4)) * (Math.PI / 4);
    return [mk(bt, A.x + d * Math.cos(ang) * 0.98, A.y + d * Math.sin(ang) * 0.98, eb)];
  }
  if (rel === 'convene') {
    // overlap; the overlap stays empty in the flat state
    const eb = ea * (0.8 + 0.25 * r());
    const d = (ea + eb) * 0.64;
    const ang = (r() - 0.5) * 0.9 + (r() < 0.5 ? 0 : Math.PI);
    return [mk(bt, A.x + d * Math.cos(ang), A.y + d * Math.sin(ang), eb)];
  }
  if (rel === 'translate') {
    // touch at one point; neither enters the other
    const eb = ea * (0.55 + 0.4 * r());
    const p = (r() - 0.5) * ea;
    const side = r() < 0.5 ? 1 : -1;
    if (r() < 0.7) return [mk(bt, A.x + side * (ea + eb), A.y + p, eb)];
    return [mk(bt, A.x + p, A.y + side * (ea + eb), eb)];
  }
  // steward: one shape holds two or three smaller ones
  const n = 2 + (r() < 0.5 ? 1 : 0);
  const ec = ea * (0.25 + 0.04 * r());
  const k = ea * 0.45;
  const pts: [number, number][] = n === 2
    ? [[-k, k * 0.2], [k * 0.7, -k * 0.55]]
    : [[-k, k * 0.45], [k * 0.15, -k * 0.7], [k * 0.85, k * 0.5]];
  const t0: Kind = r() < 0.5 ? bt : A.t;
  return pts.map(([px, py], i) => mk(i % 2 === 0 ? t0 : opp(t0), A.x + px, A.y + py, ec));
}

/**
 * Build the shapes for a project.
 * No verb assigned yet = a square and a circle standing apart, with a gap between
 * them. That is a state, not a relation: the key on the Projects page says so.
 * Once a verb is confirmed, the shapes take that relation instead.
 */
export function buildShapes(slug: string, verbs: Verb[] = []): Shape[] {
  const r = rng(slug);
  const t0: Kind = r() < 0.5 ? 's' : 'c';
  const A = mk(t0, 0, 0, 30 + 4 * r());
  if (verbs.length === 0) {
    const eb = A.e * (0.8 + 0.2 * r());
    return [A, mk(opp(t0), (A.e + eb) * 1.25, (r() - 0.5) * A.e * 0.8, eb)]; // apart: a gap, no relation claimed
  }
  const shapes = [A];
  let cur = A;
  for (const v of verbs) {
    const added = place(v, cur, r);
    shapes.push(...added);
    cur = added[0];
  }
  return shapes;
}

function pathD(s: Shape): string {
  const { x, y, e } = s, f = (n: number) => n.toFixed(1);
  if (s.t === 's') return `M${f(x - e)} ${f(y - e)}h${f(2 * e)}v${f(2 * e)}h${f(-2 * e)}Z`;
  return `M${f(x - e)} ${f(y)}a${f(e)} ${f(e)} 0 1 0 ${f(2 * e)} 0a${f(e)} ${f(e)} 0 1 0 ${f(-2 * e)} 0Z`;
}

export interface MarkerGeometry {
  width: number; height: number;
  /** transform for the group that fits the shapes inside the box */
  transform: string;
  /** one path per shape, for hairline drawing */
  paths: string[];
  /** a single path of all shapes, for flat drawing with fill-rule: evenodd (overlaps and nested shapes stay empty) */
  flat: string;
}

export function markerGeometry(slug: string, verbs: Verb[] = [], width = 120, height = 84, maxScale = 3): MarkerGeometry {
  const S = buildShapes(slug, verbs);
  if (S.length === 0) return { width, height, transform: '', paths: [], flat: '' };
  const xs = S.flatMap(s => [s.x - s.e, s.x + s.e]), ys = S.flatMap(s => [s.y - s.e, s.y + s.e]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const k = Math.min((0.9 * width) / (x1 - x0), (0.9 * height) / (y1 - y0), maxScale);
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  return {
    width, height,
    transform: `translate(${(width / 2).toFixed(1)} ${(height / 2).toFixed(1)}) scale(${k.toFixed(3)}) translate(${(-cx).toFixed(1)} ${(-cy).toFixed(1)})`,
    paths: S.map(pathD),
    flat: S.map(pathD).join(''),
  };
}
