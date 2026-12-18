// Existing published Experience entries; year bands are inclusive, not precise dates.
export const CAREER_START=2012;
export const CAREER_END=2026;
export const EXPERIENCE=[
 {id:'appomni',company:'AppOmni',role:'Senior Visual Designer',period:'Dec 2024–Oct 2026',start:2024,end:2026,url:'/appomni'},
 {id:'forge-hq',company:'Forge HQ',role:'Founder, Creative Director',period:'2020–Present',start:2020,end:CAREER_END},
 {id:'meta',company:'Meta, via TEKSystems',short:'Meta',role:'Creative Consultant, Keynote Storytelling (Contract)',period:'2025',start:2025,end:2025,url:'/meta-connect'},
 {id:'secureframe',company:'Secureframe',role:'Principal Designer',period:'2022–2024',start:2022,end:2024,url:'/secureframe'},
 {id:'navan',company:'Navan (TripActions)',short:'Navan',role:'Director of Design',period:'2019–2022',start:2019,end:2022,url:'/navan'},
 {id:'mongodb',company:'MongoDB',role:'Creative Director',period:'2015–2019',start:2015,end:2019,url:'/mongodb'},
 {id:'docusign',company:'DocuSign',role:'Director of Creative Services',period:'2012–2015',start:2012,end:2015,url:'/docusign'}
];
const span=CAREER_END-CAREER_START+1;
export const clampYear=year=>Math.max(CAREER_START,Math.min(CAREER_END,Math.round(year)));
export const activeAt=(year,entries=EXPERIENCE)=>entries.filter(e=>year>=e.start&&year<=e.end);
export const yearPosition=year=>(clampYear(year)-CAREER_START+.5)/span*100;
export const roleBand=entry=>({left:(entry.start-CAREER_START)/span*100,width:(entry.end-entry.start+1)/span*100});
export const yearForRole=(year,entry)=>Math.max(entry.start,Math.min(entry.end,year));
