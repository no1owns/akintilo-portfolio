import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {THEMES,seasonalTheme,localDateKey} from '../src/seasonal/calendar.js';
import {makeParticles,createSeasonalPainter} from '../src/seasonal/renderer.js';
const day=(y,m,d)=>new Date(y,m-1,d,12);
test('local date, ordinary dates and all 11 reviewed overrides',()=>{
  assert.equal(localDateKey(day(2026,12,26)),'2026-12-26');
  assert.equal(seasonalTheme(day(2027,7,12)),null);
  assert.equal(seasonalTheme(day(2027,7,12),'off'),null);
  assert.equal(seasonalTheme(day(2027,7,12),'invalid'),null);
  for(const theme of THEMES)assert.equal(seasonalTheme(day(2027,7,12),theme),theme);
});
test('fixed dates, year boundary, and US Thanksgiving',()=>{
  const cases=[[2026,12,17,null],[2026,12,18,'snow'],[2026,12,25,'snow'],[2026,12,26,'kwanzaa'],[2026,12,30,'kwanzaa'],[2026,12,31,'fireworks'],[2027,1,1,'fireworks'],[2027,1,2,'fireworks'],[2027,1,3,null],[2027,2,14,'heart'],[2027,10,25,'bats'],[2027,11,24,'leaves'],[2027,11,25,'leaves'],[2027,11,26,'leaves'],[2027,11,27,null]];
  for(const [y,m,d,theme] of cases)assert.equal(seasonalTheme(day(y,m,d)),theme,localDateKey(day(y,m,d)));
});
test('movable dates, exact-date overlap priority, stale calendar fails closed',()=>{
  const cases=[[2026,12,4,'hanukkah'],[2026,12,12,'hanukkah'],[2027,2,6,'lunar'],[2027,3,10,'eid'],[2027,3,23,'holi'],[2027,10,29,'diwali'],[2027,10,31,'bats'],[2027,12,24,'hanukkah'],[2027,12,25,'snow'],[2027,12,26,'kwanzaa'],[2027,12,27,'hanukkah'],[2028,1,1,'fireworks'],[2028,3,10,null]];
  for(const [y,m,d,theme] of cases)assert.equal(seasonalTheme(day(y,m,d)),theme,localDateKey(day(y,m,d)));
});
test('all 11 painters draw and change between frames at desktop and mobile sizes',()=>{
  for(const theme of THEMES)for(const [w,h] of [[1200,480],[390,650]]){
    let ops=[];
    const ctx=new Proxy({}, { get(o,k){if(k==='createRadialGradient')return (...args)=>{ops.push([k,...args]);return {addColorStop(){}}};if(k in o)return o[k];return (...args)=>{ops.push([k,...args])}},set(o,k,v){o[k]=v;return true} });
    let seed=3;const particles=makeParticles(()=>{seed=(seed*16807)%2147483647;return seed/2147483647});
    const draw=createSeasonalPainter(ctx);
    draw({type:theme,w,h,t:0,intensity:.58,particles});
    const first=JSON.stringify(ops);assert.ok(ops.length>15,theme);
    ops=[];draw({type:theme,w,h,t:.5,intensity:.58,particles});
    assert.notEqual(JSON.stringify(ops),first,theme);
  }
});
test('production mounts only approved regions and provides protected separate canvas',()=>{
  const app=readFileSync(new URL('../src/App.jsx',import.meta.url),'utf8');
  const about=readFileSync(new URL('../src/AboutExperience.jsx',import.meta.url),'utf8');
  const component=readFileSync(new URL('../src/seasonal/SeasonalAtmosphere.jsx',import.meta.url),'utf8');
  const css=readFileSync(new URL('../src/seasonal/seasonal.css',import.meta.url),'utf8');
  assert.equal((app.match(/<SeasonalAtmosphere\b/g)||[]).length,2);
  assert.equal((about.match(/<SeasonalAtmosphere\b/g)||[]).length,1);
  assert.match(app,/hero-with-game seasonal-region/);assert.match(app,/experiments-hero seasonal-region/);
  assert.match(about,/explore-scroll seasonal-region/);
  assert.match(component,/destination-out/);assert.match(component,/\.microgame,\.explore-panel/);
  assert.match(component,/aria-hidden="true"/);assert.match(component,/ACTIVE_SECONDS=4/);
  assert.match(css,/z-index:0; pointer-events:none/);
});
