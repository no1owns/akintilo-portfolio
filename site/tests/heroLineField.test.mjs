import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {FIELD, buildField, shortAngleDist, stepLine} from '../src/heroLineField.js';

test('the resting field is deterministic and covers the hero', () => {
  const a = buildField(1200, 600);
  const b = buildField(1200, 600);
  assert.deepEqual(a, b);
  assert.ok(a.every(l => Math.abs(l.rest) <= Math.PI * 0.2 + 1e-9), 'lines rest near horizontal');
  const maxX = Math.max(...a.map(l => l.x));
  const maxY = Math.max(...a.map(l => l.y));
  assert.ok(maxX >= 1200 && maxY >= 600, 'grid reaches the far edges');
  assert.ok(buildField(390, 600, {spacing: FIELD.mobileSpacing}).length < buildField(390, 600).length, 'mobile field is sparser');
});

test('angles take the short way round', () => {
  assert.ok(Math.abs(shortAngleDist(Math.PI - 0.1, -Math.PI + 0.1) - 0.2) < 1e-9);
  assert.ok(Math.abs(shortAngleDist(0.5, 0.2) + 0.3) < 1e-9);
});

test('lines near the pointer turn toward it and brighten; far lines rest', () => {
  const near = {x: 100, y: 100, angle: 0, rest: 0};
  const r = stepLine(near, {x: 100, y: 160});
  assert.ok(near.angle > 0, 'turns toward a pointer below it');
  assert.ok(r.alpha > FIELD.baseAlpha && r.alpha <= FIELD.peakAlpha);
  const far = {x: 0, y: 0, angle: 0.3, rest: 0.3};
  const f = stepLine(far, {x: 900, y: 900});
  assert.equal(f.alpha, FIELD.baseAlpha);
  assert.equal(f.moving, false);
});

test('without a pointer, lines ease back to rest and then stop', () => {
  const l = {x: 0, y: 0, angle: 1, rest: 0};
  let steps = 0;
  while (stepLine(l, null).moving && steps < 2000) steps++;
  assert.ok(steps < 2000, 'settles so the animation loop can stop');
  assert.ok(Math.abs(l.angle) < 0.1);
});

test('the hero canvas stays decorative, pausable and reduced-motion aware', () => {
  const app = fs.readFileSync(new URL('../src/App.jsx', import.meta.url), 'utf8');
  const start = app.indexOf('function HeroLineField');
  assert.ok(start > -1);
  const body = app.slice(start, app.indexOf('\n}\n', start));
  assert.match(body, /aria-hidden="true"/);
  assert.match(body, /prefersReducedMotion\(\)/);
  assert.match(body, /IntersectionObserver/);
  assert.match(body, /visibilitychange/);
  assert.match(body, /cancelAnimationFrame/);
  assert.match(body, /devicePixelRatio/);
  assert.match(body, /removeEventListener\('pointermove'/);
  const css = fs.readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8');
  assert.match(css, /\.hero-lines\{[^}]*pointer-events:none/);
});
