import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {validateRedirects,redirectPage,pagePath} from '../scripts/redirects.mjs';

const {redirects}=JSON.parse(fs.readFileSync(new URL('../content/redirects.json',import.meta.url)));

test('legacy redirects keep the migration paths', ()=>{
  const map=Object.fromEntries(redirects.map(r=>[r.from,r.to]));
  assert.equal(map['mongodb-brand-campaign-mission-critical'],'/dream-big#for-giant-ideas');
  assert.equal(map['mongodb-ipo-launch'],'/mongodb-ipo-nasdaq-debut');
  assert.equal(map['brand-systems-and-web-performance'],'/?category=Brand%20Systems#work');
});

test('a redirect cannot shadow a published page or repeat', ()=>{
  assert.throws(()=>validateRedirects([{from:'visa',to:'/'}],['visa']),/both a published page/);
  assert.throws(()=>validateRedirects([{from:'a-b',to:'/'},{from:'a-b',to:'/x'}],[]),/listed twice/);
  assert.throws(()=>validateRedirects([{from:'Bad Slug',to:'/'}],[]),/lowercase slug/);
  assert.throws(()=>validateRedirects([{from:'old',to:'https://akintilo.com/x'}],[]),/site path/);
  assert.doesNotThrow(()=>validateRedirects(redirects,['dream-big','mongodb-ipo-nasdaq-debut']));
});

test('redirect pages are noindex, forward with the anchor and canonicalize without it', ()=>{
  const html=redirectPage({to:'/dream-big#for-giant-ideas',label:'the For Giant Ideas campaign'},'https://preview.akintilo.com');
  assert.match(html,/<meta name="robots" content="noindex">/);
  assert.match(html,/<link rel="canonical" href="https:\/\/preview\.akintilo\.com\/dream-big\/">/);
  assert.match(html,/location\.replace\("\/dream-big#for-giant-ideas"\)/);
  assert.match(html,/Continue to the For Giant Ideas campaign/);
});

test('every redirect target that names a section has a matching anchor', ()=>{
  for(const {to} of redirects){
    const m=to.match(/^\/([a-z0-9-]+)#([a-z0-9-]+)$/);
    if(!m)continue;
    const project=JSON.parse(fs.readFileSync(new URL(`../content/projects/${m[1]}.json`,import.meta.url)));
    assert.ok(project.blocks.some(b=>b.anchor===m[2]),`${to} has no block with anchor "${m[2]}"`);
  }
});

test('page paths end in a slash, like the prerendered folders', ()=>{
  assert.equal(pagePath(''),'/');
  assert.equal(pagePath('visa'),'/visa/');
  assert.equal(pagePath('/dream-big'),'/dream-big/');
});
