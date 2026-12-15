import test from 'node:test';
import assert from 'node:assert/strict';
import { layoutRanking } from 'motion-graphics-core';

const row = (id, value) => ({ id, value });

test('empty board', () => {
  assert.deepEqual(layoutRanking([]), {schema:'ranking/v1', order:'desc', max:0, bars:[]});
});
test('ties keep source order and share a competition rank', () => {
  const rows = Object.freeze([row('c',5),row('b',10),row('a',10)]);
  assert.deepEqual(layoutRanking(rows).bars, [
    {id:'b',value:10,rank:1,row:0,ratio:1},
    {id:'a',value:10,rank:1,row:1,ratio:1},
    {id:'c',value:5,rank:3,row:2,ratio:0.5}]);
});
test('ascending order changes rank but not magnitude', () => {
  const { bars } = layoutRanking([row('a',4),row('b',1)], 'asc');
  assert.deepEqual(bars.map(b=>[b.id,b.rank,b.ratio]), [['b',1,0.25],['a',2,1]]);
});
test('all zeros never produce NaN or a fabricated gap', () => {
  assert.ok(layoutRanking([row('a',0),row('b',0)]).bars.every(b=>b.rank===1 && b.ratio===0));
});
test('no rounding before ranking', () => {
  assert.equal(layoutRanking([row('a',1),row('b',1.001)]).bars[0].id, 'b');
});
test('reject missing or ambiguous identifiers', () => {
  assert.throws(()=>layoutRanking([row('a',1),row('a',2)]), /duplicate/);
  for (const bad of [null, {}, new Array(1), [null], [row(' ',2)], [row(' a',4)]]) {
    assert.throws(()=>layoutRanking(bad), TypeError);
  }
});
test('reject invalid metric and order', () => {
  for (const v of [NaN,-1,Infinity,undefined,null,'5']) assert.throws(()=>layoutRanking([row('a',v)]), RangeError);
  assert.throws(()=>layoutRanking([], 'up'), RangeError);
});
