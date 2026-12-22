import LinkArrow from './LinkArrow.jsx';
import LetterPuzzle from './LetterPuzzle.jsx';
import ExperienceTimeline from './ExperienceTimeline.jsx';
import {FlowGame,FormFitGame} from './HeroGames.jsx';
import {MindInMotion,CareerTimeline,ExploreScroll} from './AboutExperience.jsx';
import {experimentLinks} from './experimentLinks.js';
import React, {useState, useEffect, useRef, useLayoutEffect, useId, useContext, createContext} from 'react';
import {flushSync} from 'react-dom';
import {HiArrowLongRight} from 'react-icons/hi2';
import settings from '../content/settings.json';
import reel from '../content/reel.json';
import {bentoShapeFor} from './bento.js';
import {justifiedTargetHeight, computeJustifiedRows, computeFeatureStack} from './justified.js';
import {isLongFormPresentation, longFormAriaLabel} from './longform.js';
import {FIELD, buildField, stepLine} from './heroLineField.js';
import {HERO_STAGE_COUNT, HERO_STAGE_TIMELINE, HERO_FINDING_TITLE, typedLength} from './appomniHeroDemo.js';
import {CATEGORIES, PATH_ALIASES, CATEGORY_LABELS, COMPANY_FILTERS, companyMatches, workSelection, workSelectionURL, projectMatches} from './taxonomy.js';
import recommendationData from '../content/recommendations.json';
import {comparisonPosition, featuredSlides, presentationURL, resolvePresentMode} from './presentation.js';
import {nextProject, isCurrentPath} from './navigation.js';
// GA4-ready measurement (2026-11): pushes to the existing GTM dataLayer (container
// GTM-M57JKC34, loaded site-wide in index.html). Inert on its own -- no network call,
// no new tag -- until GTM is configured to pick these events up. SSR-safe since
// prerender.mjs renders to string server-side, where window doesn't exist.
function track(event,params={}){
  if(typeof window==='undefined')return;
  window.dataLayer=window.dataLayer||[];
  window.dataLayer.push({event,...params});
}
const files=import.meta.glob('../content/projects/*.json',{eager:true,import:'default'});
const projects=Object.values(files).filter(p=>p.published).sort((a,b)=>a.order-b.order);
const experimentFiles=import.meta.glob('../content/experiments/*.json',{eager:true,import:'default'});
const experiments=Object.values(experimentFiles).filter(e=>e.published).sort((a,b)=>a.order-b.order);
const collectionFiles=import.meta.glob('../content/collections/*.json',{eager:true,import:'default'});
const collections=Object.values(collectionFiles).filter(c=>c.published).sort((a,b)=>(a.order||0)-(b.order||0));
const aliases=PATH_ALIASES;
const recommendations=(recommendationData.recommendations||[]).filter(r=>r.published);
// The homepage lands on 'Selected' (the curated featured grid, no chip pressed). 'All' is a
// real filter showing every published project, reachable at /?category=All (2026-12).

// Presentation view (2026-12): ?view=present turns it on and ?view=normal turns it off; the
// choice is remembered in this browser, so it is set once for a whole interview. It expands
// guide viewers and slide sequences and quiets the site chrome; content and order are the same.
export const PresentContext=createContext(false);
function readPresentMode(){if(typeof window==='undefined')return false;const v=new URLSearchParams(location.search).get('view');let saved=false;try{saved=localStorage.getItem('presentView')==='1';if(v==='present')localStorage.setItem('presentView','1');if(v==='normal')localStorage.removeItem('presentView');}catch{}return resolvePresentMode(v,saved);}

export function safeURL(value){try {const u=new URL(value,location.origin);return ['http:','https:'].includes(u.protocol)?u.href:'';}catch{return '';}}
export function mediaURL(value){if(!value)return '';return value.startsWith('/media/')?value:safeURL(value);}
function Arrow(){return <HiArrowLongRight aria-hidden="true" className="arrow"/>;}
function Text({children}){return String(children||'').split('\n\n').filter(Boolean).map((p,i)=><p key={i}>{p}</p>);}
// Reusable image-loading/failure component (2026-10) -- see .img-media/.img-fallback in
// styles.css. Checks img.complete on mount so an image the browser already finished
// loading before React attached listeners (common for prerendered/cached pages) is
// marked loaded immediately, instead of getting stuck showing the loading placeholder
// forever. A failed load is retried once (2026-12) before the plain, accessible fallback
// shows: a single dropped request, or a lazy image that reports complete with no pixels
// before it has really loaded, would otherwise leave "Image unavailable" in place for good.
function Img({src, alt, width, height, className='', loading='lazy', style}) {
  const ref = useRef(null);
  const [status, setStatus] = useState('loading');
  const [attempt, setAttempt] = useState(0);
  const fail = () => {
    if (attempt === 0) { setAttempt(1); setStatus('loading'); }
    else setStatus('error');
  };
  useEffect(() => {
    const el = ref.current;
    if (el && el.complete) { if (el.naturalWidth > 0) setStatus('loaded'); else if (attempt === 0) fail(); }
  }, []);
  if (!src || status === 'error') {
    return <span className={`img-fallback ${className}`.trim()} style={style} role="img" aria-label={alt || 'Image unavailable'}>
      <span aria-hidden="true">Image unavailable</span>
    </span>;
  }
  return <img
    ref={ref}
    className={`img-media ${status} ${className}`.trim()}
    src={attempt ? `${src}${src.includes('?') ? '&' : '?'}retry=1` : src}
    alt={alt}
    width={width}
    height={height}
    loading={loading}
    decoding="async"
    style={style}
    onLoad={() => setStatus('loaded')}
    onError={fail}
  />;
}
function Video({block,context}){const [play,setPlay]=useState(false);const playedRef=useRef(false);const source=block.file||block.url||'';const media=mediaURL(source);const isVideoFile=source.startsWith('/media/')||/\.mp4(?:$|\?)/i.test(source);let host='';try{host=new URL(media).hostname;}catch{}const trusted=['www.youtube.com','www.youtube-nocookie.com','player.vimeo.com'].includes(host);const loop=block.playback!=='controls';const onPlayStart=()=>{if(context==='reel'&&!playedRef.current){playedRef.current=true;track('reel_play',{title:block.title});}};const onLoadClick=()=>{setPlay(true);onPlayStart();};return <section className="video-block"><h3>{block.title}</h3>{isVideoFile?<video className="project-video" style={Number(block.width)&&Number(block.height)?{aspectRatio:`${block.width}/${block.height}`,width:Number(block.maxWidth)?`min(100%, ${Number(block.maxWidth)}px, calc(82vh * ${block.width} / ${block.height}))`:`min(100%, calc(82vh * ${block.width} / ${block.height}))`,marginInline:'auto'}:undefined} autoPlay={loop} muted={loop} loop={loop} controls playsInline preload="metadata" poster={block.poster?mediaURL(block.poster):undefined} onPlay={onPlayStart}><source src={media}/></video>:trusted?play?<iframe title={block.title||'Project video'} src={media} allow="fullscreen; picture-in-picture" loading="lazy" referrerPolicy="strict-origin-when-cross-origin"/>:<button className="video-load" onClick={onLoadClick}>Load video <Arrow/><small>Video loads from {host} when you choose to play.</small></button>:media?<a className="text-link" href={media} target="_blank" rel="noreferrer">View embedded project <Arrow/></a>:null}{block.caption&&<p className="justified-caption">{block.caption}</p>}</section>;}
// Deterministic bento grid (2026-10): tile shapes are a fixed 12-column CSS Grid with
// constant row-spans per shape -- see .gallery.layout-bento in styles.css. There is no
// runtime measurement here (no ResizeObserver, no getBoundingClientRect, no rAF, no
// image-load listener, no dynamically assigned gridRowEnd/gridColumnEnd): a tile's size
// comes entirely from its `size` value and the CSS rule for that shape, so it can never
// get stuck mid-calculation the way the old measured version did. New shape names are
// square/landscape/portrait/feature/wide; the old small/medium/large/wide/auto values
// from existing content keep working via bentoShapeFor's alias map (src/bento.js,
// unit-tested directly in tests/bento.test.mjs).
function BentoGallery({block}){
  const images=block.images||[];
  const [lightboxIndex,setLightboxIndex]=useState(null);
  const triggerRef=useRef(null);
  const openLightbox=(event,index)=>{triggerRef.current=event.currentTarget;setLightboxIndex(index);};
  return <div className="gallery layout-bento">
    {images.map((im,j)=>{
      const shape=bentoShapeFor(im.size||'auto');
      const fit=im.fit==='cover'?'cover':'contain';
      const position=['top','bottom','left','right'].includes(im.position)?im.position:'center';
      const tileClass=im.boundedHeight?'bento-tile bounded-mobile':'bento-tile';
      return <figure key={j} className={tileClass} data-shape={shape}>
        <button
          type="button"
          className="bento-trigger"
          aria-label={`View full size: ${imageAccessibleName(im,j+1,images.length)}`}
          onClick={(event)=>openLightbox(event,j)}
        >
          <Img src={mediaURL(im.image)} alt={im.alt||''} loading="lazy" style={{objectFit:fit,objectPosition:position}}/>
        </button>
        {im.caption&&<figcaption className="bento-caption">{im.caption}</figcaption>}
      </figure>;
    })}
    {lightboxIndex!==null&&(
      <Lightbox
        images={images}
        index={lightboxIndex}
        onClose={()=>setLightboxIndex(null)}
        onNavigate={(dir)=>setLightboxIndex((current)=>(current+dir+images.length)%images.length)}
        restoreFocusRef={triggerRef}
      />
    )}
  </div>;
}
// Plain same-size grid for images that already share a common aspect ratio -- no shape
// logic, reuses the generic .gallery.columns-N rules.
function UniformGallery({block}){const images=block.images||[];return <div className={`gallery layout-uniform columns-${block.columns||'2'}`}>{images.map((im,j)=><figure key={j}><Img src={mediaURL(im.image)} alt={im.alt||''} loading="lazy"/>{im.caption&&<figcaption>{im.caption}</figcaption>}</figure>)}</div>;}
// Ad formats at one shared scale (2026-12, opt-in layout "formats"). The first image is
// the lead format at left; the rest stack to its right in rows set by each image's `row`
// (1, 2, ...). Widths come from each file's pixel width, so a 320x50 strip stays small
// beside a 300x600 tower, the way the formats relate in real life: nothing is stretched
// or cropped. Below 1100px the set wraps at native CSS size (file pixels / pixelRatio),
// so tall formats pair only when both fit at a readable size and each wide format takes
// its own row. Optional packRows: a row's formats sit side by side from the left instead of
// at opposite edges. Images need width/height. Opens the shared Lightbox.
function FormatsGallery({block}){
  const images=block.images||[];
  const [lightboxIndex,setLightboxIndex]=useState(null);
  const triggerRef=useRef(null);
  if(!images.length) return null;
  const pixelRatio=Number(block.pixelRatio)||1;
  const gap=30*pixelRatio;
  const pct=(part,whole)=>`${(part/whole*100).toFixed(4)}%`;
  const [lead,...rest]=images.map((im,index)=>({...im,index}));
  const rows=[];
  rest.forEach((im,i)=>{const key=Number(im.row)||i+1;let row=rows.find((r)=>r.key===key);if(!row){row={key,items:[]};rows.push(row);}row.items.push(im);});
  rows.sort((a,b)=>a.key-b.key);
  const rowWidth=(row)=>row.items.reduce((sum,im)=>sum+(im.width||0),0)+gap*(row.items.length-1);
  const stackWidth=Math.max(0,...rows.map(rowWidth));
  const total=(lead.width||0)+(rows.length?gap+stackWidth:0);
  const openLightbox=(event,index)=>{triggerRef.current=event.currentTarget;setLightboxIndex(index);};
  const item=(im,shareOf)=>(
    <figure key={im.index} className={`formats-item${im.width>im.height?' is-wide':''}`} style={{'--formats-share':pct(im.width,shareOf),'--formats-native':`${Math.round(im.width/pixelRatio)}px`}}>
      <button type="button" className="formats-trigger" aria-label={`View full size: ${viewerImage(im,im.index+1,images.length).label}`} onClick={(event)=>openLightbox(event,im.index)}>
        <Img src={mediaURL(im.image)} alt={im.alt||''} width={im.width} height={im.height} loading="lazy"/>
      </button>
    </figure>
  );
  return <div className="gallery layout-formats">
    <div className="formats-field">
      <div className="formats-stage">
        {item(lead,total)}
        {rows.length>0&&<div className="formats-stack" style={{'--formats-share':pct(stackWidth,total)}}>
          {rows.map((row,i)=><div key={row.key} className="formats-row" style={{'--formats-row-gap':i?pct(gap,stackWidth):'0%',...(block.packRows?{justifyContent:'flex-start',columnGap:pct(gap,stackWidth)}:{})}}>{row.items.map((im)=>item(im,stackWidth))}</div>)}
        </div>}
      </div>
    </div>
    {lightboxIndex!==null&&(
      <Lightbox
        images={images}
        index={lightboxIndex}
        onClose={()=>setLightboxIndex(null)}
        onNavigate={(dir)=>setLightboxIndex((current)=>(current+dir+images.length)%images.length)}
        restoreFocusRef={triggerRef}
      />
    )}
  </div>;
}
function imageAccessibleName(image, position, total) {
  return image.caption || image.alt || `Image ${position} of ${total}`;
}
// What the viewer opens for a gallery image. Optional fullImage/fullImageAlt (2026-12)
// let a cropped detail on the page open its complete source sheet instead.
function viewerImage(image, position, total) {
  if (image.fullImage) {
    const alt = image.fullImageAlt || image.alt || '';
    return {src: image.fullImage, alt, label: image.caption || alt || `Image ${position} of ${total}`};
  }
  return {src: image.image, alt: image.alt || '', label: imageAccessibleName(image, position, total)};
}

