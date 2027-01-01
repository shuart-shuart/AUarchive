import { mulberry } from './grain';

/**
 * Grain drawings behind the nine short-story covers, in a 1000 x 560 field.
 * Each one traces a single idea from its project: the same device the longer
 * project pages already use (a ring, a path, a dividing line).
 */
type Point = [number, number];
const { PI, sin, cos, floor } = Math;
const along = (points: Point[]) => (t: number): Point => {
  const s = Math.min(t, 0.9999) * (points.length - 1);
  const i = floor(s);
  const [a, b] = [points[i], points[i + 1]];
  return [a[0] + (b[0] - a[0]) * (s - i), a[1] + (b[1] - a[1]) * (s - i)];
};
const paths: Record<string, (t: number) => Point> = {
  // The staircase between two floors.
  dream: along([[330, 540], [330, 440], [460, 440], [460, 340], [590, 340], [590, 240], [720, 240], [720, 140], [850, 140], [850, 40]]),
  // The stream through Kreta Ayer Square.
  stream: (t) => [40 + 920 * t, 290 + 130 * sin(t * PI * 2.6)],
  // A shop window.
  counter: along([[420, 50], [950, 50], [950, 510], [420, 510], [420, 50]]),
  // Departing and arriving.
  board: (t) => (t < 0.5 ? [380 + 1100 * t, 500 - 880 * t] : [380 + 1100 * (t - 0.5), 60 + 880 * (t - 0.5)]),
  // A climb up the facade.
  climb: (t) => [700 + 70 * sin(t * PI * 5), 560 * t],
  // Three dinner tables.
  school: (t) => {
    const i = floor(t * 3);
    const a = t * 3 * 2 * PI;
    return [500 + i * 190 + 84 * cos(a), 200 + (i % 2) * 190 + 84 * sin(a)];
  },
  // A doorway.
  door: along([[520, 560], [520, 50], [900, 50], [900, 560]]),
  // Rings from a transmitter.
  screen: (t) => {
    const r = 75 + 75 * floor(t * 3);
    return [690 + r * 1.25 * cos(t * 6 * PI), 270 + r * sin(t * 6 * PI)];
  },
  // The river walk from Empress Place to Marina Bay.
  trail: (t) => [380 + 580 * t, 90 + 380 * t + 75 * sin(t * PI * 3)],
};

export function coverGrain(form: string, seed: number): string[] {
  const rand = mulberry(seed);
  const at = paths[form];
  return Array.from({ length: 2 }, () =>
    Array.from({ length: 1000 }, () => {
      const [x, y] = at(rand());
      const off = () => (rand() - 0.5) * rand() ** 2 * 110;
      return `M${(x + off()).toFixed(1)} ${(y + off()).toFixed(1)}h.1`;
    }).join(''),
  );
}
