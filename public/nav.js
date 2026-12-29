/* ==========================================================================
   THE NEW NAVIGATION: the shared chrome's script (the one whole-site build of the new navigation, part one, November 30, 2026).
   Ported from HTML DOCS\PREVIEWS\EVERY-ROOM-WHOLE-2026-11-28\made-with\nav.js. Puts the four header panels and Find in place,
   then: the one line under the header when a word is pointed at; the header sliding away going down and back coming up; Find;
   Light, Dark and Still in the footer and in Find; the Still notice; the panels, opened by a click.
   Written by SITE-ORDER\NAVIGATION-BUILD\nav_chrome.py at every build, with the names read from the build's own sources.
   ========================================================================== */
(function () {
  var h = document.documentElement;
  /* After Dark ... opens from 9 in the evening to 5 in the morning, on the visitor's own clock (NIGHT-DOOR-BUILD, October 30, 2026) */
  if (!h.hasAttribute('data-night')) { var hour = new Date().getHours(); h.setAttribute('data-night', (hour >= 21 || hour < 5) ? 'open' : 'shut'); }
  var D = {"panels": {"read": "<p class=\"pn-top\"><a class=\"pn-word\" href=\"/writings\">Read&nbsp;<span class=\"pp-arr\" aria-hidden=\"true\">&rarr;</span></a><span class=\"pn-line\">Stories, poems, plays, essays and letters, with the funny lines first.</span></p><div class=\"pn-lead\"><a class=\"pn-door\" href=\"/laughs\"><span class=\"pn-name\">Laughs, smiles, and double takes</span></a></div><div class=\"pn-groups\"><section class=\"pn-group\"><h3 class=\"pn-label\">Where to begin</h3><ul class=\"pn-names\" aria-label=\"Where to begin\"><li><a href=\"/writings/start-here\">Start here</a></li><li><a href=\"/writings/newest\">Newest</a></li><li><a href=\"/writings/can-we-do-something-about-that\">Can We Do Something About That?</a></li><li><a href=\"/writings/for-a-hard-week\">For a hard week</a></li><li><a href=\"/writings/five-minutes-or-less\">Five minutes or less</a></li><li><a href=\"/writings/read-it-out-loud\">Read it out loud</a></li></ul></section><section class=\"pn-group\"><h3 class=\"pn-label\">Types</h3><ul class=\"pn-names\" aria-label=\"Types\"><li><a href=\"/writings/stories\">Stories</a></li><li><a href=\"/writings/plays-and-scripts\">Plays and Scripts</a></li><li><a href=\"/writings/essays\">Essays</a></li><li><a href=\"/writings/poems\">Poems</a></li><li><a href=\"/writings/prayers\">Prayers</a></li><li><a href=\"/writings/letters-and-texts\">Letters and Texts</a></li><li><a href=\"/writings/conversations\">Conversations</a></li><li><a href=\"/writings/short-pieces\">Short Pieces</a></li></ul></section></div><div class=\"pn-foot\"><h3 class=\"pn-label\">Or find a writing another way</h3><ul class=\"pn-names\" aria-label=\"Or find a writing another way\"><li><a href=\"/writings/by-subject\">By subject</a></li><li><a href=\"/writings/by-year\">By year</a></li><li><a href=\"/writings/every-writing\">Every writing</a></li></ul></div>", "look": "<p class=\"pn-top\"><a class=\"pn-word\" href=\"/look\">Look&nbsp;<span class=\"pp-arr\" aria-hidden=\"true\">&rarr;</span></a><span class=\"pn-line\">Pen drawings, found things placed and photographed, collage, photographs and films.</span></p><ul class=\"pn-cols pn-cols-5\"><li class=\"pn-col\"><a class=\"pn-door\" href=\"/marks\"><span class=\"pn-name\">Drawings</span></a><ul class=\"pn-names\" aria-label=\"Inside Drawings\"><li><a href=\"/marks/most-recent/\">Most Recent →</a></li><li><a href=\"/marks/many-variations\">Many Variations →</a></li><li><a href=\"/marks/lines\">Lines →</a></li></ul><a class=\"pn-all\" href=\"/marks/every-title\">All the <span class=\"lob-last\">drawings&nbsp;<span class=\"pp-arr\" aria-hidden=\"true\">&rarr;</span></span></a></li><li class=\"pn-col\"><a class=\"pn-door\" href=\"/physical\"><span class=\"pn-name\">Found things, placed</span></a><ul class=\"pn-names\" aria-label=\"Inside Found things, placed\"><li><a href=\"/physical/unreal-cowboy-hat/\">Unreal Cowboy Hat</a></li><li><a href=\"/physical/soiled-linoleum-cords/\">Soiled Linoleum Cords</a></li><li><a href=\"/physical/orange-fur-project/\">Orange Fur Project</a></li></ul><a class=\"pn-all\" href=\"/physical/all-sets\">All the <span class=\"lob-last\">sets&nbsp;<span class=\"pp-arr\" aria-hidden=\"true\">&rarr;</span></span></a></li><li class=\"pn-col\"><a class=\"pn-door\" href=\"/digital\"><span class=\"pn-name\">Collage</span></a><ul class=\"pn-names\" aria-label=\"Inside Collage\"><li><a href=\"/digital/just-the-colors-and-details\">Just the Colors and Details</a></li><li><a href=\"/digital/mint-plaje-symmet\">Mint Plaje Symmet</a></li><li><a href=\"/digital/say-zone-doanna-heato\">Say Zone Doanna Heato</a></li></ul><a class=\"pn-all\" href=\"/digital/all-galleries\">All the <span class=\"lob-last\">galleries&nbsp;<span class=\"pp-arr\" aria-hidden=\"true\">&rarr;</span></span></a></li><li class=\"pn-col\"><a class=\"pn-door\" href=\"/digital/photo-realism/\"><span class=\"pn-name\">Photographs</span></a><ul class=\"pn-names\" aria-label=\"Inside Photographs\"><li><a href=\"/digital/photo-realism/amen-jerez/\">Amen Jerez</a></li><li><a href=\"/digital/photo-realism/artist-and-poet/\">Artist and Poet</a></li><li><a href=\"/digital/photo-realism/deep-orange-place/\">Deep Orange Place</a></li></ul><a class=\"pn-all\" href=\"/digital/photo-realism/\">All the <span class=\"lob-last\">galleries&nbsp;<span class=\"pp-arr\" aria-hidden=\"true\">&rarr;</span></span></a></li><li class=\"pn-col\"><a class=\"pn-door\" href=\"/video/\"><span class=\"pn-name\">Films</span></a><ul class=\"pn-names\" aria-label=\"Inside Films\"><li><a href=\"/video/the-yard/\">The Yard</a></li><li><a href=\"/video/blue-gray-and-freezing/\">Blue Gray &amp; Freezing</a></li><li><a href=\"/video/missing-pool-plants/\">Missing Pool Plants</a></li></ul><a class=\"pn-all\" href=\"/video/\">All the <span class=\"lob-last\">films&nbsp;<span class=\"pp-arr\" aria-hidden=\"true\">&rarr;</span></span></a></li></ul>", "listen": "<p class=\"pn-top\"><a class=\"pn-word\" href=\"/listen\">Listen&nbsp;<span class=\"pp-arr\" aria-hidden=\"true\">&rarr;</span></a><span class=\"pn-line\">Favorite songs, experimental sound, and writings to read out loud.</span></p><ul class=\"pn-cols pn-cols-3\"><li class=\"pn-col\"><a class=\"pn-door\" href=\"/musicology\"><span class=\"pn-name\">Favorite Songs</span></a><ul class=\"pn-names\" aria-label=\"Inside Favorite Songs\"><li><a href=\"/musicology/le-premier-bonheur-du-jour\">Le premier bonheur du jour <span class=\"pn-by\">&middot; Françoiz Breut</span></a></li><li><a href=\"/musicology/yemaya\">yemaya <span class=\"pn-by\">&middot; Mélissa Laveaux</span></a></li><li><a href=\"/musicology/chec-et-mat\">échec et mat <span class=\"pn-by\">&middot; miki</span></a></li></ul><a class=\"pn-all\" href=\"/musicology\">All the <span class=\"lob-last\">songs&nbsp;<span class=\"pp-arr\" aria-hidden=\"true\">&rarr;</span></span></a></li><li class=\"pn-col\"><a class=\"pn-door\" href=\"/sound/\"><span class=\"pn-name\">Sound</span></a><ul class=\"pn-names\" aria-label=\"Inside Sound\"><li><a href=\"/sound/ear-reverence/\">Ear Reverence</a></li><li><a href=\"/sound/colorful-intersections/\">Colorful Intersections</a></li></ul><a class=\"pn-all\" href=\"/sound/\">Both <span class=\"lob-last\">works&nbsp;<span class=\"pp-arr\" aria-hidden=\"true\">&rarr;</span></span></a></li><li class=\"pn-col\"><a class=\"pn-door\" href=\"/writings/read-it-out-loud\"><span class=\"pn-name\">Read it out loud</span></a><ul class=\"pn-names\" aria-label=\"Inside Read it out loud\"><li><a href=\"/words/2026-methodology/floating-quarry/\">Paraploo's Floating Quarry</a></li><li><a href=\"/words/2026-variety/the-para-of-it-all/\">The Para of It All</a></li><li><a href=\"/words/2026-variety/the-ploo-of-it-all/\">The Ploo of It All</a></li></ul><a class=\"pn-all\" href=\"/writings/read-it-out-loud\">All the <span class=\"lob-last\">writings&nbsp;<span class=\"pp-arr\" aria-hidden=\"true\">&rarr;</span></span></a></li></ul>", "tour": "<p class=\"pn-top\"><a class=\"pn-word\" href=\"/walks\">Tour&nbsp;<span class=\"pp-arr\" aria-hidden=\"true\">&rarr;</span></a><span class=\"pn-line\">Guided tours through the writings and the pictures. Each one says how long it takes.</span></p><ul class=\"pn-cols pn-cols-4 pn-tours\"><li class=\"pn-col\"><a class=\"pn-door\" href=\"/walks/running-jokes\"><span class=\"pn-name\">Running Jokes</span><span class=\"pn-size\">Start here · About 18 minutes</span></a></li><li class=\"pn-col\"><a class=\"pn-door\" href=\"/walks/the-senses\"><span class=\"pn-name\">The Senses</span><span class=\"pn-size\">About 13 minutes</span></a></li><li class=\"pn-col\"><a class=\"pn-door\" href=\"/walks/wonderful-garbage\"><span class=\"pn-name\">Wonderful Garbage</span><span class=\"pn-size\">About 17 minutes</span></a></li><li class=\"pn-col\"><a class=\"pn-door\" href=\"/walks/marks\"><span class=\"pn-name\">Marks</span><span class=\"pn-size\">About 14 minutes</span></a></li><li class=\"pn-col\"><a class=\"pn-door\" href=\"/walks/the-thing\"><span class=\"pn-name\">The Thing</span><span class=\"pn-size\">About 15 minutes</span></a></li><li class=\"pn-col\"><a class=\"pn-door\" href=\"/walks/decades-of-umbrellas\"><span class=\"pn-name\">Decades of Umbrellas</span><span class=\"pn-size\">About 14 minutes</span></a></li><li class=\"pn-col\"><a class=\"pn-door\" href=\"/walks/childhood-years\"><span class=\"pn-name\">Childhood Years</span><span class=\"pn-size\">About 18 minutes</span></a></li><li class=\"pn-col\"><a class=\"pn-door\" href=\"/walks/family\"><span class=\"pn-name\">Family</span><span class=\"pn-size\">About 17 minutes</span></a></li><li class=\"pn-col\"><a class=\"pn-door\" href=\"/walks/the-witnesses\"><span class=\"pn-name\">The Witnesses</span><span class=\"pn-size\">About 15 minutes</span></a></li><li class=\"pn-col\"><a class=\"pn-door\" href=\"/walks/outside-world-inside\"><span class=\"pn-name\">Outside World Inside</span><span class=\"pn-size\">About 17 minutes</span></a></li><li class=\"pn-col\"><a class=\"pn-door\" href=\"/walks/so-much-loss-and-news-of-healing\"><span class=\"pn-name\">So Much Loss and News of Healing</span><span class=\"pn-size\">About 23 minutes</span></a></li><li class=\"pn-col\"><a class=\"pn-door\" href=\"/walks/machine-that-doesnt-eat-ties\"><span class=\"pn-name\">Machine That Doesn't Eat Ties</span><span class=\"pn-size\">About 24 minutes</span></a></li></ul>"}, "words": {"read": "Read", "look": "Look", "listen": "Listen", "tour": "Tour"}, "find": "<div class=\"find\" id=\"find\" role=\"dialog\" aria-modal=\"true\" aria-label=\"Find\" tabindex=\"-1\"><div class=\"find-top\"><form class=\"find-search\" role=\"search\" action=\"/search\" method=\"get\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><circle cx=\"8.5\" cy=\"8.5\" r=\"6\"/><path d=\"M13.2 13.2 18 18\"/></svg><input type=\"search\" name=\"q\" placeholder=\"Search Paraploo\" aria-label=\"Search Paraploo\" autocomplete=\"off\"></form><button class=\"find-close\" type=\"button\">Close</button></div><ul class=\"find-list\"><li><a href=\"/shuffle\" data-c=\"1\"><span class=\"find-word\">Surprise me<i class=\"find-arrow\" aria-hidden=\"true\">&rarr;</i></span><span class=\"find-promise\">One thing at a time: a picture, a writing or a song.</span></a></li><li><a href=\"/explore\" data-c=\"2\"><span class=\"find-word\">Ask a plain question<i class=\"find-arrow\" aria-hidden=\"true\">&rarr;</i></span><span class=\"find-promise\">Plain questions, each answered by the work.</span></a></li><li><a href=\"/newest\" data-c=\"3\"><span class=\"find-word\">Newest<i class=\"find-arrow\" aria-hidden=\"true\">&rarr;</i></span><span class=\"find-promise\">What was added last, the newest first.</span></a></li><li><a href=\"/everything\" data-c=\"4\"><span class=\"find-word\">Everything on one page<i class=\"find-arrow\" aria-hidden=\"true\">&rarr;</i></span><span class=\"find-promise\">About a hundred pictures and writings on one slow wall.</span></a></li><li><a href=\"/wander/\" data-c=\"5\"><span class=\"find-word\">Wander<i class=\"find-arrow\" aria-hidden=\"true\">&rarr;</i></span><span class=\"find-promise\">Keep strolling, from one room into the next.</span></a></li><li><a href=\"/kept\" data-c=\"6\"><span class=\"find-word\">What I kept<i class=\"find-arrow\" aria-hidden=\"true\">&rarr;</i></span><span class=\"find-promise\">Whatever you marked Keep for later, on this device.</span></a></li></ul><div class=\"find-foot\"><span class=\"pp-modes\" role=\"group\" aria-label=\"How the pages look\"><button type=\"button\" class=\"theme-choice\" data-theme-choice=\"light\" aria-pressed=\"false\" data-pp-find>Light</button><button type=\"button\" class=\"theme-choice\" data-theme-choice=\"dark\" aria-pressed=\"false\" data-pp-find>Dark</button><i aria-hidden=\"true\"></i><button type=\"button\" class=\"still-choice\" aria-pressed=\"false\">No motion</button></span></div></div>", "stillOn": "<strong>No motion is on.</strong> Nothing on the site moves now, on any page. Press No motion again to bring the motion back.", "stillOff": "<strong>No motion is off.</strong> The motion is back."};
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }

  function start() {
    var head = $('#pp-head');
    if (!head || head.getAttribute('data-ready')) return;
    head.setAttribute('data-ready', '1');
    var line = $('#pp-line', head);

    /* ---- the panels and Find, put in place ---- */
    $$('.pp-words a[data-panel]', head).forEach(function (a) {
      var k = a.getAttribute('data-panel');
      if (!D.panels[k]) return;
      a.parentNode.insertAdjacentHTML('beforeend', '<div class="pp-panel" id="pp-panel-' + k + '" data-panel-for="' + k + '" role="group" aria-label="What is in ' + D.words[k] + '" inert><div class="pn-in">' + D.panels[k] + '</div></div>');
    });
    document.body.insertAdjacentHTML('beforeend', D.find + '<p class="pp-note" id="pp-note" role="status" aria-live="polite"></p>');
    var find = $('#find'), note = $('#pp-note');

    /* ---- the one line under the header ---- */
    function lineOn(el) { line.textContent = el.getAttribute('data-line'); line.classList.add('is-on'); }
    function lineOff() { line.classList.remove('is-on'); }
    $$('[data-line]', head).forEach(function (el) {
      el.addEventListener('mouseenter', function () { lineOn(el); });
      el.addEventListener('mouseleave', lineOff);
      el.addEventListener('focus', function () { try { if (el.matches(':focus-visible')) lineOn(el); } catch (e) {} });
      el.addEventListener('blur', lineOff);
    });

    /* ---- the header slides away going down and back in coming up. It carries the old header's two state words too
       (is-pinned always; is-hidden while it is away), so a page's own pinned row sits just under it. ---- */
    head.classList.add('is-pinned');
    var lastY = window.scrollY || 0;
    window.addEventListener('scroll', function () {
      var y = window.scrollY || 0;
      if (y > lastY + 4 && y > 140) { head.classList.add('is-away', 'is-hidden'); lineOff(); }
      else if (y < lastY - 4 || y <= 140) { head.classList.remove('is-away', 'is-hidden'); }
      lastY = y;
    }, { passive: true });

    /* ---- Find ---- */
    var lastFocus = null;
    function openFind() {
      lastFocus = document.activeElement; lineOff();
      find.classList.add('is-open'); h.classList.add('find-locked'); find.scrollTop = 0; find.focus();
      var box = $('.find-search input', find);   /* the seven fixes, item 6 (December 28, 2026): the cursor in the box, on a mouse or trackpad; a touch screen keeps its keyboard down until the box is tapped */
      if (box && matchMedia('(hover: hover) and (pointer: fine)').matches) box.focus({ preventScroll: true });
    }
    function closeFind() {
      if (!find.classList.contains('is-open')) return;
      find.classList.remove('is-open'); h.classList.remove('find-locked'); find.style.removeProperty('--pp-find-now');
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
    document.addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('[data-find-open]') : null;
      if (b) { e.preventDefault(); openFind(); }
    });
    $('.find-close', find).addEventListener('click', closeFind);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeFind();
      if (e.key === 'Tab' && find.classList.contains('is-open')) {          /* the keyboard stays inside the panel while it is open */
        var f = $$('a[href], button, input', find).filter(function (x) { return x.offsetParent !== null; });
        if (!f.length) return;
        if (e.shiftKey && (document.activeElement === f[0] || document.activeElement === find)) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });
    $$('.find-list a', find).forEach(function (a) {
      function on() { find.style.setProperty('--pp-find-now', 'var(--pp-find-' + a.getAttribute('data-c') + ')'); }
      function off() { find.style.removeProperty('--pp-find-now'); }
      a.addEventListener('mouseenter', on); a.addEventListener('focus', on);
      a.addEventListener('mouseleave', off); a.addEventListener('blur', off);
      a.addEventListener('touchstart', on, { passive: true });
    });
    $('.find-search', find).addEventListener('submit', function (e) {   /* the Search page opens with the words already searched */
      var input = $('input', e.target);
      if (!input.value.replace(/\s+/g, '')) { e.preventDefault(); input.focus(); }
    });
    window.addEventListener('pageshow', function (e) { if (e.persisted) closeFind(); });

    /* ---- Light, Dark and Still, in the footer and in Find. theme.js keeps the choice ("theme") and still.js keeps Still; here
       every button says which is showing, and Find's own two buttons, put in place by this script, choose as theme.js does. ---- */
    var screenDark = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;
    function showing() { var t = h.getAttribute('data-theme'); return (t === 'light' || t === 'dark') ? t : (screenDark && screenDark.matches ? 'dark' : 'light'); }
    function marks() {
      var t = showing(), still = h.classList.contains('pp-still');
      $$('.pp-modes .theme-choice').forEach(function (b) {
        var on = b.getAttribute('data-theme-choice') === t;
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
        if (on) b.setAttribute('data-active', 'true'); else b.removeAttribute('data-active');
      });
      $$('.pp-modes .still-choice').forEach(function (b) { b.setAttribute('aria-pressed', still ? 'true' : 'false'); });
    }
    document.addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('.pp-modes .theme-choice') : null;
      if (!b) return;
      if (b.hasAttribute('data-pp-find')) {
        var c = b.getAttribute('data-theme-choice');
        if (c === 'light' || c === 'dark') { h.setAttribute('data-theme', c); try { localStorage.setItem('theme', c); } catch (err) {} }
      }
      setTimeout(marks, 0);
    });
    if (screenDark) { var follow = function () { setTimeout(marks, 0); }; if (screenDark.addEventListener) screenDark.addEventListener('change', follow); else if (screenDark.addListener) screenDark.addListener(follow); }

    /* the Still notice: still.js's own words, for five seconds, each time Still turns on or off */
    var wasStill = h.classList.contains('pp-still'), noteTimer = null;
    function hideNote() { note.classList.remove('is-on'); if (noteTimer) { clearTimeout(noteTimer); noteTimer = null; } }
    note.addEventListener('click', hideNote);
    if (window.MutationObserver) new MutationObserver(function () {
      marks();
      var still = h.classList.contains('pp-still');
      if (still === wasStill) return;
      wasStill = still;
      var topStrip = document.querySelector('.theme-strip');   // THE TOP STRIP COMES BACK: on screen, still.js shows the notice under it
      if (topStrip && topStrip.getBoundingClientRect().bottom > 0) return;
      note.innerHTML = still ? D.stillOn : D.stillOff;
      note.classList.add('is-on');
      if (noteTimer) clearTimeout(noteTimer);
      noteTimer = setTimeout(hideNote, 5000);
    }).observe(h, { attributes: true, attributeFilter: ['class', 'data-theme'] });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') hideNote(); });

    /* ---- HEADER-PANELS-WHOLE-2026-11-27: the panels under Read, Look, Listen and Tour, opened by a click ----
       Pointing at a word shows only its one plain line under the header; nothing drops down, however long the pointer rests.
       A click on the word opens its panel. The panel stays open until the word is clicked again, a click lands outside it,
       Escape is pressed, or a name in it is chosen; the pointer leaving it does not close it. A click outside lands on the
       veil, so it only closes the panel and opens nothing under it. A click on another word changes the panel. The large word
       at the panel's top opens the full page. Scrolling down takes the header away and the panel with it.
       The keyboard: Enter (or Space) on the word opens and closes its panel; Tab walks into the panel and out to the next word,
       which closes it; Escape closes it and goes back to the word.
       Where no panel can show (a touch screen, a finger, or a window under 900 pixels wide) the word stays a plain link to its page. */
    (function () {
      var words = $$('.pp-words a[data-panel]', head), now = null, lastPointer = '';
      if (!words.length) return;
      var veil = document.createElement('div'); veil.className = 'pp-veil'; veil.setAttribute('aria-hidden', 'true'); document.body.appendChild(veil);
      var roomy = window.matchMedia ? matchMedia('(min-width: 900px) and (hover: hover)') : null;
      function can() { return !!(roomy && roomy.matches); }
      function panel(k) { return $('#pp-panel-' + k); }
      function word(k) { return $('a[data-panel="' + k + '"]', head); }
      function mark() {
        words.forEach(function (a) {
          var k = a.getAttribute('data-panel');
          if (can() && panel(k)) { a.setAttribute('aria-expanded', now === k ? 'true' : 'false'); a.setAttribute('aria-controls', 'pp-panel-' + k); }
          else { a.removeAttribute('aria-expanded'); a.removeAttribute('aria-controls'); }
        });
      }
      function pointed() {
        if (head.querySelector(':focus-visible')) return;
        var el = head.querySelector('.pp-words a[data-line]:hover'); if (el) lineOn(el);
      }
      function shut() {
        if (!now) return;
        var p = panel(now); p.classList.remove('is-open'); p.inert = true;
        now = null; head.classList.remove('has-panel'); veil.classList.remove('is-on'); mark(); pointed();
      }
      function open(k) {
        if (!can() || !panel(k)) return;
        if (now && now !== k) shut();
        now = k;
        var p = panel(k); p.scrollTop = 0; p.inert = false; p.classList.add('is-open');
        veil.classList.add('is-on'); head.classList.add('has-panel'); mark();
      }
      function toggle(k) { if (now === k) shut(); else open(k); }
      document.addEventListener('pointerdown', function (e) { lastPointer = e.pointerType || ''; }, true);
      words.forEach(function (a) {
        var k = a.getAttribute('data-panel'), p = panel(k);
        if (!p) return;
        p.inert = true;
        a.addEventListener('click', function (e) {
          var byKey = e.detail === 0;
          if (!can() || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || (!byKey && lastPointer === 'touch')) { shut(); return; }
          e.preventDefault(); e.stopPropagation();
          toggle(k);
        });
        a.addEventListener('blur', function () { try { if (a.matches(':hover')) lineOn(a); } catch (err) {} });
        a.addEventListener('keydown', function (e) {
          if (e.key !== ' ' || !can()) return;
          e.preventDefault(); toggle(k);
        });
        p.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('a')) shut(); });
      });
      document.addEventListener('click', function (e) { if (now && !word(now).parentNode.contains(e.target)) shut(); });
      document.addEventListener('keydown', function (e) {
        if (e.key !== 'Escape' || !now) return;
        var a = word(now), inside = a.parentNode.contains(document.activeElement);
        shut(); if (inside) a.focus();
      });
      document.addEventListener('focusin', function (e) { if (now && !word(now).parentNode.contains(e.target)) shut(); });
      window.addEventListener('scroll', function () { if (now && head.classList.contains('is-away')) shut(); }, { passive: true });
      window.addEventListener('pageshow', function (e) { if (e.persisted) shut(); });
      function roomChanged() { if (now && !can()) shut(); mark(); }
      window.addEventListener('resize', roomChanged);
      if (roomy && roomy.addEventListener) roomy.addEventListener('change', roomChanged);
      mark();
    })();

    marks();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

