import fs from 'node:fs';
import path from 'node:path';
import {createServer} from 'vite';
import {renderToString} from 'react-dom/server';
import React from 'react';
import {validateRedirects,redirectPage,pagePath} from './redirects.mjs';
import {PATH_ALIASES} from '../src/taxonomy.js';
const settings=JSON.parse(fs.readFileSync('content/settings.json'));
const reel=JSON.parse(fs.readFileSync('content/reel.json'));
const projects=fs.readdirSync('content/projects').filter(f=>f.endsWith('.json')).map(f=>JSON.parse(fs.readFileSync('content/projects/'+f))).filter(p=>p.published);
const collectionsDir='content/collections';
const collections=fs.existsSync(collectionsDir)?fs.readdirSync(collectionsDir).filter(f=>f.endsWith('.json')).map(f=>JSON.parse(fs.readFileSync(collectionsDir+'/'+f))).filter(c=>c.published):[];
const experiments=fs.readdirSync('content/experiments').filter(f=>f.endsWith('.json')).map(f=>JSON.parse(fs.readFileSync('content/experiments/'+f))).filter(e=>e.published);
const experimentRoutes=experiments.filter(e=>e.detailUrl).map(e=>e.detailUrl.replace(/^\//,''));
const routes=['','about','resume','contact','experiments',...Object.keys(PATH_ALIASES),...projects.map(p=>p.slug),...collections.map(c=>c.slug),...experimentRoutes];
const unlistedRoutes=['reel'];
// Each page gets exactly one description below, so the template's site-wide one is removed
// here (otherwise every page carried two, and search engines tend to read the first). Pages
// without their own summary keep the template's text, which is what they showed before.
const rawTemplate=fs.readFileSync('dist/client/index.html','utf8');
const defaultDescription=(rawTemplate.match(/<meta\s+name="description"\s+content="([^"]*)"/i)||[])[1];
const template=rawTemplate.replace(/\s*<meta\s+name="description"[^>]*>/gi,'');
const escape=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const server=await createServer({configFile:false,server:{middlewareMode:true},appType:'custom',optimizeDeps:{noDiscovery:true,include:[]}});
try{
 const {App}=await server.ssrLoadModule('/src/App.jsx');
 for(const route of [...routes,...unlistedRoutes,'404']){
  globalThis.location=new URL('/'+route,'https://preview.invalid');
  const p=projects.find(p=>p.slug===route);
  const col=!p&&collections.find(c=>c.slug===route);
  const exp=!p&&!col&&experiments.find(e=>e.detailUrl==='/'+route);
  const title=(p?.title||col?.company||exp?.title||({about:'About',resume:'Experience',contact:'Contact',experiments:'Experiments',reel:reel.title,'404':'Page not found'}[route])||'Brand systems. Clearer stories.')+' | Ayodeji Akintilo';
  const pageDesc=p?.summary||col?.scope||exp?.summary||(route==='reel'?reel.intro:null);
  const desc=pageDesc||settings.intro;
  const metaDesc=pageDesc?escape(pageDesc):(defaultDescription??escape(settings.intro));
  let meta=`<meta name="description" content="${metaDesc}"><meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(desc)}"><meta property="og:type" content="website">`;
  // 404 and unlisted pages are noindex (2026-12). Canonical URLs end in a slash, matching how
  // GitHub Pages serves each prerendered folder (/visa/), so search engines see one address.
  if(settings.siteUrl&&!unlistedRoutes.includes(route)&&route!=='404'){
    const canonical=new URL(pagePath(route),settings.siteUrl).href;
    meta+=`<link rel="canonical" href="${escape(canonical)}"><meta property="og:url" content="${escape(canonical)}">`;
    const coverSrc=p?.socialImage||p?.cover||col?.cover||exp?.cover;
    const coverUrl=coverSrc?new URL(coverSrc,settings.siteUrl).href:null;
    if(coverUrl)meta+=`<meta property="og:image" content="${escape(coverUrl)}">`;
    meta+=`<meta name="twitter:card" content="${coverUrl?'summary_large_image':'summary'}"><meta name="twitter:title" content="${escape(title)}"><meta name="twitter:description" content="${escape(desc)}">`;
    if(coverUrl)meta+=`<meta name="twitter:image" content="${escape(coverUrl)}">`;
  }
  else meta+='<meta name="robots" content="noindex,nofollow">';
  const html=template.replace(/<title>.*?<\/title>/,`<title>${escape(title)}</title>`).replace('</head>',meta+'</head>').replace('<div id="root"></div>',`<div id="root">${renderToString(React.createElement(App))}</div>`);
  const file=route==='404'?'dist/client/404.html':path.join('dist/client',route,'index.html');
  const descriptions=(html.match(/<meta\s+name="description"/gi)||[]).length;
  if(descriptions!==1)throw new Error(`${file} has ${descriptions} meta descriptions; expected exactly one.`);
  fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,html);
 }
 // Sunset and legacy routes (2026-12): content/redirects.json, built by scripts/redirects.mjs.
 // Not listed in the sitemap and marked noindex.
 const {redirects}=JSON.parse(fs.readFileSync('content/redirects.json'));
 validateRedirects(redirects,routes);
 for(const r of redirects){
  fs.mkdirSync(path.join('dist/client',r.from),{recursive:true});fs.writeFileSync(path.join('dist/client',r.from,'index.html'),redirectPage(r,settings.siteUrl));
 }
 if(settings.siteUrl)fs.writeFileSync('dist/client/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routes.map(r=>`<url><loc>${escape(new URL(pagePath(r),settings.siteUrl).href)}</loc></url>`).join('')}</urlset>`);
 fs.writeFileSync('dist/client/robots.txt',settings.siteUrl?'User-agent: *\nAllow: /\nDisallow: /admin/\nSitemap: '+new URL('/sitemap.xml',settings.siteUrl).href:'User-agent: *\nDisallow: /');
 console.log(`Prerendered ${routes.length+unlistedRoutes.length} routes and 404 page.`);
}finally{await server.close();}
