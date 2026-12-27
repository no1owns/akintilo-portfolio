import SeasonalAtmosphere from './seasonal/SeasonalAtmosphere.jsx';
import LinkArrow from './LinkArrow.jsx';
import React,{useEffect,useRef,useState,useId} from 'react';
import './about-experience.css';

const topics=[
 ['Architecture','Structure and space','My architectural studies shaped an interest in proportion, structure, material and the relationship between objects and their surroundings.'],
 ['Design','Form and language','From drawing and creating my own typeface to developing visual identities, I have always been interested in how form changes the way we understand ideas.'],
 ['Technology','New ways of making','Creative coding and AI-assisted development allow me to explore ideas beyond the traditional design canvas.'],
 ['Storytelling','Framing a perspective','Imagery, motion and composition can change how an unfamiliar idea is understood.'],
 ['Leadership','Relationships','Creative work is rarely made in isolation. I value the connections between people, their ideas and the conditions that allow them to do good work.'],
 ['Play','Room for curiosity','Independent experiments give me room to explore without a predetermined outcome.']
];
const overview='Architecture, design and technology inform one another, shaping how I think, make and explore.';
function StaticStudy({selected,portrait}){
 const opacity=i=>selected<0||selected===i?1:.22;
 return <svg className="spatial-static" viewBox="0 0 700 490" role="img" aria-label="Architectural sculpture with intersecting stone and glass planes and a portrait of Ayo">
 <defs><linearGradient id="studyStone" x2="1" y2="1"><stop stopColor="#e0ded0"/><stop offset="1" stopColor="#aaa99c"/></linearGradient><filter id="studyShadow"><feGaussianBlur stdDeviation="12"/></filter></defs>
 <ellipse cx="388" cy="391" rx="220" ry="31" fill="#42483c" opacity=".22" filter="url(#studyShadow)"/>
 <path d="M173 337L435 273 576 339 306 412Z" fill="#d7d6ca"/><path d="M173 337L306 412V422L173 347Z" fill="#a9a99d"/><path d="M306 412L576 339V349L306 422Z" fill="#85897c"/>
 <g opacity={opacity(0)}><path d="M245 133L400 96 427 110 271 147Z" fill="#eae7d9"/><path d="M400 96L427 110V325L400 311Z" fill="#77796e"/><path d="M245 133L400 96V311L245 356Z M281 175L362 155V275L281 299Z" fill="url(#studyStone)" fillRule="evenodd"/><path d="M281 175L297 185 378 165 362 155Z M362 155L378 165V285L362 275Z" fill="#929487"/></g>
 <g opacity={opacity(1)}><path d="M350 187L536 140V317L350 367Z" fill="url(#studyStone)"/><path d="M536 140L550 147V324L536 317Z" fill="#7c8174"/><text x="378" y="277" fontFamily="Georgia" fontSize="65" fill="#373d35" transform="matrix(1 -.25 0 1 0 95)">Aa</text></g>
 <g opacity={opacity(2)}><path d="M310 53H318V305H310Z M310 53L482 87V93L310 59Z M480 87H486V251H480Z" fill="#666c60"/><path d="M318 113L480 146V268L318 235Z" fill="#a5b9ab" fillOpacity=".45" stroke="#8e9e90"/></g>
 <g opacity={opacity(3)}><path d="M188 214L305 185V281L188 310Z" fill="#353d35"/><path d="M194 220L299 194V273L194 300Z" fill="#a7ad9f"/><path d="M194 280L230 235 255 257 277 218 299 258V273L194 300Z" fill="#646f61"/></g>
 <g opacity={opacity(4)} fill="none" stroke="#60675d" strokeWidth="3.5"><ellipse cx="458" cy="126" rx="66" ry="30" transform="rotate(-28 458 126)"/><ellipse cx="458" cy="126" rx="66" ry="30" transform="rotate(35 458 126)"/></g>
 {portrait&&<g><path d="M110 120L236 92V275L110 303Z" fill="#242522" stroke="#8a8b82"/><image href={portrait} x="0" y="0" width="126" height="183" preserveAspectRatio="xMidYMid slice" transform="matrix(1 -.222 0 1 110 120)"/></g>}<g opacity={opacity(5)}><path d="M327 307L380 293 419 314 366 330Z" fill="#e1ded1"/><path d="M327 307L366 330V380L327 357Z" fill="#a0a395"/><path d="M366 330L419 314V364L366 380Z" fill="#757e70"/></g></svg>
}
export function MindInMotion({artwork,portrait,portraitAlt,biography,name}){
 const host=useRef(null),selectedRef=useRef(-1),resetRef=useRef(()=>{}),[selected,setSelected]=useState(-1),[ready,setReady]=useState(false);
 function choose(i){const next=selectedRef.current===i?-1:i;selectedRef.current=next;setSelected(next)}
 useEffect(()=>{let disposed=false,cleanup=()=>{};const el=host.current;if(!el)return;const motion=matchMedia('(prefers-reduced-motion: reduce)');let observer;
 const start=async()=>{try{const {mountStudy}=await import('./spatial-study.js');if(disposed)return;cleanup=mountStudy(el,{artwork,portrait,selected:()=>selectedRef.current,choose,reduce:()=>motion.matches,onReady:()=>{if(!disposed)setReady(true)},onLost:()=>{if(!disposed)setReady(false)},resetRef});}catch{if(!disposed)setReady(false)}};
 observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){observer.disconnect();start()}},{rootMargin:'200px'});observer.observe(el);
 return()=>{disposed=true;observer.disconnect();cleanup()};
 },[artwork,portrait]);
 return <section className="mind-study" aria-labelledby="mind-title"><div className="mind-stage"><div className="mind-heading"><h1 id="mind-title">Mind<br/>in motion.</h1><p>A study in connections</p></div>{!ready&&<StaticStudy selected={selected} portrait={portrait}/>}<div ref={host} className="mind-canvas" aria-hidden="true"/><span className="mind-hint">Select a form or a discipline</span><button className="mind-reset" onClick={()=>{selectedRef.current=-1;setSelected(-1);resetRef.current()}}>Reset view</button></div><div className="mind-controls" role="group" aria-label="Explore disciplines">{topics.map((t,i)=><button key={t[0]} aria-pressed={selected===i} onClick={()=>choose(i)}><span>0{i+1}</span>{t[0]}</button>)}</div><div className="mind-caption" aria-live="polite"><div><p className="mind-meta-label">THE INSTALLATION / 0{selected+1}</p><h3>{selected<0?'The story. The system. The people using it.':topics[selected][1]}</h3></div><p>{selected<0?'I work across brand, creative direction and digital design. My interest in architecture, typography and technology shapes how I think, make and explore.':topics[selected][2]}</p></div><div className="mind-biography"><div className="mind-person">{portrait&&<img src={portrait} alt={portraitAlt||name} loading="eager"/>}<div><p className="mind-meta-label">THE PERSON BEHIND THE WORK</p><h2>{name}</h2><a className="text-link" href="/resume">View experience <LinkArrow/></a></div></div><details className="mind-full-bio"><summary>More about my journey</summary>{String(biography||'').split('\n\n').filter(Boolean).map((p,i)=><p key={i}>{p}</p>)}</details></div></section>
}
export function CareerTimeline({chapters}){
 const [active,setActive]=useState(0),rail=useRef(null);
 if(!chapters.length)return null;
 const c=chapters[active]||chapters[0];
 return <section className="career-study" aria-labelledby="career-heading"><p className="eyebrow">Selected career chapters</p><h2 id="career-heading">The journey so far.</h2><div className="career-chapter" key={c.slug}><div className="career-copy"><span className="career-year" aria-hidden="true">{c.tenure.match(/\d{4}/)?.[0]}</span><p className="eyebrow">{c.tenure}</p><h3>{c.company}</h3><p className="career-role">{c.role}</p><p>{c.scope}</p><a className="text-link" href={'/'+c.slug}>Explore the work <LinkArrow/></a></div>{c.cover&&<figure><img src={c.cover} alt={c.coverAlt||c.company} loading="lazy"/></figure>}</div><div className="career-rail" ref={rail} role="group" aria-label="Career chapters">{chapters.map((item,i)=><button key={item.slug} aria-pressed={active===i} onClick={()=>setActive(i)}><span>{item.tenure}</span>{item.company}</button>)}</div><div className="career-scrub"><button aria-label="Previous chapter" disabled={!active} onClick={()=>setActive(i=>i-1)}><LinkArrow direction="left"/></button><input aria-label="Career timeline" type="range" min="0" max={chapters.length-1} step="1" value={active} onChange={e=>setActive(Number(e.target.value))}/><button aria-label="Next chapter" disabled={active===chapters.length-1} onClick={()=>setActive(i=>i+1)}><LinkArrow direction="right"/></button></div><p className="eyebrow" aria-live="polite">Chapter {active+1} of {chapters.length}</p></section>
}
const exploreItems=[['Selected work','Things I’ve made.','/','work'],['Experience','Where I’ve been.','/resume','experience'],['Experiments','What I’m exploring.','/experiments','lab']];
export function ExploreScroll({home=false}){
 const rail=useRef(null),track=useRef(null),id=useId(),[position,setPosition]=useState({canPrev:false,canNext:false});
 useEffect(()=>{
  const el=rail.current,row=track.current;if(!el||!row)return;
  let frame=0;
  const measure=()=>{frame=0;const next={canPrev:el.scrollLeft>2,canNext:el.scrollLeft+el.clientWidth<el.scrollWidth-2};setPosition(old=>old.canPrev===next.canPrev&&old.canNext===next.canNext?old:next)};
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(measure)};
  const ro=new ResizeObserver(schedule);ro.observe(el);ro.observe(row);el.addEventListener('scroll',schedule,{passive:true});schedule();
  const motion=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>entries.forEach(entry=>entry.target.classList.toggle('is-visible',entry.isIntersecting)),{threshold:.25}):null;
  Array.from(row.children).forEach(card=>motion?.observe(card));
  return()=>{cancelAnimationFrame(frame);ro.disconnect();motion?.disconnect();el.removeEventListener('scroll',schedule)};
 },[]);
 const go=direction=>{
  const el=rail.current,row=track.current;if(!el||!row)return;
  const max=Math.max(0,el.scrollWidth-el.clientWidth),bounds=el.getBoundingClientRect();
  const stops=[0,...Array.from(row.children,card=>Math.min(max,Math.max(0,card.getBoundingClientRect().left-bounds.left+el.scrollLeft))),max].sort((a,b)=>a-b);
  const target=direction>0?stops.find(x=>x>el.scrollLeft+2):stops.filter(x=>x<el.scrollLeft-2).at(-1);
  if(target!==undefined)el.scrollTo({left:target,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 };
 return <section className="explore-scroll seasonal-region" aria-labelledby={id+'-title'}>
  <SeasonalAtmosphere strength={.7}/>
  <div className="explore-content">
   <div className="explore-heading"><div><p className="eyebrow">Keep exploring</p><h2 id={id+'-title'}>There's always more to explore.</h2></div>
    <div className="explore-controls"><button type="button" aria-label="Previous exploration card" aria-controls={id+'-rail'} disabled={!position.canPrev} onClick={()=>go(-1)}><LinkArrow direction="left"/></button><button type="button" aria-label="Next exploration card" aria-controls={id+'-rail'} disabled={!position.canNext} onClick={()=>go(1)}><LinkArrow direction="right"/></button></div>
   </div>
   <div className="explore-window" id={id+'-rail'} ref={rail} tabIndex={0} role="region" aria-label="Scrollable exploration cards" onKeyDown={e=>{if(e.target!==e.currentTarget)return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(e.key==='ArrowRight'?1:-1)}}}>
    <div className="explore-track" ref={track}>{exploreItems.map(([label,title,url,kind],i)=><a key={kind} className={'explore-panel '+kind} href={home&&kind==='work'?'#work':url}><span className="explore-label">0{i+1} / {label}</span><svg className="explore-illustration" viewBox="0 0 300 120" aria-hidden="true">{kind==='work'?Array.from({length:9},(_,j)=><rect key={j} style={{'--i':j}} x={72+j*10} y={17+j*2} width="90" height="76" fill="none" stroke="currentColor" transform={'rotate('+(j*5-20)+' 150 60)'}/>):kind==='experience'?Array.from({length:7},(_,j)=><circle key={j} style={{'--i':j}} cx={55+j*29} cy={60+Math.sin(j)*25} r={8+j*2} stroke="currentColor" fill="none"/>):Array.from({length:60},(_,j)=><circle key={j} style={{'--i':j%10+Math.floor(j/10)}} cx={72+j%10*17} cy={15+Math.floor(j/10)*17} r={2+Math.abs(Math.sin(j*.4))*4} fill="currentColor"/>)}</svg><strong>{title}</strong><LinkArrow className="explore-arrow"/></a>)}</div>
   </div>
  </div>
 </section>
}
