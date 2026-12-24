/* A picture below the first screen has no picture address until it is near (picture weight, December 24, 2026).
   Its <img> carries data-src and data-srcset; this gives them back. A browser without scripts shows the <noscript>
   copy instead. First made for the Marks drawings; the same evening it took the other heavy pages too.
   - Marks drawings (no numbers on the script's tag): "near" is three quarters of a screen below the visible area.
   - Other pages say it on the tag: data-near="1" is one screen above or below, from the visitor's first scroll, touch
     or key; data-arrive is the smaller share of a screen looked at below the first one before that.
   - A picture with data-hold="asked" is never watched; its page's own script asks for it with window.paraplooGive.
   The slideshows read data-srcset or data-src, so any picture opens whether it has been reached or not. */
(function () {
  var me = document.currentScript;
  function said(name) { var v = me ? parseFloat(me.getAttribute(name)) : NaN; return isNaN(v) ? null : v; }
  var near = said('data-near'), arrive = said('data-arrive');
  var both = near !== null, share = both ? (arrive !== null ? arrive : near) : 0.75;
  var held = Array.prototype.slice.call(document.querySelectorAll('img[data-src]:not([data-hold="asked"])'));
  function give(im) {
    if (!im.hasAttribute('data-src')) return;
    if (im.hasAttribute('data-srcset')) im.srcset = im.getAttribute('data-srcset');
    im.src = im.getAttribute('data-src');
    im.removeAttribute('data-srcset');
    im.removeAttribute('data-src');
  }
  window.paraplooGive = give;
  window.addEventListener('beforeprint', function () { held.forEach(give); });
  if (!('IntersectionObserver' in window)) { held.forEach(give); return; }
  var io = null, high = 0;
  function tall() {                                  /* a phone can report too tall a window while the page is arriving */
    var c = document.documentElement.clientHeight;
    return both && c ? Math.min(window.innerHeight, c) : window.innerHeight;
  }
  function watch() {
    if (tall() <= high) return;                      /* a taller window looks further; a shorter one loses nothing */
    high = tall();
    if (io) io.disconnect();
    var far = Math.round(high * share) + 'px';
    io = new IntersectionObserver(function (seen) {
      seen.forEach(function (e) { if (e.isIntersecting && (share > 0 || e.intersectionRect.height > 0)) { io.unobserve(e.target); give(e.target); } });
    }, { rootMargin: (both ? far : '0px') + ' 0px ' + far + ' 0px' });
    held.forEach(function (im) { if (im.hasAttribute('data-src')) io.observe(im); });
  }
  watch();
  window.addEventListener('resize', watch);
  if (both && share !== near) {
    var begins = ['scroll', 'wheel', 'touchstart', 'keydown'];
    var begin = function (e) {
      if (e.type === 'scroll' && !window.pageYOffset) return;   /* the page's own arrival, not the visitor */
      begins.forEach(function (n) { window.removeEventListener(n, begin); });
      share = near; high = 0; watch();
    };
    begins.forEach(function (n) { window.addEventListener(n, begin, { passive: true }); });
  }
})();
