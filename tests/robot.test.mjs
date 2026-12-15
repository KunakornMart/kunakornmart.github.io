// Run with Node 22.12+ using `node --test tests/robot.test.mjs`.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sample } from '../assets/robot.js';

const base = [1.2, -.48, .96];
const distance = (a, b) => Math.hypot(...a.map((v,i) => v - b[i]));

test('The arm reaches every pose without stretching either link', () => {
  for (const missed of [false, true]) {
    for (let i = 0; i <= 10000; i++) {
      const { elbow, wrist, part, tool, held } = sample(i / 100, missed);
      assert.ok(Math.abs(distance(base, elbow) - 1.58) < 1e-10);
      assert.ok(Math.abs(distance(elbow, wrist) - 1.72) < 1e-10);
      if (held) assert.deepEqual(part, tool);
    }
  }
});

test('Close request, grip feedback and placement have independent edges', () => {
  for (const [time, expected] of [
    [21.99, '000'], [22, '100'], [29.99, '100'], [30, '110'],
    [76.99, '110'], [77, '111'], [78, '011'], [81, '001'], [100, '001']
  ]) {
    const state = sample(time, false);
    assert.equal(state.bits.map(Number).join(''), expected, String(time));
    assert.equal(state.held, state.bits[1]);
  }
  assert.deepEqual(sample(100, false).part, [-.36, 1.13, .57]);
});

test('A missed bar passes the jaws and cannot be lifted by dragging the timeline', () => {
  const stop = sample(32, true);
  assert.equal(stop.stopped, true);
  assert.equal(stop.held, false);
  assert.deepEqual(stop.bits, [true, false, false]);
  assert.deepEqual(sample(100, true), stop);
  assert.ok(stop.part[1] < stop.tool[1]);
  assert.equal(stop.part[2], .57);
  assert.equal(sample(31.99, true).stopped, false);
  assert.equal(sample(32, false).stopped, false);
});

test('Timeline bounds and reversible seeking', () => {
  const transfer = sample(54, false);
  assert.deepEqual(sample(-1, false), sample(0, false));
  assert.deepEqual(sample(101, false), sample(100, false));
  assert.deepEqual(sample(54, false), transfer);
});
