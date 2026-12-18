import React,{useEffect,useMemo,useRef,useState} from 'react';
import {FLOW_LEVELS,flowPoints,flowPoint,flowPath,flowStop,PIECES,FORM_LEVELS,fits} from './heroGames.js';
import './hero-games.css';

// Animate only when visible. Ambient movement is brief; play is user initiated and pausable.
function usePhase(ref,playing,paused){
 const [phase,setPhase]=useState(0);
 useEffect(()=>{
  const node=ref.current;if(!node)return;
  const mq=window.matchMedia('(prefers-reduced-motion: reduce)');
  let active=false,frame=0,last=0,elapsed=0;
  const stop=()=>{cancelAnimationFrame(frame);frame=0;last=0;};
  const draw=(now)=>{
   frame=0;if(!active||paused||mq.matches||document.hidden)return;
   if(last)elapsed+=Math.min(80,now-last);last=now;
   setPhase(elapsed/2700);
   if(playing||elapsed<3900)frame=requestAnimationFrame(draw);
  };
  const update=()=>{stop();if(active&&!paused&&!mq.matches&&!document.hidden&&(playing||elapsed<3900))frame=requestAnimationFrame(draw);};
  const observer=typeof IntersectionObserver==='function'?new IntersectionObserver(([entry])=>{active=entry.isIntersecting;update();}):null;
  if(observer)observer.observe(node);else{active=true;update();}
  mq.addEventListener('change',update);document.addEventListener('visibilitychange',update);
  return()=>{stop();observer?.disconnect();mq.removeEventListener('change',update);document.removeEventListener('visibilitychange',update);};
 },[ref,playing,paused]);
 return phase;
}
function GameHeader({name,playing,onPlay,onReset,done,onNext,level,onPause,paused}){
 return <div className="microgame-top"><span className="microgame-name">{name}</span><div className="microgame-actions">{playing?<>{onPause&&<button type="button" onClick={onPause}>{paused?'Resume':'Pause'}</button>}<button type="button" onClick={onReset}>Reset</button>{done&&<button type="button" onClick={onNext}>Next puzzle</button>}</>:<button type="button" onClick={onPlay}>Play <span aria-hidden="true">↗</span></button>}</div></div>;
}
export function FlowGame(){
 const root=useRef(null),svg=useRef(null),drag=useRef(null);
 const [playing,setPlaying]=useState(false),[paused,setPaused]=useState(false),[index,setIndex]=useState(0),[guides,setGuides]=useState([150,150]);
 const level=FLOW_LEVELS[index],current=playing?guides:level.ready;
 const phase=usePhase(root,playing,paused),points=useMemo(()=>flowPoints(level,current),[level,current]),limit=useMemo(()=>flowStop(level,current),[level,current]),done=playing&&limit===1;
 const reset=()=>{setGuides([150,150]);setPaused(false);};
 const update=(i,y)=>setGuides(g=>g.map((v,j)=>i===j?Math.max(34,Math.min(266,Math.round(y))):v));
 const move=e=>{if(drag.current===null)return;const r=svg.current.getBoundingClientRect();if(r.height)update(drag.current,(e.clientY-r.top)*300/r.height);};
 const path=flowPath(points);
 const particleCount=132;
 return <section className="microgame flow-game" ref={root} aria-label="Flow interactive artwork and puzzle">
  <GameHeader name="Flow" playing={playing} onPlay={()=>{reset();setPlaying(true)}} onReset={reset} done={done} onNext={()=>{setIndex(i=>(i+1)%FLOW_LEVELS.length);reset()}} onPause={()=>setPaused(v=>!v)} paused={paused}/>
  <div className="microgame-field">
   <svg ref={svg} viewBox="0 0 480 300" className="flow-field" role="img" aria-label="A stream of particles between two adjustable guides, circular obstacles and an outlet" onPointerMove={move} onPointerUp={()=>{drag.current=null}} onPointerCancel={()=>{drag.current=null}}>
    <path d={path} fill="none" stroke="#B7C5B5" strokeWidth="14" opacity=".035" strokeLinecap="round"/>
    <path d={path} fill="none" stroke="#b7c5b5" strokeDasharray={playing?"2 7":undefined} opacity={playing?".28":".13"} strokeLinecap="round"/>
    {level.barriers.map(([x,y,r],i)=><g key={i}><circle cx={x} cy={y} r={r+5} fill="none" stroke="#9b9080" opacity={playing?".35":".14"} strokeDasharray="2 5"/><circle cx={x} cy={y} r={r} fill="#1d1d19" stroke="#615f54" strokeWidth=".8"/><circle cx={x-3} cy={y-3} r={r*.72} fill="none" stroke="#a3a096" opacity=".13"/></g>)}
    <circle cx="25" cy="150" r="11" fill="none" stroke="#e5dfd1"/><circle cx="25" cy="150" r="4" fill="#e5dfd1"/>
    <circle cx="455" cy={level.outlet} r="15" fill="none" stroke={limit===1?'#b7c5b5':'#817a6c'} strokeWidth="2"/><circle cx="455" cy={level.outlet} r="8" fill={limit===1?'#b7c5b5':'none'} stroke="#b7c5b5" opacity=".45"/>
    {Array.from({length:particleCount},(_,i)=>{const t=((i/particleCount+phase)%1)*limit;const [x,y]=flowPoint(points,t);const clearance=Math.max(0,Math.min(18,...level.barriers.map(([bx,by,r])=>Math.hypot(x-bx,y-by)-r-2)));const spread=Math.sin(t*Math.PI)*clearance;return <circle key={i} cx={x+Math.cos(i*1.7+phase*2)*spread*.23} cy={y+Math.sin(i*2.4+phase*3)*spread} r={.9+(i%5)*.42} fill={['#B7C5B5','#E5DFD1','#C8BBD0','#D4BFA2'][i%4]} opacity={.38+(i%5)*.14}/>})}
    {current.map((y,i)=><g key={i} className={playing?'flow-handle':''} onPointerDown={playing?e=>{drag.current=i;e.currentTarget.setPointerCapture(e.pointerId);e.preventDefault()}:undefined}><circle cx={160+i*160} cy={y} r="22" fill="transparent"/><circle cx={160+i*160} cy={y} r="12" fill="#151613" stroke="#C8BBD0" strokeWidth="1.8"/><path d={'M'+(160+i*160-4)+' '+(y-3)+'h8m-8 6h8'} stroke="#C8BBD0"/></g>)}
   </svg>
  </div>
  {playing?<><div className="flow-controls">{guides.map((v,i)=><label key={i}>Guide {i+1}<input type="range" min="34" max="266" value={v} onChange={e=>update(i,Number(e.target.value))}/></label>)}</div><p className="microgame-status" role="status">{done?'Flow complete. Try the next puzzle.':'Guide the stream around the obstacles to the outlet.'}</p></>:<p className="microgame-status">Guide a stream of particles around obstacles.</p>}
 </section>;
}
const arrangements=[[[105,155,1.22],[221,70,1.15],[360,148,1.33],[239,238,1.02]],[[105,98,1.25],[235,156,1.3],[366,72,1.07],[359,237,1.02]],[[104,210,1.22],[225,132,1.33],[362,213,1.12],[350,60,1.04]]];
function Shape({piece,turn=0,fill,outline=false,...props}){
 return <path d={PIECES[piece].path} transform={'rotate('+(turn*90)+')'} fill={fill??(outline?'transparent':PIECES[piece].color)} stroke={outline?'#77756b':'none'} strokeDasharray={outline?'3 4':undefined} {...props}/>;
}
export function FormFitGame(){
 const [playing,setPlaying]=useState(false),[index,setIndex]=useState(0),[selected,setSelected]=useState(0),[turns,setTurns]=useState([0,0,0,0]),[placed,setPlaced]=useState([]),[message,setMessage]=useState('');
 const slots=FORM_LEVELS[index],centers=arrangements[index],done=placed.length===4;
 const reset=()=>{setPlaced([]);setSelected(0);setTurns([0,0,0,0]);setMessage('Select a piece, rotate it, then choose a matching space.');};
 const place=i=>{
  if(placed.includes(i)||done)return;
  if(!fits(slots[i],selected,turns[selected])){setMessage('Try another piece or rotate the selected shape.');return;}
  const next=[...placed,i];setPlaced(next);
  const unused=PIECES.findIndex((_,p)=>!next.some(n=>slots[n].piece===p));
  if(unused>=0)setSelected(unused);
  setMessage(next.length===4?'Composition complete. Try the next arrangement.':'Good fit. Choose the next piece.');
 };
 return <section className="microgame form-game" aria-label="Form and Fit interactive composition puzzle">
  <GameHeader name="Form & Fit" playing={playing} onPlay={()=>{reset();setPlaying(true)}} onReset={reset} done={done} onNext={()=>{setIndex(i=>(i+1)%FORM_LEVELS.length);reset()}}/>
  <div className="microgame-field form-field">
   <svg viewBox="0 0 480 300" role="img" aria-label={playing?'Four outlined geometric spaces to fill':'An ivory, sage, lavender and sand geometric composition'}>
    <path d="M38 178 Q181 9 314 122 T444 174 M82 243 Q190 163 288 221" fill="none" stroke="#a9a599" strokeWidth=".8" opacity={playing?".05":".19"}/>
    {!playing&&[[42,62,4],[429,93,10],[139,258,7],[295,33,3],[423,242,5]].map(([x,y,r],i)=><circle key={i} cx={x} cy={y} r={r} fill={i%2?"none":"#b7c5b5"} stroke="#b7c5b5" opacity=".45"/>)}
    {slots.map((slot,i)=><g key={i} transform={'translate('+centers[i].slice(0,2).join(' ')+') scale('+centers[i][2]+')'}><Shape piece={slot.piece} turn={slot.turn} outline={playing&&!placed.includes(i)}/></g>)}
   </svg>
   {playing&&slots.map((slot,i)=><button key={i} type="button" className="form-target" style={{left:(centers[i][0]-44*centers[i][2])/480*100+'%',top:(centers[i][1]-44*centers[i][2])/300*100+'%',width:88*centers[i][2]/480*100+'%',height:88*centers[i][2]/300*100+'%'}} disabled={placed.includes(i)} aria-label={'Place selected piece in space '+(i+1)+', '+('position '+Math.round(centers[i][0]/480*100)+' percent across, '+Math.round(centers[i][1]/300*100)+' percent down')} onClick={()=>place(i)}/>)}
  </div>
  {playing?<div className="form-controls"><div className="form-pieces" role="group" aria-label="Choose a geometric piece">{PIECES.map((p,i)=><button key={p.name} type="button" aria-label={p.name+', rotation '+turns[i]*90+' degrees'} aria-pressed={selected===i} disabled={placed.some(n=>slots[n].piece===i)} onClick={()=>setSelected(i)}><svg viewBox="-56 -56 112 112" aria-hidden="true"><Shape piece={i} turn={turns[i]}/></svg></button>)}</div><button type="button" className="form-rotate" disabled={done} onClick={()=>setTurns(t=>t.map((v,i)=>i===selected?(v+1)%4:v))}>Rotate ↻</button></div>:null}
  <p className="microgame-status" role={playing?'status':undefined}>{playing?message:'Arrange geometric pieces to complete a composition.'}</p>
 </section>;
}
