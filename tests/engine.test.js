import test from 'node:test';
import assert from 'node:assert/strict';
import { LEVELS } from '../src/levels.js';
import { reflect, traceBeam, solutionFor, isSolved } from '../src/engine.js';

test('mirror reflection maps all four directions correctly', () => {
  assert.deepEqual([0, 1, 2, 3].map(d => reflect(d, '/')), [3, 2, 1, 0]);
  assert.deepEqual([0, 1, 2, 3].map(d => reflect(d, '\\')), [1, 0, 3, 2]);
});

test('every designed solution reaches its target', () => {
  for (const level of LEVELS) {
    const result = traceBeam(level, solutionFor(level));
    assert.equal(result.hitTarget, true, `Level ${level.id} did not solve`);
    assert.equal(isSolved(level, solutionFor(level)), true);
  }
});

test('initial orientation is not already solved for any level', () => {
  for (const level of LEVELS) {
    assert.equal(traceBeam(level).hitTarget, false, `Level ${level.id} starts solved`);
  }
});

test('beam terminates safely when it exits the board', () => {
  const simple = { size: 3, source: { x: 0, y: 0, dir: 3 }, target: { x: 2, y: 2 }, mirrors: [] };
  const result = traceBeam(simple);
  assert.equal(result.hitTarget, false);
  assert.equal(result.loop, false);
});

test('the expanded journey contains eight standard and eight advanced puzzles', () => {
  assert.equal(LEVELS.length, 16);
  assert.equal(LEVELS.filter(level => level.size === 7).length, 8);
  assert.ok(LEVELS.slice(8).every(level => level.mirrors.length >= 6));
});
