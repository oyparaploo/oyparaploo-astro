(function() {
  // Dark and Light, November 20, 2026: the page's ground. A writing's page carries its own (data-ground, written
  // on the page); every other page takes its section's: Marks Blue, Placings Green, Collage and Loves Purple,
  // the rest Brown, the house ground. chrome.css holds the four colours.
  (function () {
    var h = document.documentElement;
    if (h.getAttribute('data-ground')) return;
    var p = location.pathname;
    h.setAttribute('data-ground', /^\/(marks|sumi)(\/|\.html|$)|^\/words\/hand-writings(\/|\.html|$)/.test(p) ? 'a' : /^\/physical(\/|\.html|$)/.test(p) ? 'c' : /^\/(digital|loves)(\/|\.html|$)|^\/about\/(a-family|bomayka-identity|brrd-roots)\//.test(p) ? 'b' : 'd');
  })();
  // The eighteenth cleanup, item 48 (Reach, October 29, 2026): Light and Dark only. Until one is pressed the page
  // follows the visitor's own screen (no data-theme), and the button that matches what shows is marked; an old saved
  // "auto" counts as nothing pressed. Kept in BUILD\TEMPLATES\literal since then, so the build copies it.
  var saved = null;
  try {
    var v = localStorage.getItem('theme');
    if (v === 'dark' || v === 'light') saved = v;
  } catch (e) {}
  if (saved) document.documentElement.setAttribute('data-theme', saved);

  var screenDark = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function currentChoice() {
    return saved || (screenDark && screenDark.matches ? 'dark' : 'light');
  }

  function markActive(choice) {
    var buttons = document.querySelectorAll('.theme-choice');
    for (var i = 0; i < buttons.length; i++) {
      var btn = buttons[i];
      if (btn.getAttribute('data-theme-choice') === choice) {
        btn.setAttribute('data-active', 'true');
      } else {
        btn.removeAttribute('data-active');
      }
    }
  }

  function applyChoice(choice) {
    if (choice !== 'light' && choice !== 'dark') return;
    saved = choice;
    document.documentElement.setAttribute('data-theme', saved);
    try { localStorage.setItem('theme', choice); } catch (e) {}
    markActive(choice);
  }

  function writeDate() {
    var days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    var months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    var d = new Date();
    var full = days[d.getDay()] + ', ' + months[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear();
    // Site review, finding 9 (Reach, November 12, 2026): the short date, shown at 700 pixels wide and narrower,
    // drops the year ("Nov 12"), so the strip stays on one line on phones. The full date above 700 is unchanged.
    var short = months[d.getMonth()].slice(0, 3) + ' ' + d.getDate();
    var fullEls = document.querySelectorAll('.theme-date-full');
    var shortEls = document.querySelectorAll('.theme-date-short');
    for (var i = 0; i < fullEls.length; i++) fullEls[i].textContent = full;
    for (var j = 0; j < shortEls.length; j++) shortEls[j].textContent = short;
  }

  function init() {
    writeDate();
    markActive(currentChoice());
    if (screenDark) {
      var follow = function() { if (!saved) markActive(currentChoice()); };
      if (screenDark.addEventListener) screenDark.addEventListener('change', follow);
      else if (screenDark.addListener) screenDark.addListener(follow);
    }
    var buttons = document.querySelectorAll('.theme-choice');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('click', function() {
        applyChoice(this.getAttribute('data-theme-choice'));
      });
    }
  }

  function initHeaderReturn() {
    var header = document.querySelector('header.site-header');
    if (!header) return;

    var spacer = document.createElement('div');
    spacer.className = 'site-header-spacer';
    header.parentNode.insertBefore(spacer, header.nextSibling);

    var lastY = window.pageYOffset || document.documentElement.scrollTop;
    var pinned = false;
    var ticking = false;

    function setPinned(on) {
      if (on === pinned) return;
      pinned = on;
      if (on) {
        spacer.style.height = header.offsetHeight + 'px';
        header.classList.add('is-pinned');
      } else {
        header.classList.remove('is-pinned', 'is-hidden');
        spacer.style.height = '0px';
      }
    }

    function update() {
      ticking = false;
      var y = window.pageYOffset || document.documentElement.scrollTop;
      var headerHeight = header.offsetHeight;
      var delta = y - lastY;

      if (y <= headerHeight) {
        setPinned(false);
      } else if (delta <= -10) {
        setPinned(true);
        header.classList.remove('is-hidden');
      } else if (delta > 0 && pinned) {
        header.classList.add('is-hidden');
      }

      lastY = y;
    }

    window.addEventListener('scroll', function() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
    document.addEventListener('DOMContentLoaded', initHeaderReturn);
  } else {
    init();
    initHeaderReturn();
  }
})();