/* Next remembers the list (the seven fixes, item 5, SITE-ORDER\SEVEN-FIXES-BUILD, December 28, 2026). A writing opened from a
   list of writings (Start here, Newest, a shelf, a subject page: any nav.rows or nav.gl-list) keeps that list for the visit; at
   the foot of a writing whose address is in the kept list, Previous and Next point to its neighbours in that list. A writing
   opened any other way keeps the year folder's Previous and Next, and the kept list is let go. */
(function () {
  var KEY = 'pp-list';
  function norm(u) {
    try {
      var p = new URL(u, location.href);
      if (p.origin !== location.origin) return '';
      return p.pathname.replace(/\/index\.html$/, '/').replace(/\.html$/, '').replace(/\/+$/, '');
    } catch (e) { return ''; }
  }
  function isWriting(p) { return /^\/words\/[^\/]+\/[^\/]+$/.test(p); }
  function nameOf(a) {
    var n = a.querySelector('.row-name, .gl-w-name');
    var s = (n || a).textContent || '';
    return s.replace(/\s+/g, ' ').replace(/\s*\u2192\s*$/, '').trim();
  }
  function keep(v) { try { if (v) sessionStorage.setItem(KEY, JSON.stringify(v)); else sessionStorage.removeItem(KEY); } catch (e) {} }
  function kept() { try { var v = sessionStorage.getItem(KEY); return v ? JSON.parse(v) : null; } catch (e) { return null; } }
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a || a.closest('.wp-seq-link')) return;           /* Previous and Next themselves carry the list on */
    var to = norm(a.href);
    if (!isWriting(to)) return;
    var list = a.closest('nav.rows, nav.gl-list');
    if (!list) { keep(null); return; }
    var items = [], seen = {};
    Array.prototype.forEach.call(list.querySelectorAll('a[href]'), function (x) {
      var p = norm(x.href);
      if (isWriting(p) && !seen[p]) { seen[p] = 1; items.push([p, nameOf(x)]); }
    });
    if (items.length > 1) keep({ from: norm(location.href), items: items }); else keep(null);
  }, true);
  function apply() {
    var next = document.querySelector('a.wp-seq-link.wp-next'), prev = document.querySelector('a.wp-seq-link.wp-prev');
    if (!next && !prev) return;
    var v = kept();
    if (!v || !v.items || !v.items.length) return;
    var here = norm(location.href), i = -1, k;
    for (k = 0; k < v.items.length; k++) if (v.items[k][0] === here) { i = k; break; }
    if (i < 0) return;
    function set(a, item) {
      if (!a || !item) return;
      a.setAttribute('href', item[0] + '/');
      var t = a.querySelector('.wp-seq-title');
      if (t && item[1]) t.textContent = item[1];
    }
    if (i + 1 < v.items.length) set(next, v.items[i + 1]);
    if (i > 0) set(prev, v.items[i - 1]);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply); else apply();
})();
