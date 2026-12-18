import React,{useState,useId} from 'react';
import LinkArrow from './LinkArrow.jsx';
import {CAREER_START,CAREER_END,EXPERIENCE,activeAt,clampYear,yearPosition,roleBand,yearForRole} from './experienceTimeline.js';
import './experience-timeline.css';

export default function ExperienceTimeline(){
 const [year,setYear]=useState(CAREER_END),id=useId(),active=activeAt(year);
 const select=value=>setYear(clampYear(Number(value)));
 const cursor=yearPosition(year)+'%';
 const ticks=[2012,2015,2018,2021,2024,2026];
 return <>
  <section className="career-map" aria-labelledby={id+'-title'}>
   <div className="career-map-heading"><h2 id={id+'-title'}>Explore my journey.</h2><p>Move through the years or select a company.</p></div>
   <div className="career-map-layout">
    <div className="career-map-controls">
     <div className="career-map-year-controls">
      <button type="button" aria-label="Previous year" disabled={year===CAREER_START} onClick={()=>select(year-1)}><LinkArrow direction="left"/></button>
      <label className="career-map-slider"><input aria-label="Career year" type="range" min={CAREER_START} max={CAREER_END} value={year} onChange={e=>select(e.target.value)}/></label>
      <button type="button" aria-label="Next year" disabled={year===CAREER_END} onClick={()=>select(year+1)}><LinkArrow direction="right"/></button>
     </div>
     <div className="career-map-chart" style={{'--career-cursor':cursor}}>
      <div className="career-map-axis" aria-hidden="true"><span/><div>{ticks.map(t=><span key={t} style={{left:yearPosition(t)+'%'}}>{t}</span>)}</div></div>
      {EXPERIENCE.map(entry=>{
       const band=roleBand(entry),selected=year>=entry.start&&year<=entry.end;
       return <button className={'career-map-row'+(selected?' is-active':'')} type="button" key={entry.id} aria-pressed={selected} aria-label={entry.company+', '+entry.period} onClick={()=>select(yearForRole(year,entry))}><span className="career-map-company">{entry.short||entry.company}</span><span className="career-map-track" aria-hidden="true"><span className="career-map-band" style={{left:band.left+'%',width:band.width+'%'}}/><span className="career-map-cursor"/></span></button>;
      })}
     </div>
     <p className="career-map-note">Year-level view. Concurrent roles appear on separate tracks.</p>
    </div>
    <div className="career-map-feature" aria-live="polite" aria-atomic="true">
     <p className="career-map-year">{year}</p>
     {active.map(entry=><div className="career-map-role" key={entry.id}><p className="career-map-period">{entry.period}</p><h3>{entry.company}</h3><p>{entry.role}</p>{entry.url&&<a className="text-link career-map-link" href={entry.url}>Explore the work <LinkArrow/></a>}</div>)}
    </div>
   </div>
  </section>
  <section className="experience experience-complete" aria-labelledby={id+'-all'}><h2 id={id+'-all'}>Career experience</h2>{EXPERIENCE.map(entry=><div key={entry.id}><div><h3>{entry.company}</h3><p>{entry.role}</p><span>{entry.period}</span></div>{entry.url&&<a className="text-link" href={entry.url}>Explore work <LinkArrow/></a>}</div>)}</section>
 </>;
}
