import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const app = fs.readFileSync(new URL('../src/App.jsx', import.meta.url), 'utf8');
const lyft = JSON.parse(fs.readFileSync(new URL('../content/projects/lyft.json', import.meta.url), 'utf8'));
const section = (name) => { const i = app.indexOf(`function ${name}`); assert.ok(i > -1, name); return app.slice(i, app.indexOf('\n}\n', i)); };

test('the lyftComposition block type is wired into Blocks()', () => {
  assert.match(app, /b\.type==='lyftComposition'&&<LyftComposition block=\{b\}\/>/);
});

test('every lyftComposition variant in Lyft content is one LyftComposition renders', () => {
  const comp = section('LyftComposition');
  const variants = ['overlap', 'sequence', 'angled', 'contactSheet'];
  for (const variant of variants) assert.match(comp, new RegExp(`block\\.variant === '${variant}'`), variant);
  const blocks = lyft.blocks.filter((b) => b.type === 'lyftComposition');
  assert.ok(blocks.length > 0, 'Lyft content uses at least one composition block');
  for (const block of blocks) {
    assert.ok(variants.includes(block.variant), `unknown variant ${block.variant}`);
    assert.ok(Array.isArray(block.images) && block.images.length > 0, `${block.variant} has images`);
    if (block.variant === 'overlap') assert.ok(block.images.length >= 2, 'overlap needs a desktop and a mobile image');
    for (const image of block.images) {
      assert.ok(image.image && image.alt, `${block.variant} image has a source and alt text`);
    }
  }
});

test('every image a lyftComposition block references exists on disk', () => {
  const blocks = lyft.blocks.filter((b) => b.type === 'lyftComposition');
  for (const block of blocks) {
    for (const image of block.images) {
      const path = new URL(`../public${image.image}`, import.meta.url);
      assert.ok(fs.existsSync(path), `${image.image} exists (${block.variant})`);
    }
  }
});

test('composition frames only crop with CSS, never distort a real capture', () => {
  const comp = section('LyftComposition');
  assert.match(comp, /objectFit: 'cover'/, 'overlap/sequence/contactSheet crop via object-fit');
  assert.match(comp, /objectFit: 'contain'/, 'the angled variant shows full, uncropped pages instead of cropping them');
});

test('the sequence variant slices one capture into scroll-depth crops instead of needing several images', () => {
  const comp = section('LyftComposition');
  assert.match(comp, /const source = images\[0\]/);
  assert.match(comp, /block\.positions \|\| \[0, 45, 90\]/);
  assert.match(comp, /objectPosition: `50% \$\{y\}%`/);
});
