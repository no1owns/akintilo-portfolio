import test from 'node:test';
import assert from 'node:assert/strict';
import {CAREER_START,CAREER_END,EXPERIENCE,activeAt,clampYear,yearPosition,roleBand,yearForRole} from '../src/experienceTimeline.js';
test('year scrubber keeps concurrent experience visible and bounded',()=>{
 assert.equal(clampYear(1999),CAREER_START);assert.equal(clampYear(2099),CAREER_END);
 assert.deepEqual(activeAt(2025).map(e=>e.id),['appomni','forge-hq','meta']);
 assert.deepEqual(activeAt(2012).map(e=>e.id),['docusign']);
 assert.ok(activeAt(2015).length>1);
 for(let year=CAREER_START;year<=CAREER_END;year++){assert.ok(activeAt(year).length>0);assert.ok(yearPosition(year)>0&&yearPosition(year)<100);}
});
test('every experience track represents its inclusive year span and is selectable',()=>{
 for(const entry of EXPERIENCE){const band=roleBand(entry);assert.ok(band.left>=0&&band.width>0&&band.left+band.width<=100.00001);assert.equal(yearForRole(CAREER_START,entry),entry.start);assert.equal(yearForRole(CAREER_END,entry),entry.end);assert.ok(activeAt(entry.start).includes(entry));}
});
