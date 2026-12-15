import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {HERO_STAGE_COUNT, HERO_STAGE_TIMELINE, HERO_FINDING_TITLE, HERO_TYPE_INTERVAL_MS, typedLength} from '../src/appomniHeroDemo.js';

test('the stage timeline covers every stage exactly once, in order and non-decreasing delay', () => {
  assert.equal(HERO_STAGE_TIMELINE.length, HERO_STAGE_COUNT);
  const stages = HERO_STAGE_TIMELINE.map(([, s]) => s);
  assert.deepEqual(stages, Array.from({length: HERO_STAGE_COUNT}, (_, i) => i + 1));
  const delays = HERO_STAGE_TIMELINE.map(([d]) => d);
  for (let i = 1; i < delays.length; i++) assert.ok(delays[i] > delays[i - 1], 'delays strictly increase');
  assert.equal(delays[0], 450, 'stage 1 matches the live hero\'s own timing');
});

test('typedLength reveals the finding title one character at a time and then stops', () => {
  assert.equal(typedLength(0), 0);
  assert.equal(typedLength(-100), 0);
  assert.equal(typedLength(HERO_TYPE_INTERVAL_MS), 1);
  assert.equal(typedLength(HERO_TYPE_INTERVAL_MS * 5), 5);
  assert.equal(typedLength(HERO_TYPE_INTERVAL_MS * HERO_FINDING_TITLE.length), HERO_FINDING_TITLE.length);
  assert.equal(typedLength(HERO_TYPE_INTERVAL_MS * HERO_FINDING_TITLE.length * 10), HERO_FINDING_TITLE.length, 'never exceeds the full title');
});

// The React side lives in App.jsx, read here as source so this stays dependency-free
// (no JSX renderer in this test suite -- see components.test.mjs for the same pattern).
const app = fs.readFileSync(new URL('../src/App.jsx', import.meta.url), 'utf8');
const section = (name) => { const i = app.indexOf(`function ${name}`); assert.ok(i > -1, name); return app.slice(i, app.indexOf('\n}\n', i)); };

test('the hero recreation is wired into Blocks() under its own opt-in block type', () => {
  assert.match(app, /b\.type==='appomniHeroDemo'&&<AppomniHeroDemo block=\{b\}\/>/);
});

test('the recreation only stages content when JS runs and motion is allowed', () => {
  const body = section('AppomniHeroDemo');
  assert.match(body, /prefersReducedMotion\(\)/, 'reduced motion skips the staged reveal entirely');
  assert.match(body, /IntersectionObserver/, 'replays only while scrolled into view');
  assert.match(body, /HERO_STAGE_TIMELINE/);
  assert.match(body, /clearTimeout/);
  assert.match(body, /clearInterval/);
});

test('leaving the hero in view resets it so scrolling back replays the sequence', () => {
  const body = section('AppomniHeroDemo');
  assert.match(body, /entry\.isIntersecting\)\s*playOnce\(\);?\s*else/, 'intersecting plays, leaving resets');
});

const css = fs.readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8');

test('the default (unscoped) hero styling renders the finished state, for SSR and no-JS visitors', () => {
  assert.doesNotMatch(css, /^\.aohero-panel\{[^}]*opacity:0/m, 'panels are visible by default, not staged-hidden');
  assert.match(css, /\.aohero\.is-live \.aohero-panel\.is-active\{opacity:1/, 'staging only happens under .is-live');
});

test('reduced motion turns off every continuous animation in the hero recreation', () => {
  const block = css.slice(css.indexOf('@media(prefers-reduced-motion:reduce){.aohero-grid'));
  assert.match(block, /\.aohero-grid\{animation:none\}/);
  assert.match(block, /\.aohero-ring\{animation:none\}/);
  assert.match(block, /\.aohero-caret\{animation:none\}/);
});
