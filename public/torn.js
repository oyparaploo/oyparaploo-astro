/* By a torn piece: the three ways (By colour, Shuffled, Scattered) and pushing pieces around the table. SITE-ORDER\TORN-PIECE-BUILD. */
(function(){
  var river=document.getElementById('tp-river'); if(!river) return;
  var all=[].slice.call(river.children), btns=[].slice.call(document.querySelectorAll('.tp-ways button[data-way]')), deal=document.querySelector('.tp-deal');
  var z=10, moved=false;
  function shuffled(l){ l=l.slice(); for(var i=l.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=l[i];l[i]=l[j];l[j]=t;} return l; }
  function lay(list){ var f=document.createDocumentFragment(); list.forEach(function(a){f.appendChild(a);}); river.appendChild(f); }
  function clearTable(){ river.classList.remove('is-table'); all.forEach(function(a){ a.classList.remove('is-off'); a.style.removeProperty('--x'); a.style.removeProperty('--y'); a.style.zIndex=''; a.style.setProperty('--r', a.dataset.r0 || a.style.getPropertyValue('--r')); }); }
  function table(){
    river.classList.add('is-table');
    var W=river.clientWidth, H=river.clientHeight, small=W<700, k=small?0.6:1, n=small?40:90;
    var pick=shuffled(all).slice(0,n);
    all.forEach(function(a){ a.classList.add('is-off'); if(!a.dataset.r0) a.dataset.r0=a.style.getPropertyValue('--r'); });
    pick.forEach(function(a){
      var w=(+a.style.getPropertyValue('--w'))*k, h=(+a.style.getPropertyValue('--h'))*k;
      a.classList.remove('is-off');
      a.style.setProperty('--x', Math.round(Math.random()*Math.max(1,W-w))+'px');
      a.style.setProperty('--y', Math.round(Math.random()*Math.max(1,H-h))+'px');
      a.style.setProperty('--r', (Math.random()*50-25).toFixed(1)+'deg');
      a.style.zIndex=++z;
      var im=a.querySelector('img'); if(im) im.loading='eager';
    });
  }
  btns.forEach(function(b){
    b.addEventListener('click',function(){
      btns.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});
      deal.hidden = b.dataset.way!=='table';
      clearTable();
      if(b.dataset.way==='shuffle') lay(shuffled(all));
      else if(b.dataset.way==='table') { lay(all); table(); }
      else lay(all);
    });
  });
  deal.addEventListener('click', table);
  // pushing pieces around on the table
  var held=null, sx=0, sy=0, ox=0, oy=0;
  river.addEventListener('pointerdown',function(e){
    if(!river.classList.contains('is-table')) return;
    var a=e.target.closest('.tp'); if(!a) return;
    e.preventDefault(); held=a; moved=false; sx=e.clientX; sy=e.clientY;
    ox=parseFloat(a.style.getPropertyValue('--x'))||0; oy=parseFloat(a.style.getPropertyValue('--y'))||0;
    a.style.zIndex=++z; a.classList.add('is-held'); try{ a.setPointerCapture(e.pointerId); }catch(_){}
  });
  river.addEventListener('pointermove',function(e){
    if(!held) return; var dx=e.clientX-sx, dy=e.clientY-sy;
    if(!moved && Math.abs(dx)+Math.abs(dy)<6) return; moved=true;
    held.style.setProperty('--x',(ox+dx)+'px'); held.style.setProperty('--y',(oy+dy)+'px');
  });
  function drop(){ if(held){ held.classList.remove('is-held'); held=null; } }
  river.addEventListener('pointerup',function(e){ var a=held; drop(); if(a && !moved) window.location.href=a.href; });
  river.addEventListener('pointercancel',drop);
  river.addEventListener('click',function(e){ if(river.classList.contains('is-table')) e.preventDefault(); });
  river.addEventListener('dragstart',function(e){ e.preventDefault(); });
  // a title label near an edge of the window is nudged back inside it
  function fit(e){
    var a=e.target.closest ? e.target.closest('.tp') : null; if(!a) return; var c=a.querySelector('.tp-cap'); if(!c) return;
    c.style.setProperty('--nx','0px'); var b=c.getBoundingClientRect(); if(!b.width) return;
    var vw=document.documentElement.clientWidth, n=0; if(b.right>vw-12) n=vw-12-b.right; else if(b.left<12) n=12-b.left;
    if(n) c.style.setProperty('--nx', Math.round(n)+'px');
  }
  river.addEventListener('pointerover',fit); river.addEventListener('focusin',fit);
})();
