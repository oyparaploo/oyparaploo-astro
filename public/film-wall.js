/* Je Nah Plaire, Old Wall of Small Activities (preview, December 24, 2026).
   The wall is one silent film that loops. Over it lies one clear button for each small film. A touched film loads its own small file
   (the same film at full light, with its sound), laid exactly over its place; its sound comes up softly and the other films dim.
   No film is ever shown larger than it was made, counted in real screen dots: a film is 480 dots wide in the wall, the whole wall 3840
   (the phone wall 960). With No motion on, one still picture of the wall shows; a touched film still plays its sound. */
(function () {
  'use strict';
  var D = window.FW_DATA;
  var BASE = document.body.getAttribute('data-media') || 'media/';
  var VOL = 0.7;
  function $(id) { return document.getElementById(id); }
  var stage = $('fw-stage'), wall = $('fw-wall'), vid = $('fw-video'), still = $('fw-still'), grid = $('fw-grid');
  var mqPhone = window.matchMedia('(max-width: 820px) and (orientation: portrait)');
  var mqCalm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var RANK = { '1920': 1, '2560': 2, '3840': 3, 'phone': 0 };
  var mode = null, tier = null, woke = false, active = null, cells = [], cols = 8, rows = 8, list = [], held = false;

  function calm() { return window.ppCalm ? window.ppCalm() : mqCalm.matches; }
  function plan() {
    return mqPhone.matches ? { phone: true, cols: 2, rows: 6, w: 960, h: 1620, list: D.phone }
                           : { phone: false, cols: 8, rows: 8, w: 3840, h: 2160, list: D.wall };
  }

  /* ---- the size: the window, or the wall's own dots, whichever is smaller ---- */
  function layout() {
    var p = plan(), dpr = window.devicePixelRatio || 1;
    var w = Math.floor(Math.min(stage.clientWidth, stage.clientHeight * p.w / p.h, p.w / dpr));
    wall.style.width = w + 'px';
    var m = p.phone ? 'phone' : 'wall';
    var changed = m !== mode;
    if (changed) { mode = m; wall.classList.toggle('is-phone', p.phone); build(p); }
    var need = w * dpr;
    var t = p.phone ? 'phone' : (need > 2720 ? '3840' : need > 2040 ? '2560' : '1920');
    if (changed || tier === null || RANK[t] > RANK[tier]) { tier = t; source(p, need); }
  }
  function source(p, need) {
    var at = vid.currentTime || 0;
    still.src = BASE + (p.phone ? 'still-phone.jpg' : need > 2040 ? 'still-3840.jpg' : 'still-1920.jpg');
    wall.classList.remove('is-playing');
    vid.src = BASE + 'wall-' + tier + '.mp4';
    vid.load();
    if (at) vid.addEventListener('loadedmetadata', function () { try { vid.currentTime = at % 30; } catch (e) {} }, { once: true });
    if (!calm()) start();
  }
  function start() {
    var pr = vid.play();
    if (pr && pr.catch) pr.catch(function () { held = true; wall.classList.add('is-still'); wake(); });
  }
  function wake() { if (!woke) { woke = true; wall.classList.add('is-awake'); } }
  vid.addEventListener('playing', function () {
    if (calm()) { vid.pause(); return; }
    held = false; wall.classList.remove('is-still'); wall.classList.add('is-playing'); wake();
  });
  /* a slow line: after seven seconds the still picture wakes instead, and the film takes over when it can */
  setTimeout(function () { if (!woke) { wall.classList.add('is-still'); wake(); } }, 7000);

  function applyCalm() {
    if (calm()) { vid.pause(); wall.classList.add('is-still'); wake(); }
    else { start(); }
  }

  /* ---- the buttons ---- */
  function build(p) {
    if (active) release(true);
    cols = p.cols; rows = p.rows; list = p.list; cells = [];
    grid.innerHTML = '';
    grid.style.gridTemplateColumns = 'repeat(' + cols + ', 1fr)';
    grid.style.gridTemplateRows = 'repeat(' + rows + ', 1fr)';
    for (var i = 0; i < list.length; i++) {
      var f = D.films[list[i]], b = document.createElement('button');
      b.type = 'button'; b.className = 'fw-cell'; b.tabIndex = i === 0 ? 0 : -1;
      b.setAttribute('data-i', i); b.setAttribute('aria-pressed', 'false');
      b.setAttribute('aria-label', f.t + (f.s ? '. Play its sound.' : '. A silent film. Bring it to full light.'));
      grid.appendChild(b); cells.push(b);
    }
  }
  function ramp(v, to, ms, done) {
    var from = v.volume, t0 = performance.now(), id = (v._ramp = (v._ramp || 0) + 1);
    (function step(now) {
      if (v._ramp !== id) return;
      var k = Math.min(1, (now - t0) / ms);
      try { v.volume = Math.max(0, Math.min(1, from + (to - from) * k * k * (3 - 2 * k))); } catch (e) {}
      if (k < 1) requestAnimationFrame(step); else if (done) done();
    })(t0);
  }
  function hold(i) {
    var name = list[i], f = D.films[name], b = cells[i];
    var v = document.createElement('video');
    v.className = 'fw-one'; v.setAttribute('playsinline', ''); v.playsInline = true; v.loop = true; v.preload = 'auto';
    v.muted = !f.s; v.volume = 0; v.setAttribute('aria-hidden', 'true'); v.tabIndex = -1;
    v.style.left = (i % cols) / cols * 100 + '%'; v.style.top = Math.floor(i / cols) / rows * 100 + '%';
    v.style.width = 100 / cols + '%'; v.style.height = 100 / rows + '%';
    v.src = BASE + 'films/' + name + '.mp4';
    wall.insertBefore(v, grid);
    var a = active = { i: i, v: v, b: b };
    grid.classList.add('has-one'); b.classList.add('is-one'); b.setAttribute('aria-pressed', 'true');
    v.addEventListener('loadedmetadata', function () { try { v.currentTime = (vid.currentTime || 0) % f.L; } catch (e) {} }, { once: true });
    v.addEventListener('playing', function () { if (active !== a) return; v.classList.add('is-up'); ramp(v, VOL, 1500); }, { once: true });
    var pr = v.play(); if (pr && pr.catch) pr.catch(function () {});
    if (held && !calm()) start();
  }
  function release(now) {
    var a = active; if (!a) return;
    active = null;
    grid.classList.remove('has-one'); a.b.classList.remove('is-one'); a.b.setAttribute('aria-pressed', 'false');
    a.v.classList.remove('is-up');
    var end = function () { try { a.v.pause(); a.v.removeAttribute('src'); a.v.load(); } catch (e) {} if (a.v.parentNode) a.v.parentNode.removeChild(a.v); };
    if (now) { a.v._ramp = -1; end(); } else ramp(a.v, 0, 900, end);
  }
  function toggle(i) {
    if (active && active.i === i) { release(); return; }
    if (active) release();
    hold(i);
  }
  grid.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('.fw-cell') : null;
    if (b) toggle(+b.getAttribute('data-i'));
  });
  function go(i) {
    if (i < 0 || i >= cells.length) return;
    for (var k = 0; k < cells.length; k++) cells[k].tabIndex = k === i ? 0 : -1;
    cells[i].focus();
  }
  grid.addEventListener('focusin', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('.fw-cell') : null; if (!b) return;
    for (var k = 0; k < cells.length; k++) cells[k].tabIndex = cells[k] === b ? 0 : -1;
  });
  grid.addEventListener('keydown', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('.fw-cell') : null; if (!b) return;
    var i = +b.getAttribute('data-i'), c = i % cols, n = null;
    if (e.key === 'ArrowRight') n = c < cols - 1 ? i + 1 : null;
    else if (e.key === 'ArrowLeft') n = c > 0 ? i - 1 : null;
    else if (e.key === 'ArrowDown') n = i + cols;
    else if (e.key === 'ArrowUp') n = i - cols;
    else if (e.key === 'Home') n = i - c;
    else if (e.key === 'End') n = i - c + cols - 1;
    else return;
    e.preventDefault();
    if (n !== null) go(n);
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && active) release(); });
  document.addEventListener('visibilitychange', function () { if (document.hidden && active) release(true); });

  var waiting = false;
  function relay() { if (waiting) return; waiting = true; requestAnimationFrame(function () { waiting = false; layout(); }); }
  window.addEventListener('resize', relay);
  if (mqPhone.addEventListener) mqPhone.addEventListener('change', relay); else if (mqPhone.addListener) mqPhone.addListener(relay);
  if (mqCalm.addEventListener) mqCalm.addEventListener('change', applyCalm); else if (mqCalm.addListener) mqCalm.addListener(applyCalm);

  if (calm()) { wall.classList.add('is-still'); wake(); }
  layout();
})();
