// A single local civil-date calendar; no geolocation, network, or persistence.
// Annual religious/cultural dates use curated published calendars, not an assumed
// Gregorian recurrence. Eid remains an approximate window subject to moon sighting.
export const THEMES = Object.freeze(['snow','fireworks','heart','lunar','holi','eid','leaves','bats','diwali','hanukkah','kwanzaa']);
const movable = {
  2026: { lunar:'2026-02-17', holi:'2026-03-04', eid:'2026-03-21', diwali:'2026-11-08', hanukkah:['2026-12-04','2026-12-12'] },
  2027: { lunar:'2027-02-06', holi:'2027-03-23', eid:'2027-03-10', diwali:'2027-10-29', hanukkah:['2027-12-24','2028-01-01'] },
};
export function localDateKey(date=new Date()){
  return [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');
}
const days=(key,delta)=>{const [y,m,d]=key.split('-').map(Number);const dt=new Date(y,m-1,d+delta,12);return localDateKey(dt);};
const between=(date,start,end)=>date>=start&&date<=end;
export function seasonalTheme(date=new Date(),preview=''){
  if(preview==='off')return null;
  if(THEMES.includes(preview))return preview;
  const key=localDateKey(date),year=date.getFullYear(),md=key.slice(5);
  const dates=movable[year]||{};
  // On opening/actual festival dates give that celebration priority; otherwise
  // longer windows can overlap, but never paint two at once.
  if(md==='12-31'||md==='01-01'||md==='01-02')return 'fireworks';
  if(md==='12-25')return 'snow';
  if(md==='12-26')return 'kwanzaa';
  if(md==='02-14')return 'heart';
  for(const theme of ['lunar','holi','eid','diwali'])if(dates[theme]===key)return theme;
  const hanukkah=[movable[year-1]?.hanukkah,dates.hanukkah].filter(Boolean);
  if(hanukkah.some(([start,end])=>between(key,start,end)))return 'hanukkah';
  if(between(md,'12-26','12-31'))return 'kwanzaa';
  if(between(md,'12-18','12-25'))return 'snow';
  if(between(md,'02-12','02-14'))return 'heart';
  for(const [theme,before,after] of [['lunar',1,3],['holi',0,1],['eid',1,1],['diwali',1,1]]){
    const start=dates[theme];if(start&&between(key,days(start,-before),days(start,after)))return theme;
  }
  if(between(md,'10-25','10-31'))return 'bats';
  const firstNov=new Date(year,10,1,12);
  const thanksgiving=localDateKey(new Date(year,10,1+(4-firstNov.getDay()+7)%7+21,12));
  if(between(key,days(thanksgiving,-1),days(thanksgiving,1)))return 'leaves';
  return null;
}
