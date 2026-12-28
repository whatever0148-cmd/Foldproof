'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const M=require('./mask');
const plates=require('./plates');
const art=M.unpack(plates);
const origin={x:0,y:0},initial={x:12,y:-5};
function measure(a,b,r){
  const {pixels,...stats}=M.proof(art,a,b,r);
  return stats;
}
test('40 seeded 9 × 9 masks, 3240 squared distances against brute force, radius 4, cap 25',()=>{
  let seed=73191,checked=0;
  const random=()=> (seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
  for(let trial=0;trial<40;trial++){
    const red=Uint8Array.from({length:81},()=>Number(random()<trial/120));
    // Query every location, including source pixels, to test the transform alone.
    const query=new Uint8Array(81).fill(1);
    const actual=M.distances(red,query,9,9,4);
    for(let i=0;i<81;i++){
      let expected=25;
      for(let j=0;j<81;j++) if(red[j]){
        const dx=i%9-j%9,dy=Math.floor(i/9)-Math.floor(j/9);
        expected=Math.min(expected,dx*dx+dy*dy);
      }
      assert.equal(actual[i],expected,'mask '+trial+' pixel '+i);
      checked++;
    }
  }
  assert.equal(checked,3240);
});
test('frozen separations are disjoint and fit the canvas',()=>{
  for(const runs of plates){
    assert.equal(runs.length%2,0);
    assert.ok(runs.reduce((a,b)=>a+b,0)<=900*1120);
  }
  assert.ok(!art.red.some((v,i)=>v&&art.blue[i]));
});
test('default shift and last failing radius',()=>{
  assert.deepEqual(measure(origin,initial,0),{before:15305,after:15305,overlap:0,minimum:13});
  assert.deepEqual(measure(origin,initial,12),{before:15305,after:217,overlap:57919,minimum:13});
  assert.deepEqual(measure(origin,initial,13),{before:15305,after:0,overlap:64533,minimum:13});
});
test('minimum agrees with full sweep, extra overlap never decreases',()=>{
  let first=null,previous=Infinity,added=0;
  for(let r=0;r<=24;r++){
    const p=measure(origin,initial,r);
    if(!p.after&&first===null) first=r;
    assert.ok(p.after<=previous&&p.overlap>=added);
    previous=p.after;
    added=p.overlap;
  }
  assert.equal(first,13);
  assert.equal(added,119748);
});
test('shift outside trap range reports no solution',()=>{
  assert.deepEqual(measure(origin,{x:32,y:-5},24),{before:25678,after:662,minimum:null,overlap:105869});
});
test('moving both plates together leaves no seam',()=>{
  assert.deepEqual(measure(initial,initial,0),{before:0,after:0,overlap:0,minimum:0});
  assert.deepEqual(measure({x:-12,y:5},origin,13),measure(origin,initial,13));
});
test('outer movement and deliberate paper do not count, adjacent colours do',()=>{
  const row=M.prepare(Uint8Array.of(0,1,1,0,0,0,0),Uint8Array.of(0,0,0,1,1,0,0),7,1,4);
  const right={x:1,y:0};
  assert.equal(M.proof(row,origin,right,0).before,1);
  assert.equal(M.proof(row,origin,right,1).after,0);
  assert.equal(M.proof(row,right,origin,0).before,0);
  const blank=M.prepare(Uint8Array.of(1,0,0,0),Uint8Array.of(0,0,1,0),4,1,4);
  assert.equal(M.proof(blank,origin,right,0).before,0);
});
test('reject fractional coordinates or excessive radius',()=>{
  assert.throws(()=>measure(origin,initial,25),RangeError);
  assert.throws(()=>measure({x:1.2,y:0},initial,1),RangeError);
});
