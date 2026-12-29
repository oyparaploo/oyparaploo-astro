/* One stage, one piece at a time. The scroll says which piece is on. */
(function () {
  var box = document.querySelector('.ot'); if (!box) return;
  var ones = [].slice.call(box.querySelectorAll('.ot-one')), next = box.querySelector('.ot-next'), now = -1, marks = [], dpr = 1;
  box.style.setProperty('--n', ones.length);
  box.classList.add('is-stage');
  var hold = box.querySelector('.ot-hold');
  ones.forEach(function (o, i) { var m = document.createElement('span'); m.className = 'ot-mark'; m.setAttribute('aria-hidden', 'true'); m.style.top = 'calc(' + i + ' * var(--step))'; box.insertBefore(m, hold); marks.push(m); });
  function calm() { return window.ppCalm ? window.ppCalm() : matchMedia('(prefers-reduced-motion: reduce)').matches; }
  function top() { return box.getBoundingClientRect().top + scrollY; }
  function step() { return marks[1].offsetTop - marks[0].offsetTop; }
  function size() {
    dpr = window.devicePixelRatio || 1;
    ones.forEach(function (o) { var g = o.querySelector('img'); g.style.setProperty('--cap', (g.getAttribute('data-own') / dpr).toFixed(1) + 'px'); });
    box.style.setProperty('--lift', Math.round(top()) + 'px');   /* how far down the page the stage begins */
  }
  function bring(i) {
    var o = ones[i]; if (!o) return; var g = o.querySelector('img');
    if (g.getAttribute('data-srcset')) { g.sizes = Math.ceil(g.offsetWidth) + 'px'; g.srcset = g.getAttribute('data-srcset'); g.src = g.getAttribute('data-src'); g.removeAttribute('data-srcset'); }
    return g;
  }
  function show(i) {
    if (i === now) return; now = i;
    ones.forEach(function (o, k) { if (k !== i) o.classList.remove('on', 'in'); });
    box.classList.toggle('at-first', i === 0); box.classList.toggle('at-last', i === ones.length - 1);
    var g = bring(i); bring(i + 1); bring(i - 1); bring(i + 2);
    function enter() { if (now !== i) return; ones[i].classList.add('on'); if (!calm()) ones[i].classList.add('in'); }
    if (g.complete && g.naturalWidth) enter(); else if (g.decode) g.decode().then(enter, enter); else enter();
  }
  function look() {
    var a = Math.max(0, Math.round(top() - scrollY)), head = document.querySelector('.pp-head');
    box.style.setProperty('--above', a + 'px');   /* while the header shows, the first piece, its name and Next stay above the fold */
    box.style.setProperty('--lid', (head && !head.classList.contains('is-away') ? head.offsetHeight : 0) + 'px');
    show(Math.max(0, Math.min(ones.length - 1, Math.floor((scrollY - top()) / step() + .5))));
  }
  function go(i) { scrollTo({ top: top() + i * step(), behavior: calm() ? 'auto' : 'smooth' }); }
  var want = null, clear;
  function move(d) { var from = want === null ? now : want, to = Math.max(0, Math.min(ones.length - 1, from + d)); want = to; clearTimeout(clear); clear = setTimeout(function () { want = null; }, 700); go(to); }
  next.addEventListener('click', function () { move(1); });
  addEventListener('keydown', function (e) {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
    var t = e.target; if (t && t.closest && t.closest('a, input, textarea, select, [contenteditable], .find, .pp-head')) return;
    var r = box.getBoundingClientRect(); if (r.top > innerHeight * .6 || r.bottom < innerHeight * .9) return;
    var back = e.key === 'ArrowLeft' || e.key === 'PageUp' || (e.key === ' ' && e.shiftKey), on = e.key === 'ArrowRight' || e.key === 'PageDown' || (e.key === ' ' && !e.shiftKey);
    if (e.key === ' ' && t && t.closest && t.closest('button')) return;
    if (back && now > 0) { e.preventDefault(); move(-1); } else if (on && now < ones.length - 1) { e.preventDefault(); move(1); }
  });
  var due = false;
  addEventListener('scroll', function () { if (!due) { due = true; requestAnimationFrame(function () { due = false; look(); }); } }, { passive: true });
  var hd = document.querySelector('.pp-head'); if (hd && window.MutationObserver) new MutationObserver(look).observe(hd, { attributes: true, attributeFilter: ['class'] });
  addEventListener('resize', function () { size(); look(); });
  size(); look();
  addEventListener('load', function () { size(); look(); });
})();
