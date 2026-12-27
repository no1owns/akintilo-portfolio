import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {featuredSlides, comparisonPosition, presentationURL, resolvePresentMode} from '../src/presentation.js';

const app = fs.readFileSync(new URL('../src/App.jsx', import.meta.url), 'utf8');
const section = (name) => { const i = app.indexOf(`function ${name}`); assert.ok(i > -1, name); return app.slice(i, app.indexOf('\n}\n', i)); };

test('presentation decks lead with chosen slides, in order, and hide nothing permanently', () => {
  assert.deepEqual(featuredSlides(7), {featured: [0, 1, 2], rest: [3, 4, 5, 6]});
  assert.deepEqual(featuredSlides(7, [5, 1, 1, 99, -1, 'x']), {featured: [1, 5], rest: [0, 2, 3, 4, 6]});
  assert.deepEqual(featuredSlides(4, [2]), {featured: [0, 1, 2, 3], rest: []});
  assert.deepEqual(featuredSlides(0), {featured: [], rest: []});
});

test('comparison slider position stays a whole percentage', () => {
  assert.equal(comparisonPosition('37.6'), 38);
  assert.equal(comparisonPosition(-5), 0);
  assert.equal(comparisonPosition(140), 100);
  assert.equal(comparisonPosition('nope'), 50);
});

test('interactive components keep their content reachable in page flow', () => {
  const guide = section('GuideViewer');
  assert.match(guide, /Show all \$\{sheets\.length\} pages/);
  assert.match(guide, /useState\(present\)/, 'guide opens expanded in presentation view');
  assert.match(guide, /<button type="button" className="guide-sheet"/, 'the sheet is keyboard-focusable');
  const deck = section('PresentationBlock');
  assert.match(deck, /Show all \$\{slides\.length\} slides/);
  assert.match(deck, /useState\(present\)/);
  assert.match(deck, /aria-expanded=\{all\}/);
  const cmp = section('Comparison');
  assert.match(cmp, /const side=mode==='side'\|\|!canSlide\|\|present/, 'side by side is the default and the fallback');
  assert.match(cmp, /type="range"/);
});

test('the image viewer opens once per click instead of re-running on every render', () => {
  const lb = section('Lightbox');
  assert.match(lb, /handlers\.current = \{onClose, onNavigate\}/);
  assert.doesNotMatch(lb, /\}, \[onClose, onNavigate, restoreFocusRef\]\);/);
});

test('presentation view is a remembered URL setting with a visible exit', () => {
  assert.match(app, /function readPresentMode\(\)/);
  assert.match(app, /presentationURL\(location,v\)/);
  assert.match(app, /Presentation view active/);
  assert.match(app, /Enter presentation view/);
  assert.match(app, /Exit presentation view/);
});

test('experiment card destinations prefer internal detail, then live tool, then source', async () => {
  const {experimentLinks}=await import('../src/experimentLinks.js');
  const live='https://example.com/tool';
  const source='https://example.com/source';
  assert.deepEqual(experimentLinks({detailUrl:'/tool',liveUrl:live,sourceUrl:source}), {
    primary:{url:'/tool',label:'View experiment',external:false},
    secondary:{url:live,label:'Visit live project',external:true}
  });
  assert.deepEqual(experimentLinks({liveUrl:live,sourceUrl:source}), {
    primary:{url:live,label:'Visit live project',external:true},secondary:null
  });
  assert.deepEqual(experimentLinks({sourceUrl:source}), {
    primary:{url:source,label:'View source',external:true},secondary:null
  });
  assert.equal(experimentLinks({detailUrl:'/tool',sourceUrl:source}).secondary.url,source);
  assert.deepEqual(experimentLinks({}),{primary:null,secondary:null});
  assert.deepEqual(experimentLinks({detailUrl:'//other.com',liveUrl:'javascript:alert(1)',sourceUrl:'data:text/html,hello'}),{primary:null,secondary:null});
  assert.equal(experimentLinks({liveUrl:'invalid',sourceUrl:source}).primary.url,source);
});

