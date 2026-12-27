import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { bodies, words } from './data';
import { orbitalAngle, orbitPosition, smoothStep } from './orbit';
import './style.css';

type Lang = 'es' | 'en';
type Word = keyof typeof words.es;
const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
let lang: Lang = 'es';
try { lang = localStorage.getItem('portfolio_lang') === 'en' ? 'en' : 'es'; } catch { /* storage unavailable */ }
const names = ['sun','mercury','venus_atmosphere','earth_daymap','mars','jupiter','saturn','uranus','neptune'];
const radii = [2.35,.34,.65,.72,.48,1.58,1.34,1.02,1.0];
const orbits = [0,5.5,8,11,14,20,27,34,41];
const tilts = [7,0,177,23,25,3,27,98,28];
const inclinations = [0,7,3.4,0,1.9,1.3,2.5,.8,1.8];
const phases = [0,.45,1.9,3.45,5.2,.8,2.8,4.2,5.8];
const speeds = [.25,.5,1,2,4];
const textureUrl = (name: string) => new URL('./textures/' + name, document.baseURI).href;
let selected = 3;
let playing = !matchMedia('(prefers-reduced-motion: reduce)').matches;
let sceneApi: ReturnType<typeof createScene> | null = null;

function translate() {
  document.documentElement.lang = lang;
  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach(node => {
    const key = node.dataset.i18n as Word;
    if (key === 'hint' && matchMedia('(pointer: coarse)').matches) {
      node.textContent = lang === 'es' ? 'Arrastra para girar · Pellizca para zoom' : 'Drag to rotate · Pinch to zoom';
    } else if (key in words[lang]) node.textContent = words[lang][key];
  });
  $('language').textContent = lang === 'es' ? 'ES / EN' : 'EN / ES';
  $('fallback').textContent = lang === 'es' ? 'WebGL no está disponible en este dispositivo.' : 'WebGL is unavailable on this device.';
  updateInspector(); renderCatalog(); updatePlay();
  sceneApi?.updateLabels();
}
function updateInspector() {
  const b = bodies[selected], w = words[lang], i = lang === 'es' ? 0 : 1;
  $('object-name').textContent = b.names[i];
  $('object-type').textContent = w[b.kind as 'star'|'rock'|'gas'|'ice'];
  $('object-description').textContent = b.desc[i];
  $('swatch').style.background = b.color;
  $('preview').style.setProperty('--planet-texture', 'url("' + textureUrl(names[selected] + '.jpg') + '")');
  $('preview').style.setProperty('--planet-color', b.color);
  $('preview').classList.toggle('sun-preview', selected === 0);
  const fmt = (n: number) => n.toLocaleString(lang === 'es' ? 'es-ES' : 'en-US', {maximumFractionDigits:2});
  const facts = [
    [w.radius, fmt(b.radius) + ' km'],
    [w.distance, selected ? fmt(b.au) + ' AU' : w.none],
    [w.period, selected ? (b.days >= 730 ? fmt(b.days / 365.25) + ' ' + w.year : fmt(b.days) + ' ' + w.day) : w.none],
    [w.gravity, fmt(b.g) + ' m/s²']
  ];
  $('facts').replaceChildren(...facts.map(([label,value]) => {
    const row = document.createElement('div'); row.className = 'fact';
    const dt = document.createElement('dt'), dd = document.createElement('dd');
    dt.textContent = label; dd.textContent = value; row.append(dt,dd); return row;
  }));
}
function renderCatalog() {
  $('objects').replaceChildren(...bodies.map((b,i) => {
    const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'object-button';
    btn.setAttribute('aria-pressed', String(i === selected));
    const mini = document.createElement('span'); mini.className = 'mini';
    mini.style.backgroundImage = 'url("' + textureUrl(names[i] + '.jpg') + '")';
    const label = document.createElement('span'); label.textContent = b.names[lang === 'es' ? 0 : 1];
    btn.append(mini,label); btn.onclick = () => select(i,true); return btn;
  }));
}
function select(i: number, focus: boolean) {
  selected = i; updateInspector();
  $('objects').querySelectorAll('button').forEach((button, index) => {
    button.setAttribute('aria-pressed', String(index === selected));
  });
  if (focus) sceneApi?.focus(i);
}
function updatePlay() {
  $('play').textContent = (playing ? 'Ⅱ  ' : '▶  ') + words[lang][playing ? 'pause' : 'play'];
  $('play').setAttribute('aria-pressed', String(playing));
}
function createScene() {
  const host = $('renderer'), viewport = $('viewport');
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x050814);
  const camera = new THREE.PerspectiveCamera(42,1,.05,1100);
  const renderer = new THREE.WebGLRenderer({antialias:true, alpha:false, powerPreference:'high-performance'});
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  host.append(renderer.domElement);
  const controls = new OrbitControls(camera,renderer.domElement);
  controls.enableDamping = true; controls.dampingFactor = .075;
  controls.minDistance = .18; controls.maxDistance = 260;
  controls.enablePan = false; controls.rotateSpeed = .65; controls.zoomSpeed = .8;
  scene.add(new THREE.AmbientLight(0xb9caff,.22));
  const sunlight = new THREE.PointLight(0xffedda, 2.8, 0, 0);
  scene.add(sunlight);

  // Deterministic stars, rendered as points in three-dimensional space.
  let seed = 19371;
  // Low-contrast procedural nebula, wrapped across the equirectangular seam.
  const skyCanvas=document.createElement('canvas');
  skyCanvas.width=1024;skyCanvas.height=512;
  const sky=skyCanvas.getContext('2d')!;
  sky.fillStyle='#050814';sky.fillRect(0,0,1024,512);
  const random = () => {seed = (Math.imul(seed,1664525) + 1013904223) >>> 0; return seed / 4294967296;};
  for(let i=0;i<115;i++) {
    const x=random()*1024, y=256+Math.sin(x/1024*Math.PI*4)*47+(random()-.5)*95;
    const radius=18+random()*76;
    for(const wrap of [-1024,0,1024]) {
      const gradient=sky.createRadialGradient(x+wrap,y,0,x+wrap,y,radius);
      gradient.addColorStop(0,i%3===0?'rgba(75,46,118,.13)':'rgba(24,66,108,.12)');
      gradient.addColorStop(1,'rgba(5,8,20,0)');
      sky.fillStyle=gradient;sky.fillRect(x+wrap-radius,y-radius,radius*2,radius*2);
    }
  }
  const skyTexture=new THREE.CanvasTexture(skyCanvas);
  skyTexture.colorSpace=THREE.SRGBColorSpace;
  skyTexture.mapping=THREE.EquirectangularReflectionMapping;
  scene.background=skyTexture;
  for (const [count,size,opacity] of [[4200,.48,.8],[220,.95,.9]] as const) {
    const positions = new Float32Array(count*3), colors = new Float32Array(count*3);
    const color = new THREE.Color();
    for(let i=0;i<count;i++) {
      const z = random()*2-1, a = random()*Math.PI*2, r = 360+random()*180;
      const s = Math.sqrt(1-z*z);
      positions.set([r*s*Math.cos(a),r*z,r*s*Math.sin(a)],i*3);
      color.setHSL(.56+random()*.12,.25+random()*.4,.65+random()*.3);
      colors.set([color.r,color.g,color.b],i*3);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.BufferAttribute(positions,3));
    geo.setAttribute('color',new THREE.BufferAttribute(colors,3));
    scene.add(new THREE.Points(geo,new THREE.PointsMaterial({size,vertexColors:true,transparent:true,opacity,depthWrite:false})));
  }
  const loader = new THREE.TextureLoader();
  const anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const loadTexture = (name: string, srgb = true) => {
    const tex = loader.load(textureUrl(name));
    if(srgb) tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = anisotropy; return tex;
  };
  function glowTexture() {
    const c = document.createElement('canvas'); c.width = c.height = 256;
    const g = c.getContext('2d')!;
    const grad = g.createRadialGradient(128,128,12,128,128,128);
    grad.addColorStop(0,'rgba(255,244,197,1)'); grad.addColorStop(.21,'rgba(255,173,63,.7)');
    grad.addColorStop(.45,'rgba(255,106,23,.22)'); grad.addColorStop(1,'rgba(255,65,0,0)');
    g.fillStyle=grad; g.fillRect(0,0,256,256);
    const tex = new THREE.CanvasTexture(c); tex.colorSpace=THREE.SRGBColorSpace; return tex;
  }
  const sunGlow = new THREE.Sprite(new THREE.SpriteMaterial({
    map:glowTexture(), blending:THREE.AdditiveBlending, transparent:true, depthWrite:false
  }));
  sunGlow.scale.set(15,15,1); scene.add(sunGlow);

  const anchors: THREE.Group[] = [], spins: THREE.Group[] = [], orbitLines: THREE.Line[] = [];
  const meshes: THREE.Mesh[] = [];
  let clouds: THREE.Mesh | null = null;
  let moonOrbit: THREE.Group | null = null;
  function atmosphere(radius: number, color: number) {
    const material = new THREE.ShaderMaterial({
      uniforms:{glowColor:{value:new THREE.Color(color)}},
      vertexShader:`
        varying vec3 vNormal;
        varying vec3 vView;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position,1.0);
          vNormal = normalize(normalMatrix * normal);
          vView = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader:`
        uniform vec3 glowColor;
        varying vec3 vNormal;
        varying vec3 vView;
        void main() {
          float rim = pow(1.0 - max(dot(normalize(vNormal),normalize(vView)),0.0), 3.2);
          gl_FragColor = vec4(glowColor, rim * 0.62);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
      transparent:true, depthWrite:false, blending:THREE.AdditiveBlending
    });
    return new THREE.Mesh(new THREE.SphereGeometry(radius,64,40),material);
  }
  for(let i=0;i<bodies.length;i++) {
    const anchor = new THREE.Group(); scene.add(anchor); anchors.push(anchor);
    const tilt = new THREE.Group(); tilt.rotation.z=THREE.MathUtils.degToRad(tilts[i]); anchor.add(tilt);
    const spin = new THREE.Group(); tilt.add(spin); spins.push(spin);
    const map = loadTexture(names[i]+'.jpg');
    const material = i === 0 ? new THREE.MeshBasicMaterial({map,toneMapped:false}) :
      new THREE.MeshStandardMaterial({map,roughness:.92,metalness:0});
    if(i===3 && material instanceof THREE.MeshStandardMaterial) {
      material.emissive = new THREE.Color(0xffdc9a);
      material.emissiveMap = loadTexture('earth_nightmap.jpg');
      material.emissiveIntensity = .55;
      material.roughness=.78;
    }
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(radii[i],64,40),material);
    mesh.userData.index=i; spin.add(mesh); meshes.push(mesh);
    if(i===2 || i===3 || i===7 || i===8) tilt.add(atmosphere(radii[i]*1.035,i===3?0x4caeff:i===2?0xffbe71:0x72adff));
    if(i===3) {
      clouds = new THREE.Mesh(new THREE.SphereGeometry(radii[i]*1.012,64,40),
        new THREE.MeshStandardMaterial({alphaMap:loadTexture('earth_clouds.jpg',false),
          color:0xffffff,transparent:true,opacity:.65,depthWrite:false,roughness:1}));
      tilt.add(clouds);
      moonOrbit = new THREE.Group(); anchor.add(moonOrbit);
      const moon = new THREE.Mesh(new THREE.SphereGeometry(.19,32,20),
        new THREE.MeshStandardMaterial({map:loadTexture('moon.jpg'),roughness:1}));
      moon.position.x=1.5; moonOrbit.add(moon);
    }
    if(i===6) {
      const inner=radii[i]*1.35, outer=radii[i]*2.35;
      const geo=new THREE.RingGeometry(inner,outer,128,1);
      const pos=geo.attributes.position, uv=geo.attributes.uv;
      for(let j=0;j<pos.count;j++) {
        const radius=Math.hypot(pos.getX(j),pos.getY(j));
        uv.setXY(j,(radius-inner)/(outer-inner),.5);
      }
      const ringMap=loadTexture('saturn_ring_alpha.png');
      const ring=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({
        map:ringMap,transparent:true,opacity:.95,side:THREE.DoubleSide,depthWrite:false,roughness:1
      }));
      ring.rotation.x=-Math.PI/2; tilt.add(ring);
    }
    if(i>0) {
      const points: THREE.Vector3[]=[];
      const inc=THREE.MathUtils.degToRad(inclinations[i]);
      for(let j=0;j<=256;j++) {
        const a=j/256*Math.PI*2, z=Math.sin(a)*orbits[i];
        points.push(new THREE.Vector3(Math.cos(a)*orbits[i],z*Math.sin(inc),z*Math.cos(inc)));
      }
      const line=new THREE.Line(new THREE.BufferGeometry().setFromPoints(points),
        new THREE.LineBasicMaterial({color:0x7292be,transparent:true,opacity:.30,depthWrite:false}));
      scene.add(line); orbitLines.push(line);
    }
  }

  let elapsed=0, last=0, fpsStart=0, frames=0, following: number | null=null;
  let transition: {start:number; fromPos:THREE.Vector3; fromTarget:THREE.Vector3; toIndex:number | null; offset:THREE.Vector3} | null=null;
  let overview=true;
  const lastFollow = new THREE.Vector3();
  const temp = new THREE.Vector3();
  const labels = bodies.map(() => {
    const el = document.createElement('span'); el.className='scene-label'; $('scene-labels').append(el); return el;
  });
  function overviewOffset() {
    const tan=Math.tan(THREE.MathUtils.degToRad(camera.fov/2));
    const distance=Math.max(67,47/(tan*Math.max(.3,camera.aspect)),29/tan);
    return new THREE.Vector3(0,.48,.88).normalize().multiplyScalar(distance);
  }
  function resize() {
    const w=Math.max(1,host.clientWidth),h=Math.max(1,host.clientHeight);
    camera.aspect=w/h; camera.updateProjectionMatrix(); renderer.setSize(w,h,false);
    if(overview && !transition) {camera.position.copy(overviewOffset()); controls.target.set(0,0,0); controls.update();}
  }
  new ResizeObserver(resize).observe(host); resize();
  function focus(i: number) {
    const dir=camera.position.clone().sub(controls.target).normalize();
    const distance = i===0 ? radii[i]*6.5 : radii[i]*(i===6?8:6.5);
    transition={start:performance.now(),fromPos:camera.position.clone(),fromTarget:controls.target.clone(),
      toIndex:i,offset:dir.multiplyScalar(distance)};
    following=null;overview=false;controls.enabled=false;
  }
  function reset() {
    transition={start:performance.now(),fromPos:camera.position.clone(),fromTarget:controls.target.clone(),
      toIndex:null,offset:overviewOffset()};
    following=null;overview=true;controls.enabled=false;
  }
  controls.addEventListener('start',()=>{ if(transition) transition=null; overview=false; });
  function zoom(factor: number) {
    transition=null;controls.enabled=true;overview=false;
    const offset=camera.position.clone().sub(controls.target);
    offset.setLength(THREE.MathUtils.clamp(offset.length()*factor,controls.minDistance,controls.maxDistance));
    camera.position.copy(controls.target).add(offset);controls.update();
  }
  const raycaster=new THREE.Raycaster(), pointer=new THREE.Vector2();
  let down: {x:number;y:number} | null=null;
  renderer.domElement.addEventListener('pointerdown',e=>{down={x:e.clientX,y:e.clientY};});
  renderer.domElement.addEventListener('pointerup',e=>{
    if(!down || Math.hypot(e.clientX-down.x,e.clientY-down.y)>6) {down=null;return;}
    down=null;
    const rect=renderer.domElement.getBoundingClientRect();
    pointer.set((e.clientX-rect.left)/rect.width*2-1,-((e.clientY-rect.top)/rect.height)*2+1);
    raycaster.setFromCamera(pointer,camera);
    const hit=raycaster.intersectObjects(meshes,false)[0];
    if(hit) select(hit.object.userData.index,true);
  });
  renderer.domElement.addEventListener('pointercancel',()=>{down=null;});
  function updateLabels() {
    labels.forEach((el,i)=>{el.textContent=bodies[i].names[lang==='es'?0:1];el.classList.toggle('selected',i===selected);});
  }
  updateLabels();
  function placeLabels() {
    const show=$<HTMLInputElement>('labels').checked, w=host.clientWidth,h=host.clientHeight;
    const occupied: {x:number;y:number;w:number;h:number}[]=[];
    for(const i of [selected,...bodies.map((_,j)=>j).filter(j=>j!==selected)]) {
      const el=labels[i];
      if(!show || !overview && following!==null && i!==selected) {el.hidden=true;continue;}
      temp.copy(anchors[i].position).project(camera);
      const x=(temp.x*.5+.5)*w,y=(-temp.y*.5+.5)*h;
      const labelW=el.textContent!.length*7+18;
      const distance=camera.position.distanceTo(anchors[i].position);
      const screenRadius=radii[i]*h/(2*Math.tan(THREE.MathUtils.degToRad(camera.fov/2))*Math.max(.05,distance));
      const box={x:x-labelW/2,y:y+Math.max(11,screenRadius+5),w:labelW,h:22};
      const collision=occupied.some(b=>box.x<b.x+b.w+3 && box.x+box.w+3>b.x && box.y<b.y+b.h+3 && box.y+box.h+3>b.y);
      if(temp.z< -1 || temp.z>1 || box.x<5 || box.x+box.w>w-5 || box.y<34 || box.y+22>h-35 || collision) {el.hidden=true;continue;}
      el.hidden=false;el.style.left=x+'px';el.style.top=box.y+'px';occupied.push(box);
    }
  }
  function animate(now: number) {
    const dt=last?Math.min(.05,(now-last)/1000):0;last=now;
    if(playing && !document.hidden) elapsed+=dt*speeds[+$<HTMLInputElement>('speed').value];
    for(let i=0;i<bodies.length;i++) {
      if(i) {
        const a=orbitalAngle(phases[i],elapsed,bodies[i].au);
        anchors[i].position.set(...orbitPosition(orbits[i],a,inclinations[i]));
      }
      spins[i].rotation.y=elapsed*(i===0?.12:.35/(1+i*.12))+i*.73;
    }
    if(clouds) clouds.rotation.y=elapsed*.32;
    if(moonOrbit) moonOrbit.rotation.y=elapsed*.85;
    for(const line of orbitLines) line.visible=$<HTMLInputElement>('orbits').checked;
    if(transition) {
      const t=Math.min(1,(now-transition.start)/1150), ease=smoothStep(t);
      const dest=transition.toIndex===null?new THREE.Vector3():anchors[transition.toIndex].position;
      controls.target.copy(transition.fromTarget).lerp(dest,ease);
      camera.position.copy(transition.fromPos).lerp(dest.clone().add(transition.offset),ease);
      camera.lookAt(controls.target);
      if(t>=1) {
        following=transition.toIndex;
        if(following!==null)lastFollow.copy(anchors[following].position);
        transition=null;controls.enabled=true;
      }
    } else {
      if(following!==null) {
        const pos=anchors[following].position;
        const delta=pos.clone().sub(lastFollow);
        camera.position.add(delta);controls.target.add(delta);lastFollow.copy(pos);
      }
      controls.update();
    }
    camera.updateMatrixWorld(); placeLabels(); renderer.render(scene,camera);
    frames++;
    if(now-fpsStart>1000) {$('fps').textContent=Math.round(frames*1000/(now-fpsStart))+' FPS';frames=0;fpsStart=now;}
    requestAnimationFrame(animate);
  }
  viewport.addEventListener('keydown',e=>{
    if(e.target!==viewport && e.target!==renderer.domElement) return;
    if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','-',' '].includes(e.key))return;
    e.preventDefault();
    if(e.key==='+' || e.key==='-') zoom(e.key==='+'?.75:1.33);
    else if(e.key===' ') {playing=!playing;updatePlay();}
    else {
      transition=null;controls.enabled=true;overview=false;
      const offset=camera.position.clone().sub(controls.target);
      const s=new THREE.Spherical().setFromVector3(offset);
      if(e.key==='ArrowLeft')s.theta-=.15;if(e.key==='ArrowRight')s.theta+=.15;
      if(e.key==='ArrowUp')s.phi=Math.max(.1,s.phi-.12);
      if(e.key==='ArrowDown')s.phi=Math.min(Math.PI-.1,s.phi+.12);
      camera.position.copy(controls.target).add(offset.setFromSpherical(s));controls.update();
    }
  });
  requestAnimationFrame(animate);
  return {focus,reset,zoom,updateLabels};
}
$('language').onclick=()=>{
  lang=lang==='es'?'en':'es';try{localStorage.setItem('portfolio_lang',lang);}catch{}
  translate();
};
$('play').onclick=()=>{playing=!playing;updatePlay();};
$('speed').oninput=()=>{$('speed-value').textContent=speeds[+$<HTMLInputElement>('speed').value]+'×';};
$('focus-object').onclick=()=>sceneApi?.focus(selected);
$('zoom-in').onclick=()=>sceneApi?.zoom(.75);
$('zoom-out').onclick=()=>sceneApi?.zoom(1.33);
$('reset').onclick=()=>sceneApi?.reset();
translate();
try {sceneApi=createScene();sceneApi.updateLabels();}
catch(error) {
  console.error('Unable to initialize WebGL scene',error);
  $('fallback').hidden=false;
  for(const id of ['zoom-in','zoom-out','reset','focus-object','play','speed']) $<HTMLButtonElement>(id).disabled=true;
  $('fps').textContent='WebGL unavailable';
}
