const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
class Element {
  constructor(id='') { this.id=id; this.children=[]; this.style={}; this.dataset={}; this.listeners={}; this.attrs={}; this.checked=true; this.value='2'; this.textContent=''; }
  addEventListener(type,fn) { this.listeners[type]=fn; }
  dispatch(type,event={}) { this.listeners[type]?.(event); }
  setAttribute(k,v) { this.attrs[k]=v; }
  append(...items) { this.children.push(...items); }
  replaceChildren(...items) { this.children=items; }
  getBoundingClientRect() { return {width:800,height:500,left:0,top:0}; }
  setPointerCapture() {}
  getContext() { return context; }
}
let draws=0;
const gradient={addColorStop(){}};
const context=new Proxy({
  createRadialGradient:()=>gradient,
  measureText:text=>({width:text.length*7}),
  createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),
  drawImage:()=>{draws++;}
},{get:(target,key)=>key in target?target[key]:()=>{}});
const elements=new Map();
const get=id=>{if(!elements.has(id)) elements.set(id,new Element(id)); return elements.get(id);};
const doc={
  documentElement:{lang:'es'},
  getElementById:get,
  createElement:()=>new Element(),
  createTextNode:text=>({textContent:text}),
  querySelectorAll:selector=>selector==='.object-button'?get('objects').children:[]
};
let nextFrame;
const sandbox={
  document:doc, localStorage:{getItem:()=>null,setItem(){}},
  matchMedia:()=>({matches:false}), devicePixelRatio:1,
  ResizeObserver:class {observe(){}},
  requestAnimationFrame:fn=>{nextFrame=fn;},
  Math,Uint8ClampedArray,Map,console
};
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../solar.js'),'utf8'),sandbox);
assert.equal(get('objects').children.length,9);
assert.equal(get('object-name').textContent,'Tierra');
nextFrame(100); nextFrame(116);
assert.ok(draws>=18,'Each body should be rendered');
get('objects').children[6].dispatch('click');
assert.equal(get('object-name').textContent,'Saturno');
assert.equal(get('objects').children[6].attrs['aria-pressed'],'true');
assert.equal(get('facts').children.length,4);
get('focus-object').dispatch('click');
nextFrame(132);
get('play').dispatch('click');
assert.match(get('play').textContent,/Reproducir/);
get('language').dispatch('click');
assert.equal(get('object-name').textContent,'Saturn');
assert.equal(doc.documentElement.lang,'en');
get('speed').value='4'; get('speed').dispatch('input');
assert.equal(get('speed-value').textContent,'4×');
get('reset').dispatch('click'); nextFrame(148);
get('space').dispatch('keydown',{key:'ArrowRight',preventDefault(){}});
get('space').dispatch('wheel',{deltaY:-1,preventDefault(){}});
nextFrame(164);
console.log('Solar logic tests passed');