function Lightbox({images, index, onClose, onNavigate, restoreFocusRef}) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const figureRef = useRef(null);
  // Optional viewerZoom (2026-12): an image can be opened at its full pixel size, scrolling
  // inside the viewer. While zoomed, arrow keys scroll the image instead of changing it.
  const [zoomed, setZoomed] = useState(false);
  const zoomedRef = useRef(false);
  useEffect(() => { setZoomed(false); }, [index]);
  useEffect(() => { zoomedRef.current = zoomed; if (zoomed) figureRef.current?.focus(); }, [zoomed]);
  // Handlers live in a ref (2026-12) so the effect below runs once per opening. Callers pass
  // inline functions, and re-running it on every render sent focus back to the trigger.
  const handlers = useRef({onClose, onNavigate});
  handlers.current = {onClose, onNavigate};
  useEffect(() => {
    closeRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === 'Escape') { handlers.current.onClose(); return; }
      if (zoomedRef.current && event.key.startsWith('Arrow')) return;
      if (event.key === 'ArrowLeft') { handlers.current.onNavigate(-1); return; }
      if (event.key === 'ArrowRight') { handlers.current.onNavigate(1); return; }
      if (event.key === 'Tab') {
        const focusable = Array.from(dialogRef.current?.querySelectorAll('button') || []);
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
      restoreFocusRef?.current?.focus();
    };
  }, []);
  const image = images[index];
  const view = viewerImage(image, index + 1, images.length);
  const label = view.label;
  const canZoom = !!image.viewerZoom;
  return (
    <div
      ref={dialogRef}
      className="lightbox-overlay active"
      role="dialog"
      aria-modal="true"
      aria-label={label}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <button ref={closeRef} className="lightbox-close" aria-label="Close image viewer" onClick={onClose}>&times;</button>
      {canZoom && <button type="button" className="lightbox-zoom" aria-pressed={zoomed} onClick={() => setZoomed((z) => !z)}>{zoomed ? 'Fit to screen' : 'Zoom to full size'}</button>}
      {images.length > 1 && <button className="lightbox-prev" aria-label="Previous image" onClick={() => onNavigate(-1)}>&lsaquo;</button>}
      <figure
        ref={figureRef}
        tabIndex={zoomed ? 0 : undefined}
        aria-label={zoomed ? `${label}, full size. Scroll to explore.` : undefined}
        onClick={canZoom ? () => setZoomed((z) => !z) : undefined}
        className={`lightbox-figure${image.viewerPan && !zoomed ? ' pan-x' : ''}${canZoom ? ' zoomable' : ''}${zoomed ? ' zoomed' : ''}`}>
        <Img className="lightbox-img" src={mediaURL(view.src)} alt={view.alt} loading="eager" />
        {image.caption && <figcaption className="lightbox-caption">{image.caption}</figcaption>}
      </figure>
      {images.length > 1 && <button className="lightbox-next" aria-label="Next image" onClick={() => onNavigate(1)}>&rsaquo;</button>}
    </div>
  );
}

function JustifiedGallery({block}) {
  const ref = useRef(null);
  const [containerWidth, setContainerWidth] = useState(1200);
  const [viewportWidth, setViewportWidth] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const triggerRef = useRef(null);
  const images = block.images || [];
  useEffect(() => {
    const gallery = ref.current;
    if (!gallery) return;
    const observer = new ResizeObserver(([entry]) => {
      const width = entry?.contentRect.width;
      if (width) setContainerWidth(width);
      setViewportWidth(window.innerWidth);
    });
    observer.observe(gallery);
    return () => observer.disconnect();
  }, []);
  const gap = containerWidth >= 640 ? 12 : 8;
  // Optional stackBelow (viewport px, 2026-12): one image per row below that width.
  const stack = !!block.stackBelow && viewportWidth !== null && viewportWidth < Number(block.stackBelow);
  // Optional mobileImage (2026-12): a one-column gallery shows this instead, e.g. a tighter
  // crop that stays readable on a phone. The viewer still opens fullImage or image.
  const oneColumn = stack || (!!block.stackOnPhone && containerWidth <= 560);
  const shown = oneColumn ? images.map((im) => im.mobileImage ? {...im, image: im.mobileImage, width: im.mobileWidth || im.width, height: im.mobileHeight || im.height, alt: im.mobileAlt || im.alt} : im) : images;
  // Optional pairBelow (viewport px, 2026-12): two images per row below that width.
  const pairs = !!block.pairBelow && viewportWidth !== null && viewportWidth < Number(block.pairBelow);
  const rows = computeJustifiedRows(shown, containerWidth, gap, {singleRow: !!block.singleRow, stackOnPhone: !!block.stackOnPhone, stack, pairs, perRow: block.perRow});
  // Optional featureStack (2026-12): the first image beside the rest stacked in a narrower
  // column, both columns ending level. Falls back to the rows above when the gallery is one
  // column. 26px is the room a one-line caption takes between stacked images.
  const featureStack = block.featureStack && !oneColumn && containerWidth > 560 ? computeFeatureStack(shown, containerWidth, gap, 26) : null;
  const openLightbox = (event, index) => {
    triggerRef.current = event.currentTarget;
    setLightboxIndex(index);
  };
  const tile = (image, index, width, height) => (
    <figure key={index} style={{width}}>
      <button type="button" className={`justified-trigger${image.cutout ? ' is-cutout' : ''}`} style={{height}} aria-label={`View full size: ${viewerImage(image, index + 1, images.length).label}`} onClick={(event) => openLightbox(event, index)}>
        <Img src={mediaURL(image.image)} alt={image.alt || ''} width={image.width} height={image.height} loading="lazy" />
      </button>
      {image.caption && <figcaption className="justified-caption">{image.caption}</figcaption>}
    </figure>
  );
  return (
    <div ref={ref} className="gallery layout-justified">
      {featureStack && (
        <div className={`feature-stack${block.featureSide==='right'?' feature-right':''}`} style={{gap}}>
          {tile(shown[0], 0, featureStack.featureWidth, featureStack.height)}
          <div className="feature-stack-column" style={{width: featureStack.stackWidth, gap}}>
            {shown.slice(1).map((image, i) => tile(image, i + 1, featureStack.stackWidth, featureStack.stack[i]))}
          </div>
        </div>
      )}
      {!featureStack && rows.map((row, i) => (
        // Optional centerRows (2026-12): a row narrower than the column, e.g. one image held
        // back by its maxWidth, sits centered instead of at the left edge. Optional alignCenter
        // (2026-12): such an image also sits at the row's vertical middle, not its baseline.
        <div key={i} className={`justified-row${row.incomplete ? ' incomplete' : ''}`} style={{gap, justifyContent: block.centerRows ? 'center' : undefined}}>
          {row.images.map((image) => (
            <figure key={image.index} style={{width: image.ratio * (image.displayHeight || row.height), alignSelf: image.displayHeight ? (block.alignCenter ? 'center' : 'flex-end') : undefined}}>
              <button
                type="button"
                className={`justified-trigger${image.cutout ? ' is-cutout' : ''}`}
                style={{height: image.displayHeight || row.height}}
                aria-label={`View full size: ${viewerImage(image, image.index + 1, images.length).label}`}
                onClick={(event) => openLightbox(event, image.index)}
              >
                <Img
                  src={mediaURL(image.image)}
                  alt={image.alt || ''}
                  width={image.width}
                  height={image.height}
                  loading="lazy"
                />
              </button>
              {image.caption && <figcaption className="justified-caption">{image.caption}</figcaption>}
            </figure>
          ))}
        </div>
      ))}
      {block.caption && <p className="justified-caption gallery-caption">{block.caption}</p>}
      {lightboxIndex !== null && (
        <Lightbox
          images={images}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={(dir) => setLightboxIndex((current) => (current + dir + images.length) % images.length)}
          restoreFocusRef={triggerRef}
        />
      )}
    </div>
  );
}

