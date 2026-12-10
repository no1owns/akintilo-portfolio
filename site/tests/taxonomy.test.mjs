import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {CATEGORIES, LEGACY_CATEGORIES, PATH_ALIASES, normalizeCategory, projectMatches} from '../src/taxonomy.js';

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
