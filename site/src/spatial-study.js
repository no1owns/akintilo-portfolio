import * as T from 'three';
export function mountStudy(host,{artwork,portrait,selected,choose,reduce,onReady,onLost,resetRef}){
 const renderer=new T.WebGLRenderer({antialias:true});
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;
 host.append(renderer.domElement);
 const scene=new T.Scene();scene.background=new T.Color(0x151613);scene.fog=new T.Fog(0x151613,19,40);
 const camera=new T.PerspectiveCamera(38,1,.1,80);camera.position.set(8,6.4,13);
 scene.add(new T.HemisphereLight(0xf8f5e9,0x3f453d,1.25));
 const sun=new T.DirectionalLight(0xfff3dd,3.4);sun.position.set(-5,9,5);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-7,right:7,top:7,bottom:-7});sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.025;scene.add(sun);
 const rim=new T.DirectionalLight(0xe1ebe6,1.5);rim.position.set(5,3,-5);scene.add(rim);
 const stone=new T.MeshStandardMaterial({color:0xc7c4b7,roughness:.94}),light=new T.MeshStandardMaterial({color:0xdad7cb,roughness:.92}),metal=new T.MeshStandardMaterial({color:0x93998c,metalness:.65,roughness:.4}),dark=new T.MeshStandardMaterial({color:0x424a40,roughness:.78});
 const baseMaterials=[stone,light,metal,dark],textures=[];
 const floorMat=new T.MeshStandardMaterial({color:0x22241f,roughness:.96});baseMaterials.push(floorMat);const floor=new T.Mesh(new T.PlaneGeometry(200,200),floorMat);floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
 const sculpture=new T.Group();scene.add(sculpture);const groups=Array.from({length:6},()=>{const g=new T.Group();sculpture.add(g);return g}),hits=[];
 function piece(g,geo,m,pos,rot){const mesh=new T.Mesh(geo,m.clone());mesh.position.set(...pos);if(rot)mesh.rotation.set(...rot);mesh.castShadow=true;mesh.receiveShadow=true;g.add(mesh);if(g!==sculpture){mesh.userData.index=groups.indexOf(g);mesh.userData.alpha=m.opacity;hits.push(mesh)}return mesh}
 function box(g,w,h,d,m,x,y,z){return piece(g,new T.BoxGeometry(w,h,d),m,[x,y,z])}
 box(sculpture,6.2,.13,3.5,dark,-.12,.08,0);
 let g=groups[0];box(g,.47,3.65,.38,stone,-1.75,1.96,-.55);box(g,.47,3.65,.38,stone,.35,1.96,-.55);box(g,2.57,.52,.38,light,-.7,3.53,-.55);box(g,2.57,.38,.38,stone,-.7,.34,-.55);
 g=groups[1];box(g,2.12,2.35,.095,light,1.17,1.7,.38);g.rotation.y=-.23;
 const c=document.createElement('canvas');c.width=768;c.height=900;const x=c.getContext('2d');x.fillStyle='#d3d0c4';x.fillRect(0,0,768,900);x.fillStyle='#41463d';x.font='365px Georgia';x.fillText('Aa',65,505);x.font='22px monospace';x.fillText('FORM / LANGUAGE',75,755);const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;textures.push(tx);const tm=new T.MeshStandardMaterial({map:tx,roughness:.95});baseMaterials.push(tm);piece(g,new T.PlaneGeometry(2.02,2.25),tm,[1.17,1.7,.431]);
 g=groups[2];box(g,.05,4,.05,metal,-.2,2.15,-1);box(g,2.8,.05,.05,metal,1.2,4.12,-1);box(g,.05,2.2,.05,metal,2.6,3.03,-1);
 const glass=new T.MeshPhysicalMaterial({color:0x9bafa4,roughness:.22,transparent:true,opacity:.38,depthWrite:false});baseMaterials.push(glass);box(g,2.15,1.7,.025,glass,1.32,2.68,-.98).castShadow=false;for(let i=0;i<15;i++)box(g,.009,1.65,.012,metal,.3+i*.145,2.68,-.95);
 g=groups[3];box(g,1.55,1.06,.045,dark,-1.78,1.53,.9);const printMat=new T.MeshStandardMaterial({color:0x9da396,roughness:.95});baseMaterials.push(printMat);const print=piece(g,new T.PlaneGeometry(1.47,.98),printMat,[-1.78,1.53,.926]);
 let disposed=false,dirty=true;if(artwork){new T.TextureLoader().load(artwork,t=>{if(disposed){t.dispose();return}t.colorSpace=T.SRGBColorSpace;textures.push(t);print.material.map=t;print.material.color.set(0xffffff);const ratio=t.image.width/t.image.height;print.scale.set(Math.min(1,ratio/1.5),Math.min(1,1.5/ratio),1);print.material.needsUpdate=true;dirty=true},undefined,()=>{})}
 // Ayo's existing, locally hosted portrait is a full-size exhibition plane, not a floating avatar.
 if(portrait){
  const frameMat=new T.MeshStandardMaterial({color:0x262823,roughness:.7,metalness:.18});baseMaterials.push(frameMat);
  const portraitGroup=new T.Group();sculpture.add(portraitGroup);portraitGroup.position.set(-2.36,2.04,.48);portraitGroup.rotation.y=.16;
  const backing=new T.Mesh(new T.BoxGeometry(1.56,1.9,.055),frameMat);backing.castShadow=true;backing.receiveShadow=true;portraitGroup.add(backing);
  const photoMat=new T.MeshBasicMaterial({color:0x777970});baseMaterials.push(photoMat);
  const photo=new T.Mesh(new T.PlaneGeometry(1.47,1.81),photoMat);photo.position.z=.032;portraitGroup.add(photo);
  new T.TextureLoader().load(portrait,t=>{if(disposed){t.dispose();return}t.colorSpace=T.SRGBColorSpace;textures.push(t);photo.material.map=t;photo.material.color.set(0xffffff);const ratio=t.image.width/t.image.height,frameRatio=1.47/1.81;if(ratio>frameRatio){t.repeat.x=frameRatio/ratio;t.offset.x=(1-t.repeat.x)/2}else{t.repeat.y=ratio/frameRatio;t.offset.y=(1-t.repeat.y)/2}photo.material.needsUpdate=true;dirty=true},undefined,()=>{});
 }
 g=groups[4];piece(g,new T.TorusGeometry(.82,.025,12,100),metal,[1.33,3.58,.13],[.52,.3,.7]);piece(g,new T.TorusGeometry(.67,.025,12,100),metal,[1.33,3.58,.13],[-.68,.9,.4]);
 g=groups[5];box(g,.78,.7,.78,light,.04,.49,1.08);piece(g,new T.CylinderGeometry(.21,.21,.025,48),dark,[.04,.853,1.08]);
 let px=0,py=0,frame=0,visible=true,lost=false,last=-2,settle=0;
 const resize=()=>{const r=host.getBoundingClientRect();if(!r.width||!r.height)return;renderer.setSize(r.width,r.height);camera.aspect=r.width/r.height;camera.fov=r.width<550?44:38;camera.updateProjectionMatrix();dirty=true};
 const ro=new ResizeObserver(resize);ro.observe(host);resize();
 const io=new IntersectionObserver(es=>{visible=es[0].isIntersecting;dirty=true});io.observe(host);
 const ray=new T.Raycaster(),v=new T.Vector2();
 function pick(e){const r=renderer.domElement.getBoundingClientRect();v.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(v,camera);const hit=ray.intersectObjects(hits)[0];if(hit)choose(hit.object.userData.index)}
 function move(e){if(e.pointerType==='touch'||reduce())return;const r=host.getBoundingClientRect();px=(e.clientX-r.left)/r.width-.5;py=(e.clientY-r.top)/r.height-.5;settle=80}
 function reset(){px=py=0;settle=80;dirty=true}
 function contextLost(e){e.preventDefault();lost=true;onLost()}
 function contextRestored(){lost=false;dirty=true;onReady()}
 renderer.domElement.addEventListener('click',pick);host.addEventListener('pointermove',move);host.addEventListener('pointerleave',reset);renderer.domElement.addEventListener('webglcontextlost',contextLost);renderer.domElement.addEventListener('webglcontextrestored',contextRestored);resetRef.current=reset;
 function tick(){frame=requestAnimationFrame(tick);if(!visible||lost)return;const s=selected();if(s!==last){last=s;settle=80;dirty=true}if(!dirty&&settle<=0)return;dirty=false;settle--;const t=reduce()?1:.07,angle=.44+(reduce()?0:px*.23)+(s<0?0:(s-2.5)*.035),distance=host.clientWidth<550?12.8:13.2;camera.position.x+=(Math.sin(angle)*distance-camera.position.x)*t;camera.position.z+=(Math.cos(angle)*distance-camera.position.z)*t;camera.position.y+=(5.5-(reduce()?0:py*.65)-camera.position.y)*t;camera.lookAt(-.24,2.05,0);groups.forEach((g,i)=>{g.position.y+=((s===i?.22:0)-g.position.y)*t;g.position.z+=((s===i?.65:0)-g.position.z)*t;g.traverse(o=>{if(o.isMesh){const a=o.userData.alpha*(s<0||s===i?1:.2);o.material.transparent=a<.99||o.material.opacity<.99;o.material.opacity+=(a-o.material.opacity)*t;o.material.depthWrite=a>.9}})});renderer.render(scene,camera)}
 camera.lookAt(.1,1.85,0);renderer.render(scene,camera);onReady();tick();
 return()=>{disposed=true;cancelAnimationFrame(frame);ro.disconnect();io.disconnect();host.removeEventListener('pointermove',move);host.removeEventListener('pointerleave',reset);renderer.domElement.removeEventListener('click',pick);renderer.domElement.removeEventListener('webglcontextlost',contextLost);renderer.domElement.removeEventListener('webglcontextrestored',contextRestored);scene.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});baseMaterials.forEach(m=>m.dispose());textures.forEach(t=>t.dispose());renderer.dispose();renderer.domElement.remove();resetRef.current=()=>{}};
}
