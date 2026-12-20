import test from 'node:test';
import assert from 'node:assert/strict';
import { SEEDS, tileDots, hotFilter, haloFilter } from '../src/lib/grain.ts';

test('tile dots are deterministic and wrap without overlap at the seam', () => {
  const a = tileDots(SEEDS[0], 64, 3.4);
  const b = tileDots(SEEDS[0], 64, 3.4);
  assert.deepEqual(a, b);
  assert.ok(a.length > 100);
  for (let i = 0; i < a.length; i++) for (let j = i + 1; j < a.length; j++) {
    const dx = Math.min(Math.abs(a[i].x - a[j].x), 64 - Math.abs(a[i].x - a[j].x));
    const dy = Math.min(Math.abs(a[i].y - a[j].y), 64 - Math.abs(a[i].y - a[j].y));
    assert.ok(dx * dx + dy * dy >= 3.4 * 3.4 - 1e-9);
  }
});

test('the three seeds give different dots', () => {
  assert.notDeepEqual(tileDots(SEEDS[0]), tileDots(SEEDS[1]));
});

test('display-word filter keeps the letters; plume-only filter does not', () => {
  assert.match(hotFilter('x', 9), /SourceGraphic/);
  assert.doesNotMatch(hotFilter('x', 9, 1, true), /SourceGraphic/);
});

test('halo grain surrounds the glyph without lifting or moving the solid lettering', () => {
  const halo = haloFilter('halo', 1);
  assert.match(halo, /SourceAlpha/);
  assert.doesNotMatch(halo, /feOffset|SourceGraphic/);
});
