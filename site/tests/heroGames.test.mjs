import test from 'node:test';
import assert from 'node:assert/strict';
import {FLOW_LEVELS,flowPoints,flowPoint,flowStop,FORM_LEVELS,PIECES,fits} from '../src/heroGames.js';
test('each flow puzzle starts blocked and has a verified unobstructed solution',()=>{
 for(const l of FLOW_LEVELS){
  assert.ok(flowStop(l,[150,150])<1);
  assert.equal(flowStop(l,l.ready),1);
  const p=flowPoints(l,l.ready);
  assert.deepEqual(flowPoint(p,0),p[0]);
  const e=flowPoint(p,1);assert.ok(Math.abs(e[0]-455)<.001&&Math.abs(e[1]-l.outlet)<.001);
 }
});
test('each form composition uses each piece once and requires matching orientation',()=>{
 for(const slots of FORM_LEVELS){
  assert.equal(new Set(slots.map(s=>s.piece)).size,PIECES.length);
  for(const s of slots){assert.ok(fits(s,s.piece,s.turn));assert.ok(fits(s,s.piece,s.turn+4));assert.equal(fits(s,s.piece,s.turn+1),false);assert.equal(fits(s,(s.piece+1)%PIECES.length,s.turn),false);}
 }
});
