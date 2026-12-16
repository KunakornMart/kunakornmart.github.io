// Run alongside the free-pose and cycle checks with node --test tests/*.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pose, teachPath, decodePath } from '../assets/robot.js';

const points = [[-4, 48, 67], [48, 65, 52], [6, 48, 54], [30, 63, 60], [3, 55, 54]];
const length = (a, b) => Math.hypot(...a.map((x, i) => x - b[i]));

test('A path captures two to five independent, bounded poses', () => {
  for (const list of [[], [[]], [...points, []]]) {
    assert.throws(() => teachPath(list), RangeError);
  }
  const input = [[-90, NaN, Infinity], [55, 90, -10]];
  const path = teachPath(input);
  input[0][0] = 30;
  assert.deepEqual(path.at(-1000), [-4, 55, 54]);
  assert.deepEqual(path.at(NaN), [-4, 55, 54]);
  assert.deepEqual(path.at(path.duration + 15), [48, 65, 52]);
});

test('Recorded and replayed waypoints agree with the tool trace in both directions', () => {
  const path = teachPath(points);
  assert.equal(path.times[0], 0);
  assert.equal(path.times.at(-1), path.duration);
  for (const i of [0, 1, 2, 3, 4, 3, 2, 1, 0]) {
    const t = path.times[i];
    assert.deepEqual(path.at(t), points[i]);
    assert.deepEqual(path.trace[12 * i], pose(points[i]).tool);
    // One millisecond either side of a waypoint, every joint is nearly at rest.
    for (const dt of [-1, 1]) assert.ok(length(path.at(t + dt), points[i]) < 1e-5);
  }
});

test('No overshoot, stretching or loss of jaw clearance between poses', () => {
  const path = teachPath(points);
  for (let i = 1; i < points.length; i++) {
    const start = path.times[i - 1], end = path.times[i];
    assert.ok(end > start);
    const a = points[i - 1], b = points[i];
    assert.deepEqual(path.at((start + end) / 2), a.map((v, k) => (v + b[k]) / 2));
    let previous = a;
    for (let t = start; t <= end; t += 5) {
      const angles = path.at(t);
      angles.forEach((v, k) => {
        assert.ok((v - previous[k]) * (b[k] - v) >= 0);
      });
      const { elbow, wrist, tool, part } = pose(angles);
      assert.ok(Math.abs(length([1.2, -.48, .96], elbow) - 1.58) < 1e-10);
      assert.ok(Math.abs(length(elbow, wrist) - 1.72) < 1e-10);
      assert.ok(tool[2] - .072 > part[2] + .12);
      previous = angles;
    }
  }
});

test('Link playback only accepts distinct consecutive poses within all three joint limits', () => {
  const prefix='#robot-lab?path=', first='-4,48,67', second='48,65,52';
  assert.deepEqual(decodePath(prefix+first+'~'+second),points.slice(0,2));
  assert.deepEqual(decodePath(prefix+points.map(p=>p.join(',')).join('~')),points);
  for(const value of [first, first+'~'+first, first+'~'+second+'~', '3,55,54~48,66,67',
    '0,55,54~-5,48,67', first+'~47,60,68', first+'~3.2,59,51', first+'~NaN,55,55',
    [first,second,first,second,first,second].join('~')]){
    assert.equal(decodePath(prefix+value),null);
  }
});
