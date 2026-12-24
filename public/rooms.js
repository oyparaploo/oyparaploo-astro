/* ==========================================================================
   THE NEW NAVIGATION, part two: the script of the new and remade pages (Look, Listen, the Laughs room, Read and the pages
   behind it, Tour, Placings and All the sets, Collage and All the galleries, Every room). Ported from
   HTML DOCS\PREVIEWS\EVERY-ROOM-WHOLE-2026-11-28\made-with\nav.js, with the preview's own parts left behind (its page
   switch, its notice for doors outside it). Loaded only by those pages. Written at every build from
   SITE-ORDER\NAVIGATION-BUILD\nav-pages\rooms.js. Change it there.
   ========================================================================== */
(function () {
  'use strict';
  var doc = document, h = doc.documentElement;
  function $(s, r) { return (r || doc).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); }
  function store(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function read(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function still() { return h.classList.contains('pp-still') || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); }
  var main = $('.pp-room-main');
  if (!main) return;

  /* ---- never a picture larger than its own dots: no picture is drawn wider than its own pixels on this screen ---- */
  function dots(img) {                                  /* the picture's own width in dots: with two sizes offered, the one the browser chose */
    var ss = img.getAttribute('srcset'), cur = img.currentSrc, w = 0;
    if (!ss) return img.naturalWidth;
    ss.split(',').forEach(function (p) { var m = p.trim().match(/^(\S+)\s+(\d+)w$/); if (m && new URL(m[1], location.href).href === cur) w = +m[2]; });
    return w || img.naturalWidth;
  }
  function fit(img) {
    if (!img.naturalWidth || (img.currentSrc || '').indexOf('data:') === 0) return;   /* a held-back picture is measured when it comes */
    img.style.maxWidth = 'min(100%, ' + (dots(img) / (window.devicePixelRatio || 1)).toFixed(1) + 'px)';
    if (img.getAttribute('height')) img.style.height = 'auto';
  }
  function fitAll() { $$('img', main).forEach(function (img) { if (img.complete) fit(img); if (!img.ppFits) { img.ppFits = true; img.addEventListener('load', function () { fit(img); }); } }); }
  fitAll();
  window.addEventListener('resize', fitAll);

  /* ---- The Laughs room (LAUGHS-WHOLE-2026-11-26): the funny lines one at a time, the laughs first, then the smiles ----
     Each visitor gets the laughs in an order of their own, then the smiles in an order of their own; two lines from the
     same writing never stand next to each other. The browser remembers the order and the place, privately (as Keep for
     later does); nothing is sent anywhere. The laughs ride in a small file of their own (/laughs-lines.js), so the buttons
     show at once; the smiles follow in /laughs-smiles.js, and the Smiles button waits for them, so no button is ever dead. */
  (function () {
    var sec = $('#lf'); if (!sec) return;
    var lineEl = $('#lf-line'), fromEl = $('#lf-from'), showEl = $('#lf-show'), atEl = $('#lf-at'), step = $('#lf-step'),
        back = $('#lf-back'), next = $('#lf-next'), toL = $('#lf-to-laughs'), toS = $('#lf-to-smiles');
    var D = null, order = [], L = [], nL = 0, at = 0, place = { L: null, S: null }, r = null, saved = null, fresh = true, started = false;
    var HELD = { '6fa2387e94': 1, 'e3331b2171': 1, '553a7d2b56': 1 };   /* the three lines Reach held off the front (laugh-held.txt): never the line a visitor arrives on */
    function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
    function mixed(list) {
      var a = list.slice(), i, j, x;
      for (i = a.length - 1; i > 0; i--) { j = Math.floor(r() * (i + 1)); x = a[i]; a[i] = a[j]; a[j] = x; }
      for (i = 1; i < a.length; i++) {                      /* never two in a row from one writing */
        if (D.lines[a[i]][2] !== D.lines[a[i - 1]][2]) continue;
        for (j = i + 1; j < a.length; j++) if (D.lines[a[j]][2] !== D.lines[a[i - 1]][2]) { x = a[i]; a[i] = a[j]; a[j] = x; break; }
      }
      return a;
    }
    function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
    function render(t) {                                    /* the writing's own marks, as its page shows them */
      return t.split('\n').map(function (l) { return esc(l).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<em>$1</em>'); }).join('<br>');
    }
    function words(t) { return t.split(/\s+/).filter(function (w) { return /[A-Za-z0-9À-ɏ]/.test(w); }).length; }
    function n(x) { return x.toLocaleString('en-US'); }
    function show(i, fade) {
      at = (i + order.length) % order.length;
      var l = D.lines[order[at]], w = D.writings[l[2]], c = words(l[3]), laugh = at < nL;
      lineEl.innerHTML = render(l[3]);
      lineEl.className = 'lf-line' + (c > 40 ? ' is-longer' : c > 15 ? ' is-long' : '');
      var tw = w[0].split(' '), end = tw.pop();             /* the title's last word keeps the arrow beside it */
      fromEl.innerHTML = 'From <span class="lf-title">' + esc(tw.length ? tw.join(' ') + ' ' : '') + '</span><span class="lf-keep"><span class="lf-title">' + esc(end) + '</span>&nbsp;<span class="pp-arr" aria-hidden="true">&rarr;</span></span>';
      fromEl.setAttribute('href', w[2] || w[1]);            /* the writing's small page of funny passages, where it has one */
      atEl.textContent = laugh ? 'Laugh ' + n(at + 1) : 'Smile ' + n(at - nL + 1);   /* the counts off: the place, with no total */
      sec.setAttribute('data-c', w[3]);
      toL.setAttribute('aria-current', String(laugh)); toS.setAttribute('aria-current', String(!laugh));
      back.disabled = at === 0;                             /* the first laugh has nothing before it */
      place[laugh ? 'L' : 'S'] = l[0];
      store('pp-laughs-at', JSON.stringify({ L: place.L, S: place.S, now: l[0] }));
      showEl.classList.remove('is-dealt');
      if (fade && !still()) { void showEl.offsetWidth; showEl.classList.add('is-dealt'); }
    }
    function where(id) { for (var i = 0; i < order.length; i++) if (D.lines[order[i]][0] === id) return i; return -1; }
    function first() {                                      /* the place the visitor left, or the first laugh */
      var i = saved && !fresh && saved.now ? where(saved.now) : -1;
      show(i < 0 ? 0 : i, false); started = true;
    }
    function smiles() {                                     /* the smiles have arrived: they follow the laughs, in the visitor's own order */
      var S = window.PP_LAUGH_SMILES; if (!S || !S.lines || !D) return;
      var base = D.lines.length, idx = [];
      S.lines.forEach(function (l, k) { D.lines.push(l); idx.push(base + k); });
      order = L.concat(mixed(idx));
      toS.disabled = false;
      if (!started) first();
    }
    function begin() {
      D = window.PP_LAUGH_ROOM; if (!D || !D.lines || !D.lines.length) return;
      D = { writings: D.writings, lines: D.lines.slice() };
      var seed = parseInt(read('pp-laughs-seed'), 10); fresh = !(seed > 0);
      if (fresh) { seed = 1 + Math.floor(Math.random() * 2147483646); store('pp-laughs-seed', String(seed)); }
      r = rng(seed);
      var idx = []; D.lines.forEach(function (l, i) { if (l[1] === 'L') idx.push(i); });
      L = mixed(idx);
      for (var k = 0; k < L.length && HELD[D.lines[L[0]][0]]; k++) L.push(L.shift());
      order = L.slice(); nL = L.length;
      try { saved = JSON.parse(read('pp-laughs-at') || 'null'); } catch (e) {}
      if (saved && !fresh) { place.L = saved.L || null; place.S = saved.S || null; }
      toS.disabled = true;
      /* the place the visitor left is a laugh, or there is none: show it now; a smile waits for the smiles (the line written
         into the page stands meanwhile) */
      if (fresh || !saved || !saved.now || where(saved.now) >= 0) first();
      step.hidden = false;
      next.addEventListener('click', function () { show(at + 1, true); });
      back.addEventListener('click', function () { if (at > 0) show(at - 1, true); });
      function part(k) { var j = place[k] ? where(place[k]) : -1; show(j < 0 ? (k === 'L' ? 0 : nL) : j, true); }
      toL.addEventListener('click', function () { if (at >= nL) part('L'); });
      toS.addEventListener('click', function () { if (at < nL && order.length > nL) part('S'); });
      doc.addEventListener('keydown', function (e) {        /* the arrow keys turn the lines, while nothing else has the keys */
        var f = $('#find'); if ((f && f.classList.contains('is-open')) || $('.pp-panel.is-open') || e.altKey || e.ctrlKey || e.metaKey) return;
        var t = e.target; if (t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
        if (e.key === 'ArrowRight') show(at + 1, true); else if (e.key === 'ArrowLeft' && at > 0) show(at - 1, true);
      });
      if (window.PP_LAUGH_SMILES) smiles();
      else { var s = doc.createElement('script'); s.src = '/laughs-smiles.js'; s.onload = smiles; doc.head.appendChild(s); }
    }
    if (window.PP_LAUGH_ROOM) begin();
    else { var s = doc.createElement('script'); s.src = '/laughs-lines.js'; s.onload = begin; doc.head.appendChild(s); }
  })();

  /* ---- Read: Brought Back Up ... (the Writings page's own row, October 29, 2026), as three doors in words ----
     Three writings at least five years old, the same three for every visitor on one day and three others the next. The day
     is the day in the Twin Cities. The pool is every writing on the site dated five years or more before that day; each day
     the row moves three places along it. The same rule as the Writings page's row; each writing shown as a door. */
  (function () {
    var list = $('#rd-again-list'); if (!list) return;
    var all = window.BROUGHT_BACK_UP || [];
    function twinCitiesDay() {
      var parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Chicago', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()).split('-');
      return new Date(Date.UTC(+parts[0], +parts[1] - 1, +parts[2]));
    }
    function iso(d) { return d.toISOString().slice(0, 10); }
    function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
    var day = twinCitiesDay();
    var cut = new Date(Date.UTC(day.getUTCFullYear() - 5, day.getUTCMonth(), day.getUTCDate()));
    var pool = all.filter(function (w) { return w.when <= iso(cut); });
    if (!pool.length) { list.hidden = true; var lab = $('#rd-again'); if (lab) lab.hidden = true; return; }
    var n = pool.length, count = Math.min(3, n), start = ((Math.floor(day.getTime() / 86400000) * 3) % n + n) % n, out = '';
    for (var i = 0; i < count; i++) {
      var w = pool[(start + i) % n], t = String(w.title).split(' '), last = t.pop();
      out += '<li><a class="lob-door" href="' + esc(w.href) + '"><h2>' + (t.length ? esc(t.join(' ')) + ' ' : '') +
        '<span class="lob-last">' + esc(last) + ' <span class="pp-arr" aria-hidden="true">&rarr;</span></span></h2>' +
        (w.first ? '<p class="lob-what">' + esc(w.first) + '</p>' : '') +
        '<p class="lob-size">' + esc(w.kind) + ' &middot; ' + esc(String(w.year)) + '</p></a></li>';
    }
    list.innerHTML = out;
  })();
})();
