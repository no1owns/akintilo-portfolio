import React,{useEffect,useRef,useState} from 'react';
import {seasonalTheme} from './calendar.js';
import {createSeasonalPainter,makeParticles} from './renderer.js';
import './seasonal.css';

// No server-time prerender mismatch: selection is performed only in the client.
// Static after 4 seconds of visible motion, never intercepts input, no runtime calls.
const ACTIVE_SECONDS=4;
const MAX_FPS=30;
const PROTECTED='h1,h2,h3,p,a,button,input,select,textarea,img,video,svg,.microgame,.explore-panel,.explore-controls';
export default function SeasonalAtmosphere({strength=1}){
  const canvasRef=useRef(null);
  const [theme,setTheme]=useState(null);
  useEffect(()=>{
    const query=new URLSearchParams(window.location.search).get('seasonal')||'';
    const update=()=>setTheme(seasonalTheme(new Date(),query));
    update();const timer=window.setInterval(update,60_000);
    return()=>window.clearInterval(timer);
  },[]);
  useEffect(()=>{
    if(!theme)return;
    const canvas=canvasRef.current,host=canvas?.parentElement;
    if(!host)return;
    let ctx;try{ctx=canvas.getContext('2d')}catch{return}if(!ctx)return;
    const paint=createSeasonalPainter(ctx);
    const particles=makeParticles();
    const mask=document.createElement('canvas'),maskCtx=mask.getContext('2d');
    if(!maskCtx)return;
    const motion=window.matchMedia?.('(prefers-reduced-motion: reduce)');
    let w=0,h=0,dpr=1,rects=[],raf=0,elapsed=0,last=0,visible=false,drawn=0,dead=false;
    function measure(){
      if(dead)return;
      const base=canvas.getBoundingClientRect();w=base.width;h=base.height;
      if(w<=0||h<=0)return;
      dpr=Math.min(window.devicePixelRatio||1,1.5);
      canvas.width=Math.max(1,Math.round(w*dpr));canvas.height=Math.max(1,Math.round(h*dpr));
      ctx.setTransform(dpr,0,0,dpr,0,0);
      rects=[];
      for(const el of host.querySelectorAll(PROTECTED)){
        if(el.closest('.seasonal-atmosphere')||el.parentElement?.closest('.microgame,.explore-panel,.explore-controls'))continue;
        const complete=el.matches('.microgame,.explore-panel,.explore-controls,img,video,svg,button,input,select,textarea,a');
        let list;
        if(complete)list=[el.getBoundingClientRect()];
        else{const range=document.createRange();range.selectNodeContents(el);list=range.getClientRects()}
        const pad=el.matches('h1,h2,h3')?12:7;
        for(const r of list){if(r.width&&r.height)rects.push({x:r.left-base.left-pad,y:r.top-base.top-pad,w:r.width+2*pad,h:r.height+2*pad})}
      }
      buildMask();
      render();
    }
    // Cache a graduated alpha mask on resize, so the atmosphere fades naturally
    // near sensitive content rather than making hard-edged black rectangles.
    function buildMask(){
      mask.width=canvas.width;mask.height=canvas.height;
      maskCtx.setTransform(dpr,0,0,dpr,0,0);
      const feather=w<560?24:40;
      for(const {x,y,w:rw,h:rh} of rects){
        const right=x+rw,bottom=y+rh;
        maskCtx.fillStyle='#000';maskCtx.fillRect(x,y,rw,rh);
        const band=(x1,y1,x2,y2,bx,by,bw,bh)=>{
          const g=maskCtx.createLinearGradient(x1,y1,x2,y2);
          g.addColorStop(0,'#000');g.addColorStop(1,'transparent');
          maskCtx.fillStyle=g;maskCtx.fillRect(bx,by,bw,bh);
        };
        band(x,y,x-feather,y,x-feather,y,feather,rh);
        band(right,y,right+feather,y,right,y,feather,rh);
        band(x,y,x,y-feather,x,y-feather,rw,feather);
        band(x,bottom,x,bottom+feather,x,bottom,rw,feather);
        for(const [cx,cy,dx,dy] of [[x,y,-1,-1],[right,y,1,-1],[x,bottom,-1,1],[right,bottom,1,1]]){
          const g=maskCtx.createRadialGradient(cx,cy,0,cx,cy,feather);
          g.addColorStop(0,'#000');g.addColorStop(1,'transparent');maskCtx.fillStyle=g;
          maskCtx.fillRect(cx+(dx<0?-feather:0),cy+(dy<0?-feather:0),feather,feather);
        }
      }
    }
    function render(){
      if(dead||w<=0||h<=0)return;
      const intensity=(w<560?.42:.58)*strength;
      paint({type:theme,w,h,t:elapsed,intensity,particles});
      ctx.save();ctx.globalCompositeOperation='destination-out';ctx.globalAlpha=1;
      ctx.drawImage(mask,0,0,w,h);
      ctx.restore();
    }
    function stop(){if(raf)window.cancelAnimationFrame(raf);raf=0;last=0}
    function tick(now){
      raf=0;if(dead||!visible||document.hidden||motion?.matches)return;
      if(last)elapsed=Math.min(ACTIVE_SECONDS,elapsed+Math.min(.1,(now-last)/1000));last=now;
      if(now-drawn>=1000/MAX_FPS||elapsed>=ACTIVE_SECONDS){render();drawn=now}
      if(elapsed<ACTIVE_SECONDS)raf=window.requestAnimationFrame(tick);
    }
    function start(){if(!dead&&visible&&!document.hidden&&!motion?.matches&&elapsed<ACTIVE_SECONDS&&!raf){last=0;raf=window.requestAnimationFrame(tick)}}
    const onMotion=()=>{stop();render();start()};
    const onVisibility=()=>{if(document.hidden)stop();else start()};
    const resize=typeof ResizeObserver==='function'?new ResizeObserver(measure):null;
    resize?.observe(host);host.querySelectorAll('.hero-copy,.microgame,.explore-content').forEach(el=>resize?.observe(el));
    const observer=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{visible=entries.some(x=>x.isIntersecting);if(visible)start();else stop()},{threshold:0}):null;
    if(observer)observer.observe(host);else visible=true;
    window.addEventListener('resize',measure,{passive:true});
    document.addEventListener('visibilitychange',onVisibility);
    motion?.addEventListener?.('change',onMotion);
    measure();start();
    // Fonts can settle after first paint; remeasure to keep glyphs clear.
    document.fonts?.ready?.then(()=>{if(!dead)measure()});
    return()=>{dead=true;stop();resize?.disconnect();observer?.disconnect();window.removeEventListener('resize',measure);document.removeEventListener('visibilitychange',onVisibility);motion?.removeEventListener?.('change',onMotion)};
  },[theme,strength]);
  return theme?<canvas ref={canvasRef} className="seasonal-atmosphere" data-seasonal-theme={theme} aria-hidden="true"/>:null;
}
