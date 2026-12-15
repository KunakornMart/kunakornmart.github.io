// Local deterministic simulations. No DOM or network required.
import test from 'node:test';
import assert from 'node:assert/strict';
import { investigate, retrieve } from '../assets/intelligence.js';

test('Payment investigation counts distinct credits and keeps ID conflicts open',()=>{
  const duplicate=investigate(0),two=investigate(1),wrong=investigate(2);
  assert.deepEqual(duplicate.ids,['B81']);
  assert.equal(duplicate.linked,true);
  assert.deepEqual(two.ids,['B81','B82']);
  assert.equal(two.linked,false);
  assert.deepEqual(wrong.ids,['B81']);
  assert.equal(wrong.linked,false);
  assert.match(wrong.steps[2][2],/B18/);
  for(const r of [duplicate,two,wrong]){
    assert.equal(r.steps.length,5);
    assert.equal(r.steps.at(-1)[0],'Human review');
    assert.ok(r.steps.every(step=>step.length===5&&step.every(s=>s.trim())));
  }
});

test('Local retrieval distinguishes historian sampling from display refresh',()=>{
  for(const [query,id,seconds] of [
    ['How often does P-07 log pressure?','03',15],
    ['P07 logging interval','03',15],
    ['P-07 log interval?','03',15],
    ['P-07 refresh rate?','08',60],
    ['How often does the P-07 dashboard refresh?','08',60],
    ['P 07 screen update','08',60],
    ['T-09 temperature logging','17',10],
    ['P-07 last calibration','12',undefined]
  ]){
    const {answer,ranked,terms}=retrieve(query);
    assert.equal(answer.id,id);
    assert.equal(answer.seconds,seconds);
    assert.equal(ranked[0].hits,terms.length);
    assert.ok(terms.every(t=>answer.words.includes(t)));
    assert.ok(ranked.every((r,i)=>!i||r.hits<=ranked[i-1].hits));
  }
});

test('Removing the source changes the answer to an abstention even with a partial match',()=>{
  const q='How often does P-07 log pressure?';
  const omitted=retrieve(q,true);
  assert.equal(omitted.answer,null);
  assert.equal(omitted.ranked.length,3);
  assert.equal(omitted.ranked[0].id,'08');
  assert.equal(retrieve(q).answer.id,'03');
});

test('Unknown facts, empty queries, ambiguous topics and conflicting sensor IDs abstain',()=>{
  for(const q of ['P-07 price?', 'How much does P-07 cost?', 'P-07', 'T-09','logging', '', '!?', 'P-07 T-09', 'T-09 pressure', 'P-07 <svg/onload=x>', 'ราคา P07']){
    assert.equal(retrieve(q).answer,null,q);
  }
  assert.equal(retrieve('P07 logging log').terms.length,2);
});
