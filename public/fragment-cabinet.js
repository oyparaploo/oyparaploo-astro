/* The Fragment Cabinet (SITE-ORDER\FRAGMENT-CABINET-BUILD), from the ruled preview. Level one: every drawer at a glance. Level two (#Tone-Name): one drawer open,
   240 at a time, "More ..." below; pictures load only as they come on screen. */
(function () {
  var HERE = location.href.split('#')[0], B = 'https://media.paraploo.com/site/images/cabinet/', D = window.CABINET || [], STEP = 240;
  var list = document.querySelector('.fc-drawers'), cab = document.querySelector('.fc-cabinet'),
      open = document.querySelector('.fc-open'), grid = document.querySelector('.fc-grid'),
      name = document.querySelector('.fc-open-name'), more = document.querySelector('.bc-more'),
      btn = document.querySelector('.bc-more-btn'), foot = document.querySelector('.fc-foot'),
      live = document.querySelector('.bc-live'), back = document.querySelector('.fc-back-link');
  function fmt(n) { return n.toLocaleString('en-US'); }
  var SIZES = '(max-width: 600px) calc((100vw - 56px) / 3), (max-width: 900px) calc((100vw - 48px) / 3), (max-width: 1240px) calc((100vw - 100px) / 5), 224px';
  D.forEach(function (d) {
    var li = document.createElement('li'), a = document.createElement('a'), o = B + 'overview/' + d.tone;
    a.className = 'fc-drawer'; a.href = HERE + '#' + d.tone;
    a.innerHTML = '<img class="fc-ov" alt="" decoding="async" src="' + B + 'overview/' + d.tone + '.webp" srcset="' + o + '-320.webp 320w, ' + (d.ow > 400 ? o + '-400.webp 400w, ' : '') + (d.ow > 640 ? o + '-640.webp 640w, ' : '') + o + '.webp ' + d.ow + 'w" sizes="' + SIZES + '" width="' + d.ow + '" height="' + d.oh + '">' +
      '<span class="fc-label">' + d.label + '</span><span class="fc-count">' + fmt(d.n) + '</span>';
    li.appendChild(a); list.appendChild(li);
  });
  var cur = null, shown = 0;
  function add() {
    var f = document.createDocumentFragment(), end = Math.min(cur.n, shown + STEP);
    for (var i = shown; i < end; i++) {
      var li = document.createElement('li'), im = document.createElement('img');
      im.src = B + 'small/' + cur.tone + '/' + cur.keys[i] + '.webp'; im.alt = ''; im.loading = 'lazy'; im.decoding = 'async';
      li.appendChild(im); f.appendChild(li);
    }
    grid.appendChild(f); shown = end; more.hidden = shown >= cur.n;
  }
  function route() {
    var t = decodeURIComponent(location.hash.slice(1)), i = -1;
    D.forEach(function (d, k) { if (d.tone === t) i = k; });
    if (i < 0) { cur = null; open.hidden = true; cab.hidden = false; return; }
    cur = D[i]; shown = 0; grid.textContent = '';
    name.innerHTML = cur.label + ' <span class="fc-n">' + fmt(cur.n) + '</span>';
    add(); cab.hidden = true; open.hidden = false;
    var p = D[(i + D.length - 1) % D.length], n = D[(i + 1) % D.length];
    foot.innerHTML = '<a class="arrow-link" href="' + HERE + '#' + p.tone + '"><span class="arrow-glyph" aria-hidden="true">&larr;</span> ' + p.label + '</a>' +
      '<a class="arrow-link" href="' + HERE + '#' + n.tone + '">' + n.label + ' <span class="arrow-glyph" aria-hidden="true">&rarr;</span></a>';
    live.textContent = cur.label + ', ' + fmt(cur.n) + ' fragments.';
    window.scrollTo(0, 0);
  }
  btn.addEventListener('click', add);
  back.addEventListener('click', function (e) { e.preventDefault(); history.pushState(null, '', HERE); route(); });
  window.addEventListener('hashchange', route); route();
})();
