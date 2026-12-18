// Original, deterministic hero game models. Coordinates use a 480 x 300 field.
export const FLOW_LEVELS = [
  {barriers:[[92,150,27],[390,150,30]], outlet:150, ready:[242,34]},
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
      const u=distance/lens[i], easing=u*u*(3-2*u);return [points[i][0]+(points[i+1][0]-points[i][0])*u,points[i][1]+(points[i+1][1]-points[i][1])*easing];
    }distance-=lens[i];
  }
  return points.at(-1);
}
// The visible cubic guide and the particle/collision evaluation share the same curve.
export function flowPath(points) {
  return points.reduce((d,[x,y],i)=>{
    if(i===0)return 'M '+x+' '+y;
    const [px,py]=points[i-1],dx=(x-px)/3;
    return d+' C '+(px+dx)+' '+py+' '+(x-dx)+' '+y+' '+x+' '+y;
  },'');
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
  {name:'Arc',color:'#B7C5B5',path:'M-43 5 C-43 -38 -12 -48 12 -38 C35 -29 46 -8 43 30 C15 17 -17 19 -43 39 Z'},
  {name:'Wedge',color:'#C8BBD0',path:'M-43 36 L-35 -40 Q7 -24 43 16 Q10 43 -43 36 Z'},
  {name:'Step',color:'#D4BFA2',path:'M-43 -37 Q-8 -49 11 -23 L8 -5 Q35 -5 43 16 Q40 42 13 43 L-43 27 Z'},
  {name:'Cut corner',color:'#E5DFD1',path:'M-43 -3 Q-41 -33 -17 -43 L24 -34 Q47 -15 41 11 Q30 39 3 43 Q-32 31 -43 -3 Z'}
];
export const FORM_LEVELS=[
  [{piece:0,turn:1},{piece:2,turn:0},{piece:3,turn:2},{piece:1,turn:3}],
  [{piece:3,turn:3},{piece:0,turn:2},{piece:1,turn:0},{piece:2,turn:1}],
  [{piece:2,turn:2},{piece:1,turn:1},{piece:0,turn:3},{piece:3,turn:0}]
];
export function fits(slot,piece,turn){return slot.piece===piece&&slot.turn===((turn%4)+4)%4;}
