'use strict';
const el=id=>document.getElementById(id);
const poster=el('poster'), ctx=poster.getContext('2d');
const masks=Mask.unpack(plates), image=ctx.createImageData(900,1120);
const red={x:0,y:0}, blue={x:12,y:-5};
let ink=blue,radius=0,after=false,proof,drag;
const pixels=new Uint8Array(900*1120);
const grain=new Int8Array(pixels.length);
let seed=842;
function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
for(let i=0;i<grain.length;i++){
  grain[i]=(random()+random()-1)*16+(random()<.008?32:0);
}
for(let k=0;k<6500;k++){
  const base=Math.floor(random()*grain.length),n=random()*11;
  for(let j=0;j<n;j++) grain[base+j]+=k%2?8:-8;
}
const ivory=[249,242,219],vermilion=[226,62,28],cobalt=[18,43,91],black=[36,27,48],highlight=[28,255,170];
function paint(exporting=false){
  const show=el('gaps').checked&&!exporting;
  for(let i=0,j=0;i<pixels.length;i++,j+=4){
    const bits=pixels[i],r=(bits&1)||(after&&(bits&4)),b=bits&2;
    const col=b?(r?black:cobalt):r?vermilion:show&&(bits&8)?highlight:ivory;
    const g=grain[i];
    image.data[j]=col[0]+g;image.data[j+1]=col[1]+g;image.data[j+2]=col[2]+g;image.data[j+3]=255;
  }
  ctx.putImageData(image,0,0);
  ctx.fillStyle='#172d50';
  ctx.font='24px Georgia';ctx.fillText('Evening flight',50,1075);
  ctx.font='15px Arial';ctx.letterSpacing='4px';ctx.fillText('FOLDPROOF    /    01',638,1073);ctx.letterSpacing='0px';
  ctx.fillStyle='#dc4120';ctx.fillRect(210,1058,17,17);
}
const fmt=n=>n.toLocaleString('en-US');
function render(){
  proof=Mask.proof(masks,red,blue,radius,pixels);
  for(const [id,on] of [['red',ink===red],['blue',ink===blue],['original',!after],['fixed',after]])
    el(id).setAttribute('aria-pressed',on);
  for(const key of ['x','y']){
    el(key).value=ink[key];
    el(key+'o').textContent=(ink[key]>0?'+':'')+ink[key]+' px';
  }
  el('radius').value=radius;
  el('ro').textContent=radius+' px';
  el('before').textContent=fmt(proof.before);
  el('after').textContent=fmt(proof.after);
  el('overlap').textContent=fmt(proof.overlap)+' px²';
  el('status').textContent=proof.minimum===null?'A 24 px trap cannot close every gap. Move the screens closer.':
    proof.minimum===0?'No seam gaps. No trap needed.':
    'Smallest gap-free trap: '+proof.minimum+' px.'+(proof.after===0?' All seams covered.':'');
  el('export').title='Save '+(after?'after':'before')+' view without the gap overlay';
  paint();
}
function shift(x,y){
  const clamp=v=>Math.max(-32,Math.min(32,Math.round(v)));
  ink.x=clamp(x);ink.y=clamp(y);
  render();
}
el('red').onclick=()=>{ink=red;render()};
el('blue').onclick=()=>{ink=blue;render()};
el('original').onclick=()=>{after=false;render()};
el('fixed').onclick=()=>{after=true;render()};
el('gaps').onchange=()=>paint();
el('minimum').onclick=()=>{radius=proof.minimum??masks.limit;after=true;render()};
el('radius').oninput=e=>{radius=+e.target.value;after=true;render()};
el('align').onclick=()=>{red.x=red.y=blue.x=blue.y=0;render()};
el('reset').onclick=()=>{
  red.x=red.y=radius=0;blue.x=12;blue.y=-5;ink=blue;after=false;
  el('gaps').checked=false;render();
};
for(const key of ['x','y']) el(key).oninput=e=>{ink[key]=+e.target.value;render()};
poster.onpointerdown=e=>{
  if(drag||e.button!==0)return;
  poster.setPointerCapture(e.pointerId);
  drag={id:e.pointerId,x:ink.x,y:ink.y,sx:e.clientX,sy:e.clientY,scale:900/poster.getBoundingClientRect().width};
};
poster.onpointermove=e=>{
  if(drag?.id===e.pointerId)shift(drag.x+(e.clientX-drag.sx)*drag.scale,drag.y+(e.clientY-drag.sy)*drag.scale);
};
poster.onlostpointercapture=()=>drag=null;
poster.onkeydown=e=>{
  const delta={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowDown:[0,1],ArrowUp:[0,-1]}[e.key];
  if(!delta)return;
  e.preventDefault();
  const step=e.shiftKey?5:1;
  shift(ink.x+delta[0]*step,ink.y+delta[1]*step);
};
el('export').onclick=()=>{
  paint(true);
  const link=document.createElement('a');
  link.download='Foldproof-'+(after?'after-'+radius+'px':'before')+'.png';
  link.href=poster.toDataURL('image/png');
  link.click();
  paint();
};
render();
