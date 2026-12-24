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
  var cur = document.getElementById('cat-' + numA.textContent.trim().replace(/^No\. /, '')) || tiles[0];

  /* Every gallery, not only Placings (picture weight, December 24, 2026): the thirty-picture warm-up below is off. */
  var onDemand = true;
  function beside(tile) {
    var i = tiles.indexOf(tile);
    [1, tiles.length - 1].forEach(function (d) { var im = new Image(); address(im, tiles[(i + d) % tiles.length]); });
  }
  /* A small picture held back until it is near (marks/hold-back.js) keeps its address in data-src. */
  function full(tile) { var im = tile.querySelector('img'); return (im.getAttribute('data-src') || im.getAttribute('src')).replace(/-600\.webp$/, '.webp'); }
  /* Where the page offers the smaller copies, the large picture takes the one that fits its place. */
  function address(im, tile) {
    var small = tile.querySelector('img'), set = small.getAttribute('data-srcset') || small.getAttribute('srcset');
    if (set) { im.sizes = '(min-width: 1024px) 50vw, 100vw'; im.srcset = set; }
    im.setAttribute('src', full(tile));
  }
  function num(tile) { return (tile.id || '').replace(/^cat-/, ''); }

  function show(tile) {
    if (!wide.matches || tile === cur) return;
    cur = tile;
    var href = tile.getAttribute('href');
    link.setAttribute('href', href);
    numA.setAttribute('href', href);
    numA.textContent = (/^\d{5}$/.test(String(num(tile))) ? 'No. ' + num(tile) : num(tile));
    var src = full(tile);
    var alt = tile.querySelector('img').getAttribute('alt') || '';
    var swap = function () {
      if (cur !== tile) return;
      back.setAttribute('alt', alt); back.removeAttribute('aria-hidden'); back.classList.add('is-in');
      front.classList.remove('is-in'); front.setAttribute('aria-hidden', 'true'); front.setAttribute('alt', '');
      var t = front; front = back; back = t;
      sync();
      if (onDemand) beside(tile);
    };
    if (back.getAttribute('src') === src && back.complete && back.naturalWidth) { swap(); return; }
    back.onload = function () { back.onload = null; swap(); };
    address(back, tile);
    if (back.complete && back.naturalWidth) { back.onload = null; swap(); }
  }

  /* The slideshow. The gallery voice (SITE-ORDER\GALLERY-VOICE-BUILD, December 4, 2026): where the button names a reading,
     the same press starts the Elder reading the words under the gallery; a small speaker beside the word says so. Stop
     stops both; pointing at a small picture stops only the pictures, and she reads on. Nothing loads until the press. */
  var timer = null;
  var src = btn.getAttribute('data-reading');
  var voice = src ? new Audio() : null;
  var SPEAKER = '<svg class="sp-voice-mark" viewBox="0 0 16 14" aria-hidden="true" focusable="false"><path d="M0 4.5h3.5L8 1v12L3.5 9.5H0z"/><path d="M10.5 4.2a3.5 3.5 0 0 1 0 5.6M12.6 2.2a6.3 6.3 0 0 1 0 9.6" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>';
  function label(word) {
    if (voice && word === 'Slideshow') {
      btn.innerHTML = '<span class="sp-show-word">Slideshow</span>' + SPEAKER;
      btn.setAttribute('aria-label', 'Slideshow, with the words read aloud by Paraploo');
    } else {
      btn.textContent = word;
      if (voice) btn.setAttribute('aria-label', word === 'Stop' ? 'Stop the slideshow and the reading' : word);
    }
  }
  function speaking() { return voice && !voice.paused && !voice.ended; }
  function idle() { if (!timer && !speaking()) label('Slideshow'); }
  function stop() { if (timer) { clearInterval(timer); timer = null; } idle(); }
  function stopAll() {
    if (timer) { clearInterval(timer); timer = null; }
    if (voice) { voice.pause(); try { voice.currentTime = 0; } catch (e) {} }
    label('Slideshow');
  }
  function next() { show(tiles[(tiles.indexOf(cur) + 1) % tiles.length]); }
  if (voice) { voice.preload = 'none'; voice.addEventListener('ended', idle); }
  label('Slideshow');
  btn.removeAttribute('hidden');
  btn.addEventListener('click', function () {
    if (timer || speaking()) { stopAll(); return; }
    label('Stop'); next(); timer = setInterval(next, 4000);
    if (voice) {
      if (!voice.getAttribute('src')) voice.setAttribute('src', src);
      try { voice.currentTime = 0; } catch (e) {}
      var p = voice.play(); if (p && p.catch) p.catch(function () { idle(); });
    }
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

  /* The first thirty large pictures, fetched quietly once the page has arrived, so pointing changes at once.
     Not on Placings (picture weight, December 24, 2026): there only the picture shown and the one on each side of it. */
  var warm = function () {
    if (!wide.matches || onDemand) return;
    tiles.slice(0, 30).forEach(function (t, i) { setTimeout(function () { var im = new Image(); im.src = full(t); }, i * 60); });
  };
  if (document.readyState === 'complete') setTimeout(warm, 300); else window.addEventListener('load', function () { setTimeout(warm, 300); });
})();
