// Run with Node 22.12+ using `node --test tests/control.test.mjs`.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {simulate} from '../assets/control.js';

test('The unsaturated PD response follows the continuous damped oscillator', () => {
  // With Kp=9 and Kd + drag = 3, x'' + 3x' + 9x = 9 × target.
  const run = simulate({target:50, kp:9, ki:0, kd:2.1});
  const w = Math.sqrt(9 - 1.5**2);
  assert.equal(run.x.length, 1601);
  for (const [i,x] of run.x.entries()) {
    const t = i / 200;
    const exact = 50 * (1 - Math.exp(-1.5*t) * (Math.cos(w*t) + 1.5/w * Math.sin(w*t)));
    assert.ok(Math.abs(x-exact) < .25, `Difference at ${t}s exceeds 0.25 mm`);
  }
  assert.ok(Math.abs(run.overshoot - 100 * Math.exp(-1.5 * Math.PI / w)) < .25);
});

test('Tuned preset passes both targets and settles after the final excursion', () => {
  for (let target = 30; target <= 110; target += 5) {
    const run = simulate({target, kp:22, ki:.5, kd:7});
    assert.ok(run.overshoot < 5);
    assert.ok(run.settling !== null && run.settling <= 1.5);
    const first = Math.round(run.settling * 200);
    assert.ok(Math.abs(run.x[first-1]-target) > .02 * target);
    assert.ok(run.x.slice(first).every(x=>Math.abs(x-target) <= .02 * target));
    assert.ok(simulate({target,kp:22,ki:.5,kd:1.5}).overshoot > 5);
    assert.ok(simulate({target,kp:22,ki:.5,kd:12}).settling > 1.5);
  }
});

test('Physical stops and angle saturation bound even extreme gain choices', () => {
  for (const kp of [0,20,40]) for (const ki of [0,7,15]) for (const kd of [0,7,15]) {
    const run = simulate({target:110,kp,ki,kd});
    assert.ok(run.x.every(v=>Math.abs(v)<=180));
    assert.ok(run.tilt.every(v=>Math.abs(v)<=Math.PI/18 + 1e-12));
    assert.equal(run.hitStop, run.x.some(v=>Math.abs(v)===180));
  }
  const stop = simulate({target:110,kp:0,ki:15,kd:0});
  assert.equal(stop.hitStop,true);
  assert.equal(stop.settling,null);
});

test('Derivative feedback alone cannot move the stationary ball', () => {
  const run = simulate({target:90,kp:0,ki:0,kd:7});
  assert.ok(run.x.every(x=>x===0));
  assert.equal(run.overshoot,0);
  assert.equal(run.settling,null);
});
