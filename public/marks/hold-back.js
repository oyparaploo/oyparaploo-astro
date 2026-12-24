/* Marks galleries: a drawing below the first screen has no picture address until it is near (picture weight,
   December 24, 2026). Its <img> carries data-src and data-srcset; this gives them back. "Near" is three quarters of
   a screen height past the visible area. A browser without scripts shows the <noscript> copy instead.
   The slideshow (marks.js) reads data-srcset, so any drawing opens whether it has been reached or not. */
(function () {
  var NEAR = 0.75;
  var held = Array.prototype.slice.call(document.querySelectorAll('.wall img[data-src]'));
  function give(im) {
    if (!im.hasAttribute('data-src')) return;
    im.srcset = im.getAttribute('data-srcset');
    im.src = im.getAttribute('data-src');
    im.removeAttribute('data-srcset');
    im.removeAttribute('data-src');
  }
  if (!('IntersectionObserver' in window)) { held.forEach(give); return; }
  var io = null, high = 0;
  function watch() {
    if (window.innerHeight <= high) return;          /* a taller window looks further; a shorter one loses nothing */
    high = window.innerHeight;
    if (io) io.disconnect();
    io = new IntersectionObserver(function (seen) {
      seen.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); give(e.target); } });
    }, { rootMargin: '0px 0px ' + Math.round(high * NEAR) + 'px 0px' });
    held.forEach(function (im) { if (im.hasAttribute('data-src')) io.observe(im); });
  }
  watch();
  window.addEventListener('resize', watch);
  window.addEventListener('beforeprint', function () { held.forEach(give); });
})();
