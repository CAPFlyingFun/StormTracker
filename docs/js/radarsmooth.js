// ==========================================
// SMOOTH NEXRAD (v8.83) — the soft RainViewer look on the fresher NEXRAD picture
// ==========================================
// Display only. The scan, arrival times, storm cells and alerts read their own raw
// tiles and never see any of this.
//
// RainViewer blends each reading into its neighbours on its server. The NEXRAD tiles
// come as raw squares, so the blending happens here. It works on the rain STRENGTH
// (dBZ) and only then picks the colour: mixing colours instead would put a muddy
// shade between green and red that means nothing. Two rules keep it honest:
//   - a heavy spot (40 dBZ and up) keeps its full strength instead of being
//     averaged down by the lighter rain around it;
//   - rain is only blended with rain, never with the dry air beside it, so an edge
//     gets softer but does not turn into a wide band of false light rain.
const RS_BLUR=0.8;        // blur width in radar pixels (about 0.3 mi at full detail)
const RS_R=3;             // how far that blur reaches, in pixels
const RS_PAD=RS_R+2;      // rows borrowed from the next tile so no seam shows
const RS_MAX_DBZ=75;

// strength (quarter-dBZ steps) -> the nearest real NEXRAD shade, never a mix of two: between
// 39.5 (dark green) and 40 (yellow) a mix would be a colour the scale does not have
let _rsLut=null;
function rsLut(){
  if(_rsLut)return _rsLut;
  const pts=[];
  for(const[top,list]of NEXRAD_RAMP)list.split(' ').forEach((c,i)=>pts.push([top-i*0.5,...c.split(',').map(Number)]));
  for(let d=60;d<=63;d++)pts.push([d,255,255-(d-60)*22,255]);   // white to pink, as nexradRampDbz reads it
  pts.sort((a,b)=>a[0]-b[0]);
  _rsLut=new Uint8Array((RS_MAX_DBZ*4+1)*3);
  let k=0;
  for(let i=0;i<=RS_MAX_DBZ*4;i++){
    const d=i/4;
    while(k<pts.length-2&&pts[k+1][0]<=d)k++;
    const a=pts[k],b=pts[k+1],near=d-a[0]<b[0]-d?a:b;
    for(let c=0;c<3;c++)_rsLut[i*3+c]=near[c+1];
  }
  return _rsLut;
}
// tile pixels -> strength per pixel (0 = no echo), or null for a tile with no rain at all
function rsDecode(rgba){
  const n=rgba.length/4,out=new Uint8Array(n),seen=new Map();
  let any=false;
  for(let i=0,p=0;i<n;i++,p+=4){
    const a=rgba[p+3];if(a<30)continue;
    const key=rgba[p]<<16|rgba[p+1]<<8|rgba[p+2];
    let v=seen.get(key);
    if(v===undefined){v=nexradToDbz(rgba[p],rgba[p+1],rgba[p+2],255);seen.set(key,v)}
    if(v){out[i]=v;any=true}
  }
  return any?out:null;
}
const _rsStep=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
// Raw strengths (w*w, 0 = none) -> blended strength and how much of each spot is rain.
// The outer RS_R rows only feed the ones inside them; they get no answer of their own.
function rsBlend(src,w){
  const k=[];let ks=0;
  for(let i=0;i<=RS_R;i++){const g=Math.exp(-i*i/(2*RS_BLUR*RS_BLUR));k.push(g);ks+=i?2*g:g}
  const k0=k[0]/ks,k1=k[1]/ks,k2=k[2]/ks,k3=k[3]/ks,n=w*w,m=new Float32Array(n),sv=new Float32Array(n);
  const tv=new Float32Array(n),tm=new Float32Array(n),val=new Float32Array(n),cov=new Float32Array(n),rows=new Uint8Array(w);
  for(let y=0;y<w;y++){
    let lo=w,hi=-1;
    for(let x=0,q=y*w;x<w;x++,q++)if(src[q]){m[q]=1;sv[q]=src[q];if(x<lo)lo=x;hi=x}
    if(hi<0)continue;
    rows[y]=1;
    for(let x=Math.max(RS_R,lo-RS_R),e=Math.min(w-RS_R,hi+RS_R+1),q=y*w+x;x<e;x++,q++){
      tv[q]=sv[q]*k0+(sv[q-1]+sv[q+1])*k1+(sv[q-2]+sv[q+2])*k2+(sv[q-3]+sv[q+3])*k3;
      tm[q]=m[q]*k0+(m[q-1]+m[q+1])*k1+(m[q-2]+m[q+2])*k2+(m[q-3]+m[q+3])*k3;
    }
  }
  const w2=2*w,w3=3*w;
  for(let y=RS_R;y<w-RS_R;y++){
    if(!(rows[y]||rows[y-1]||rows[y+1]||rows[y-2]||rows[y+2]||rows[y-3]||rows[y+3]))continue;
    for(let x=RS_R,q=y*w+x;x<w-RS_R;x++,q++){
      let c=tm[q]*k0+(tm[q-w]+tm[q+w])*k1+(tm[q-w2]+tm[q+w2])*k2+(tm[q-w3]+tm[q+w3])*k3;
      if(c<=0)continue;
      let f=(tv[q]*k0+(tv[q-w]+tv[q+w])*k1+(tv[q-w2]+tv[q+w2])*k2+(tv[q-w3]+tv[q+w3])*k3)/c;
      const raw=src[q];
      if(raw>34){const keep=_rsStep(34,40,raw);if(raw>f)f+=(raw-f)*keep;if(keep*0.55>c)c=keep*0.55}   // heavy cores stay
      val[q]=f;cov[q]=c;
    }
  }
  return{val,cov};
}
// Draws one output tile. field = (n+2*RS_PAD) square of raw strengths, the tile in the middle.
// Returns RGBA for size*size pixels, or null when there is nothing to draw.
function rsRender(field,n,size){
  const w=n+2*RS_PAD;
  let any=false;for(let i=0;i<field.length;i++)if(field[i]){any=true;break}
  if(!any)return null;
  const{val,cov}=rsBlend(field,w),lut=rsLut();
  // smooth curve between radar pixels (Catmull-Rom), one direction at a time
  const at=new Int32Array(size),wt=new Float32Array(size*4);
  for(let i=0;i<size;i++){
    const s=(i+0.5)*n/size-0.5+RS_PAD,b=Math.floor(s),t=s-b,t2=t*t,t3=t2*t;
    at[i]=b-1;
    wt[i*4]=(-t3+2*t2-t)/2;wt[i*4+1]=(3*t3-5*t2+2)/2;wt[i*4+2]=(-3*t3+4*t2+t)/2;wt[i*4+3]=(t3-t2)/2;
  }
  const hv=new Float32Array(w*size),hc=new Float32Array(w*size);
  const has=new Uint8Array(w);
  for(let y=0;y<w;y++){for(let q=y*w,e=q+w;q<e;q++)if(cov[q]){has[y]=1;break}
  if(has[y])for(let i=0;i<size;i++){
    const q=y*w+at[i],j=i*4;
    hv[y*size+i]=val[q]*wt[j]+val[q+1]*wt[j+1]+val[q+2]*wt[j+2]+val[q+3]*wt[j+3];
    hc[y*size+i]=cov[q]*wt[j]+cov[q+1]*wt[j+1]+cov[q+2]*wt[j+2]+cov[q+3]*wt[j+3];
  }}
  const out=new Uint8ClampedArray(size*size*4);
  for(let y=0;y<size;y++){
    if(!(has[at[y]]||has[at[y]+1]||has[at[y]+2]||has[at[y]+3]))continue;
    const j=y*4,w0=wt[j],w1=wt[j+1],w2=wt[j+2],w3=wt[j+3],r0=at[y]*size,r1=r0+size,r2=r1+size,r3=r2+size;
    for(let x=0,p=y*size*4;x<size;x++,p+=4){
      const c=hc[r0+x]*w0+hc[r1+x]*w1+hc[r2+x]*w2+hc[r3+x]*w3;
      if(c<=0.12)continue;
      const v=hv[r0+x]*w0+hv[r1+x]*w1+hv[r2+x]*w2+hv[r3+x]*w3;
      const l=(v<5?20:v>RS_MAX_DBZ?RS_MAX_DBZ*4:Math.round(v*4))*3;
      out[p]=lut[l];out[p+1]=lut[l+1];out[p+2]=lut[l+2];
      out[p+3]=c>=0.5?255:_rsStep(0.12,0.5,c)*255;
    }
  }
  return out;
}