test('experiment card uses separate native anchors and a stretched primary hit area', () => {
  const card=section('ExperimentCard');
  assert.match(card,/experimentLinks\(e\)/);
  assert.match(card,/primary&&/);
  assert.match(card,/secondary&&/);
  assert.match(card,/className="text-link experiment-primary" href=\{primary.url\}/);
  assert.match(card,/className="text-link experiment-secondary" href=\{secondary.url\}/);
  assert.match(card,/noopener noreferrer/);
  assert.doesNotMatch(card,/<article[^>]*onClick/);
  const css=fs.readFileSync(new URL('../src/styles.css',import.meta.url),'utf8');
  assert.match(css,/\.experiment-primary::after\{[^}]*position:absolute;inset:0;z-index:1/);
  assert.match(css,/\.experiment-secondary\{position:relative;z-index:2/);
  assert.match(css,/\.experiment-primary:focus-visible::after\{/);
});

test('presentation URLs retain filters, other parameters and anchor targets', () => {
  const url = new URL('https://akintilo.com/?category=Brand%20Systems&ref=resume#work');
  const next = new URL(presentationURL(url, 'present'), url);
  assert.equal(next.searchParams.get('category'), 'Brand Systems');
  assert.equal(next.searchParams.get('ref'), 'resume');
  assert.equal(next.searchParams.get('view'), 'present');
  assert.equal(next.hash, '#work');
  assert.equal(new URL(presentationURL(next, 'normal'), next).searchParams.get('view'), 'normal');
  assert.equal(resolvePresentMode('present', false), true);
  assert.equal(resolvePresentMode('normal', true), false);
  assert.equal(resolvePresentMode(null, true), true);
  assert.equal(resolvePresentMode(null, false), false);
});
test('content avoids migrated hosting URLs', () => {
  const root = new URL('../content/', import.meta.url);
  const walk = (dir) => fs.readdirSync(dir, {withFileTypes:true}).flatMap(entry => {
    const url = new URL(entry.name + (entry.isDirectory() ? '/' : ''), dir);
    return entry.isDirectory() ? walk(url) : entry.name.endsWith('.json') ? [url] : [];
  });
  for (const url of walk(root)) {
    const data = fs.readFileSync(url,'utf8');
    assert.doesNotMatch(data, /https?:\/\/(?:no1owns\.github\.io\/ForgeHQ(?:\/|["'])|preview\.akintilo\.com|work\.akintilo\.com|[^/" ]+\.myportfolio\.com)/i, url.pathname);
  }
});


test('primary Work content stays visible without a scroll reveal',()=>{
 assert.match(app,/<section id="work" className="work">/);
 assert.doesNotMatch(app,/<section id="work"[^>]*data-reveal/);
});

test('thumbnail edge sweep is decorative, bounded, and shared by both card types',()=>{
  assert.match(app,/<ThumbnailFrame className="cover">/);
  assert.match(app,/<ThumbnailFrame className="experiment-visual">/);
  const frame=section('ThumbnailFrame');
  assert.match(frame,/typeof IntersectionObserver==='undefined'\|\|prefersReducedMotion\(\)/);
  assert.match(frame,/observer\.disconnect\(\)/);
  assert.match(frame,/\{children\}/);
  const css=fs.readFileSync(new URL('../src/styles.css',import.meta.url),'utf8');
  assert.match(css,/\.thumbnail-edge::after\{[^}]*pointer-events:none/);
  assert.match(css,/mask-composite:exclude/);
  assert.match(css,/thumbnail-edge-arrive 4\.4s linear both/);
  assert.match(css,/\.thumbnail-edge::after\{animation:none!important;opacity:0!important\}/);
  assert.doesNotMatch(css,/animation:thumbnail-edge-[^;\n}]*infinite/);
});
