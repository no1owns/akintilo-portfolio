import test from 'node:test';
import assert from 'node:assert/strict';
import {LETTER_WORDS,makeLetterPuzzle,rotateAngle,normalizeAngle,scramble,isSolved,rotateRectangle} from '../src/letterPuzzle.js';
test('all puzzles start scrambled and can be solved by rotating each anchored rectangle',()=>{
 for(const word of LETTER_WORDS){
  const puzzle=makeLetterPuzzle(word);
  let angles=scramble(puzzle);
  assert.equal(isSolved(puzzle,angles),false);
  for(const [i,r] of puzzle.rectangles.entries()){
   const initial=angles.slice();
   let attempts=0;
   while(normalizeAngle(angles[i])!==r.target&&attempts++<4)angles=rotateRectangle(angles,i);
   assert.equal(normalizeAngle(angles[i]),r.target);
   for(let j=0;j<angles.length;j++)if(j!==i)assert.equal(angles[j],initial[j]);
  }
  assert.ok(isSolved(puzzle,angles));
 }
});
test('four 45 degree rotations return to the same rectangular orientation',()=>{
 for(const initial of [0,45,90,135]){let a=initial;for(let i=0;i<4;i++)a=rotateAngle(a);assert.equal(a,initial);}
});
