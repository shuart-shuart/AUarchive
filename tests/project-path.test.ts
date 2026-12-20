import test from 'node:test';
import assert from 'node:assert/strict';
import { projectRoutes, projectPath } from '../src/lib/project-path.ts';

test('canonical project paths retain case and work below a preview base', () => {
  assert.equal(projectPath('on-paper'), 'projects/onpaper/');
  assert.equal(projectPath('forest-institute'), 'projects/TFI/');
  assert.equal(projectPath('dingdongbeep'), 'projects/dingdongbeep/');
  assert.equal(projectPath('artists-proof'), 'projects/AP60/');
  assert.equal(projectPath('bptb'), 'projects/bptb/');
});

test('generate old links only where the URL changed', () => {
  assert.deepEqual(projectRoutes('on-paper'), ['onpaper', 'on-paper']);
  assert.deepEqual(projectRoutes('artists-proof'), ['AP60', 'artists-proof']);
  assert.deepEqual(projectRoutes('forest-institute'), ['TFI', 'forest-institute']);
  assert.deepEqual(projectRoutes('dingdongbeep'), ['dingdongbeep']);
});
