import React,{useEffect,useMemo,useRef,useState} from 'react';
import {FLOW_LEVELS,flowPoints,flowPoint,flowStop,PIECES,FORM_LEVELS,fits} from './heroGames.js';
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
 const path=points.map(([x,y],i)=>(i?'L':'M')+x+' '+y).join(' ');
 const particleCount=90;
 return <section className="microgame flow-game" ref={root} aria-label="Flow interactive artwork and puzzle">
  <GameHeader name="Flow" playing={playing} onPlay={()=>{reset();setPlaying(true)}} onReset={reset} done={done} onNext={()=>{setIndex(i=>(i+1)%FLOW_LEVELS.length);reset()}} onPause={()=>setPaused(v=>!v)} paused={paused}/>
  <div className="microgame-field">
   <svg ref={svg} viewBox="0 0 480 300" className="flow-field" role="img" aria-label="A stream of particles between two adjustable guides, circular obstacles and an outlet" onPointerMove={move} onPointerUp={()=>{drag.current=null}} onPointerCancel={()=>{drag.current=null}}>
    <defs><pattern id="flow-grid" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="12" cy="12" r=".85" fill="#4a4941"/></pattern></defs>
    <rect width="480" height="300" fill="url(#flow-grid)" opacity=".45"/>
    <path d={path} fill="none" stroke="#b7c5b5" strokeDasharray="3 7" opacity=".45"/>
    {level.barriers.map(([x,y,r],i)=><g key={i}><circle cx={x} cy={y} r={r+5} fill="none" stroke="#9b9080" opacity=".35" strokeDasharray="2 5"/><circle cx={x} cy={y} r={r} fill="#282824" stroke="#817a6c"/></g>)}
    <circle cx="25" cy="150" r="11" fill="none" stroke="#e5dfd1"/><circle cx="25" cy="150" r="4" fill="#e5dfd1"/>
    <circle cx="455" cy={level.outlet} r="15" fill="none" stroke={limit===1?'#b7c5b5':'#817a6c'} strokeWidth="2"/><circle cx="455" cy={level.outlet} r="8" fill={limit===1?'#b7c5b5':'none'} stroke="#b7c5b5" opacity=".45"/>
    {Array.from({length:particleCount},(_,i)=>{const t=((i/particleCount+phase)%1)*limit;const [x,y]=flowPoint(points,t);return <circle key={i} cx={x} cy={y+Math.sin(i*2.4+phase*3)*Math.sin(t*Math.PI)*11} r={1.4+(i%4)*.38} fill={['#B7C5B5','#E5DFD1','#C8BBD0'][i%3]} opacity={.55+(i%4)*.12}/>})}
    {current.map((y,i)=><g key={i} className={playing?'flow-handle':''} onPointerDown={playing?e=>{drag.current=i;e.currentTarget.setPointerCapture(e.pointerId);e.preventDefault()}:undefined}><circle cx={160+i*160} cy={y} r="22" fill="transparent"/><circle cx={160+i*160} cy={y} r="12" fill="#151613" stroke="#C8BBD0" strokeWidth="1.8"/><path d={'M'+(160+i*160-4)+' '+(y-3)+'h8m-8 6h8'} stroke="#C8BBD0"/></g>)}
   </svg>
  </div>
  {playing?<><div className="flow-controls">{guides.map((v,i)=><label key={i}>Guide {i+1}<input type="range" min="34" max="266" value={v} onChange={e=>update(i,Number(e.target.value))}/></label>)}</div><p className="microgame-status" role="status">{done?'Flow complete. Try the next puzzle.':'Guide the stream around the obstacles to the outlet.'}</p></>:<p className="microgame-status">Guide a stream of particles around obstacles.</p>}
 </section>;
}
const centers=[[175,88],[265,88],[175,178],[265,178]];
function Shape({piece,turn=0,fill,outline=false,...props}){
 return <path d={PIECES[piece].path} transform={'rotate('+(turn*90)+')'} fill={fill??(outline?'transparent':PIECES[piece].color)} stroke={outline?'#77756b':'none'} strokeDasharray={outline?'3 4':undefined} {...props}/>;
}
export function FormFitGame(){
 const [playing,setPlaying]=useState(false),[index,setIndex]=useState(0),[selected,setSelected]=useState(0),[turns,setTurns]=useState([0,0,0,0]),[placed,setPlaced]=useState([]),[message,setMessage]=useState('');
 const slots=FORM_LEVELS[index],done=placed.length===4;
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
   <svg viewBox="0 0 440 266" role="img" aria-label={playing?'Four outlined geometric spaces to fill':'An ivory, sage, lavender and sand geometric composition'}>
    <defs><pattern id="form-grid" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="11" cy="11" r=".8" fill="#4a4941"/></pattern></defs>
    <rect width="440" height="266" fill="url(#form-grid)" opacity=".45"/>
    <path d="M130 43H310V223H130Z" fill="none" stroke="#4a4941"/>
    {slots.map((slot,i)=><g key={i} transform={'translate('+centers[i].join(' ')+')'}><Shape piece={slot.piece} turn={slot.turn} outline={playing&&!placed.includes(i)}/></g>)}
   </svg>
   {playing&&slots.map((slot,i)=><button key={i} type="button" className="form-target" style={{left:(centers[i][0]-45)/440*100+'%',top:(centers[i][1]-45)/266*100+'%',width:90/440*100+'%',height:90/266*100+'%'}} disabled={placed.includes(i)} aria-label={'Place selected piece in space '+(i+1)+', '+(i<2?'top':'bottom')+' '+(i%2?'right':'left')} onClick={()=>place(i)}/>)}
  </div>
  {playing?<div className="form-controls"><div className="form-pieces" role="group" aria-label="Choose a geometric piece">{PIECES.map((p,i)=><button key={p.name} type="button" aria-label={p.name+', rotation '+turns[i]*90+' degrees'} aria-pressed={selected===i} disabled={placed.some(n=>slots[n].piece===i)} onClick={()=>setSelected(i)}><svg viewBox="-56 -56 112 112" aria-hidden="true"><Shape piece={i} turn={turns[i]}/></svg></button>)}</div><button type="button" className="form-rotate" disabled={done} onClick={()=>setTurns(t=>t.map((v,i)=>i===selected?(v+1)%4:v))}>Rotate ↻</button></div>:null}
  <p className="microgame-status" role={playing?'status':undefined}>{playing?message:'Arrange geometric pieces to complete a composition.'}</p>
 </section>;
}
