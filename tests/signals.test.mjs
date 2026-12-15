// Run with Node 22.12+ using `node --test tests/signals.test.mjs`.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { telemetry, grade, route } from '../assets/signals.js';

test('A paused connection preserves its last reading, including across the threshold', () => {
  const live = telemetry(0, 74, true);
  assert.deepEqual(live, {reported:74, high:false, stale:false});
  const missed = telemetry(live.reported, 75, false);
  assert.deepEqual(missed, {reported:74, high:true, stale:true});
  assert.equal(telemetry(missed.reported, 74, false).stale, true);
  assert.deepEqual(telemetry(missed.reported, 98, true), {reported:98, high:true, stale:false});
  assert.deepEqual(telemetry(98, 0, false), {reported:98, high:false, stale:true});
});

test('Glare competes with real parcels as the light changes', () => {
  for (const dim of [false,true]) {
    for (let cutoff=25; cutoff<=98; cutoff++) {
      const {hits, misses, falseHits, rows} = grade(cutoff, dim);
      assert.equal(hits+misses, 3);
      assert.equal(hits+falseHits, rows.filter(r=>r.kept).length);
      assert.equal(misses+falseHits===0, !dim && cutoff>=42 && cutoff<=58);
    }
  }
  assert.deepEqual(grade(58, false).rows.filter(r=>r.kept).map(r=>r.id), ['A','B','C']);
  assert.deepEqual(grade(58, true).rows.filter(r=>r.kept).map(r=>r.id), ['A','D']);
});

test('Only valid and unique messages update a time window', () => {
  for (const byArrival of [false,true]) {
    assert.deepEqual(route(0, byArrival).bins, [2,2]);
    assert.deepEqual(route(1, byArrival).bins, [2,1]);
    assert.equal(route(1, byArrival).lane, 'duplicate');
    assert.deepEqual(route(2, byArrival).bins, byArrival ? [2,2] : [3,1]);
    assert.deepEqual(route(3, byArrival).bins, [2,1]);
    assert.equal(route(3, byArrival).lane, 'invalid');
  }
});
