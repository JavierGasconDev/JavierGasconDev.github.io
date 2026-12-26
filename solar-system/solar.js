(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const words = {
    es: {back:'← Portfolio',lab:'LABORATORIO INTERACTIVO',subtitle:'Explora las órbitas y descubre los mundos de nuestro sistema solar.',live:'VISTA ORBITAL',hint:'Arrastra para girar · Rueda para zoom',reset:'Restablecer',selected:'OBJETO SELECCIONADO',pause:'Pausar',play:'Reproducir',speed:'Velocidad',orbits:'Órbitas',labels:'Nombres',catalog:'CATÁLOGO DE OBJETOS',note:'Representación artística. Tamaños, distancias y velocidades están ajustados para facilitar la exploración. Datos físicos aproximados.',focus:'Centrar objeto',radius:'Radio medio',distance:'Distancia media al Sol',period:'Periodo orbital',gravity:'Gravedad superficial',star:'Estrella',rock:'Planeta rocoso',gas:'Gigante gaseoso',ice:'Gigante helado',km:'km',year:'años',day:'días',none:'—'},
    en: {back:'← Portfolio',lab:'INTERACTIVE LAB',subtitle:'Explore the orbits and discover the worlds of our solar system.',live:'ORBITAL VIEW',hint:'Drag to rotate · Scroll to zoom',reset:'Reset',selected:'SELECTED OBJECT',pause:'Pause',play:'Play',speed:'Speed',orbits:'Orbits',labels:'Names',catalog:'OBJECT CATALOG',note:'Artistic representation. Sizes, distances and speeds are adjusted for exploration. Physical data is approximate.',focus:'Center object',radius:'Mean radius',distance:'Mean distance from Sun',period:'Orbital period',gravity:'Surface gravity',star:'Star',rock:'Rocky planet',gas:'Gas giant',ice:'Ice giant',km:'km',year:'years',day:'days',none:'—'}
  };
  // Orbital distances in AU, radii in km, periods in Earth days, gravity in m/s².
  const bodies = [
    {names:['Sol','Sun'],kind:'star',radius:696340,au:0,days:0,g:274,visual:0,r:23,color:'#ffb13b',style:'sun',desc:['La estrella que concentra casi toda la masa del sistema solar y proporciona energía a los planetas.','The star that contains nearly all the solar system’s mass and supplies energy to the planets.']},
    {names:['Mercurio','Mercury'],kind:'rock',radius:2439.7,au:0.387,days:87.97,g:3.7,visual:.19,r:4.5,color:'#a89d91',style:'rock',desc:['El planeta más pequeño y cercano al Sol. Su superficie está cubierta de cráteres.','The smallest planet and closest to the Sun. Its surface is heavily cratered.']},
    {names:['Venus','Venus'],kind:'rock',radius:6051.8,au:.723,days:224.7,g:8.87,visual:.29,r:8,color:'#e6b570',style:'venus',desc:['Una densa atmósfera de dióxido de carbono produce un intenso efecto invernadero.','A dense carbon dioxide atmosphere produces an intense greenhouse effect.']},
    {names:['Tierra','Earth'],kind:'rock',radius:6371,au:1,days:365.25,g:9.81,visual:.40,r:9,color:'#469adf',style:'earth',desc:['Nuestro hogar tiene océanos de agua líquida, una atmósfera activa y la única vida conocida.','Our home has liquid-water oceans, an active atmosphere and the only known life.']},
    {names:['Marte','Mars'],kind:'rock',radius:3389.5,au:1.524,days:686.98,g:3.71,visual:.51,r:6,color:'#dc754d',style:'mars',desc:['El planeta rojo alberga volcanes enormes y señales de antiguos cauces de agua.','The red planet hosts enormous volcanoes and evidence of ancient water channels.']},
    {names:['Júpiter','Jupiter'],kind:'gas',radius:69911,au:5.203,days:4332.6,g:24.79,visual:.68,r:19,color:'#d4a47b',style:'jupiter',desc:['El planeta más grande posee bandas de nubes y la Gran Mancha Roja, una tormenta gigantesca.','The largest planet has cloud bands and the Great Red Spot, a giant storm.']},
    {names:['Saturno','Saturn'],kind:'gas',radius:58232,au:9.537,days:10759,g:10.44,visual:.80,r:16,color:'#dfc48a',style:'saturn',desc:['Sus espectaculares anillos están formados principalmente por hielo y fragmentos de roca.','Its spectacular rings consist mostly of ice and rock fragments.']},
    {names:['Urano','Uranus'],kind:'ice',radius:25362,au:19.19,days:30688.5,g:8.69,visual:.91,r:11,color:'#81d5d9',style:'uranus',desc:['Este gigante helado gira con una inclinación extrema, casi de lado respecto a su órbita.','This ice giant spins with an extreme tilt, almost on its side relative to its orbit.']},
    {names:['Neptuno','Neptune'],kind:'ice',radius:24622,au:30.07,days:60182,g:11.15,visual:1,r:10,color:'#537bea',style:'neptune',desc:['El planeta más lejano del Sol tiene una atmósfera azulada con vientos muy rápidos.','The most distant planet has a blue atmosphere with exceptionally fast winds.']}
  ];
  let lang = 'es';
  try { lang = localStorage.getItem('portfolio_lang') === 'en' ? 'en' : 'es'; } catch (_) {}
  const canvas = $('space'), ctx = canvas.getContext('2d');
  if (!ctx) { $('fps').textContent = 'Canvas unavailable'; return; }
  const tau = Math.PI * 2;
  let width = 1, height = 1, selected = 3, playing = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  let yaw = -.35, pitch = .58, zoom = 1, targetZoom = 1, focus = false, focusX = 0, focusY = 0;
  let last = 0, elapsed = 0, frameCount = 0, fpsTime = 0, hits = [], drag = null;
  const speeds = [.25,.5,1,2,4];
  const phases = bodies.map((_, i) => i * 1.83 + .45);
  function hash(x,y,z) {
    let n = Math.imul(x,374761393) + Math.imul(y,668265263) + Math.imul(z,1442695041);
    n = Math.imul(n ^ (n >>> 13),1274126177);
    return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
  }
  function noise(x,y,z) {
    const X=Math.floor(x), Y=Math.floor(y), Z=Math.floor(z);
    let a=x-X,b=y-Y,c=z-Z;
    a=a*a*(3-2*a); b=b*b*(3-2*b); c=c*c*(3-2*c);
    const mix=(p,q,t)=>p+(q-p)*t;
    return mix(mix(mix(hash(X,Y,Z),hash(X+1,Y,Z),a),mix(hash(X,Y+1,Z),hash(X+1,Y+1,Z),a),b),
      mix(mix(hash(X,Y,Z+1),hash(X+1,Y,Z+1),a),mix(hash(X,Y+1,Z+1),hash(X+1,Y+1,Z+1),a),b),c);
  }
  function fbm(x,y,z) {
    return noise(x,y,z)*.56 + noise(x*2+9,y*2,z*2)*.28 + noise(x*4,y*4+7,z*4)*.16;
  }
  const palettes = {
    rock:[[77,70,65],[154,143,130],[200,189,173]],
    venus:[[153,96,44],[222,171,94],[248,214,155]],
    mars:[[107,49,32],[192,91,55],[232,151,98]],
    jupiter:[[139,88,60],[210,160,119],[247,222,184]],
    saturn:[[163,133,85],[217,189,133],[246,225,171]],
    uranus:[[77,156,166],[125,204,208],[172,230,224]],
    neptune:[[40,71,157],[65,111,210],[117,162,247]],
    sun:[[196,68,8],[255,153,25],[255,229,125]]
  };
  const maps = new Map(), sprites = new Map();
  function texture(style) {
    if (maps.has(style)) return maps.get(style);
    const w=256,h=128, data=new Uint8ClampedArray(w*h*3);
    for(let j=0;j<h;j++) for(let i=0;i<w;i++) {
      const lat=(.5-j/(h-1))*Math.PI, lon=(i/w-.5)*tau;
      const x=Math.cos(lat)*Math.cos(lon), y=Math.sin(lat), z=Math.cos(lat)*Math.sin(lon);
      const n=fbm(x*4+12,y*4+3,z*4+7);
      let rgb, t=n;
      if(style==='earth') {
        const land=fbm(x*2.7+24,y*2.7+9,z*2.7+13);
        const clouds=fbm(x*8+31,y*8,z*8+2);
        if(Math.abs(y)>.91 || land>.72) rgb=[218,233,229];
        else if(land>.52) rgb=land>.64?[153,134,83]:[53+35*n,100+45*n,48+28*n];
        else rgb=[18+18*n,61+46*n,121+66*n];
        if(clouds>.64) { const k=Math.min(.85,(clouds-.64)*6); rgb=rgb.map(v=>v+(245-v)*k); }
      } else {
        if(['jupiter','saturn','uranus','neptune'].includes(style)) {
          const strength=style==='jupiter'?1:style==='saturn'?.7:.3;
          t=.5+strength*(.23*Math.sin(y*42+n*3)+.12*Math.sin(y*87+n*5))+(n-.5)*.24;
          if(style==='jupiter') {
            const dx=Math.atan2(Math.sin(lon-.6),Math.cos(lon-.6))/.24, dy=(lat+.24)/.11;
            if(dx*dx+dy*dy<1) { rgb=[181+35*n,76+35*n,46+25*n]; }
          }
        }
        if(!rgb) {
          const p=palettes[style], k=Math.max(0,Math.min(.999,t))*2, a=Math.floor(k), f=k-a;
          rgb=p[a].map((v,c)=>v+(p[a+1][c]-v)*f);
        }
      }
      const idx=(j*w+i)*3; data.set(rgb,idx);
    }
    maps.set(style,data); return data;
  }
  // Rasterize a lit sphere from an equirectangular procedural texture.
  function sphere(style, rotation) {
    const key=style+':'+rotation;
    if(sprites.has(key)) return sprites.get(key);
    const size=112, tile=document.createElement('canvas'); tile.width=tile.height=size;
    const c=tile.getContext('2d'), img=c.createImageData(size,size), tex=texture(style);
    for(let j=0;j<size;j++) for(let i=0;i<size;i++) {
      const x=(i+.5-size/2)/(size/2-1), y=-(j+.5-size/2)/(size/2-1), d=x*x+y*y;
      if(d>1) continue;
      const z=Math.sqrt(1-d), lon=Math.atan2(x,z)+rotation*tau/16;
      const u=((Math.floor((lon/tau+.5)*256)%256)+256)%256;
      const v=Math.max(0,Math.min(127,Math.floor((.5-Math.asin(y)/Math.PI)*127)));
      const ti=(v*256+u)*3, pi=(j*size+i)*4;
      const light=style==='sun'?1:Math.max(.12,Math.min(1,.17+.95*Math.max(0,-.55*x+.26*y+.79*z)));
      for(let k=0;k<3;k++) img.data[pi+k]=tex[ti+k]*light;
      img.data[pi+3]=255;
    }
    c.putImageData(img,0,0); sprites.set(key,tile); return tile;
  }
  const stars=Array.from({length:260},(_,i)=>({x:hash(i,3,7),y:hash(i,8,2),r:.35+hash(i,4,9)*1.05,a:.2+hash(i,5,1)*.65}));
  function resize() {
    const rect=canvas.getBoundingClientRect(), dpr=Math.min(devicePixelRatio||1,2);
    width=Math.max(1,rect.width); height=Math.max(1,rect.height);
    canvas.width=Math.round(width*dpr); canvas.height=Math.round(height*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
  }
  new ResizeObserver(resize).observe(canvas); resize();
  function project(x,z,scale) {
    const a=x*Math.cos(yaw)-z*Math.sin(yaw), b=x*Math.sin(yaw)+z*Math.cos(yaw);
    return {x:a*scale,y:b*Math.sin(pitch)*scale,depth:b*Math.cos(pitch)};
  }
  function render(now) {
    const dt=last?Math.min(.05,(now-last)/1000):0; last=now;
    if(playing) elapsed+=dt*speeds[+$('speed').value];
    zoom+=(targetZoom-zoom)*Math.min(1,dt*8);
    ctx.clearRect(0,0,width,height);
    const bg=ctx.createRadialGradient(width*.48,height*.48,0,width*.48,height*.48,Math.max(width,height)*.72);
    bg.addColorStop(0,'#17243a'); bg.addColorStop(.42,'#0a1425'); bg.addColorStop(1,'#040811');
    ctx.fillStyle=bg; ctx.fillRect(0,0,width,height);
    for(const s of stars) { ctx.globalAlpha=s.a; ctx.fillStyle='#c9ddff'; ctx.beginPath(); ctx.arc(s.x*width,s.y*height,s.r,0,tau); ctx.fill(); }
    ctx.globalAlpha=1;
    const scale=Math.min(width*.43,height*.65)*zoom;
    const pos=bodies.map((b,i)=>{
      const angle=phases[i]+(i?elapsed*.30/Math.pow(b.au,.72):0);
      return project(Math.cos(angle)*b.visual,Math.sin(angle)*b.visual,scale);
    });
    const wanted=focus?pos[selected]:{x:0,y:0};
    focusX+=(wanted.x-focusX)*Math.min(1,dt*7); focusY+=(wanted.y-focusY)*Math.min(1,dt*7);
    const cx=width/2-focusX, cy=height*.49-focusY;
    if($('orbits').checked) {
      ctx.lineWidth=1;
      for(let i=1;i<bodies.length;i++) {
        ctx.beginPath();
        for(let j=0;j<=120;j++) {
          const t=j/120*tau, p=project(Math.cos(t)*bodies[i].visual,Math.sin(t)*bodies[i].visual,scale);
          if(!j) ctx.moveTo(cx+p.x,cy+p.y); else ctx.lineTo(cx+p.x,cy+p.y);
        }
        ctx.strokeStyle=i===selected?'#69d7f088':'#6384a43d'; ctx.stroke();
      }
    }
    hits=[];
    const order=pos.map((p,i)=>i).sort((a,b)=>pos[a].depth-pos[b].depth);
    for(const i of order) {
      const b=bodies[i], p=pos[i], x=cx+p.x,y=cy+p.y;
      const r=b.r*Math.max(.72,Math.min(2.8,Math.sqrt(zoom)))*Math.min(1,width/600+.38);
      if(x+r*3<0 || x-r*3>width || y+r*3<0 || y-r*3>height) continue;
      if(i===0 || b.style==='earth') {
        const glow=ctx.createRadialGradient(x,y,r*.75,x,y,r*(i===0?3.2:1.45));
        glow.addColorStop(0,i===0?'#ffbd4999':'#5cbcff77'); glow.addColorStop(1,'#00000000');
        ctx.fillStyle=glow; ctx.beginPath(); ctx.arc(x,y,r*(i===0?3.2:1.45),0,tau); ctx.fill();
      }
      if(b.style==='saturn') ring(x,y,r,false);
      const rotation=Math.floor((elapsed*.24+i*.8)*16/tau)%16;
      ctx.drawImage(sphere(b.style,rotation),x-r,y-r,r*2,r*2);
      if(b.style==='saturn') ring(x,y,r,true);
      if(i===selected) {
        ctx.strokeStyle='#69d7f0cc'; ctx.lineWidth=1; ctx.setLineDash([3,3]);
        ctx.beginPath(); ctx.arc(x,y,r+5,0,tau); ctx.stroke(); ctx.setLineDash([]);
      }
      if($('labels').checked) {
        const label=b.names[lang==='es'?0:1];
        ctx.font='11px ui-monospace, Consolas, monospace'; ctx.textAlign='center';
        const tw=ctx.measureText(label).width;
        ctx.fillStyle='#07101cce'; ctx.fillRect(x-tw/2-4,y+r+5,tw+8,15);
        ctx.fillStyle=i===selected?'#a6f0ff':'#b8cbe2'; ctx.fillText(label,x,y+r+16);
      }
      hits.push({i,x,y,r:Math.max(r+5,10)});
    }
    frameCount++;
    if(now-fpsTime>1000) { $('fps').textContent=Math.round(frameCount*1000/(now-fpsTime))+' FPS'; frameCount=0; fpsTime=now; }
    requestAnimationFrame(render);
  }
  function ring(x,y,r,front) {
    ctx.save(); ctx.translate(x,y); ctx.rotate(-.27);
    ctx.beginPath(); ctx.rect(-r*2,front?0:-r,r*4,r); ctx.clip();
    for(let k=0;k<8;k++) {
      ctx.beginPath(); ctx.ellipse(0,0,r*(1.38+k*.11),r*(.39+k*.032),0,0,tau);
      ctx.strokeStyle=k===4?'#6c5841aa':'#dfc99a99'; ctx.lineWidth=Math.max(.7,r*.09); ctx.stroke();
    }
    ctx.restore();
  }
  function select(i) { selected=i; focus=false; targetZoom=1; updateInspector(); }
  function updateInspector() {
    const b=bodies[selected], w=words[lang], en=lang==='en'?1:0;
    $('object-name').textContent=b.names[en]; $('object-type').textContent=w[b.kind];
    $('swatch').style.background=b.color; $('swatch').style.color=b.color;
    $('object-description').textContent=b.desc[en];
    const fmt=n=>n.toLocaleString(lang==='es'?'es-ES':'en-US',{maximumFractionDigits:2});
    const facts=[[w.radius,fmt(b.radius)+' km'],[w.distance,selected?fmt(b.au)+' AU':w.none],
      [w.period,selected?(b.days>=730?fmt(b.days/365.25)+' '+w.year:fmt(b.days)+' '+w.day):w.none],
      [w.gravity,fmt(b.g)+' m/s²']];
    $('facts').replaceChildren(...facts.map(([label,value])=>{
      const div=document.createElement('div'); div.className='fact';
      const dt=document.createElement('dt'),dd=document.createElement('dd'); dt.textContent=label; dd.textContent=value;
      div.append(dt,dd); return div;
    }));
    document.querySelectorAll('.object-button').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===selected)));
  }
  function catalog() {
    $('objects').replaceChildren(...bodies.map((b,i)=>{
      const btn=document.createElement('button'); btn.type='button'; btn.className='object-button';
      const dot=document.createElement('span'); dot.className='mini'; dot.style.background=b.color;
      btn.append(dot,document.createTextNode(b.names[lang==='es'?0:1]));
      btn.setAttribute('aria-pressed',String(i===selected)); btn.addEventListener('click',()=>select(i)); return btn;
    }));
  }
  function updatePlay() { $('play').textContent=(playing?'Ⅱ  ':'▶  ')+words[lang][playing?'pause':'play']; $('play').setAttribute('aria-pressed',String(playing)); }
  function translate() {
    document.documentElement.lang=lang;
    document.querySelectorAll('[data-i18n]').forEach(el=>{el.textContent=words[lang][el.dataset.i18n];});
    $('language').textContent=lang==='es'?'ES / EN':'EN / ES';
    catalog(); updateInspector(); updatePlay();
  }
  $('language').addEventListener('click',()=>{lang=lang==='es'?'en':'es'; try{localStorage.setItem('portfolio_lang',lang);}catch(_){} translate();});
  $('play').addEventListener('click',()=>{playing=!playing; updatePlay();});
  $('speed').addEventListener('input',()=>{$('speed-value').textContent=speeds[+$('speed').value]+'×';});
  function changeZoom(factor) { targetZoom=Math.max(.65,Math.min(5,targetZoom*factor)); if(targetZoom<=1) focus=false; }
  $('zoom-in').addEventListener('click',()=>{focus=true; changeZoom(1.35);});
  $('focus-object').addEventListener('click',()=>{focus=true; targetZoom=3;});
  $('zoom-out').addEventListener('click',()=>changeZoom(1/1.35));
  $('reset').addEventListener('click',()=>{yaw=-.35; pitch=.58; targetZoom=1; focus=false;});
  canvas.addEventListener('wheel',e=>{e.preventDefault(); if(e.deltaY<0) focus=true; changeZoom(e.deltaY<0?1.14:1/1.14);},{passive:false});
  canvas.addEventListener('pointerdown',e=>{if(drag) return; drag={id:e.pointerId,x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY}; canvas.setPointerCapture(e.pointerId);});
  canvas.addEventListener('pointermove',e=>{
    if(!drag||drag.id!==e.pointerId) return;
    yaw+=(e.clientX-drag.x)*.008; pitch=Math.max(.12,Math.min(1.45,pitch+(e.clientY-drag.y)*.006));
    drag.x=e.clientX; drag.y=e.clientY;
  });
  canvas.addEventListener('pointerup',e=>{
    if(!drag||drag.id!==e.pointerId) return;
    if(Math.hypot(e.clientX-drag.startX,e.clientY-drag.startY)<5) {
      const rect=canvas.getBoundingClientRect(), x=e.clientX-rect.left,y=e.clientY-rect.top;
      const hit=[...hits].reverse().find(h=>Math.hypot(h.x-x,h.y-y)<=h.r);
      if(hit) select(hit.i);
    }
    drag=null;
  });
  canvas.addEventListener('pointercancel',()=>{drag=null;});
  canvas.addEventListener('lostpointercapture',()=>{drag=null;});
  canvas.addEventListener('keydown',e=>{
    if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','-',' '].includes(e.key)) return;
    e.preventDefault();
    if(e.key==='ArrowLeft') yaw-=.15;
    if(e.key==='ArrowRight') yaw+=.15;
    if(e.key==='ArrowUp') pitch=Math.min(1.45,pitch+.1);
    if(e.key==='ArrowDown') pitch=Math.max(.12,pitch-.1);
    if(e.key==='+') {focus=true; changeZoom(1.35);}
    if(e.key==='-') changeZoom(1/1.35);
    if(e.key===' ') {playing=!playing; updatePlay();}
  });
  translate(); requestAnimationFrame(render);
})();