// Composed device scenes (2026-12, opt-in "scene" block and project heroScene). Real screen
// exports sit inside CSS-drawn device chrome (no baked-in mockups); each screen opens its own
// flat export in the shared viewer. variant "monitor": one screen in a front-facing desktop
// monitor. variant "browsers": two staggered browser windows, side by side so neither covers
// the other's content. Below 900px the stagger goes; on phones the chrome simplifies (CSS).
function SceneBlock({block, eager = false}) {
  const screens = block.screens || [];
  const [index, setIndex] = useState(null);
  const triggerRef = useRef(null);
  if (!screens.length) return null;
  // variant "pages" (2026-12): printed pages side by side on a light field, each page's
  // width share set by its `share` (e.g. 58 and 42), stacked full width on phones.
  const variant = ['monitor', 'pages'].includes(block.variant) ? block.variant : 'browsers';
  const open = (event, i) => { triggerRef.current = event.currentTarget; setIndex(i); };
  const shot = (s, i) => (
    <button type="button" className="scene-trigger" aria-label={`View full size: ${s.caption || s.alt || `Screen ${i + 1}`}`} onClick={(event) => open(event, i)}>
      <Img src={mediaURL(s.image)} alt={s.alt || ''} width={s.width} height={s.height} loading={eager ? 'eager' : 'lazy'} />
    </button>
  );
  return (
    <figure className={`scene scene-${variant}`} style={block.background ? {'--scene-bg': block.background} : undefined}>
      <div className="scene-canvas">
        {variant === 'monitor' ? (
          <div className="monitor">
            <div className="monitor-bezel">{shot(screens[0], 0)}</div>
            <div className="monitor-stand" aria-hidden="true"><span className="monitor-neck" /><span className="monitor-foot" /></div>
          </div>
        ) : variant === 'pages' ? (
          <div className="scene-pages-row">
            {screens.map((s, i) => <div key={i} className="scene-page" style={{'--share': Number(s.share) || 1}}>{shot(s, i)}</div>)}
          </div>
        ) : screens.map((s, i) => (
          <div key={i} className={`scene-window scene-window-${i + 1}`}>
            <div className="scene-browser">
              <div className="browser-bar" aria-hidden="true"><i /><i /><i /></div>
              {shot(s, i)}
            </div>
            {s.caption && <p className="scene-window-caption">{s.caption}</p>}
          </div>
        ))}
      </div>
      {variant === 'monitor' && screens[0].caption && <figcaption>{screens[0].caption}</figcaption>}
      {block.caption && <figcaption>{block.caption}</figcaption>}
      {index !== null && (
        <Lightbox images={screens} index={index} onClose={() => setIndex(null)}
          onNavigate={(dir) => setIndex((current) => (current + dir + screens.length) % screens.length)} restoreFocusRef={triggerRef} />
      )}
    </figure>
  );
}

