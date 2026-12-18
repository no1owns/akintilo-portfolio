import React,{useId,useMemo,useState,useRef,useEffect} from 'react';
import LinkArrow from './LinkArrow.jsx';
import {LETTER_WORDS,makeLetterPuzzle,scramble,isSolved,rotateRectangle,normalizeAngle} from './letterPuzzle.js';
import './letter-puzzle.css';

// Deterministic, lightweight grain tile. Ink texture stays still as the cutouts rotate.
const inkSpecks=(()=>{
 let seed=1827;
 const random=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
 return Array.from({length:370},()=>{
  const x=(random()*48).toFixed(2),y=(random()*48).toFixed(2),r=(.12+random()*.46).toFixed(2);
  return 'M'+x+' '+y+'m-'+r+' 0a'+r+' '+r+' 0 1 0 '+(2*Number(r)).toFixed(2)+' 0a'+r+' '+r+' 0 1 0 -'+(2*Number(r)).toFixed(2)+' 0';
 }).join(' ');
})();
export default function LetterPuzzle(){
 const uid=useId(),[index,setIndex]=useState(0);
 const puzzle=useMemo(()=>makeLetterPuzzle(LETTER_WORDS[index]),[index]);
 const [angles,setAngles]=useState(()=>scramble(puzzle)),[selected,setSelected]=useState(null);
 const clip=uid+'-clip',grain=uid+'-grain',board=useRef(null);
 const solved=isSolved(puzzle,angles);
 const rotate=i=>{
  if(solved)return;
  setSelected(i);setAngles(prev=>rotateRectangle(prev,i));
 };
 const start=i=>{
  const next=makeLetterPuzzle(LETTER_WORDS[i]);setIndex(i);setAngles(scramble(next));setSelected(null);
  if(board.current)board.current.scrollLeft=0;
 };
 const selectNext=dir=>setSelected(s=>s===null?(dir>0?0:puzzle.rectangles.length-1):(s+dir+puzzle.rectangles.length)%puzzle.rectangles.length);
 // Keep the currently selected cutout visible on narrow screens when using the fallback controls.
 useEffect(()=>{
  if(selected===null||!board.current)return;
  const el=board.current,marker=el.querySelector('[data-cutout="'+selected+'"]');
  if(!marker)return;
  const r=marker.getBoundingClientRect(),b=el.getBoundingClientRect();
  if(r.left<b.left||r.right>b.right)el.scrollLeft+=(r.left+r.right-b.left-b.right)/2;
 },[selected]);
 return <section className="letter-puzzle" aria-labelledby={uid+'-title'}>
  <div className="letter-puzzle-heading"><h2 id={uid+'-title'}>Wordplay.</h2><p>Tap the rectangles to rotate them. Find the word in the black space.</p></div>
  <div className="letter-board-scroll" ref={board}>
   <svg className={'letter-board'+(puzzle.word.length>3?' long-word':'')+(solved?' is-solved':'')} viewBox={'0 0 '+puzzle.width+' '+puzzle.height} style={{'--word-width':puzzle.width+'px'}} role="group" aria-label="Rotating negative-space word puzzle">
    <defs><clipPath id={clip}><rect {...puzzle.field}/></clipPath><pattern id={grain} width="48" height="48" patternUnits="userSpaceOnUse"><path d={inkSpecks} fill="#858585" opacity=".48"/><path d="M2 11l2 .9m26 22 1.3 -.4m8 -19 2 .7M18 43l1 .2" stroke="#b5b5b5" strokeWidth=".21" opacity=".35"/></pattern></defs>
    <rect {...puzzle.field} className="letter-field"/>
    <rect {...puzzle.field} fill={'url(#'+grain+')'} pointerEvents="none" aria-hidden="true"/>
    <g clipPath={'url(#'+clip+')'}>
     {puzzle.rectangles.map((r,i)=><g key={r.id} data-cutout={i} className={'letter-cutout'+(selected===i?' is-selected':'')} role="button" tabIndex={solved?-1:0} aria-label={'Rectangle '+(i+1)+', '+normalizeAngle(angles[i])+' degrees'} aria-disabled={solved} onClick={()=>rotate(i)} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();rotate(i)}}}>
      <rect x={r.x-r.length/2} y={r.y-r.thickness/2} width={r.length} height={r.thickness} style={{transformOrigin:r.x+'px '+r.y+'px',transform:'rotate('+angles[i]+'deg)'}} className="letter-cutout-shape"/>
     </g>)}
     {!solved&&puzzle.rectangles.map((r,i)=><circle key={'pivot-'+i} cx={r.x} cy={r.y} r={selected===i?3:1.8} className="letter-pivot" aria-hidden="true"/>)}
    </g>
   </svg>
  </div>
  <div className="letter-puzzle-actions"><span className="letter-progress">Puzzle {index+1} of {LETTER_WORDS.length}</span><div>
   <button type="button" onClick={()=>start(index)}>Reset</button>
   {solved&&<button type="button" onClick={()=>start((index+1)%LETTER_WORDS.length)}>{index===LETTER_WORDS.length-1?'Play again':'Next word'} <LinkArrow direction="right"/></button>}
  </div></div>
  {!solved&&<div className="letter-select-controls" role="group" aria-label="Select or rotate a rectangle">
   <button type="button" onClick={()=>selectNext(-1)} aria-label="Previous rectangle"><LinkArrow direction="left"/></button>
   <button type="button" onClick={()=>rotate(selected??0)}>{selected===null?'Rotate rectangle':('Rotate '+(selected+1))} ↻</button>
   <button type="button" onClick={()=>selectNext(1)} aria-label="Next rectangle"><LinkArrow direction="right"/></button>
  </div>}
  <p className="letter-status" role="status">{solved?'You found it: '+puzzle.word+'.':''}</p>
 </section>;
}
