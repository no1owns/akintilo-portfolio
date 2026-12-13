import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {CATEGORIES, LEGACY_CATEGORIES, PATH_ALIASES, normalizeCategory, projectMatches, CATEGORY_LABELS, COMPANY_FILTERS, companyMatches, workSelection, workSelectionURL} from '../src/taxonomy.js';

const projects = fs.readdirSync(new URL('../content/projects/', import.meta.url))
  .filter(f => f.endsWith('.json'))
  .map(f => JSON.parse(fs.readFileSync(new URL(`../content/projects/${f}`, import.meta.url))));
const published = projects.filter(p => p.published);

test('every project uses a current category and valid capability tags', () => {
  for (const p of projects) {
    assert.ok(CATEGORIES.includes(p.category), `${p.slug}: "${p.category}"`);
    for (const c of p.capabilities || []) assert.ok(CATEGORIES.includes(c) && c !== p.category, `${p.slug}: capability "${c}"`);
  }
});

test('old category names and paths still land on a current filter', () => {
  for (const [oldName, current] of Object.entries(LEGACY_CATEGORIES)) assert.equal(normalizeCategory(oldName), current);
  assert.equal(normalizeCategory('Brand Systems'), 'Brand Systems');
  assert.equal(normalizeCategory('Events and Environments'), 'Events and Environments');
  assert.equal(normalizeCategory('All'), 'All');
  assert.equal(normalizeCategory('Nonsense'), null);
  for (const path of ['brand-storytelling', 'partnership-campaigns', 'technical-storytelling', 'communications', 'events-and-environments']) {
    assert.ok(CATEGORIES.includes(PATH_ALIASES[path]), path);
  }
});

test('capability tags add a project to other filters', () => {
  assert.ok(projectMatches({category: 'Brand Systems', capabilities: ['Campaigns and Partnerships']}, 'Campaigns and Partnerships'));
  assert.ok(!projectMatches({category: 'Brand Systems'}, 'Campaigns and Partnerships'));
});

test('every filter has work, and Selected Work is balanced', () => {
  for (const c of CATEGORIES) assert.ok(published.some(p => projectMatches(p, c)), `${c} is empty`);
  const featured = published.filter(p => p.featured);
  assert.ok(featured.length >= 9 && featured.length <= 12, `${featured.length} featured`);
  const counts = {};
  for (const p of featured) counts[p.category] = (counts[p.category] || 0) + 1;
  assert.ok(Math.max(...Object.values(counts)) <= Math.ceil(featured.length / 3), JSON.stringify(counts));
  assert.ok(Object.keys(counts).length >= 5, 'at least five capabilities in Selected Work');
});

test('display labels do not change the canonical category identifiers', () => {
  for (const c of CATEGORIES) assert.ok(CATEGORY_LABELS[c]);
  assert.equal(workSelection(new URL('https://akintilo.com/?category=Presentations%20and%20Storytelling')).choice,'Presentations and Storytelling');
  assert.equal(workSelection(new URL('https://akintilo.com/technical-storytelling')).choice,'Presentations and Storytelling');
});
test('company selections cover published projects without hiding independent work', () => {
  for (const [id] of COMPANY_FILTERS) assert.ok(published.some(p=>companyMatches(p,id)),id);
  for (const p of published) assert.ok(COMPANY_FILTERS.some(([id])=>companyMatches(p,id)),p.slug);
  assert.ok(companyMatches({company:'TripActions / Visa',collection:'navan'},'navan'));
  assert.ok(companyMatches({company:'Apollo GraphQL'},'other'));
});
test('filter links restore the mode and choice and preserve unrelated query parameters', () => {
  for (const [mode,choice] of [['Capability','Selected'],['Capability','All'],['Capability','Brand Systems'],['Company','Selected'],['Company','All'],['Company','mongodb']]) {
    const url=new URL(workSelectionURL(mode,choice,'?view=present&ref=resume&category=All'),'https://akintilo.com');
    assert.deepEqual(workSelection(url),{mode,choice});
    assert.equal(url.searchParams.get('view'),'present');
    assert.equal(url.searchParams.get('ref'),'resume');
    assert.equal(url.hash,'#work');
  }
});

test('Film & Animation is curated, locally hosted, and preserves valid source links', () => {
  const reel=JSON.parse(fs.readFileSync(new URL('../content/reel.json',import.meta.url),'utf8'));
  assert.equal(reel.title,'Film & Animation');
  assert.equal(reel.videos.length,9);
  assert.equal(new Set(reel.videos.map(v=>v.category)).size,3);
  assert.equal(new Set(reel.videos.map(v=>v.file)).size,reel.videos.length);
  for (const v of reel.videos) {
    assert.ok(v.role && v.description && v.company);
    assert.ok(v.file.startsWith('/media/'));
    assert.ok(fs.existsSync(new URL('../public'+v.file,import.meta.url)),v.file);
    if(v.sourceSlug)assert.ok(published.some(p=>p.slug===v.sourceSlug),v.sourceSlug);
  }
});
