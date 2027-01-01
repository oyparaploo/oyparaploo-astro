// Shared by the three pages: sets up the drawing surface, loads pictures, keeps the clock and the keys.
// Keys on every page: click or space stops and starts; F full screen; left and right arrows step 4 seconds.
(function(){
var S=window.SHOW={},cv=document.getElementById('c'),wait=document.getElementById('wait');
S.dir='assets/';var gl=S.gl=cv.getContext('webgl2',{antialias:false,alpha:false});
if(!gl){wait.textContent='This browser cannot draw the work.';return;}
S.still=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
S.VERT='#version 300 es\nin vec2 p;out vec2 uv;uniform vec2 FIT,OFF;void main(){uv=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p*FIT+OFF,0.,1.);}';
// a picture is read from its full-size copy and averaged over exactly the area one screen point covers, so it stays sharp
S.HEAD='#version 300 es\nprecision highp float;precision highp int;in vec2 uv;out vec4 o;\n'
 +'vec3 pic(sampler2D s,vec2 u){vec2 d=vec2(abs(dFdx(u.x)),abs(dFdy(u.y)));vec2 n=d*vec2(textureSize(s,0));if(max(n.x,n.y)<=1.)return textureLod(s,u,0.).rgb;'
 +'vec3 c=vec3(0.);for(int y=0;y<4;y++)for(int x=0;x<4;x++)c+=textureLod(s,u+(vec2(x,y)+.5-2.)/4.*d,0.).rgb;return c/16.;}\n';
function sh(t,src){var s=gl.createShader(t);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s;}
S.program=function(frag,names){var pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,S.VERT));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,S.HEAD+frag));
  gl.bindAttribLocation(pr,0,'p');gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(pr));
  var U={};names.concat(['FIT','OFF']).forEach(function(n){U[n]=gl.getUniformLocation(pr,n);});return {pr:pr,U:U};};
var vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
function bytes(b){var s=atob(b),a=new Uint8Array(s.length);for(var i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return a;}
S.bitmap=function(b64,type){return createImageBitmap(new Blob([bytes(b64)],{type:type}),{colorSpaceConversion:'none',premultiplyAlpha:'none'});};
S.tex=function(im,exact){var t=gl.createTexture();gl.activeTexture(gl.TEXTURE7);gl.bindTexture(gl.TEXTURE_2D,t);
  gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,im);var f=exact?gl.NEAREST:gl.LINEAR;
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,f);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,f);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);if(im.close)im.close();return t;};
S.script=function(src){return new Promise(function(res,rej){var s=document.createElement('script');s.src=src;s.onload=res;s.onerror=rej;document.head.appendChild(s);});};
S.whole=function(id){var f=('000'+id).slice(-4);return (window.WHOLE&&WHOLE[id]?Promise.resolve():S.script(S.dir+f+'.js')).then(function(){return S.bitmap(WHOLE[id].p,'image/webp');}).then(function(im){return S.tex(im);});};
S.bind=function(P,list){gl.useProgram(P.pr);list.forEach(function(x,j){gl.activeTexture(gl.TEXTURE0+j);gl.bindTexture(gl.TEXTURE_2D,x[1]);gl.uniform1i(P.U[x[0]],j);});
  gl.uniform2f(P.U.FIT,S.fit[0],S.fit[1]);gl.uniform2f(P.U.OFF,0,0);};
S.quad=function(){gl.drawArrays(gl.TRIANGLE_STRIP,0,4);};
// inside another page (the mission page): say when ready, and rest while that page says the work is out of view
var resting=false;addEventListener('message',function(e){if(e.data==='river-rest')resting=true;else if(e.data==='river-run')resting=false;});
S.ready=function(){wait.style.display='none';window.__ready=true;try{if(parent!==window)parent.postMessage('river-ready','*');}catch(e){}};
S.fail=function(e){wait.textContent='The drawings could not be loaded.';console.error(e);};
// draw(t) draws the moment t of the round; it returns false while a picture it needs is still loading (the clock then waits)
S.run=function(draw,round,start){var m=location.hash.match(/at=([\d.]+)/),clock=m?parseFloat(m[1]):(S.still?0:start),run=!S.still&&!m,last=null;
  function size(){var d=Math.min(window.devicePixelRatio||1,2),w=Math.round(innerWidth*d),h=Math.round(innerHeight*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;}
    var s=Math.min(w/3840,h/2923);S.fit=[3840*s/w,2923*s/h];gl.viewport(0,0,w,h);}
  function frame(now){size();gl.clearColor(.078,.071,.063,1);gl.clear(gl.COLOR_BUFFER_BIT);var ok=draw(((clock%round)+round)%round);
    if(last!==null&&run&&!resting&&ok!==false)clock+=Math.min((now-last)/1000,.1);last=now;requestAnimationFrame(frame);}
  requestAnimationFrame(frame);
  function toggle(){if(!S.still)run=!run;}
  cv.addEventListener('click',toggle);
  addEventListener('keydown',function(e){if(e.key===' '){e.preventDefault();toggle();}
    else if(e.key==='f'||e.key==='F'){if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen();}
    else if(e.key==='ArrowRight')clock+=4;else if(e.key==='ArrowLeft')clock-=4;});
  window.__setClock=function(s){clock=s;run=false;};};
S.ease=function(x){x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};
})();
