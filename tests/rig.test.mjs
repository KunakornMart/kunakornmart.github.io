import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pathExamples, pose, teachPath, decodePath } from '../assets/robot.js';

test('Each arm exercise has its own editable copy and the samples reset cleanly', () => {
  const first = pathExamples();
  const original = pathExamples();
  const [custom, sweep, lift] = first;
  assert.deepEqual(custom.poses, []);
  custom.poses.push([3, 55, 54]);
  sweep.poses[0][0] = 28;
  lift.poses.pop();
  assert.notDeepEqual(first, original);
  assert.deepEqual(pathExamples(), original);
});

test('Every sample has a valid link, visits all four keyframes and clears the stock', () => {
  for (const {poses} of pathExamples().slice(1)) {
    assert.equal(poses.length, 4);
    const hash = '#robot-lab?path=' + poses.map(p => p.join(',')).join('~');
    assert.deepEqual(decodePath(hash), poses);
    const path = teachPath(poses);
    assert.deepEqual(path.times.map(path.at), poses);
    for (let t = 0; t <= path.duration; t += 10) {
      const { tool, part, grip } = pose(path.at(t));
      assert.equal(grip, 0);
      assert.ok(tool[2] - .072 > part[2] + .12);
    }
  }
});

test('Lift swings at a constant height and lowers after the turn', () => {
  const path = teachPath(pathExamples().find(p => p.name === 'Lift').poses);
  const z = t => pose(path.at(t)).tool[2];
  const [start, raised, moved, end] = path.times;
  assert.ok(z(raised) > z(start) + 1);
  for (let t = raised; t <= moved; t += 12) assert.equal(z(t), z(raised));
  assert.equal(z(start), z(end));
});
