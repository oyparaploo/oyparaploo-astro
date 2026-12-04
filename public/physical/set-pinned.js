/* The pinned picture on every gallery page outside Marks (SITE-ORDER\GALLERY-PINNED-BUILD, December 4, 2026; first on
   Placings as SET-PINNED-WHOLE-2026-11-13; the whole page ruled by Reach December 4, 2026 as it stands in
   HTML DOCS\PREVIEWS\GALLERY-PINNED-GRAY-WHOLE-2026-12-04).
   - Pointing at a small picture, or reaching it with the keyboard, shows it large in the left half, with its
     catalogue number; the large one changes with a quarter-second fade (none with Still on or less motion: set-pinned.css).
   - Pressing a small picture opens its page, as today. Pressing the large one opens the page of the one showing.
   - On arrival the large picture is the gallery's arrival picture (the page says which). Narrow screens: nothing here runs.
   - Slideshow: the button under the large picture wakes here. Press, and the large picture moves to the next every
     4 seconds; the button reads "Stop". Pointing at a small picture yourself stops it.
   - Without the script the page still works: the large picture shows the arrival, every small one is a link, and
     the Slideshow button stays hidden. */
(function () {
  var root = document.querySelector('.sp');
  if (!root) return;
  var wide = window.matchMedia ? window.matchMedia('(min-width: 1024px)') : { matches: true };
  var link = root.querySelector('.sp-link');
  var pic = root.querySelector('.sp-pic');
  var bar = root.querySelector('.sp-bar');
  var btn = root.querySelector('.sp-show');
  var numA = root.querySelector('.sp-num a');
  var imgs = [].slice.call(root.querySelectorAll('.sp-img'));
  var tiles = [].slice.call(root.querySelectorAll('.gi-tile'));
  if (!link || !pic || !bar || !btn || !numA || imgs.length !== 2 || !tiles.length) return;

  var front = imgs[0].classList.contains('is-in') ? imgs[0] : imgs[1];
  var back = front === imgs[0] ? imgs[1] : imgs[0];
  var cur = document.getElementById('cat-' + numA.textContent.trim()) || tiles[0];

  function full(tile) { return tile.querySelector('img').getAttribute('src').replace(/-600\.webp$/, '.webp'); }
  function num(tile) { return (tile.id || '').replace(/^cat-/, ''); }

  function show(tile) {
    if (!wide.matches || tile === cur) return;
    cur = tile;
    var href = tile.getAttribute('href');
    link.setAttribute('href', href);
    numA.setAttribute('href', href);
    numA.textContent = num(tile);
    var src = full(tile);
    var alt = tile.querySelector('img').getAttribute('alt') || '';
    var swap = function () {
      if (cur !== tile) return;
      back.setAttribute('alt', alt); back.removeAttribute('aria-hidden'); back.classList.add('is-in');
      front.classList.remove('is-in'); front.setAttribute('aria-hidden', 'true'); front.setAttribute('alt', '');
      var t = front; front = back; back = t;
      sync();
    };
    if (back.getAttribute('src') === src && back.complete && back.naturalWidth) { swap(); return; }
    back.onload = function () { back.onload = null; swap(); };
    back.setAttribute('src', src);
    if (back.complete && back.naturalWidth) { back.onload = null; swap(); }
  }

  /* The slideshow. */
  var timer = null;
  function stop() { if (timer) { clearInterval(timer); timer = null; btn.textContent = 'Slideshow'; } }
  function next() { show(tiles[(tiles.indexOf(cur) + 1) % tiles.length]); }
  btn.removeAttribute('hidden');
  btn.addEventListener('click', function () {
    if (timer) { stop(); return; }
    btn.textContent = 'Stop'; next(); timer = setInterval(next, 4000);
  });

  var touch = false;
  tiles.forEach(function (tile) {
    tile.addEventListener('pointerdown', function (e) { touch = e.pointerType === 'touch'; });
    tile.addEventListener('mouseenter', function () { if (!touch) { stop(); show(tile); } });
    tile.addEventListener('focus', function () { stop(); show(tile); });
  });

  /* The line under the large picture is as wide as the picture showing. */
  function sync() {
    var img = root.querySelector('.sp-img.is-in');
    if (img && img.offsetWidth) bar.style.width = img.offsetWidth + 'px';
  }
  imgs.forEach(function (im) { im.addEventListener('load', function () { setTimeout(sync, 0); }); });
  window.addEventListener('resize', sync); window.addEventListener('load', sync); sync();

  /* The first thirty large pictures, fetched quietly once the page has arrived, so pointing changes at once. */
  var warm = function () {
    if (!wide.matches) return;
    tiles.slice(0, 30).forEach(function (t, i) { setTimeout(function () { var im = new Image(); im.src = full(t); }, i * 60); });
  };
  if (document.readyState === 'complete') setTimeout(warm, 300); else window.addEventListener('load', function () { setTimeout(warm, 300); });
})();
