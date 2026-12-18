// Original negative-space lettering puzzles. All cutouts rotate around fixed centers.
const WIDTH=108, HEIGHT=120, GAP=16, PAD=12;
// Values are [center x, center y, long side, short side, solved angle].
const CUTS={
 H:[[54,2,92,42,90],[54,118,92,42,90]],
 I:[[20,60,72,40,90],[88,60,72,40,90]],
 E:[[72,36,96,24,0],[72,84,96,24,0]],
 L:[[66,40,112,84,90]],
 O:[[54,60,72,60,90]]
};
export const LETTER_WORDS=['HI','HELLO'];
export const normalizeAngle=angle=>((angle%180)+180)%180;
export const rotateAngle=angle=>normalizeAngle(angle+45);
export function makeLetterPuzzle(word){
 const width=word.length*WIDTH+(word.length-1)*GAP;
 const rectangles=[];
 const add=(x,y,length,thickness,target)=>rectangles.push({id:rectangles.length,x:x+PAD,y:y+PAD,length,thickness,target});
 for(const [i,letter] of [...word].entries()){
  const origin=i*(WIDTH+GAP);
  if(!CUTS[letter])throw new Error('Unsupported puzzle letter: '+letter);
  for(const [x,y,l,t,a] of CUTS[letter])add(origin+x,y,l,t,a);
  if(i<word.length-1){add(origin+WIDTH+GAP/2,25,70,GAP,90);add(origin+WIDTH+GAP/2,90,70,GAP,90);}
 }
 return {word,width:width+PAD*2,height:HEIGHT+PAD*2,field:{x:PAD,y:PAD,width,height:HEIGHT},rectangles};
}
export function scramble(puzzle){
 return puzzle.rectangles.map((r,i)=>normalizeAngle(r.target+[45,90,135][i%3]));
}
export function isSolved(puzzle,angles){
 return angles.length===puzzle.rectangles.length&&puzzle.rectangles.every((r,i)=>normalizeAngle(angles[i])===r.target);
}
export function rotateRectangle(angles,index){
 return angles.map((a,i)=>i===index?a+45:a);
}