// ---- the map layer -------------------------------------------------------
// Downloads the same tiles the normal layer does (none extra). Past the deepest zoom
// the source has, it draws new detail-free but smooth tiles instead of stretching.
const _rsCache=new Map();   // url -> decoded tile, so the loop does not decode every pass
function _rsCachePut(url,f){
  _rsCache.set(url,f);
  if(_rsCache.size>240)_rsCache.delete(_rsCache.keys().next().value);
}
let _rsLayerClass=null;
function _rsClass(){
  if(_rsLayerClass)return _rsLayerClass;
  _rsLayerClass=L.GridLayer.extend({
    initialize(url,opts){this._rsUrl=url;L.GridLayer.prototype.initialize.call(this,opts);this._rsSrc=new Map();this._rsOut=new Set();this._rsQ=new Set()},
    onAdd(map){this.on('tileunload',this._rsDrop,this);return L.GridLayer.prototype.onAdd.call(this,map)},
    onRemove(map){this.off('tileunload',this._rsDrop,this);this._rsOut.clear();this._rsQ.clear();return L.GridLayer.prototype.onRemove.call(this,map)},
    _rsDrop(e){this._rsOut.delete(e.tile);this._rsQ.delete(e.tile)},
    // options.maxNativeZoom is the SOURCE depth here (the depth guard lowers it), so the
    // grid itself must not stop there
    _clampZoom(z){return z},
    createTile(coords,done){
      const cv=document.createElement('canvas'),sz=Math.min(coords.z,this.options.maxNativeZoom),s=2**(coords.z-sz);
      cv._rs={z:sz,x:Math.floor(coords.x/s),y:Math.floor(coords.y/s),n:256/s,ox:(((coords.x%s)+s)%s)*256/s,oy:(((coords.y%s)+s)%s)*256/s};
      cv.width=cv.height=1;
      this._rsOut.add(cv);
      const k=sz+'/'+cv._rs.x+'/'+cv._rs.y,hit=this._rsSrc.get(k);
      if(hit&&hit.ok){this._rsDraw(cv);setTimeout(()=>{if(this._rsOut.has(cv))done(null,cv)},0);return cv}
      const src=hit||this._rsLoad(k,cv._rs);
      // a tile already scrolled away (or a layer already replaced) reports nothing: its
      // late failure must not be counted against the radar
      src.wait.push(err=>{if(!this._rsOut.has(cv))return;if(err)done(err,cv);else{cv._rs.done=done;this._rsAsk(cv)}});
      if(src.ok)setTimeout(()=>this._rsLanded(k,src,null),0);
      return cv;
    },
    _rsLoad(k,c){
      const url=L.Util.template(this._rsUrl,{z:c.z,x:c.x,y:c.y}),src={ok:false,f:null,wait:[]};
      this._rsSrc.set(k,src);
      if(_rsCache.has(url)){src.ok=true;src.f=_rsCache.get(url);return src}
      const img=new Image();img.crossOrigin='anonymous';
      img.onload=()=>{
        try{
          const t=document.createElement('canvas');t.width=t.height=256;
          const g=t.getContext('2d',{willReadFrequently:true});g.imageSmoothingEnabled=false;g.drawImage(img,0,0,256,256);
          src.f=rsDecode(g.getImageData(0,0,256,256).data);t.width=t.height=0;
          src.ok=true;_rsCachePut(url,src.f);this._rsLanded(k,src,null);
        }catch(e){this._rsSrc.delete(k);this._rsLanded(k,src,e)}
      };
      img.onerror=()=>{this._rsSrc.delete(k);this._rsLanded(k,src,new Error('tile failed'))};
      img.src=url;
      return src;
    },
    _rsLanded(k,src,err){
      const w=src.wait;src.wait=[];
      w.forEach(f=>f(err));
      if(err)return;
      // tiles already drawn beside this one borrowed a guess for its edge: draw them again
      const[z,x,y]=k.split('/').map(Number);
      for(const cv of this._rsOut){
        const c=cv._rs;if(!c.drawn||c.z!==z||(c.x===x&&c.y===y)||Math.abs(c.x-x)>1||Math.abs(c.y-y)>1)continue;
        const l=c.ox<RS_PAD,r=c.ox+c.n>256-RS_PAD,t=c.oy<RS_PAD,b=c.oy+c.n>256-RS_PAD;
        if((x<c.x&&!l)||(x>c.x&&!r)||(y<c.y&&!t)||(y>c.y&&!b))continue;
        this._rsAsk(cv);
      }
    },
    // drawing is queued, about 12 ms a frame, so the map keeps moving under a finger
    _rsAsk(cv){this._rsQ.add(cv);if(!this._rsTick){this._rsTick=true;requestAnimationFrame(()=>this._rsWork())}},
    _rsWork(){
      const t0=performance.now();
      for(const cv of this._rsQ){this._rsQ.delete(cv);this._rsDraw(cv);const d=cv._rs.done;if(d){cv._rs.done=null;d(null,cv)}if(performance.now()-t0>12)break}
      if(this._rsQ.size)requestAnimationFrame(()=>this._rsWork());else this._rsTick=false;
    },
    _rsField(c){
      const w=c.n+2*RS_PAD,out=new Uint8Array(w*w),get=(x,y)=>this._rsSrc.get(c.z+'/'+x+'/'+y),mid=get(c.x,c.y),near={};
      for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)near[dx+','+dy]=get(c.x+dx,c.y+dy);
      for(let y=0;y<w;y++){
        let sy=c.oy+y-RS_PAD;const ty=sy<0?-1:sy>255?1:0;
        for(let x=0;x<w;x++){
          let sx=c.ox+x-RS_PAD,sY=sy;const tx=sx<0?-1:sx>255?1:0;
          let s=mid;
          if(tx||ty){
            const q=near[tx+','+ty];
            if(q&&q.ok){s=q;sx-=tx*256;sY-=ty*256}
            else{sx=Math.max(0,Math.min(255,sx));sY=Math.max(0,Math.min(255,sY))}   // not here yet: repeat our own edge
          }
          if(s&&s.f)out[y*w+x]=s.f[sY*256+sx];
        }
      }
      return out;
    },
    _rsDraw(cv){
      const c=cv._rs,size=c.n===256||this.options.rsFast||(window.devicePixelRatio||1)<1.5?256:512;   // full-detail tiles gain nothing from 512
      const px=rsRender(this._rsField(c),c.n,size);
      c.drawn=true;
      if(!px){if(cv.width>1)cv.width=cv.height=1;return}
      if(cv.width!==size)cv.width=cv.height=size;
      cv.getContext('2d').putImageData(new ImageData(px,size,size),0,0);
    }
  });
  return _rsLayerClass;
}
function radarSmoothOn(){try{return localStorage.getItem('st_radarSmooth')==='1'}catch(e){return false}}
// The one place the NEXRAD picture layer is made: smooth when chosen, else the plain tiles.
function nexradTileLayer(url,opts,loop){
  if(radarSmoothOn()&&typeof L.GridLayer==='function'){
    try{return new(_rsClass())(url,Object.assign({},opts,{rsFast:!!loop}))}
    catch(e){console.warn('[Smooth] not available, showing the plain picture:',e&&e.message)}
  }
  return L.tileLayer(url,opts);
}
function syncSmoothBtn(){
  const b=document.getElementById('btn-radar-smooth');if(!b)return;
  b.style.display=S.radarSource==='nexrad'&&!(typeof nexradBenched==='function'&&nexradBenched())?'':'none';
  b.style.opacity=radarSmoothOn()?'1':'0.4';
}
function toggleRadarSmooth(){
  const on=!radarSmoothOn();
  try{localStorage.setItem('st_radarSmooth',on?'1':'0')}catch(e){}
  syncSmoothBtn();
  let msg=on?'NEXRAD: smooth picture (arrival times still use the raw radar)':'NEXRAD: raw picture';
  if(!S.map){toast(msg);return}
  if(S._radarAnimPlaying){showRadarAnimFrame(S.map,S._radarAnimIdx);toast(msg);return}
  const shown=!S.radarLayer||S.map.hasLayer(S.radarLayer);
  showRadarLayer(S.map);
  // With heavy rain the map shows only the storm squares and hides the picture, so the
  // button would seem to do nothing: turning Smooth on brings the picture back.
  if(on&&S.radarLayer&&(!shown||!S.map.hasLayer(S.radarLayer))){
    S._radarOverlayVisible=false;toggleRadarOverlay();
    if(S._showZones)msg='NEXRAD: smooth picture on. For the cleanest look, turn off Storm zones';
  }else if(!on&&!shown&&S.radarLayer&&S.map.hasLayer(S.radarLayer))S.map.removeLayer(S.radarLayer);   // was off: leave it off
  toast(msg);
}
if(typeof window!=='undefined'){window.toggleRadarSmooth=toggleRadarSmooth}
