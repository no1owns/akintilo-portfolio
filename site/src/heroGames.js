// Original, deterministic hero game models. Coordinates use a 480 x 300 field.
export const FLOW_LEVELS = [
  {barriers:[[92,150,27],[390,150,30]], outlet:150, ready:[226,34]},
  {barriers:[[112,110,31],[252,162,35],[386,205,26]], outlet:230, ready:[186,34]},
  {barriers:[[92,190,27],[247,140,34],[390,105,28]], outlet:75, ready:[106,42]}
];
export function flowPoints(level, guides) {
  return [[25,150],[160,guides[0]],[320,guides[1]],[455,level.outlet]];
}
export function flowPoint(points, t) {
  const lens=points.slice(1).map((p,i)=>Math.hypot(p[0]-points[i][0],p[1]-points[i][1]));
  let distance=Math.max(0,Math.min(1,t))*lens.reduce((s,l)=>s+l,0);
  for(let i=0;i<lens.length;i++){
    if(distance<=lens[i]||i===lens.length-1){
      const u=distance/lens[i];return points[i].map((v,j)=>v+(points[i+1][j]-v)*u);
    }distance-=lens[i];
  }
  return points.at(-1);
}
export function flowStop(level, guides) {
  const points=flowPoints(level,guides);
  for(let i=0;i<=300;i++){
    const [x,y]=flowPoint(points,i/300);
    if(level.barriers.some(([bx,by,r])=>Math.hypot(x-bx,y-by)<r+5))return i/300;
  }
  return 1;
}
export const PIECES=[
  {name:'Arc',color:'#B7C5B5',path:'M-43 43 V-43 A86 86 0 0 1 43 43 Z'},
  {name:'Wedge',color:'#C8BBD0',path:'M-43 -43 H43 L-43 43 Z'},
  {name:'Step',color:'#D4BFA2',path:'M-43 -43 H4 V-4 H43 V43 H-43 Z'},
  {name:'Cut corner',color:'#E5DFD1',path:'M-43 -43 H12 L43 -12 V43 H-43 Z'}
];
export const FORM_LEVELS=[
  [{piece:0,turn:1},{piece:2,turn:0},{piece:3,turn:2},{piece:1,turn:3}],
  [{piece:3,turn:3},{piece:0,turn:2},{piece:1,turn:0},{piece:2,turn:1}],
  [{piece:2,turn:2},{piece:1,turn:1},{piece:0,turn:3},{piece:3,turn:0}]
];
export function fits(slot,piece,turn){return slot.piece===piece&&slot.turn===((turn%4)+4)%4;}
