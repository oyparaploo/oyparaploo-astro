/* Nordic Noir Nite Cave Fire Light and Darkness, at the top of Werg and Gis Middle Labor
   (December 31, 2026; SITE-ORDER\WERG-AND-GIS-WALL-BUILD).
   The wall itself (how it is drawn, how the fire moves, its pace) is the finished wall, letter for letter.
   What is added is only when it loads and when it rests:
   - the page shows first, with the wall's own first moment as one small picture; the wall's 15 MB start after the page has arrived;
   - it rests while it is scrolled out of view, so the pictures below stay quick, and goes on from the same moment;
   - with No motion on, or a computer that asks for less motion, the small picture stays and nothing heavy is fetched
     until the visitor presses "Let it move". */
(function () {
  'use strict';
  const fig = document.getElementById('nite-cave'); if (!fig) return;
  const hold = document.getElementById('nite-cave-hold'), calm = matchMedia('(prefers-reduced-motion: reduce)');
  let asked = false, near = false, arrived = false, wallNow = null, loading = false;
  const label = s => { hold.textContent = s ? 'Let it move' : 'Hold still'; };
  async function bring(stillNow) {
    if (loading) return; loading = true; hold.disabled = true; hold.textContent = 'One moment';
    try { wallNow = await wake({ still: stillNow }); } catch (e) { hold.hidden = true; if (window.console) console.warn('The wall stays a still picture:', e); }
  }
  function ready() { if (arrived && near && !loading && (!calm.matches || asked)) bring(false); }
  hold.addEventListener('click', () => { if (wallNow) return; asked = !asked; label(!asked); ready(); });
  const wantsStill = () => calm.matches && !asked;
  label(wantsStill()); hold.hidden = !calm.matches;
  calm.addEventListener('change', () => { asked = false; if (wallNow) wallNow.still(calm.matches); else { label(calm.matches); hold.hidden = !calm.matches; ready(); } });
  new IntersectionObserver(e => { near = e[e.length - 1].isIntersecting; if (wallNow) wallNow.away(!near); else ready(); }, { rootMargin: '80px 0px' }).observe(fig);
  const later = () => (window.requestIdleCallback || (f => setTimeout(f, 200)))(() => { arrived = true; ready(); }, { timeout: 1500 });
  if (document.readyState === 'complete') later(); else addEventListener('load', later, { once: true });

async function wake(begun){
/* ------------------------------------------------------------ the finished wall, from here */
// The wall is a set of three-dimensional rocks, lit ahead of time from 28 places.
// The page chooses which stones are alight, from which side, and which detail each one carries.
const N=160,ROUGH=141;                        // how many details there are; which one covers the small stones
const WW=1920,WH=1080,GX=7,GY=4,LAYERS=10;            // size of the wall; grid of lights; pictures holding them
const ROCKS=[[1688.5, 271.5, 151.4], [267.0, 154.0, 146.6], [964.5, 1067.0, 66.6], [1391.0, 78.5, 114.2], [366.5, 996.5, 150.2], [46.0, 808.5, 84.2], [1346.5, 904.5, 160.7], [676.5, 688.0, 157.7], [1887.5, 687.0, 90.6], [1891.0, 11.0, 30.1], [1046.5, 857.5, 191.9], [648.5, 181.0, 141.9], [113.0, 466.0, 152.2], [495.5, 355.5, 164.5], [63.5, 192.0, 110.1], [1897.0, 335.5, 65.3], [1572.0, 792.0, 138.1], [1862.0, 1040.5, 68.8], [1177.5, 290.5, 154.4], [101.0, 25.0, 51.5], [1877.0, 92.0, 101.1], [1003.0, 36.0, 117.6], [799.5, 358.0, 123.3], [455.5, 698.5, 135.8], [556.5, 516.0, 141.9], [1166.5, 590.5, 204.8], [219.0, 814.5, 143.3], [873.5, 513.5, 177.9], [41.0, 1035.5, 59.8], [1769.0, 945.0, 168.8], [179.5, 393.5, 155.5], [1471.0, 332.0, 181.1], [454.0, 176.0, 136.6], [1213.5, 395.5, 183.3], [1675.0, 1010.5, 148.7], [797.5, 85.0, 145.8], [556.0, 877.5, 156.7], [774.0, 936.0, 178.6], [1736.0, 19.0, 87.1], [1533.5, 67.0, 116.7], [426.5, 848.0, 143.4], [563.5, 648.5, 131.3], [356.0, 22.5, 42.5], [1791.0, 670.0, 129.2], [978.0, 702.5, 172.9], [982.5, 948.0, 184.5], [1494.5, 607.0, 169.1], [54.0, 647.5, 120.3], [1883.0, 490.0, 117.6], [332.5, 743.5, 145.5], [581.0, 83.0, 133.8], [1825.5, 282.0, 149.8], [1657.0, 458.0, 160.6], [624.0, 1060.0, 108.7], [1476.0, 1045.5, 80.3], [1237.0, 117.0, 141.2], [586.5, 1005.5, 136.1], [158.0, 945.5, 188.4], [703.5, 259.0, 134.8], [433.0, 44.5, 92.4], [212.5, 61.0, 131.5], [254.0, 338.5, 173.3], [782.0, 681.0, 149.8], [859.5, 250.5, 125.8], [1400.0, 512.5, 168.8], [1737.0, 89.5, 144.2], [23.5, 935.0, 61.7], [43.5, 53.5, 69.0], [1398.5, 207.5, 156.3], [1392.5, 766.0, 171.5], [1216.5, 885.5, 201.4], [178.0, 673.5, 153.9], [1696.0, 758.5, 178.5], [1000.0, 362.5, 178.5], [714.5, 453.0, 153.9], [1905.0, 952.5, 64.0], [1838.5, 825.0, 118.5], [967.5, 145.5, 123.1], [355.5, 537.0, 163.7], [1379.0, 1022.0, 181.2], [1106.0, 105.0, 135.1], [1780.0, 496.0, 122.3], [31.5, 346.5, 74.5], [1383.5, 978.5, 177.3]];                                // middle and reach of every stone
const MAXS=100;
const PACE=.4;                                        // how fast everything unfolds; 1 is two and a half times this speed
const FOCUS=2.4;                                      // how long a stone takes to come into focus
const SHEET=4096;
const START=9;                                        // begin a few seconds in, with the fire already on its way
const box=document.getElementById('nite-cave'),cv=document.getElementById('nite-cave-wall'),btn=document.getElementById('nite-cave-hold');
const gl=cv.getContext('webgl2',{alpha:false,antialias:false});
let seed=7;const R=()=>(seed=(seed*16807)%2147483647)/2147483647;
let ease=1,slow=0,seen=0,W=0,H=0,sc=1,ox=0,oy=0,still=begun.still,away=false,t=0,last=0,raf=0;
const VS=`#version 300 es
in vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;
const FS=`#version 300 es
precision highp float;precision highp sampler2D;precision highp sampler2DArray;
uniform sampler2D ids,spill;uniform sampler2DArray lights,sheet;uniform vec2 size,off;uniform float D,t,sc,behind;
uniform vec4 A[${MAXS}],B[${MAXS}];out vec4 o;
const vec2 WS=vec2(${WW}.,${WH}.);
vec3 pic(int k,vec2 q){vec2 c=vec2(float((k&63)&7),float((k&63)>>3));
  q=clamp(q+.5,.006,.994);return textureLod(sheet,vec3((c+q)/8.,float(k>>6)),0.).rgb;}
vec3 pale(int k,vec2 q){vec2 c=vec2(float((k&63)&7),float((k&63)>>3));return textureLod(sheet,vec3((c+clamp(q+.5,.02,.98))/8.,float(k>>6)),2.1).rgb;}
vec3 haze(int k,vec2 q,float r){vec2 c=vec2(float((k&63)&7),float((k&63)>>3));float m=r*.8+.006,l=max(0.,log2(r*${SHEET}./8.)-1.2);vec3 s=vec3(0.);
  for(int i=0;i<16;i++){float a=float(i)*2.39996,d=sqrt((float(i)+.5)/16.)*r;
    s+=textureLod(sheet,vec3((c+clamp(q+.5+vec2(cos(a),sin(a))*d,m,1.-m))/8.,float(k>>6)),l).rgb;}
  return s/16.;}
float wide=0.;
float slot(int k,vec2 uv){return textureLod(lights,vec3(uv,float(k/3)),wide)[k%3];}
vec4 spline(float t){float a=1.-t,b=t*t,c=b*t;return vec4(a*a*a,4.-6.*b+3.*c,1.+3.*t+3.*b-3.*c,c)/6.;}
// read a light smoothly between its points instead of in little squares
float fine(int k,vec2 uv){vec2 x=uv*WS-.5,f=fract(x);x-=f;vec4 a=spline(f.x),b=spline(f.y);
  vec2 g=vec2(a.x+a.y,a.z+a.w),h=vec2(b.x+b.y,b.z+b.w);
  vec2 u=vec2(x.x-.5+a.y/g.x,x.x+1.5+a.w/g.y)/WS.x,v=vec2(x.y-.5+b.y/h.x,x.y+1.5+b.w/h.y)/WS.y;
  return h.x*(g.x*slot(k,vec2(u.x,v.x))+g.y*slot(k,vec2(u.y,v.x)))+h.y*(g.x*slot(k,vec2(u.x,v.y))+g.y*slot(k,vec2(u.y,v.y)));}
float lamp(int x,int y,vec2 uv){float v=fine(y*${GX}+x,uv);return v*v*1.5;}
// light arriving from one place in front of the wall: blend the four nearest lights worked out beforehand
float from(vec2 at,vec2 uv){vec2 g=clamp(at/WS,0.,.9999)*vec2(${GX-1}.,${GY-1}.);ivec2 i=ivec2(floor(g));vec2 f=g-vec2(i);
  return mix(mix(lamp(i.x,i.y,uv),lamp(i.x+1,i.y,uv),f.x),mix(lamp(i.x,i.y+1,uv),lamp(i.x+1,i.y+1,uv),f.x),f.y);}
float lum(vec3 c){return dot(c,vec3(.3,.55,.15));}
float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
int id(ivec2 q){return int(texelFetch(ids,clamp(q,ivec2(0),ivec2(${WW-1},${WH-1})),0).r*255.+.5);}
// one stone: its photograph, and its own fire (b.y), its own moonlight (b.z), and where they come from (b.w)
vec3 stone(int i,vec2 p,vec2 uv,float sk,vec3 near){
  if(i>=${ROCKS.length}){vec2 k=abs(fract(p/760.)*2.-1.)-.5;vec3 c=pic(${ROUGH},k)*mix(.13,.7,smoothstep(.02,.40,slot(29,uv)));
    return c*sk*(near*vec3(1.05,.62,.36)*1.2+vec3(.035,.055,.10));}
  vec4 a=A[i],b=B[i];vec2 q=(p-a.xy)/a.z;float c=cos(a.w),s=sin(a.w);q=vec2(c*q.x+s*q.y,-s*q.x+c*q.y);
  float z=fract(b.x);bool lit=b.y+b.z>.004;vec3 r=z>.01&&lit?haze(int(b.x),q,z*.050):pic(int(b.x),q);if(lit&&z<.3)r=max(vec3(0.),r+(r-pale(int(b.x),q))*.65*(1.-z/.3));
  vec3 light=vec3(.030,.048,.095)*sk+near*vec3(.24,.09,.03)*sk;
  if(b.y+b.z>.004){
    wide=z*3.;float l=from(a.xy+vec2(cos(b.w),sin(b.w))*vec2(620.,460.),uv);wide=0.;
    // heat: black, ember red, orange, then the true colors of the photograph
    float h=b.y;vec3 fire=vec3(smoothstep(0.,.55,h)*1.32,smoothstep(.18,.95,h)*1.16,smoothstep(.38,1.,h)*.98);
    light+=fire*(l*1.02+.16*sk)+vec3(.30,.47,.86)*b.z*(l+.10*sk);}
  return r*light;}
void main(){
  vec2 p0=(vec2(gl_FragCoord.x,size.y*D-gl_FragCoord.y)/D-off)/sc;
  // the camera is held, not nailed down: near stones slide a little over the deep ones
  vec2 cam=vec2(sin(t*.17)*.055+sin(t*.41)*.012,cos(t*.13+.7)*.04+sin(t*.37+2.)*.01),p=p0;
  for(int k=0;k<5;k++)p=mix(p,p0+cam*(slot(29,p/WS)*90.-45.),.75);
  vec2 uv=p/WS;float sk=fine(28,uv);sk=sk*sk*1.2;
  vec4 sp=texture(spill,uv);vec3 near=vec3(sp.r);
  // whose stone is this: weigh the sixteen nearest points, so the line between two stones runs smooth
  vec2 f=p-.5,fr=fract(f);ivec2 q=ivec2(floor(f));vec4 wx=spline(fr.x),wy=spline(fr.y);
  vec3 c=vec3(0.);int mid=id(q);
  if(id(q+ivec2(-1,-1))==mid&&id(q+ivec2(2,-1))==mid&&id(q+ivec2(-1,2))==mid&&id(q+ivec2(2,2))==mid&&id(q+ivec2(1,1))==mid)c=stone(mid,p,uv,sk,near);
  else{
  int who[4]=int[4](-1,-1,-1,-1);float much[4]=float[4](0.,0.,0.,0.);
  for(int y=0;y<4;y++)for(int x=0;x<4;x++){int k=id(q+ivec2(x-1,y-1));float m=wx[x]*wy[y];
    for(int j=0;j<4;j++){if(who[j]==k||who[j]<0){who[j]=k;much[j]+=m;break;}}}
  float all=0.;
  for(int j=0;j<4;j++)if(who[j]>=0&&much[j]>.004){c+=stone(who[j],p,uv,sk,near)*much[j];all+=much[j];}
  c/=all;}
  // fire behind the wall, showing only through the cracks
  if(behind>.003){float deep=1.-clamp(sk/.62,0.,1.),g=sp.g*behind;
    float fl=.88+.07*sin(t*12.75+p.x*.004)+.05*sin(t*21.75+p.y*.006);
    float in1=pow(deep,1.25)*g*fl,halo=pow(deep,.55)*g*.27*fl;
    c+=vec3(2.1,.62,.10)*in1+vec3(.80,.15,.02)*halo;
    c+=vec3(1.1,.85,.32)*pow(deep,5.)*g*g*fl;}
  c=c/(1.+max(0.,lum(c)-.62)*.55);
  float gr=hash(gl_FragCoord.xy+floor(t*60.)*17.3)+hash(gl_FragCoord.yx+floor(t*60.)*9.1)-1.;
  c+=gr*(.004+.012*sqrt(clamp(lum(c),0.,1.))*(1.-clamp(lum(c),0.,1.)));
  o=vec4(c+vec3(.006,.006,.009),1.);
}`;
const mixup=a=>{for(let i=a.length-1;i>0;i--){const j=R()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
// the details are dealt like cards: none is on the wall twice, and none returns until the others have been seen
const deck=mixup([...Array(N).keys()]);
const P=ROCKS.map((r,i)=>({i,cx:r[0],cy:r[1],r:r[2],img:deck.shift(),a:R()*6.28,sp:(R()-.5)*.028,ph:R()*6.28,side:R()*6.28,
  heat:0,moon:0,wantHeat:0,wantMoon:0,focus:0,soft:.7+R()*.3,until:0,used:false,seen:0}));
P.forEach(p=>p.near=P.filter(q=>q!==p).sort((u,v)=>Math.hypot(u.cx-p.cx,u.cy-p.cy)-Math.hypot(v.cx-p.cx,v.cy-p.cy)).slice(0,6));
// Four ways for the light to move. Each plays for a while, then hands over to another.
const view=()=>P.filter(p=>p.cx*sc+ox>-20&&p.cx*sc+ox<W+20&&p.cy*sc+oy>-20&&p.cy*sc+oy<H+20);
const pick=a=>a[R()*a.length|0];
const glow=(p,hold,side,heat=1)=>{p.wantHeat=heat;p.until=t+hold;if(p.heat+p.moon<.05&&side!=null)p.side=side};
let act='',acts=[],actEnd=0,next=0,run=[],behind=0,wantBehind=0,front={};
function begin(name){act=name;next=t;run=[];
  if(name==='vein'){const v=view();run=Array.from({length:v.length>40?3:1},()=>({p:pick(v),way:R()*6.28}));actEnd=t+27}
  if(name==='behind'){actEnd=t+20;front.a=R()*6.28}
  if(name==='windows'){actEnd=t+26}
  if(name==='tides'){actEnd=t+25;front={a:R()*6.28,t0:t}}
}
function score(){
  if(t>actEnd){if(!acts.length){acts=mixup(['vein','behind','windows','tides']);if(acts[0]===act)acts.push(acts.shift())}begin(acts.shift())}
  wantBehind=act==='behind'?1:act==='windows'?.10:0;
  if(t<next)return;
  if(act==='vein'){ // fire creeps from stone to touching stone, and the trail cools behind it
    for(const w of run){glow(w.p,5.5+R()*2.5,w.way+3.14+(R()-.5));
      w.way+=(R()-.5)*1.5;let best=null,bs=-9;
      for(const q of w.p.near){const an=Math.atan2(q.cy-w.p.cy,q.cx-w.p.cx),d=Math.cos(an-w.way)-(q.heat>.1||q.wantHeat?1.6:0)+R()*.35,
        x=q.cx*sc+ox,y=q.cy*sc+oy,out=x<0||x>W||y<0||y>H?2:0;if(d-out>bs){bs=d-out;best=q}}
      if(bs<-.6)best=pick(view());else w.way=Math.atan2(best.cy-w.p.cy,best.cx-w.p.cx);
      w.p=best}
    next=t+.85+R()*.5}
  else if(act==='windows'){ // single stones, far apart, each lit from its own side
    const v=view().filter(p=>p.heat<.03&&p.moon<.05&&!p.near.slice(0,4).some(q=>q.wantHeat||q.heat>.3));
    if(v.length){const p=v.sort((a,b)=>a.seen-b.seen)[R()*Math.min(9,v.length)|0];
      if(R()<.28){p.wantMoon=.9;p.until=t+7+R()*4;p.side=R()*6.28}else glow(p,7+R()*4,R()*6.28)}
    next=t+.55+R()*.6}
  else if(act==='tides'){ // moonlight comes across from one side, fire answers from the other
    const c=Math.cos(front.a),s=Math.sin(front.a),w=W/sc,h=H/sc,k=(t-front.t0)/20,mx=(W/2-ox)/sc,my=(H/2-oy)/sc,rch=(Math.abs(c)*w+Math.abs(s)*h)/2+80;
    for(const p of view()){const d=((p.cx-mx)*c+(p.cy-my)*s)/rch+Math.sin(p.ph)*.13;
      const m=-1.15+k*1.7,f=1.15-Math.max(0,k-.18)*2.1;
      if(d<m&&d>m-.75&&d<f-.16){if(!p.wantMoon&&p.heat<.05){p.side=front.a+3.14+(R()-.5)*.5;p.wantMoon=.85}p.until=t+.6}
      if(d>f&&d<f+.7&&p.moon<.12){glow(p,.6,front.a+(R()-.5)*.6)}}
    next=t+.12}
  else next=t+.5;
}
function sh(k,src){const x=gl.createShader(k);gl.shaderSource(x,src);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x}
let U={};
function tex(unit,kind,f){gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(kind,gl.createTexture());
  for(const k of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(kind,k,gl.CLAMP_TO_EDGE);
  for(const k of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(kind,k,f)}
function setup(im){
  const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));
  gl.bindAttribLocation(pr,0,'p');gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  for(const k of['sheet','ids','lights','spill','size','off','D','t','sc','behind','A','B'])U[k]=gl.getUniformLocation(pr,k);
  gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);
  // small screens get the details at half size, to spare their memory
  const T=Math.min(innerWidth,innerHeight)<700||gl.getParameter(gl.MAX_TEXTURE_SIZE)<4096?2048:4096,n=im.length-1-LAYERS;
  tex(0,gl.TEXTURE_2D_ARRAY,gl.LINEAR);gl.texStorage3D(gl.TEXTURE_2D_ARRAY,6,gl.RGB8,T,T,n);
  for(let i=0;i<n;i++){let m=im[1+LAYERS+i];if(T<4096){const k=document.createElement('canvas');k.width=k.height=T;const x=k.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(m,0,0,T,T);m=k}
    gl.texSubImage3D(gl.TEXTURE_2D_ARRAY,0,0,0,i,T,T,1,gl.RGB,gl.UNSIGNED_BYTE,m)}
  gl.generateMipmap(gl.TEXTURE_2D_ARRAY);gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
  tex(1,gl.TEXTURE_2D,gl.NEAREST);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB8,gl.RGB,gl.UNSIGNED_BYTE,im[0]);
  tex(2,gl.TEXTURE_2D_ARRAY,gl.LINEAR);gl.texStorage3D(gl.TEXTURE_2D_ARRAY,4,gl.RGB8,WW,WH,LAYERS);
  for(let i=0;i<LAYERS;i++)gl.texSubImage3D(gl.TEXTURE_2D_ARRAY,0,0,0,i,WW,WH,1,gl.RGB,gl.UNSIGNED_BYTE,im[1+i]);
  gl.generateMipmap(gl.TEXTURE_2D_ARRAY);gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
  tex(3,gl.TEXTURE_2D,gl.LINEAR);
  gl.uniform1i(U.sheet,0);gl.uniform1i(U.ids,1);gl.uniform1i(U.lights,2);gl.uniform1i(U.spill,3);
}
function fit(){
  const r=cv.getBoundingClientRect();W=r.width;H=r.height;if(!W||!H)return;
  const D=Math.min(devicePixelRatio||1,2,Math.sqrt(8.5e6/(W*H)))*ease;cv.width=Math.round(W*D);cv.height=Math.round(H*D);
  sc=Math.max(W/WW,H/WH)*1.012;ox=(W-WW*sc)/2;oy=(H-WH*sc)/2;
  gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(U.size,W,H);gl.uniform1f(U.D,cv.width/W);gl.uniform1f(U.sc,sc);gl.uniform2f(U.off,ox,oy);
}
const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
const fa=new Float32Array(MAXS*4),fb=new Float32Array(MAXS*4),SW=48,SH=27,spill=new Uint8Array(SW*SH*4);
function move(dt){
  score();behind+=(wantBehind-behind)*Math.min(1,dt*.55);
  for(const p of P){
    if(t>p.until){p.wantHeat=0;p.wantMoon=0}
    // quick to catch, slow to die
    p.heat+=Math.sign(p.wantHeat-p.heat)*Math.min(Math.abs(p.wantHeat-p.heat),dt*(p.wantHeat>p.heat?.75:.24));
    p.moon+=Math.sign(p.wantMoon-p.moon)*Math.min(Math.abs(p.wantMoon-p.moon),dt*(p.wantMoon>p.moon?.6:.34));
    p.side+=dt*.055*(p.i%2?1:-1);
    // the light arrives first; the lens finds the stone a moment later and holds it sharp until it is dark again
    if(p.heat+p.moon>.42)p.focus=Math.min(1,p.focus+dt/FOCUS);else if(p.heat+p.moon<.01)p.focus=0;
    // once a stone has been seen and has gone dark, it is dealt a new detail
    if(p.heat+p.moon>.5)p.used=true;
    if(p.used&&p.heat+p.moon<.004&&behind<.35){p.used=false;p.seen=t;deck.push(p.img);p.img=deck.shift();p.a=R()*6.28}
  }
}
function draw(){
  if(!W)return;
  P.forEach((p,i)=>{const h=smooth(p.heat)*(.95+.035*Math.sin(t*10.75+p.ph)+.025*Math.sin(t*19.75+p.ph*3));
    const z=(1-smooth(p.focus))*p.soft;
    fa.set([p.cx,p.cy,p.r*2.12*(1.03+.03*Math.sin(t*.11+p.ph))*(1+.035*z),p.a+p.sp*t],i*4);fb.set([p.img+Math.min(.99,z),h,smooth(p.moon),p.side],i*4)});
  // light that falls from burning stones onto what is around them, and the fire travelling behind the wall
  for(let y=0,q=0;y<SH;y++)for(let x=0;x<SW;x++,q+=4){const X=(x+.5)*WW/SW,Y=(y+.5)*WH/SH;let v=0;
    for(const p of P)if(p.heat>.02){const d=((X-p.cx)**2+(Y-p.cy)**2)/(p.r*p.r*1.7);if(d<6)v+=p.heat*Math.exp(-d)}
    const g=.5+.5*Math.sin(X*.0034+t*.33+1.7*Math.sin(Y*.0041-t*.19+front.a||0)),e=.5+.5*Math.sin(Y*.0062-t*.27+1.3*Math.sin(X*.0029+t*.21));
    spill[q]=Math.min(255,v*150);spill[q+1]=255*Math.min(1,Math.pow(g*e,.95)*1.9+.10);spill[q+3]=255}
  gl.activeTexture(gl.TEXTURE3);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,SW,SH,0,gl.RGBA,gl.UNSIGNED_BYTE,spill);
  gl.uniform4fv(U.A,fa);gl.uniform4fv(U.B,fb);gl.uniform1f(U.t,t);gl.uniform1f(U.behind,smooth(behind));
  gl.drawArrays(gl.TRIANGLES,0,3);
}
function step(now){raf=0;const gap=now-last,dt=Math.min(.05,gap/1000||0);last=now;
  if(++seen>40&&gap<400){slow+=gap>30?1:-1;slow=Math.max(0,slow);if(slow>45&&ease>.5){ease*=.8;slow=0;seen=0;fit()}}
  t+=dt*PACE;move(dt*PACE);draw();if(!still&&!away)raf=requestAnimationFrame(step)}
function go(){btn.textContent=still?'Let it move':'Hold still';if(!still&&!away&&!raf){last=performance.now();raf=requestAnimationFrame(step)}else if(still)draw()}
btn.addEventListener('click',()=>{still=!still;if(still&&raf){cancelAnimationFrame(raf);raf=0}go()});
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();cancelAnimationFrame(raf);raf=0});
const load=u=>new Promise((y,n)=>{const i=new Image();i.onload=()=>y(i);i.onerror=n;
  if(u.startsWith('data:'))i.src=u;else fetch(u).then(r=>r.ok?r.blob():Promise.reject(Error(u))).then(b=>i.src=URL.createObjectURL(b)).catch(n)});
/* ------------------------------------------------------------ to here */
if(!gl)throw Error('no 3D graphics in this browser');
const from=fig.getAttribute('data-from');
const im=await Promise.all(["wall-00.png", "wall-01.jpg", "wall-02.jpg", "wall-03.jpg", "wall-04.jpg", "wall-05.jpg", "wall-06.jpg", "wall-07.jpg", "wall-08.jpg", "wall-09.jpg", "wall-10.jpg", "details-1.jpg", "details-2.jpg", "details-3.jpg"].map(u=>load(from+u)));
await Promise.all(im.map(i=>i.decode().catch(()=>{})));
still=calm.matches&&!asked;away=!near;
const open=()=>{setup(im);fit();go()};
fit();begin('vein');for(let i=0;i<START*20;i++){t+=.05;move(.05)}
open();draw();cv.addEventListener('webglcontextrestored',open);
new ResizeObserver(()=>{const r=cv.getBoundingClientRect();if(r.width!==W||r.height!==H){fit();draw()}}).observe(cv.parentElement);
box.classList.add('is-lit');btn.hidden=btn.disabled=false;
const rest=()=>{if(raf){cancelAnimationFrame(raf);raf=0}};
return{still(s){still=s;rest();go()},away(a){away=a;rest();if(!a)go()}};
}
})();
