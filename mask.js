'use strict';
const Mask=(()=>{
  // Horizontal nearest ink followed by a vertical search over the radius.
  // Squared distances keep the footprint circular at diagonals.
  function distances(red,blue,w,h,limit){
    const length=w*h;
    if(red.length!==length||blue.length!==length||!Number.isInteger(limit)||limit<0||limit>200)
      throw RangeError('Invalid mask size or radius');
    const far=limit+1, dx=new Uint16Array(length), out=new Uint16Array(length);
    out.fill(far*far);
    for(let row=0;row<length;row+=w){
      let d=far;
      for(let i=row;i<row+w;i++) dx[i]=d=red[i]?0:Math.min(d+1,far);
      d=far;
      for(let i=row+w-1;i>=row;i--){
        d=red[i]?0:Math.min(d+1,far);
        if(d<dx[i]) dx[i]=d;
      }
    }
    for(let i=0;i<length;i++) if(blue[i]){
      let best=dx[i]**2;
      for(let k=1;k*k<best&&k<=limit;k++){
        if(i>=k*w) best=Math.min(best,dx[i-k*w]**2+k*k);
        if(i+k*w<length) best=Math.min(best,dx[i+k*w]**2+k*k);
      }
      out[i]=Math.min(best,far*far);
    }
    return out;
  }
  function prepare(red,blue,w,h,limit){
    const distance=distances(red,blue,w,h,limit);
    return {red,blue,w,h,distance,limit};
  }
  // In red coordinates, a seam opens only where an original blue pixel
  // falls over an original red pixel in blue coordinates. Ignore outer edges.
  function proof(m,a,b,radius,pixels=new Uint8Array(m.w*m.h)){
    const {red,blue,w,h,distance,limit}=m;
    if(![a.x,a.y,b.x,b.y,radius].every(Number.isInteger)||radius<0||radius>limit)
      throw RangeError('Use whole pixel offsets and a valid radius');
    let before=0,after=0,overlap=0,required=0;
    const rr=radius*radius;
    for(let y=0;y<h;y++){
      const ar=(y-a.y)*w-a.x, br=(y-b.y)*w-b.x;
      for(let x=0,i=y*w;x<w;x++,i++){
        const ai=x+ar,bi=x+br;
        const validA=x>=a.x&&x<w+a.x&&ai>=0&&ai<w*h;
        const validB=x>=b.x&&x<w+b.x&&bi>=0&&bi<w*h;
        const base=validA&&red[ai], top=validB&&blue[bi];
        const seam=!top&&!base&&validA&&validB&&blue[ai]&&red[bi];
        const spread=validA&&distance[ai]<=rr;
        if(top&&spread&&!base) overlap++;
        if(seam){
          before++;
          required=Math.max(required,distance[ai]);
          if(!spread) after++;
        }
        // Bits: original red, top blue, added red, original gap.
        pixels[i]=(base?1:0)|(top?2:0)|(spread?4:0)|(seam?8:0);
      }
    }
    const minimum=required>limit*limit?null:Math.ceil(Math.sqrt(required));
    return {before,after,overlap,minimum,pixels};
  }
  function unpack(plates){
    const [red,blue]=plates.map(runs=>{
      const plane=new Uint8Array(900*1120);
      let start=0;
      runs.forEach((length,i)=>{
        if(i%2) plane.fill(1,start,start+length);
        start+=length;
      });
      return plane;
    });
    return prepare(red,blue,900,1120,24);
  }
  return {distances,prepare,proof,unpack};
})();
if(typeof module!=='undefined') module.exports=Mask;
