// Run together with the cycle tests using node --test tests/*.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pose, sample } from '../assets/robot.js';

const base = [1.2, -.48, .96];
const diff = (a, b) => a.map((v, i) => v - b[i]);
const degrees = (a, b) => Math.atan2(a, b) * 180 / Math.PI;
const elevation = ([x, y, z]) => degrees(z, Math.hypot(x, y));
const close = (actual, expected) => {
  assert.ok(Math.abs(actual - expected) < 1e-10, `${actual} ≠ ${expected}`);
};

test('All 15,264 slider poses preserve link lengths, requested angles and jaw clearance', () => {
  for (let spin = -4; spin <= 48; spin++) {
    for (let lift = 48; lift <= 65; lift++) {
      for (let bend = 52; bend <= 67; bend++) {
        const { axis, elbow, wrist, tool, part } = pose([spin, lift, bend]);
        const upper = diff(elbow, base);
        const lower = diff(wrist, elbow);
        close(Math.hypot(...upper), 1.58);
        close(Math.hypot(...lower), 1.72);
        close(Math.hypot(...axis), 1);
        close(axis[2], 0);
        close(degrees(axis[0], axis[1]), spin);
        close(degrees(upper[1], -upper[0]), spin);
        close(degrees(lower[1], -lower[0]), spin);
        close(elevation(upper), lift);
        close(elevation(upper) - elevation(lower), bend);
        close(tool[0], wrist[0]);
        close(tool[1], wrist[1]);
        close(wrist[2] - tool[2], .78);
        // Compare the bottom of each finger with the top of the stock.
        assert.ok(tool[2] - .072 > part[2] + .12);
      }
    }
  }
});

test('Joint limits clamp independently and invalid angles fall back to home', () => {
  assert.deepEqual(pose(), pose([3, 55, 54]));
  assert.deepEqual(pose([-99, 90, -18]), pose([-4, 65, 52]));
  assert.deepEqual(pose([99, -90, 100]), pose([48, 48, 67]));
  assert.deepEqual(pose([NaN, 59, Infinity]), pose([3, 59, 54]));
  assert.deepEqual(pose([24]), pose([24, 55, 54]));
});

test('Free pose leaves the bar on the belt and cannot change the pickup cycle', () => {
  const transfer = sample(54, false);
  const miss = sample(100, true);
  for (const angles of [[3, 55, 54], [0, 48, 67], [48, 65, 52]]) {
    const s = pose(Object.freeze(angles));
    assert.equal(s.manual, true);
    assert.equal(s.stopped, false);
    assert.equal(s.grip, 0);
    assert.deepEqual(s.bits, [false, false, false]);
    assert.deepEqual(s.part, [-1.43, -.34, .57]);
    s.part[2] = 100;
    s.bits[1] = true;
  }
  assert.deepEqual(sample(54, false), transfer);
  assert.deepEqual(sample(100, true), miss);
});