// Guide viewer (2026-12, opt-in "guide" block): one large sheet at a time, chosen from a
// named tab list (arrow keys, Home and End, visible focus, the current sheet marked), with
// the shared viewer for full-size zoom. Only the selected sheet loads, and every sheet keeps
// its own width and height so switching doesn't shift the layout. Nothing advances on its own.
function GuideViewer({block}) {
  const sheets = block.sheets || [];
  const present = useContext(PresentContext);
  const [all, setAll] = useState(present);
  const [openAt, setOpenAt] = useState(null);
  const [current, setCurrent] = useState(() => Math.min(Math.max(0, Number(block.defaultIndex) || 0), Math.max(0, sheets.length - 1)));
  const [open, setOpen] = useState(false);
  const zoomRef = useRef(null);
  const tabRefs = useRef([]);
  const id = useId();
  if (!sheets.length) return null;
  const sheet = sheets[current];
  const select = (i, focus) => { setCurrent(i); if (focus) tabRefs.current[i]?.focus(); };
  const onKeyDown = (event) => {
    const step = {ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1}[event.key];
    const target = step !== undefined ? (current + step + sheets.length) % sheets.length : event.key === 'Home' ? 0 : event.key === 'End' ? sheets.length - 1 : null;
    if (target === null) return;
    event.preventDefault();
    select(target, true);
  };
  const viewerSheets = sheets.map((s) => ({...s, caption: s.label, viewerZoom: true, viewerPan: true}));
  const allToggle = <button type="button" className="guide-all text-link" aria-expanded={all} onClick={() => setAll((a) => !a)}>{all ? 'Show one page at a time' : `Show all ${sheets.length} pages`}</button>;
  // Show all (2026-12): every page in normal page flow, labelled, for screen sharing and
  // continuous reading. Presentation view starts here.
  if (all) return (
    <figure className="guide-viewer guide-all-pages">
      <div className="guide-all-bar"><span className="eyebrow">{block.label || 'Guide pages'} · {sheets.length} pages</span>{allToggle}</div>
      <ol className="guide-all-list">
        {sheets.map((s, i) => (
          <li key={i} className="guide-all-item">
            <p className="guide-all-label">{s.label}</p>
            <button type="button" className="guide-sheet" aria-label={`View full size: ${s.label}`} onClick={(e) => { zoomRef.current = e.currentTarget; setCurrent(i); setOpenAt(i); }}>
              <Img src={mediaURL(s.image)} alt={s.alt || ''} width={s.width} height={s.height} loading="lazy" />
            </button>
          </li>
        ))}
      </ol>
      {block.caption && <figcaption>{block.caption}</figcaption>}
      {openAt !== null && (
        <Lightbox images={viewerSheets} index={openAt} onClose={() => setOpenAt(null)}
          onNavigate={(dir) => setOpenAt((c) => (c + dir + sheets.length) % sheets.length)} restoreFocusRef={zoomRef} />
      )}
    </figure>
  );
  return (
    <figure className="guide-viewer">
      <div className="guide-tabs" role="tablist" aria-label={block.label || 'Guide pages'} onKeyDown={onKeyDown}>
        {sheets.map((s, i) => (
          <button key={i} ref={(el) => { tabRefs.current[i] = el; }} type="button" role="tab" id={`${id}-tab-${i}`} className="guide-tab"
            aria-selected={i === current} aria-controls={`${id}-panel`} tabIndex={i === current ? 0 : -1} onClick={() => select(i)}>{s.label}</button>
        ))}
      </div>
      <div className="guide-panel" role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${current}`}>
        <button type="button" className="guide-sheet" aria-label={`View full size: ${sheet.label}`} onClick={() => setOpen(true)}>
          <Img key={sheet.image} src={mediaURL(sheet.image)} alt={sheet.alt || ''} width={sheet.width} height={sheet.height} loading="lazy" />
        </button>
        <div className="guide-meta">
          <span>{sheet.label} · {current + 1} of {sheets.length}</span>
          <span className="guide-actions"><button ref={zoomRef} type="button" className="guide-zoom" onClick={() => setOpen(true)}>View full size</button>{allToggle}</span>
        </div>
      </div>
      {block.caption && <figcaption>{block.caption}</figcaption>}
      {open && (
        <Lightbox images={viewerSheets} index={current} onClose={() => setOpen(false)}
          onNavigate={(dir) => setCurrent((c) => (c + dir + sheets.length) % sheets.length)} restoreFocusRef={zoomRef} />
      )}
    </figure>
  );
}

// Creative comparison (2026-12): two versions side by side at one height (stacked on a
// phone), each labelled and openable full size. An optional slider overlays them when both
// share a shape; it is opt-in and the side-by-side view is always one click away.
function Comparison({block}){
  const items=(block.items||[]).slice(0,2);
  const present=useContext(PresentContext);
  const canSlide=!!block.slider&&items.length===2&&items.every(i=>i.width&&i.height)&&Math.abs(items[0].width/items[0].height-items[1].width/items[1].height)<0.02;
  const [mode,setMode]=useState('side');
  const [pos,setPos]=useState(50);
  const id=useId();
  if(items.length<2)return null;
  const side=mode==='side'||!canSlide||present;
  const gallery={images:items.map(i=>({...i,caption:i.caption?`${i.label}. ${i.caption}`:i.label})),singleRow:true,stackOnPhone:true,stackBelow:block.stackBelow||600};
  return <figure className="comparison">
    {canSlide&&!present&&<div className="comparison-modes" role="group" aria-label="Comparison view"><button type="button" aria-pressed={side} onClick={()=>setMode('side')}>Side by side</button><button type="button" aria-pressed={!side} onClick={()=>setMode('slider')}>Slider</button></div>}
    {side?<JustifiedGallery block={gallery}/>:<div className="comparison-slider" style={{'--pos':pos+'%',aspectRatio:`${items[0].width}/${items[0].height}`}}>
      <Img className="comparison-under" src={mediaURL(items[1].image)} alt={items[1].alt||''} width={items[1].width} height={items[1].height}/>
      <Img className="comparison-over" src={mediaURL(items[0].image)} alt={items[0].alt||''} width={items[0].width} height={items[0].height}/>
      <span className="comparison-label is-left" aria-hidden="true">{items[0].label}</span><span className="comparison-label is-right" aria-hidden="true">{items[1].label}</span>
      <input className="comparison-range" type="range" min="0" max="100" value={pos} id={id} aria-label={`Reveal ${items[0].label} or ${items[1].label}`} aria-valuetext={`${pos}% ${items[0].label}`} onChange={e=>setPos(comparisonPosition(e.target.value))}/>
    </div>}
    {block.caption&&<figcaption>{block.caption}</figcaption>}
  </figure>;
}
// Campaign ecosystem (2026-12): an optional dominant composition, then labelled channel rows
// (email, mobile, print, ads, product UI...) at natural ratios, each with the image viewer.
function Ecosystem({block}){
  return <div className="ecosystem">
    {block.hero&&<JustifiedGallery block={{images:[block.hero],singleRow:true,centerRows:true}}/>}
    {(block.groups||[]).map((g,i)=><section className="ecosystem-group" key={i} aria-label={g.label||undefined}>
      {g.label&&<p className="eyebrow ecosystem-label">{g.label}</p>}
      <JustifiedGallery block={{images:g.images||[],perRow:g.perRow,singleRow:g.singleRow,stackOnPhone:g.stackOnPhone!==false,centerRows:g.centerRows}}/>
    </section>)}
    {block.caption&&<p className="gallery-caption">{block.caption}</p>}
  </div>;
}
// Presentation sequence (2026-12): the strongest slides large in page flow, the rest one
// click away in a continuous two-up sequence (already open in presentation view). Every
// slide opens the full-screen viewer, where the arrow keys step through the whole deck.
function PresentationBlock({block}){
  const slides=block.slides||[];
  const present=useContext(PresentContext);
  const [all,setAll]=useState(present);
  const [openAt,setOpenAt]=useState(null);
  const triggerRef=useRef(null);
  const {featured,rest}=featuredSlides(slides.length,block.featured);
  if(!slides.length)return null;
  const viewer=slides.map((s,i)=>({...s,caption:s.caption||`Slide ${i+1} of ${slides.length}`}));
  const slide=(i,large)=><figure key={i} className={`presentation-slide${large?' is-large':''}`}>
    <button type="button" className="justified-trigger" aria-label={`View slide ${i+1} of ${slides.length} full screen${slides[i].caption?': '+slides[i].caption:''}`} onClick={e=>{triggerRef.current=e.currentTarget;setOpenAt(i);}}>
      <Img src={mediaURL(slides[i].image)} alt={slides[i].alt||''} width={slides[i].width} height={slides[i].height} loading="lazy"/>
    </button>
    {slides[i].caption&&<figcaption className="justified-caption">{slides[i].caption}</figcaption>}
  </figure>;
  return <div className="presentation">
    {block.video&&<Video block={block.video}/>}
    {present?<div className="presentation-featured presentation-sequence">{slides.map((_,i)=>slide(i,true))}</div>:<><div className="presentation-featured">{featured.map(i=>slide(i,true))}</div>
    {rest.length>0&&<>
      <button type="button" className="presentation-toggle text-link" aria-expanded={all} onClick={()=>setAll(a=>!a)}>{all?'Show fewer slides':`Show all ${slides.length} slides`}<Arrow/></button>
      {all&&<div className="presentation-rest">{rest.map(i=>slide(i,false))}</div>}
    </>}</>}
    {block.caption&&<p className="gallery-caption">{block.caption}</p>}
    {openAt!==null&&<Lightbox images={viewer} index={openAt} onClose={()=>setOpenAt(null)} onNavigate={d=>setOpenAt(c=>(c+d+slides.length)%slides.length)} restoreFocusRef={triggerRef}/>}
  </div>;
}
// Optional still in a video pair (2026-12): an item with `image` instead of `file` shows the
// still beside the film, with the same title row so both start level, and opens in the viewer.
function PairImage({item}) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef(null);
  return (
    <section className="video-block pair-image">
      <h3>{item.title}</h3>
      <button ref={triggerRef} type="button" className="justified-trigger" aria-label={`View full size: ${item.caption || item.alt || item.title || 'Image'}`} onClick={() => setOpen(true)}>
        <Img src={mediaURL(item.image)} alt={item.alt || ''} width={item.width} height={item.height} loading="lazy" />
      </button>
      {item.caption && <p className="justified-caption">{item.caption}</p>}
      {open && <Lightbox images={[item]} index={0} onClose={() => setOpen(false)} onNavigate={() => {}} restoreFocusRef={triggerRef} />}
    </section>
  );
}

// AppOmni hero recreation (2026-12, opt-in "appomniHeroDemo" block): the AppOmni Web
// Design case study replaces a static screenshot of the homepage hero with a live
// recreation of it, so a reviewer can watch the same staged "SOC investigation builds
// itself" reveal the real site plays on load. Stage timing and the typed finding title
// live in appomniHeroDemo.js so they're directly testable; this component only owns the
// timers, the IntersectionObserver replay trigger, and the ambient grid.
//
// SSR/no-JS/reduced-motion safe by construction: every element's DEFAULT (unscoped) CSS
// rule is its FINISHED state -- fully built out, no .is-live ancestor needed -- so the
// prerendered HTML and a reduced-motion visit both show the completed investigation
// without any JS running. The staged, hidden-until-its-turn behaviour only exists under
// `.aohero.is-live`, a class this component adds itself once mounted, and only when
// prefers-reduced-motion is not set. See the "AppOmni hero recreation" rules in
// styles.css for both halves of that gating.
function AppomniHeroDemo({block}) {
  const rootRef = useRef(null);
  const [live, setLive] = useState(false);
  const [stage, setStage] = useState(0);
  const [typed, setTyped] = useState(0);
  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;
    setLive(true);
    let timers = [];
    const clearAll = () => { timers.forEach((t) => { clearTimeout(t); clearInterval(t); }); timers = []; };
    const playOnce = () => {
      clearAll();
      setStage(0); setTyped(0);
      HERO_STAGE_TIMELINE.forEach(([delay, s]) => {
        timers.push(setTimeout(() => {
          setStage((current) => Math.max(current, s));
          if (s === 1) {
            let tick = 0;
            const typeTimer = setInterval(() => {
              tick++;
              const len = typedLength(tick * 48);
              setTyped(len);
              if (len >= HERO_FINDING_TITLE.length) clearInterval(typeTimer);
            }, 48);
            timers.push(typeTimer);
          }
        }, delay));
      });
    };
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) playOnce();
      else { clearAll(); setStage(0); setTyped(0); }
    }, {threshold: 0.4});
    io.observe(root);
    return () => { io.disconnect(); clearAll(); };
  }, []);
  const on = (n) => stage >= n;
  const route = 'M 170,150 Q 330,58 505,116';
  return (
    <figure ref={rootRef} className={`aohero${live ? ' is-live' : ''}`}>
      <div className="aohero-grid" aria-hidden="true" />
      <div className="aohero-glow" aria-hidden="true"><i /><i /><i /></div>
      <div className="aohero-inner">
        <div className="aohero-copy">
          <h2>Prevent <em>SaaS and</em><br />
          <em>AI Security</em> Breaches</h2>
          <p>SaaS and AI apps unlock productivity but introduce new risks. Misconfigured apps, shadow access, and unsafe AI actions often go undetected. Gain complete visibility, granular control, and enterprise-grade governance without slowing innovation.</p>
          <div className="aohero-actions"><span className="aohero-btn">Explore the Platform</span><span className="aohero-btn is-outline">Get a Demo</span></div>
        </div>
        <div className="aohero-module" aria-hidden="true">
         <div className="aohero-stage">
          <div className={`aohero-panel aohero-finding${on(4) ? ' is-replaced' : ''}`}>
            <p className="aohero-finding-title">
              <span>{live ? HERO_FINDING_TITLE.slice(0, typed) : HERO_FINDING_TITLE}</span>
              {live && typed < HERO_FINDING_TITLE.length && <i className="aohero-caret" />}
            </p>
            <div className={`aohero-finding-top${on(2) ? ' is-active' : ''}`}><span className="aohero-sevpill">High</span><span className="aohero-obs">Observed by Marlin AI</span></div>
          </div>
          <div className={`aohero-panel aohero-p1${on(4) ? ' is-active' : ''}`}>
            <div className="aohero-p1-h">Alert Detail</div>
            <div className="aohero-p1-row"><span className={`aohero-badge${on(5) ? ' is-active' : ''}`}>High</span><span className={`aohero-alert-title${on(5) ? ' is-active' : ''}`}>Impossible travel activity detected</span></div>
            <div className="aohero-tabs"><span className="is-active">Details</span><span>Events</span><span>Rule Details</span></div>
            <div className="aohero-logic">
              <div className="aohero-logic-h">Detection Logic</div>
              <div className="aohero-logic-sub">All of the following conditions occur in 720 min:</div>
              <div className={`aohero-cond${on(6) ? ' is-active' : ''}`}>location <b>does not equal</b> previous</div>
              <div className={`aohero-cond${on(7) ? ' is-active' : ''}`}>impliedVelocity <b>is greater than</b> 600 mph</div>
              <div className={`aohero-cond-more${on(8) ? ' is-active' : ''}`}>+ 2 more conditions</div>
            </div>
          </div>
          <div className={`aohero-panel aohero-p2${on(7) ? ' is-active' : ''}`}>
            <div className="aohero-p2-h"><b>Location activity</b><span>2 locations, 41 min</span></div>
            <div className={`aohero-metrics-wrap${on(10) ? ' is-active' : ''}`}>
              <div className="aohero-metrics">
                <div className={`aohero-metric${on(10) ? ' is-active' : ''}`}><strong>5,690 mi</strong><small>Between<br />locations</small></div>
                <div className="aohero-metric-div" />
                <div className={`aohero-metric${on(10) ? ' is-active' : ''}`}><strong>41 min</strong><small>Between<br />sign-ins</small></div>
                <div className="aohero-metric-div" />
                <div className={`aohero-metric${on(10) ? ' is-active' : ''}`}><strong>8,327 mph</strong><small>Implied<br />velocity</small></div>
              </div>
            </div>
            <div className={`aohero-map-wrap${on(8) ? ' is-active' : ''}`}>
              <div className="aohero-map">
                <svg viewBox="100 30 560 403" preserveAspectRatio="xMidYMid slice">
                  <defs><pattern id="aohero-dt" width="13" height="13" patternUnits="userSpaceOnUse"><circle cx="6.5" cy="6.5" r="2.3" fill="#C9D5E6" /></pattern></defs>
                  <g fill="url(#aohero-dt)">
                    <path d="M130,95 C160,72 210,64 255,72 C290,78 315,92 312,112 C308,132 288,140 278,158 C268,178 258,200 246,222 C238,238 226,244 218,232 C208,216 200,192 186,172 C170,150 146,130 130,112 Z" />
                    <path d="M250,250 C268,240 288,244 296,262 C304,282 300,308 292,330 C284,354 274,378 262,392 C252,404 244,398 244,382 C244,360 248,336 246,312 C244,290 242,266 250,250 Z" />
                    <path d="M470,100 C492,92 516,94 530,102 C542,110 540,124 530,132 C518,142 500,146 486,142 C472,138 462,126 464,114 C465,106 467,102 470,100 Z" />
                    <path d="M476,168 C510,160 552,164 574,180 C590,192 588,214 578,236 C568,258 556,282 546,306 C538,326 528,342 516,340 C504,338 498,322 494,304 C490,282 484,258 478,234 C472,210 468,184 476,168 Z" />
                    <path d="M540,80 C590,66 660,62 720,72 C776,82 816,98 824,120 C830,138 812,150 790,156 C764,164 736,172 712,186 C690,198 670,210 650,206 C630,202 614,186 596,170 C578,154 556,132 544,110 C538,98 536,86 540,80 Z" />
                    <path d="M640,190 C654,188 666,196 668,210 C670,226 662,240 652,244 C642,248 634,238 632,224 C630,208 632,194 640,190 Z" />
                    <path d="M762,306 C790,296 826,298 846,310 C862,320 862,340 850,352 C836,366 810,372 788,366 C768,360 756,344 756,328 C756,316 758,310 762,306 Z" />
                  </g>
                  <path className={`aohero-route${on(8) ? ' is-active' : ''}`} d={route} fill="none" />
                  <circle className={`aohero-dot${on(8) ? ' is-active' : ''}`} cx="170" cy="150" r="10" />
                  <circle className={`aohero-dot${on(8) ? ' is-active' : ''}`} cx="505" cy="116" r="10" />
                  <circle className="aohero-ring" cx="505" cy="116" r="10" />
                  {live && on(8) && <circle className="aohero-travel" r="8"><animateMotion dur="2.8s" begin="0s" repeatCount="indefinite" path={route} /></circle>}
                </svg>
                <div className={`aohero-tip aohero-tip--a${on(8) ? ' is-active' : ''}`}><span>San Francisco, US</span><b>02:14</b></div>
                <div className={`aohero-tip aohero-tip--b${on(8) ? ' is-active' : ''}`}><span>Frankfurt, DE</span><b>02:55</b></div>
              </div>
            </div>
          </div>
          <div className={`aohero-panel aohero-p3${on(12) ? ' is-active' : ''}`}>
            <div className="aohero-p3-label">Summary</div>
            <p className="aohero-summary">One identity signing in from two continents 41&nbsp;minutes&nbsp;apart.</p>
            <div className="aohero-p3-label">Guided remediation</div>
            <div className="aohero-steps">
              <div className={`aohero-step${on(13) ? ' is-active' : ''}`}><span className="aohero-step-n">1</span><span>Suspend active sessions for this&nbsp;identity</span></div>
              <div className={`aohero-step${on(13) ? ' is-active' : ''}`}><span className="aohero-step-n">2</span><span>Require re-authentication with&nbsp;MFA</span></div>
              <div className={`aohero-step${on(13) ? ' is-active' : ''}`}><span className="aohero-step-n">3</span><span>Review sign-in events across the 720 min&nbsp;window</span></div>
            </div>
          </div>
         </div>
        </div>
      </div>
      {(block.caption || block.fallbackImage) && (
        <figcaption>
          {block.caption}
          {block.fallbackImage && <> — <a className="text-link" href={mediaURL(block.fallbackImage)} target="_blank" rel="noreferrer">View static screenshot</a></>}
        </figcaption>
      )}
    </figure>
  );
}
// Lyft "Portfolio Composer" layouts (2026-12, Lyft-only "lyftComposition" block): four
// device/grid treatments recreated from Ayo's Figma composition templates, used on the
// Lyft case study in place of plain two-up galleries for its launch-marketing screenshots.
// Every image stays a real, unedited capture -- each variant only crops via CSS
// (object-fit/object-position on the existing Img component), it never distorts or
// fabricates artwork. Variants: "overlap" (a desktop card with a mobile card overlapping
// its corner), "sequence" (one tall capture shown through several scroll-depth crops over
// its own blurred background), "angled" (a staggered grid of full, uncropped pages), and
// "contactSheet" (an even grid of uniformly cropped thumbnails).
function LyftComposition({block}) {
  const images = block.images || [];
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const triggerRef = useRef(null);
  const open = (event, index) => { triggerRef.current = event.currentTarget; setLightboxIndex(index); };
  const frame = (im, index, extraClass, style) => (
    <button type="button" key={index} className={`lyft-comp-frame ${extraClass}`.trim()}
      aria-label={`View full size: ${imageAccessibleName(im, index + 1, images.length)}`}
      onClick={(event) => open(event, index)}>
      <Img src={mediaURL(im.image)} alt={im.alt || ''} loading="lazy" style={{objectFit: 'cover', objectPosition: im.focus || 'top', ...style}} />
    </button>
  );
  let body = null;
  let viewerImages = images;
  let viewerIndex = lightboxIndex;
  if (block.variant === 'overlap' && images.length >= 2) {
    const [desktop, mobile] = images;
    body = <div className="lyft-comp-overlap">
      {frame(desktop, 0, 'is-desktop')}
      {frame(mobile, 1, 'is-mobile')}
    </div>;
  } else if (block.variant === 'sequence' && images.length >= 1) {
    const source = images[0];
    const positions = block.positions || [0, 45, 90];
    viewerImages = [source];
    viewerIndex = lightboxIndex !== null ? 0 : null;
    body = <div className="lyft-comp-sequence">
      <div className="lyft-comp-sequence-bg" aria-hidden="true"><Img src={mediaURL(source.image)} alt="" loading="lazy" /></div>
      <div className="lyft-comp-sequence-frames">
        {positions.map((y, i) => (
          <button type="button" key={i} className="lyft-comp-frame is-sequence"
            aria-label={`View full size: ${imageAccessibleName(source, 1, 1)}`}
            onClick={(event) => open(event, 0)}>
            <Img src={mediaURL(source.image)} alt={i === 0 ? (source.alt || '') : ''} loading="lazy" style={{objectFit: 'cover', objectPosition: `50% ${y}%`}} />
          </button>
        ))}
      </div>
    </div>;
  } else if (block.variant === 'angled' && images.length >= 1) {
    body = <div className="lyft-comp-angled">
      {images.map((im, i) => (
        <button type="button" key={i} className="lyft-comp-frame is-angled"
          aria-label={`View full size: ${imageAccessibleName(im, i + 1, images.length)}`}
          onClick={(event) => open(event, i)}>
          <Img src={mediaURL(im.image)} alt={im.alt || ''} width={im.width} height={im.height} loading="lazy" style={{objectFit: 'contain'}} />
        </button>
      ))}
    </div>;
  } else if (block.variant === 'contactSheet' && images.length >= 1) {
    body = <div className="lyft-comp-contactsheet">
      {images.map((im, i) => frame(im, i, 'is-contactsheet'))}
    </div>;
  }
  if (!body) return null;
  return (
    <figure className={`lyft-comp lyft-comp-${block.variant}`}>
      {body}
      {block.caption && <figcaption>{block.caption}</figcaption>}
      {viewerIndex !== null && (
        <Lightbox
          images={viewerImages}
          index={viewerIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={(dir) => setLightboxIndex((c) => (c + dir + viewerImages.length) % viewerImages.length)}
          restoreFocusRef={triggerRef}
        />
      )}
    </figure>
  );
}
function groupGalleries(blocks){return blocks.reduce((result,block)=>{const previous=result[result.length-1];const layout=block.layout||'bento';const previousLayout=previous?.layout||'bento';if(block.type==='gallery'&&previous?.type==='gallery'&&layout===previousLayout&&!block.title&&!previous.title&&!block.separate&&!block.singleRow&&!previous.singleRow){previous.images=[...(previous.images||[]),...(block.images||[])];return result;}result.push({...block,images:block.images?[...block.images]:block.images});return result;},[]);}
// Optional anchor (2026-12): a block with `anchor` gets that id, so a link or a legacy redirect can land on a section.
export function Blocks({blocks=[]}){return groupGalleries(blocks).map((b,i)=><div key={i} id={b.anchor||undefined} className={`block space-${b.spacing||'regular'} type-${b.type}`}>
 {b.type==='sectionHeading'&&<>{b.eyebrow&&<p className="eyebrow section-eyebrow">{b.eyebrow}</p>}<h2 className="project-section-heading">{b.title}</h2>{b.overview&&<div className="text-block section-overview"><Text>{b.overview}</Text></div>}{b.linkHref&&b.linkLabel&&<div className="text-block section-link"><a className="text-link" href={b.linkHref}>{b.linkLabel} <Arrow/></a></div>}</>}
 {b.type==='text'&&<div className={`text-block align-${b.align||'left'}`}>{b.title&&<h2>{b.title}</h2>}<Text>{b.body}</Text></div>}
 {b.type==='image'&&(isLongFormPresentation(b.width)
   ?<figure className="long-form"><div className="long-form-scroll" tabIndex={0} role="group" aria-label={longFormAriaLabel(b.alt)}><Img src={mediaURL(b.image)} alt={b.alt||''} loading="lazy"/></div>{b.caption&&<figcaption>{b.caption}</figcaption>}</figure>
   :<figure className={b.width==='narrow'?'narrow':''}><Img src={mediaURL(b.image)} alt={b.alt||''} loading="lazy"/><figcaption>{b.caption}</figcaption></figure>
 )}
 {b.type==='gallery'&&<div className={b.width==='two-thirds'?'width-two-thirds':b.width==='five-sixths'?'width-five-sixths':undefined}>{b.title&&<h2>{b.title}</h2>}{(b.layout||'bento')==='justified'?<JustifiedGallery block={b}/>:b.layout==='uniform'?<UniformGallery block={b}/>:b.layout==='formats'?<FormatsGallery block={b}/>:<BentoGallery block={b}/>}</div>}
 {b.type==='split'&&<div className={`split image-${b.side||'left'}`}><Img src={mediaURL(b.image)} alt={b.alt||''} loading="lazy"/><div><h2>{b.title}</h2><Text>{b.body}</Text></div></div>}
 {b.type==='video'&&(b.width==='two-thirds'?<div className="width-two-thirds"><Video block={b}/></div>:<Video block={b}/>)}
 {b.type==='scene'&&<SceneBlock block={b}/>}
 {b.type==='comparison'&&<Comparison block={b}/>}
 {b.type==='ecosystem'&&<Ecosystem block={b}/>}
 {b.type==='presentation'&&<PresentationBlock block={b}/>}
 {b.type==='appomniHeroDemo'&&<AppomniHeroDemo block={b}/>}
 {b.type==='lyftComposition'&&<LyftComposition block={b}/>}
 {b.type==='guide'&&<GuideViewer block={b}/>}
 {b.type==='videoPair'&&<div className="video-pair">{(b.videos||[]).map((v,j)=>v.image?<PairImage key={j} item={v}/>:<Video key={j} block={v}/>)}</div>}
 {/* Videos in a row (2026-12): two or three films side by side instead of one full-width film each. Same items as videoPair, any count; a row of 3 drops to 2 on a tablet and 1 on a phone. */}
 {b.type==='videoRow'&&<div className={`video-pair video-row columns-${Number(b.columns)===3?3:2}`}>{(b.videos||[]).map((v,j)=>v.image?<PairImage key={j} item={v}/>:<Video key={j} block={v}/>)}</div>}
 {b.type==='caseSection'&&<div className="case-section">{b.eyebrow&&<p className="eyebrow">{b.eyebrow}</p>}<h2 className="project-section-heading">{b.title}</h2><div className="text-block"><Text>{b.body}</Text></div>{b.visual&&<figure className="case-visual"><Img src={mediaURL(b.visual)} alt={b.visualAlt||''} loading="lazy"/></figure>}{b.linkHref&&b.linkLabel&&<a className="text-link" href={b.linkHref}>{b.linkLabel} <Arrow/></a>}</div>}
 {b.type==='responsibility'&&<div className="responsibility-block">
   <div className="responsibility-col"><p className="eyebrow">{b.title1}</p><ul>{(b.items1||[]).map((it,j)=><li key={j}>{typeof it==='string'?it:it.item}</li>)}</ul></div>
   <div className="responsibility-col"><p className="eyebrow">{b.title2}</p><ul>{(b.items2||[]).map((it,j)=><li key={j}>{typeof it==='string'?it:it.item}</li>)}</ul></div>
 </div>}
 </div>);}
// Prototype (homepage only, 2026-10-09): fades up elements marked data-reveal as they
// scroll into view, and gives project-card covers a few px of scroll parallax. Both are
// progressive enhancement — the SSR'd HTML is fully visible without this effect running,
// and prefers-reduced-motion disables it entirely.
function useReveal(){
  const ref=useRef(null);
  useEffect(()=>{
    const root=ref.current;
    if(!root||typeof IntersectionObserver==='undefined'||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const targets=Array.from(root.querySelectorAll('[data-reveal]'));
    if(!targets.length)return;
    const vh=window.innerHeight;
    const pending=[];
    targets.forEach(el=>{if(el.getBoundingClientRect().top<vh)el.classList.add('is-visible');else pending.push(el);});
    root.classList.add('js-enhanced');
    if(!pending.length)return;
    const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}});},{threshold:0});
    pending.forEach(el=>observer.observe(el));
    return()=>observer.disconnect();
  },[]);
  return ref;
}
function useCoverParallax(ref){
  useEffect(()=>{
    const root=ref.current;
    if(!root||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const covers=Array.from(root.querySelectorAll('.cover img'));
    if(!covers.length)return;
    let frame=null;
    const update=()=>{
      frame=null;
      const vh=window.innerHeight;
      covers.forEach(img=>{
        const rect=img.parentElement.getBoundingClientRect();
        const center=rect.top+rect.height/2;
        const offset=Math.max(-14,Math.min(14,((center-vh/2)/vh)*28));
        img.style.setProperty('--parallax',offset.toFixed(1)+'px');
      });
    };
    const onScroll=()=>{if(frame===null)frame=requestAnimationFrame(update);};
    update();
    window.addEventListener('scroll',onScroll,{passive:true});
    window.addEventListener('resize',onScroll);
    return()=>{window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',onScroll);if(frame!==null)cancelAnimationFrame(frame);};
  },[ref]);
}
function prefersReducedMotion(){return window.matchMedia('(prefers-reduced-motion: reduce)').matches;}
// Optional hero film (2026-12): coverVideo plays muted and looping in the hero, with the
// cover image as its poster (cards and share previews keep using the cover image). It
// does not autoplay for visitors who prefer reduced motion; the controls still play it.
function HeroVideo({p}){const ref=useRef(null);const [reduce]=useState(()=>typeof window!=='undefined'&&prefersReducedMotion());useEffect(()=>{if(prefersReducedMotion())ref.current?.pause();},[]);return <video ref={ref} className="project-video hero-video" src={mediaURL(p.coverVideo)} poster={mediaURL(p.cover)} width={p.coverWidth} height={p.coverHeight} style={p.coverWidth&&p.coverHeight?{aspectRatio:`${p.coverWidth}/${p.coverHeight}`}:undefined} autoPlay={!reduce} muted loop playsInline controls preload="metadata" aria-label={p.coverAlt}/>;}
function Card({p,context='grid'}){const onClick=()=>{track(context==='related'?'related_project_click':'project_card_click',{slug:p.slug,title:p.title,category:p.category});};return <article className="project-card" data-slug={p.slug} style={{viewTransitionName:'card-'+p.slug}}><a href={'/'+p.slug} onClick={onClick}><div className="cover"><Img src={mediaURL(p.cardImage||p.cover)} alt={p.cardImageAlt||p.coverAlt||p.title} style={{objectPosition:p.coverPosition||'center'}} loading={p.order<2?'eager':'lazy'}/></div><p className="eyebrow card-eyebrow">{CATEGORY_LABELS[p.category]||p.category}</p><h3>{p.title}</h3><p className="card-company">{p.company}</p>{p.summary&&<p className="card-summary">{p.summary}</p>}<span className="card-view">View case study<Arrow/></span></a></article>;}
// Signature interaction (2026-10): the Selected Work grid starts curated to `featured`
// projects and expands in place to the full category-filtered list. Prefers the View
// Transitions API (named per card, so the browser morphs position/size itself); falls
// back to a dependency-free FLIP animation (measure before, measure after, animate the
// delta) when VT isn't supported. Both are skipped under prefers-reduced-motion, which
// leaves the grid to reflow instantly.
function useExpandTransition(gridRef){
  const prevRectsRef=useRef(null);
  const captureRects=()=>{
    const grid=gridRef.current;
    if(!grid)return;
    const map=new Map();
    grid.querySelectorAll('[data-slug]').forEach(card=>map.set(card.dataset.slug,card.getBoundingClientRect()));
    prevRectsRef.current=map;
  };
  useLayoutEffect(()=>{
    const grid=gridRef.current;
    const prev=prevRectsRef.current;
    prevRectsRef.current=null;
    if(!grid||!prev||prefersReducedMotion())return;
    grid.querySelectorAll('[data-slug]').forEach(card=>{
      const before=prev.get(card.dataset.slug);
      const after=card.getBoundingClientRect();
      if(before){
        const dx=before.left-after.left,dy=before.top-after.top;
        const sx=before.width/after.width,sy=before.height/after.height;
        if(Math.abs(dx)>.5||Math.abs(dy)>.5||Math.abs(sx-1)>.01||Math.abs(sy-1)>.01)card.animate([{transform:`translate(${dx}px,${dy}px) scale(${sx},${sy})`},{transform:'none'}],{duration:320,easing:'cubic-bezier(.22,.8,.2,1)'});
      } else {
        card.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:260,easing:'ease-out'});
      }
    });
  });
  return captureRects;
}
function ExperimentCard({e}){
  const {primary,secondary}=experimentLinks(e);
  const linkProps=(link)=>link.external?{target:'_blank',rel:'noopener noreferrer','aria-label':`${link.label}: ${e.title} (opens in a new tab)`}:{'aria-label':`${link.label}: ${e.title}`};
  return <article className={`experiment-card${primary?' has-destination':''}`}>
    <div className="experiment-visual">{e.cover?<Img src={mediaURL(e.cover)} alt={e.coverAlt||e.title} style={{objectPosition:e.coverPosition||'center'}}/>:<span className="experiment-format" aria-hidden="true">{e.format}</span>}</div>
    <div className="experiment-body">
      <span className="experiment-format">{e.format}{e.status&&<span className="experiment-status"> · {e.status}</span>}</span>
      <h3>{e.title}</h3>
      <p>{e.summary}</p>
      {e.gallery?.length>0&&<div className="experiment-gallery">{e.gallery.slice(0,4).map((im,i)=><Img key={i} src={mediaURL(im.image)} alt={im.alt||''} loading="lazy"/>)}</div>}
      {primary&&<div className="experiment-actions">
        <a className="text-link experiment-primary" href={primary.url} {...linkProps(primary)}>{primary.label} {primary.external?<LinkArrow/>:<Arrow/>}</a>
        {secondary&&<a className="text-link experiment-secondary" href={secondary.url} {...linkProps(secondary)}>{secondary.label} <LinkArrow/></a>}
      </div>}
    </div>
  </article>;
}
// Kept as a separate content source (site/content/experiments) from client/employment
// projects on purpose -- see docs/portfolio-decisions.md. A standalone top-level page
// (not a homepage section) so it reads as its own destination, equal footing with Work.
function ExperimentsPage(){
  return <>
    <header className="project-intro experiments-hero">
      <div className="hero-copy"><p className="eyebrow">Experiments</p>
      <h1>Things I build when no one's watching.</h1>
      <p className="summary">AI-assisted tools, games, and workflows outside client work — some live, some in progress.</p></div>
      <FlowGame/>
    </header>
    {experiments.length>0
      ? <div className="experiment-grid">{experiments.map(e=><ExperimentCard key={e.slug} e={e}/>)}</div>
      : <p className="work-empty-hint">More experiments coming soon.</p>}
  </>;
}
function ExperimentDetail({e}){return <><header className="project-intro"><a className="eyebrow" href="/experiments">Experiments <Arrow/></a><h1>{e.title}</h1><p className="summary">{e.summary}</p>{(e.format||e.status)&&<dl>{e.format&&<div><dt>Format</dt><dd>{e.format}</dd></div>}{e.status&&<div><dt>Status</dt><dd>{e.status}</dd></div>}</dl>}</header>{e.cover&&<figure className="project-hero"><Img src={mediaURL(e.cover)} alt={e.coverAlt||e.title} loading="eager" style={{objectPosition:e.coverPosition||'center'}}/></figure>}<section className="overview"><h2>About this experiment</h2><div><Text>{e.overview}</Text></div></section>{e.gallery?.length>0&&<Blocks blocks={[{type:'gallery',title:'',columns:'2',spacing:'regular',layout:'justified',perRow:2,stackOnPhone:true,images:e.gallery.map(im=>({...im}))}]}/>}{(e.liveUrl||e.sourceUrl)&&<a className="text-link" href={safeURL(e.liveUrl||e.sourceUrl)} target="_blank" rel="noreferrer">{e.liveUrl?'Visit live project':'View source'} <LinkArrow/></a>}</>;}
// Hero line field (2026-12): a quiet canvas of short strokes behind the hero, adapted from
// the legacy portfolio. Decorative only (aria-hidden, pointer-events:none), so text selection
// and links behave normally. It draws a single static frame under reduced motion and on
// touch-sized screens, animates only while the pointer moves or lines are still settling,
// and pauses when the hero is off screen or the tab is hidden. Maths: heroLineField.js.
function HeroLineField(){
  const ref=useRef(null);
  useEffect(()=>{
    const canvas=ref.current;const hero=canvas&&canvas.parentElement;
    const ctx=canvas&&canvas.getContext&&canvas.getContext('2d');
    if(!hero||!ctx)return;
    const still=prefersReducedMotion()||window.matchMedia('(pointer: coarse)').matches||window.innerWidth<=560;
    let lines=[],w=0,h=0,raf=0,onScreen=true,pointer=null;
    const draw=()=>{
      ctx.clearRect(0,0,w,h);ctx.lineWidth=1;let moving=false;const half=FIELD.length/2;
      for(const l of lines){
        const {alpha,emphasis,moving:m}=stepLine(l,pointer);if(m)moving=true;
        // Ivory at rest, warming toward the accent near the pointer.
        const r=Math.round(242-11*emphasis),g=Math.round(239-58*emphasis),b=Math.round(232-142*emphasis);
        ctx.strokeStyle=`rgba(${r},${g},${b},${alpha})`;
        const c=Math.cos(l.angle)*half,s=Math.sin(l.angle)*half;
        ctx.beginPath();ctx.moveTo(l.x-c,l.y-s);ctx.lineTo(l.x+c,l.y+s);ctx.stroke();
      }
      return moving;
    };
    const loop=()=>{raf=0;if(draw()&&onScreen&&!document.hidden)raf=requestAnimationFrame(loop);};
    const kick=()=>{if(!raf&&onScreen&&!document.hidden)raf=requestAnimationFrame(loop);};
    const resize=()=>{
      const dpr=Math.min(window.devicePixelRatio||1,2);w=hero.clientWidth;h=hero.clientHeight;
      canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
      lines=buildField(w,h,{spacing:still?FIELD.mobileSpacing:FIELD.spacing});draw();
    };
    const onMove=e=>{if(e.pointerType==='touch')return;const r=hero.getBoundingClientRect();pointer={x:e.clientX-r.left,y:e.clientY-r.top};kick();};
    const onLeave=()=>{pointer=null;kick();};
    const onVisibility=()=>{if(document.hidden){cancelAnimationFrame(raf);raf=0;}else kick();};
    const ro=new ResizeObserver(resize);ro.observe(hero);resize();
    const io=new IntersectionObserver(([entry])=>{onScreen=entry.isIntersecting;if(!onScreen){cancelAnimationFrame(raf);raf=0;}else kick();});io.observe(hero);
    if(!still){hero.addEventListener('pointermove',onMove,{passive:true});hero.addEventListener('pointerleave',onLeave);}
    document.addEventListener('visibilitychange',onVisibility);
    return()=>{cancelAnimationFrame(raf);ro.disconnect();io.disconnect();hero.removeEventListener('pointermove',onMove);hero.removeEventListener('pointerleave',onLeave);document.removeEventListener('visibilitychange',onVisibility);};
  },[]);
  return <canvas ref={ref} className="hero-lines" aria-hidden="true"/>;
}
// Recommendations (2026-12): verbatim LinkedIn excerpts from content/recommendations.json.
// Editorial type in page flow: no cards, carousel, ratings, photos or oversized quote marks.
function Recommendations({items,label,full}){
  const id=useId(), railId=useId(), rail=useRef(null);
  const [position,setPosition]=useState({first:0,last:0,canPrev:false,canNext:false});
  useEffect(()=>{
    const el=rail.current;if(!el)return;
    let frame=0;
    const measure=()=>{frame=0;const cards=Array.from(el.children);const bounds=el.getBoundingClientRect();const visible=cards.map((card,i)=>({i,r:card.getBoundingClientRect()})).filter(({r})=>Math.min(r.right,bounds.right)-Math.max(r.left,bounds.left)>r.width*.5);const next={first:visible[0]?.i??0,last:visible.at(-1)?.i??0,canPrev:el.scrollLeft>2,canNext:el.scrollLeft+el.clientWidth<el.scrollWidth-2};setPosition(old=>Object.keys(next).every(k=>old[k]===next[k])?old:next)};
    const schedule=()=>{if(!frame)frame=requestAnimationFrame(measure)};
    const ro=new ResizeObserver(schedule);ro.observe(el);el.addEventListener('scroll',schedule,{passive:true});schedule();
    return()=>{cancelAnimationFrame(frame);ro.disconnect();el.removeEventListener('scroll',schedule)};
  },[items.length]);
  const go=(direction)=>{const el=rail.current;if(!el)return;const cards=Array.from(el.children);const index=Math.max(0,Math.min(cards.length-1,position.first+direction));const target=cards[index];if(!target)return;const x=target.getBoundingClientRect().left-el.getBoundingClientRect().left+el.scrollLeft;el.scrollTo({left:x,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})};
  if(!items.length)return null;
  return <section className={`recommendations${full?' is-full':''}`} aria-labelledby={id}>
    <div className="recommendations-heading"><p className="eyebrow" id={id}>{label}</p>{items.length>1&&<div className="recommendations-controls"><span className="recommendations-count" aria-live="polite">{String(position.first+1).padStart(2,'0')}{position.last>position.first?'–'+String(position.last+1).padStart(2,'0'):''} / {String(items.length).padStart(2,'0')}</span><button type="button" aria-label="Previous testimonial" aria-controls={railId} disabled={!position.canPrev} onClick={()=>go(-1)}><LinkArrow direction="left"/></button><button type="button" aria-label="Next testimonial" aria-controls={railId} disabled={!position.canNext} onClick={()=>go(1)}><LinkArrow direction="right"/></button></div>}</div>
    <div className="recommendations-list" id={railId} ref={rail} tabIndex={items.length>1?0:undefined} role="region" aria-label="Scrollable testimonials" onKeyDown={e=>{if(e.target!==e.currentTarget)return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(e.key==='ArrowRight'?1:-1)}}}>{items.map(r=><figure key={r.name} className="recommendation"><blockquote><span className="recommendation-mark" aria-hidden="true">“</span><p>{r.quote}</p></blockquote><figcaption><span className="recommendation-name">{r.name}</span><span className="recommendation-meta">{[r.relationship,r.company].filter(Boolean).join(', ')}</span></figcaption></figure>)}</div>
    <p className="recommendations-source">Excerpts from LinkedIn recommendations.</p>
  </section>;
}
function Home(){
  const [selection,setSelection]=useState(()=>workSelection(location));
  const {mode,choice}=selection;
  const gridRef=useRef(null);
  const captureRects=useExpandTransition(gridRef);
  const ref=useReveal();useCoverParallax(ref);
  useEffect(()=>{
    const onPopState=()=>setSelection(workSelection(location));
    window.addEventListener('popstate',onPopState);
    return ()=>window.removeEventListener('popstate',onPopState);
  },[]);
  const options=[['Selected','Selected'],['All','All'],...(mode==='Company'?COMPANY_FILTERS:CATEGORIES.map(c=>[c,CATEGORY_LABELS[c]]))];
  const visible=projects.filter(p=>choice==='Selected'?p.featured:choice==='All'?true:mode==='Company'?companyMatches(p,choice):projectMatches(p,choice));
  const select=(nextMode,nextChoice)=>{
    if(nextMode===mode&&nextChoice===choice)return;
    const next={mode:nextMode,choice:nextChoice};
    history.pushState(null,'',workSelectionURL(nextMode,nextChoice,location.search));
    track('category_filter_select',{category:nextChoice,filter_type:nextMode.toLowerCase()});
    if(prefersReducedMotion()||nextChoice===choice&&['Selected','All'].includes(choice)){setSelection(next);}
    else if(typeof document.startViewTransition==='function'){document.startViewTransition(()=>{flushSync(()=>setSelection(next));});}
    else {captureRects();setSelection(next);}
  };
  return <div ref={ref}><section className="hero hero-with-game" data-reveal><div className="hero-copy"><h1>{settings.headline}</h1><p>{settings.intro}</p><a className="hero-link" href="#work">Explore work <Arrow/></a><div className="hero-actions-secondary"><a className="hero-link-secondary" href="/resume" onClick={()=>track('experience_click',{destination:'/resume'})}>View experience <Arrow/></a><a className="hero-link-secondary" href="/about">About my approach <Arrow/></a></div></div><FormFitGame/></section><section id="work" className="work"><h2>Explore work</h2><div className="filter-modes" role="group" aria-label="Browse work by">{['Capability','Company'].map(m=><button type="button" key={m} aria-pressed={mode===m} onClick={()=>select(m,['Selected','All'].includes(choice)?choice:'Selected')}>{m}</button>)}</div><div className="filters work-filters" role="group" aria-label={mode==='Company'?'Filter by company':'Filter by capability'}>{options.map(([id,label])=><button type="button" key={id} aria-pressed={id===choice} className={id===choice?'active':''} aria-controls="work-grid" onClick={()=>select(mode,id)}>{label}</button>)}</div><div id="work-grid" ref={gridRef} className={`project-grid columns-${settings.gridColumns||'2'} gap-${settings.gridGap||'comfortable'}`}>{visible.map(p=><Card key={p.slug} p={p}/>)}</div>{!visible.length&&<p className="work-empty-hint">No projects in this selection.</p>}</section><Recommendations items={recommendations.filter(r=>r.homepage).slice(0,3)} label="What colleagues say"/><ExploreScroll home/></div>;
}
// Optional, CMS-editable case-study brief (2026-10) -- every field is independently
// optional and renders no label/heading when empty, so existing project JSON without
// a projectBrief object continues to render exactly as before.
const BRIEF_LABELS={context:'Context',challenge:'Challenge',contribution:'Contribution',approach:'Approach',outcome:'Outcome'};
function ProjectBrief({brief}){
  const entries=Object.entries(BRIEF_LABELS).filter(([key])=>brief?.[key]);
  if(!entries.length)return null;
  return <section className="project-brief" aria-label="Project brief">
    {entries.map(([key,label])=><React.Fragment key={key}><p className="eyebrow brief-label">{label}</p><div className="brief-body"><Text>{brief[key]}</Text></div></React.Fragment>)}
  </section>;
}
function Project({p}){
  const {project:next,label:nextLabel}=nextProject(projects,p,collections);
  const collection=collections.find(c=>c.slug===p.collection);
  const related=(p.relatedSlugs||[]).map(s=>projects.find(pr=>pr.slug===s)).filter(Boolean);
  useEffect(()=>{
    const fired=new Set();
    const thresholds=[25,50,75,90];
    const onScroll=()=>{
      const doc=document.documentElement;
      const scrollable=doc.scrollHeight-doc.clientHeight;
      if(scrollable<=0)return;
      const pct=((window.scrollY||doc.scrollTop)/scrollable)*100;
      thresholds.forEach(t=>{
        if(pct>=t&&!fired.has(t)){fired.add(t);track('case_study_scroll',{slug:p.slug,title:p.title,threshold:t});}
      });
    };
    window.addEventListener('scroll',onScroll,{passive:true});
    return ()=>window.removeEventListener('scroll',onScroll);
  },[p.slug]);
  return <><header className="project-intro"><a className="eyebrow back-link" href="/#work"><LinkArrow direction="left"/> Selected work</a><a className="eyebrow" href={'/?category='+encodeURIComponent(p.category)+'#work'}>All {(CATEGORY_LABELS[p.category]||p.category).toLowerCase()} <Arrow/></a>{collection&&<a className="eyebrow collection-link" href={'/'+collection.slug}>Part of the {collection.company} collection <Arrow/></a>}<h1>{p.title}</h1><p className="summary">{p.summary}</p><dl><div><dt>Company</dt><dd>{p.company}</dd></div><div><dt>Role</dt><dd>{p.role}</dd></div>{p.period&&<div><dt>Period</dt><dd>{p.period}</dd></div>}</dl></header>{p.heroScene?<div className="project-hero-scene"><SceneBlock block={p.heroScene} eager/></div>:<figure className="project-hero" style={p.coverMaxWidth&&p.coverWidth&&p.coverHeight?{maxWidth:`min(${Number(p.coverMaxWidth)}px, calc(78vh * ${p.coverWidth} / ${p.coverHeight}))`}:undefined}>{p.coverVideo?<HeroVideo p={p}/>:<Img src={mediaURL(p.cover)} alt={p.coverAlt} width={p.coverWidth} height={p.coverHeight} loading="eager"/>}{p.coverCaption&&<figcaption>{p.coverCaption}</figcaption>}</figure>}<section className="overview"><h2>The work</h2><div><Text>{p.overview}</Text></div></section><ProjectBrief brief={p.projectBrief}/>{p.outcomes?.length>0&&<section className="outcomes" aria-label="Project outcomes">{p.outcomes.map((o,i)=><div key={i}><strong>{o.value}</strong><p>{o.label}</p></div>)}</section>}<Blocks blocks={p.blocks}/>{related.length>0&&<section className="related-projects" aria-label="Related projects"><p className="eyebrow">Related work</p><div className="related-grid">{related.map(r=><Card key={r.slug} p={r} context="related"/>)}</div></section>}<nav className="project-next" aria-label="Next project"><span>{nextLabel}</span><a href={'/'+next.slug} onClick={()=>track('next_project_click',{slug:next.slug,title:next.title})}>{next.title}<Arrow/></a></nav></>;}
function Collection({c}){const linked=(c.linkedProjects||[]).map(s=>projects.find(p=>p.slug===s)).filter(Boolean);return <><header className="project-intro collection-intro"><p className="eyebrow">Company collection</p><h1>{c.company}</h1><p className="summary">{c.scope}</p><dl>{c.role&&<div><dt>Role</dt><dd>{c.role}</dd></div>}{c.tenure&&<div><dt>Tenure</dt><dd>{c.tenure}</dd></div>}</dl></header>{c.cover&&<figure className="project-hero" style={Number(c.coverWidth)?{maxWidth:`min(100%, ${Number(c.coverWidth)}px)`}:undefined}><Img src={mediaURL(c.cover)} alt={c.coverAlt||c.company} width={c.coverWidth} height={c.coverHeight} loading="eager"/></figure>}<Blocks blocks={c.blocks}/>{linked.length>0&&<section className="collection-projects" aria-label="Projects in this collection"><h2>Projects</h2><div className="project-grid columns-2 gap-comfortable">{linked.map(p=><Card key={p.slug} p={p}/>)}</div></section>}{c.additionalWork?.length>0&&<section className="additional-work" aria-label="Additional work"><h2>Additional work</h2><p className="additional-work-intro">Work that doesn't yet have a standalone case study but is part of the record.</p><div className="additional-work-grid">{c.additionalWork.map((item,i)=><figure key={i} className="additional-work-item"><Img src={mediaURL(item.image)} alt={item.imageAlt||item.title||''}/><figcaption><strong>{item.title}</strong>{item.note&&<span>{item.note}</span>}</figcaption></figure>)}</div></section>}</>;}
function About(){const chapters=['docusign','mongodb','navan','secureframe','appomni'].map(slug=>collections.find(c=>c.slug===slug)).filter(Boolean);return <section className="simple-page about-page about-expanded"><MindInMotion name={settings.name} portrait={mediaURL(settings.aboutPhoto)} portraitAlt={settings.aboutPhotoAlt} biography={settings.about} artwork={chapters.find(c=>c.slug==='mongodb')?.cover}/><CareerTimeline chapters={chapters}/><a href="/resume" className="text-link" onClick={()=>track('experience_click',{destination:'/resume'})}>View experience <Arrow/></a><Recommendations items={recommendations} label="Recommendations" full/>{settings.awards?.length>0&&<section className="awards" aria-label="Awards and recognitions"><p className="eyebrow">Awards and recognitions</p>{settings.awards.map((a,i)=><div key={i}><h2>{a.title}</h2><p>{a.detail}</p></div>)}</section>}<ExploreScroll/></section>;}
function Resume(){return <section className="simple-page experience-page"><p className="eyebrow">Experience</p><h1>Brand, web,<br/>and creative direction.</h1>{settings.resume&&<a className="text-link" href={mediaURL(settings.resume)} download onClick={()=>track('resume_download',{})}>Download résumé <Arrow/></a>}<ExperienceTimeline/></section>;}
const CONTACT_EMAIL='ayoakintilo@gmail.com';
function ContactForm(){
  const onSubmit=(event)=>{
    event.preventDefault();
    const data=new FormData(event.currentTarget);
    const name=(data.get('name')||'').toString();
    const email=(data.get('email')||'').toString();
    const message=(data.get('message')||'').toString();
    const subject=`New message from akintilo.com${name?' — '+name:''}`;
    const body=`${message}\n\n—\n${name}${email?' <'+email+'>':''}`;
    track('contact_click',{method:'form'});
    location.href=`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };
  return <form className="contact-form" onSubmit={onSubmit}>
    <div className="field"><label htmlFor="contact-name">Name</label><input id="contact-name" name="name" type="text" autoComplete="name" required/></div>
    <div className="field"><label htmlFor="contact-email">Email</label><input id="contact-email" name="email" type="email" autoComplete="email" required/></div>
    <div className="field"><label htmlFor="contact-message">Message</label><textarea id="contact-message" name="message" rows="5" required/></div>
    <button type="submit" className="text-link">Send message <Arrow/></button>
    <p className="form-hint">Opens your email app with this filled in, addressed to me.</p>
  </form>;
}
function Contact(){return <section className="simple-page contact-page"><p className="eyebrow">Contact</p><h1>Have something<br/>in mind?</h1><div className="contact-page-layout"><div className="contact-copy"><ContactForm/>{settings.contactUrl&&<a className="text-link" href={safeURL(settings.contactUrl)} onClick={()=>track('contact_click',{method:'external'})}>Or get in touch <Arrow/></a>}</div><LetterPuzzle/></div></section>;}
// Unlisted page (not in main nav) for sharing a direct link -- see docs/portfolio-decisions.md.
// Always noindex regardless of settings.siteUrl and excluded from sitemap.xml (scripts/prerender.mjs).
function Reel(){
  const categories=[...new Set(reel.videos.map(v=>v.category))];
  return <section className="simple-page reel-page"><a className="eyebrow back-link" href="/#work"><LinkArrow direction="left"/> Explore work</a><h1>{reel.title}</h1><p className="summary">{reel.intro}</p>{categories.map(cat=><div key={cat} className="reel-category"><h2>{cat}</h2><div className="reel-grid">{reel.videos.filter(v=>v.category===cat).map(v=><article key={v.file} className="reel-item"><Video block={v} context="reel"/><p className="reel-item-meta"><strong>{v.company}</strong></p><p className="reel-item-role">{v.role}</p><p>{v.description}</p>{v.sourceSlug&&projects.some(p=>p.slug===v.sourceSlug)&&<a className="text-link reel-case-link" href={'/'+v.sourceSlug}>View case study <Arrow/></a>}</article>)}</div></div>)}</section>;
}
// Section links (2026-12): the client render replaces the prerendered page, which loses the
// browser's jump to a #section. Scroll to it, and keep it aligned for a few seconds while
// galleries size themselves, until the visitor starts scrolling.
function useHashScroll(){useEffect(()=>{const id=decodeURIComponent(location.hash.slice(1));if(!id||typeof ResizeObserver==='undefined')return;const go=()=>document.getElementById(id)?.scrollIntoView({block:'start'});let done=false;const stop=()=>{if(done)return;done=true;ro.disconnect();['wheel','touchstart','keydown'].forEach(t=>window.removeEventListener(t,stop));clearTimeout(timer);};const ro=new ResizeObserver(()=>{if(!done)go();});ro.observe(document.body);['wheel','touchstart','keydown'].forEach(t=>window.addEventListener(t,stop,{passive:true}));const timer=setTimeout(stop,4000);requestAnimationFrame(go);return stop;},[]);}
export function App(){const path=decodeURIComponent(location.pathname).replace(/^\/|\/$/g,'');const [menu,setMenu]=useState(false);const project=projects.find(p=>p.slug===path);const collection=!project&&collections.find(c=>c.slug===path);const experiment=!project&&!collection&&experiments.find(e=>e.detailUrl==='/'+path);const title=project?.title||collection?.company||experiment?.title||({about:'About',resume:'Experience',contact:'Contact',experiments:'Experiments',reel:reel.title}[path])||'Brand systems. Clearer stories.';useEffect(()=>{document.title=title+' | Ayodeji Akintilo';},[title]);useHashScroll();const presentationAllowed=Boolean(project);const [savedPresent]=useState(()=>presentationAllowed?readPresentMode():false);const present=presentationAllowed&&savedPresent;useEffect(()=>{document.documentElement.classList.toggle('present-view',present);},[present]);const viewURL=(v)=>presentationURL(location,v);return <PresentContext.Provider value={present}><a className="skip" href="#main">Skip to content</a><div className="shell"><header className="site-header"><a className="wordmark" href="/">{settings.name}</a><button className="menu-toggle" aria-expanded={menu} aria-controls="main-nav" onClick={()=>setMenu(!menu)}>{menu?'Close':'Menu'}</button><nav id="main-nav" className={menu?'open':''} aria-label="Main navigation">{[['Work','/'],['Experiments','/experiments'],['About','/about'],['Experience','/resume'],['Contact','/contact']].map(([name,url])=><a key={url} aria-current={isCurrentPath(location.pathname,url)?'page':undefined} href={url}>{name}</a>)}</nav></header>{presentationAllowed&&<div className="presentation-toolbar"><div className="presentation-toolbar-copy">{present?<><span className="presentation-mode-label">Presentation view active</span><span className="presentation-mode-hint">Scroll through the work. Guides and slide decks are expanded.</span></>:<span className="presentation-mode-hint">Screen sharing or portfolio walkthrough?</span>}</div><a className="present-toggle" href={viewURL(present?'normal':'present')}>{present?'Exit presentation view':'Enter presentation view'}{present?<span aria-hidden="true"> ×</span>:<LinkArrow/>}</a></div>}<main id="main">{project?<Project p={project}/>:collection?<Collection c={collection}/>:experiment?<ExperimentDetail e={experiment}/>:path==='about'?<About/>:path==='resume'?<Resume/>:path==='contact'?<Contact/>:path==='experiments'?<ExperimentsPage/>:path==='reel'?<Reel/>:!path||aliases[path]?<Home/>:<section className="simple-page"><h1>Page not found.</h1><a href="/">Explore the work <Arrow/></a></section>}</main><footer><a href="/">{settings.name}</a>{presentationAllowed&&<a className="present-toggle" href={viewURL(present?'normal':'present')}>{present?'Exit presentation view':'Presentation view'}</a>}<a href="/contact" onClick={()=>track('contact_click',{method:'nav'})}>Get in touch <Arrow/></a></footer></div></PresentContext.Provider>;}
