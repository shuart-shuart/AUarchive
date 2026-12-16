// Run: npm test   (Node 22+, no extra dependencies)
import test from 'node:test';
import assert from 'node:assert/strict';
import { buildShapes, markerGeometry, rng, type Verb } from '../src/lib/marker.ts';

const slugs = Array.from({ length: 200 }, (_, i) => `project-${i}`);
const round = (n: number) => Number(n.toFixed(2));

test('the same slug and verbs always draw the same marker', () => {
  for (const s of slugs) {
    assert.deepEqual(buildShapes(s, ['commission', 'convene']), buildShapes(s, ['commission', 'convene']));
  }
});

test('a known marker has not drifted (snapshot)', () => {
  const shapes = buildShapes('on-paper', ['commission', 'convene']).map((s) => ({ t: s.t, x: round(s.x), y: round(s.y), e: round(s.e) }));
  assert.deepEqual(shapes, [
    { t: 'c', x: 0, y: 0, e: 31.8 },
    { t: 's', x: -10.57, y: 0, e: 14.87 },
    { t: 'c', x: 6.33, y: 5.73, e: 13.01 },
  ]);
  assert.equal(markerGeometry('on-paper', ['commission', 'convene']).transform, 'translate(60.0 42.0) scale(1.189) translate(0.0 0.0)');
});

test('no verb yet: a square and a circle stand apart, with a gap and no relation', () => {
  for (const s of slugs) {
    const shapes = buildShapes(s, []);
    assert.equal(shapes.length, 2);
    assert.notEqual(shapes[0].t, shapes[1].t);
    const [A, B] = shapes;
    assert.ok(Math.abs(B.x - A.x) > A.e + B.e, `${s}: the shapes must not touch or overlap`);
  }
  const g = markerGeometry('anything', []);
  assert.equal(g.paths.length, 2);
});

test('different slugs give different markers', () => {
  const seen = new Set(slugs.map((s) => JSON.stringify(buildShapes(s, ['convene']))));
  assert.ok(seen.size > 150, `only ${seen.size} distinct markers in 200`);
});

test('rng is stable and in [0, 1)', () => {
  const a = rng('x'), b = rng('x');
  for (let i = 0; i < 50; i++) {
    const v = a();
    assert.equal(v, b());
    assert.ok(v >= 0 && v < 1);
  }
});

test('commission: the smaller shape sits inside the larger one', () => {
  for (const s of slugs) {
    const [A, B] = buildShapes(s, ['commission']);
    assert.notEqual(A.t, B.t);
    assert.ok(Math.abs(B.x - A.x) + B.e <= A.e + 0.01 && Math.abs(B.y - A.y) + B.e <= A.e + 0.01, s);
  }
});

test('convene: the two shapes overlap', () => {
  for (const s of slugs) {
    const [A, B] = buildShapes(s, ['convene']);
    assert.ok(Math.hypot(B.x - A.x, B.y - A.y) < A.e + B.e, s);
  }
});

test('translate: the two shapes touch along one axis and do not overlap', () => {
  for (const s of slugs) {
    const [A, B] = buildShapes(s, ['translate']);
    const reach = A.e + B.e;
    const touchesX = Math.abs(Math.abs(B.x - A.x) - reach) < 0.01;
    const touchesY = Math.abs(Math.abs(B.y - A.y) - reach) < 0.01;
    assert.ok(touchesX || touchesY, s);
  }
});

test('steward: one shape holds two or three smaller ones', () => {
  for (const s of slugs) {
    const shapes = buildShapes(s, ['steward']);
    assert.ok(shapes.length === 3 || shapes.length === 4, `${s}: ${shapes.length}`);
    assert.ok(shapes.slice(1).every((c) => c.e < shapes[0].e));
  }
});

test('two verbs chain: three or more shapes, and every marker fits its box', () => {
  const pairs: Verb[][] = [['commission', 'convene'], ['convene', 'translate'], ['steward', 'commission']];
  for (const s of slugs.slice(0, 40)) for (const verbs of pairs) {
    const g = markerGeometry(s, verbs, 120, 84);
    assert.ok(g.paths.length >= 3);
    const k = Number(/scale\(([\d.]+)\)/.exec(g.transform)?.[1]);
    assert.ok(k > 0 && k <= 3);
  }
});
