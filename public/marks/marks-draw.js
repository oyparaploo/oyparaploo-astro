/* The Marks drawing that can draw itself, as if someone were drawing it behind the glass (Reach, October 29, 2026:
   "It needs to look like somebody is behind the picture ... you see the action happening as the medium moves.
   Often how I will do these pen drawings is I will start at the middle and draw until I reach the outer edge."
   And: "usually it's one mark at a time. It's not multiple marks drawn at the same time.")

   The watch link (Reach, November 17, 2026, "yes to 6 minutes"; claude/MARKS-DRAW-LINK-RULED-2026-11-17.md;
   SITE-ORDER\NEXT-BUILD-2026-11-19):
   - On every visit the drawing shows already finished. It no longer draws itself on arrival.
   - One line under the drawing, in the type of the list on the left: "If you want to watch how the picture was
     drawn (six minutes or so)." Pressed, the drawing clears to white paper and draws itself from nothing.
   - While it draws, the line reads "Show it finished". Pressing that, or the drawing itself, finishes it at once,
     and the first line comes back. When the pen is done by itself, the first line comes back too.
   - With Still on, or a computer that asks for less motion, the line is hidden (marks-draw.css) and nothing moves;
     Still pressed while the pen draws finishes the drawing at once.
   - Phones behave the same as computers.

   How it moves:
   - One pen, one mark at a time. It begins at the centre of the drawing's burst (cx, cy in marks-draw-<number>.js)
     and works out to the edges: after each mark it lifts and goes to the nearest mark still to draw among the
     next ones outward, taking as long as a hand takes to travel there.
   - Each mark grows from its end nearest the centre at a pen's steady pace: its time follows its length. The pen
     gathers speed at the start of a mark, holds it, and slows at the end. No jitter, no chance: the same every time.
   - A quarter faster than the October 29 pen (PACE 0.75): the whole drawing takes about six minutes (5.8 by the
     drawing's own timings; it was 7.8). The pen rests while the drawing is out of view or the page is in a hidden
     tab, and goes on from where it stopped when the drawing is back in view. A change of window size finishes it.
   - The order is the computer's reading of the drawing, not a record of the order Reach's hand made it.

   The real drawing stays in the page as an ordinary picture. When the pen begins, a canvas of white paper fades in
   over it in three-tenths of a second; the drawing's own strokes are drawn as a growing mask, so the drawing shows
   through only where the pen has passed. When the pen is done, the canvas is taken away and the picture stands.

   No script, no canvas or no IntersectionObserver: the picture simply shows, finished, and there is no line. */
(function () {
  if (!('IntersectionObserver' in window)) return;

  var PACE = 0.75;    /* a quarter faster than October 29, 2026: about six minutes in all */
  var INK = 450;      /* the October 29 pen's steady speed, in the drawing's own pixels a second */
  var SETTLE = 0.12 * PACE;  /* seconds the pen takes to reach its speed at the start of a mark, and to stop at the end */
  var NEAR = 30;      /* after each mark the pen chooses the nearest of the next this-many marks outward */
  function markTime(len) { return (0.1 + len / INK) * PACE; }          /* seconds for a mark this long */
  function liftTime(far) { return (0.08 + far / 2000) * PACE; }        /* seconds to lift and travel this far */

  var WATCH = 'If you want to watch how the picture was drawn (six minutes or so).';
  var DONE_NOW = 'Show it finished';
  var calmQ = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* How far along its mark the pen is, `e` seconds in: it gathers speed, holds it steady, and slows to a stop. */
  function along(s, e) {
    var r = Math.min(SETTLE, s.dur / 2), v = s.len / (s.dur - r), a = v / r;
    if (e <= 0) return 0;
    if (e >= s.dur) return s.len;
    if (e < r) return 0.5 * a * e * e;
    if (e < s.dur - r) return 0.5 * v * r + v * (e - r);
    var f = s.dur - e;
    return s.len - 0.5 * a * f * f;
  }

  /* Gives every mark its start: one pen, from the centre outward, each time to the nearest of the next marks. */
  function schedule(order) {
    var left = order.slice(), out = [], t = 0, x = 0, y = 0, first = true;
    while (left.length) {
      var pick = 0;
      if (!first) {
        var bestD = Infinity, K = Math.min(left.length, NEAR);
        for (var k = 0; k < K; k++) {
          var d = Math.hypot(left[k].p[0] - x, left[k].p[1] - y);
          if (d < bestD) { bestD = d; pick = k; }
        }
      }
      var s = left.splice(pick, 1)[0];
      s.start = first ? 0 : t + liftTime(Math.hypot(s.p[0] - x, s.p[1] - y));
      t = s.start + s.dur;
      x = s.p[s.p.length - 2]; y = s.p[s.p.length - 1]; first = false;
      out.push(s);
    }
    return out;
  }

  function prepare(fig) {
    var data = (window.MARKS_DRAW || {})[fig.getAttribute('data-draw')];
    var img = fig.querySelector('.draws-pic');
    var test = document.createElement('canvas');
    if (!data || !img || !test.getContext || !test.getContext('2d')) return;
    var frameBox = img.parentNode;

    var cx = data.cx != null ? data.cx : data.W / 2, cy = data.cy != null ? data.cy : data.H / 2;

    /* Each mark turned to start at its end nearest the centre, with its length along the way. */
    var order = data.s.map(function (a) {
      var w = a[0], p = a.slice(1), n = p.length;
      var dA = Math.hypot(p[0] - cx, p[1] - cy), dB = Math.hypot(p[n - 2] - cx, p[n - 1] - cy);
      if (dB < dA) {
        var q = [];
        for (var j = n - 2; j >= 0; j -= 2) q.push(p[j], p[j + 1]);
        p = q;
      }
      var cum = [0];
      for (var i = 2; i < p.length; i += 2) cum.push(cum[cum.length - 1] + Math.hypot(p[i] - p[i - 2], p[i + 1] - p[i - 1]));
      var len = cum[cum.length - 1];
      return { w: w, p: p, cum: cum, len: len, near: Math.min(dA, dB), dur: markTime(len), done: 0, at: 0 };
    });
    order.sort(function (a, b) { return a.near - b.near; });
    var marks = schedule(order);

    var cv = null, ctx = null, mask = null, mctx = null, watch = null, run = 0, inView = true;
    var scale = 1, cw = 0, ch = 0;
    var dx0, dy0, dx1, dy1; /* the patch the pen touched since the last frame */

    /* The line under the drawing. */
    var line = document.createElement('p');
    line.className = 'draws-watch-line';
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'draws-watch';
    btn.textContent = WATCH;
    line.appendChild(btn);

    function size() {
      var r = img.getBoundingClientRect();
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = Math.max(1, Math.round(r.width * dpr));
      ch = Math.max(1, Math.round(r.height * dpr));
      cv.width = mask.width = cw;
      cv.height = mask.height = ch;
      scale = cw / data.W;
      ctx.fillStyle = '#fff';
      ctx.fillRect(0, 0, cw, ch);
    }
    function touch(x, y, half) {
      if (x - half < dx0) dx0 = x - half; if (y - half < dy0) dy0 = y - half;
      if (x + half > dx1) dx1 = x + half; if (y + half > dy1) dy1 = y + half;
    }

    /* Draws a mark from where the pen last stood to `to` (a length along the mark). */
    function pen(s, to) {
      var p = s.p, cum = s.cum, lw = Math.max(1, s.w * scale), h = lw / 2 + 2;
      mctx.lineWidth = lw;
      if (p.length === 2) {
        mctx.beginPath();
        mctx.arc(p[0] * scale, p[1] * scale, lw / 2, 0, Math.PI * 2);
        mctx.fill();
        touch(p[0] * scale, p[1] * scale, h);
        s.done = s.len;
        return;
      }
      var i = s.at;
      mctx.beginPath();
      var fx = p[2 * i], fy = p[2 * i + 1];
      if (s.done > cum[i]) {
        var f = (s.done - cum[i]) / ((cum[i + 1] - cum[i]) || 1);
        fx += (p[2 * i + 2] - fx) * f; fy += (p[2 * i + 3] - fy) * f;
      }
      mctx.moveTo(fx * scale, fy * scale);
      touch(fx * scale, fy * scale, h);
      while (i < cum.length - 1 && cum[i + 1] <= to) {
        i++;
        mctx.lineTo(p[2 * i] * scale, p[2 * i + 1] * scale);
        touch(p[2 * i] * scale, p[2 * i + 1] * scale, h);
      }
      var ex, ey;
      if (i < cum.length - 1 && to > cum[i]) {
        var g = (to - cum[i]) / ((cum[i + 1] - cum[i]) || 1);
        ex = (p[2 * i] + (p[2 * i + 2] - p[2 * i]) * g) * scale; ey = (p[2 * i + 1] + (p[2 * i + 3] - p[2 * i + 1]) * g) * scale;
      } else {
        ex = p[2 * i] * scale + 0.01; ey = p[2 * i + 1] * scale;
      }
      mctx.lineTo(ex, ey);
      touch(ex, ey, h);
      mctx.stroke();
      s.at = i; s.done = to;
    }

    /* The drawing finished at once: the canvas goes, the picture stands, the first line comes back. */
    function finish() {
      run++;
      fig.classList.remove('draws-drawing');
      if (cv && cv.parentNode) cv.parentNode.removeChild(cv);
      cv = ctx = mask = mctx = null;
      if (watch) { watch.disconnect(); watch = null; }
      window.removeEventListener('resize', finish);
      btn.textContent = WATCH;
    }

    /* The drawing clears to white paper and draws itself from nothing. */
    function start() {
      if (calmQ.matches || cv) return;
      for (var m = 0; m < marks.length; m++) { marks[m].done = 0; marks[m].at = 0; }
      cv = document.createElement('canvas');
      ctx = cv.getContext('2d');
      mask = document.createElement('canvas');
      mctx = mask.getContext('2d');
      if (!ctx || !mctx) { cv = ctx = mask = mctx = null; return; }
      cv.className = 'draws-pen';
      cv.setAttribute('aria-hidden', 'true');
      frameBox.appendChild(cv);
      size();
      mctx.strokeStyle = mctx.fillStyle = '#fff';
      mctx.lineCap = mctx.lineJoin = 'round';
      btn.textContent = DONE_NOW;
      window.addEventListener('resize', finish);
      inView = true;
      watch = new IntersectionObserver(function (entries) {
        for (var i = 0; i < entries.length; i++) inView = entries[i].isIntersecting;
      }, { threshold: 0 });
      watch.observe(img);
      var me = ++run;
      /* One frame later, so the paper fades in over the finished picture instead of appearing at once. */
      requestAnimationFrame(function () {
        if (me !== run) return;
        fig.classList.add('draws-drawing');
        draw(me);
      });
    }

    function draw(me) {
      var t = 0, before = null, next = 0, live = null;
      function frame(now) {
        if (me !== run) return;
        var step = before === null ? 0 : (now - before) / 1000;
        before = now;
        if (inView && !document.hidden) t += Math.min(step, 0.1);
        dx0 = dy0 = Infinity; dx1 = dy1 = -Infinity;
        for (;;) {
          if (!live) {
            if (next < marks.length && marks[next].start <= t) live = marks[next++];
            else break;
          }
          var to = along(live, t - live.start);
          if (to > live.done || (live.p.length === 2 && !live.done)) pen(live, to);
          if (t - live.start >= live.dur) { if (live.done < live.len) pen(live, live.len); live = null; }
          else break;
        }
        /* The paper, with the drawing showing only where the pen has passed: only the patch it touched. */
        if (dx1 > dx0) {
          var x0 = Math.max(0, Math.floor(dx0)), y0 = Math.max(0, Math.floor(dy0));
          var x1 = Math.min(cw, Math.ceil(dx1)), y1 = Math.min(ch, Math.ceil(dy1));
          if (x1 > x0 && y1 > y0) {
            ctx.save();
            ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip();
            ctx.globalCompositeOperation = 'copy';
            ctx.drawImage(mask, 0, 0);
            ctx.globalCompositeOperation = 'source-in';
            ctx.drawImage(img, 0, 0, cw, ch);
            ctx.globalCompositeOperation = 'destination-over';
            ctx.fillStyle = '#fff';
            ctx.fillRect(0, 0, cw, ch);
            ctx.restore();
          }
        }
        if (next >= marks.length && !live) { finish(); return; }
        requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    }

    btn.addEventListener('click', function () { if (cv) finish(); else start(); });
    /* Pressing the drawing while the pen draws finishes it at once. */
    frameBox.addEventListener('click', function () { if (cv) finish(); });
    /* Still pressed (or less motion asked for) while the pen draws: the drawing shows finished at once. */
    var onCalm = function (ev) { if (ev.matches && cv) finish(); };
    if (calmQ.addEventListener) calmQ.addEventListener('change', onCalm);
    else if (calmQ.addListener) calmQ.addListener(onCalm);

    /* The line appears once the picture has loaded, since the pen draws from it. */
    var loaded = img.decode ? img.decode() : new Promise(function (res, rej) {
      if (img.complete && img.naturalWidth) res(); else { img.addEventListener('load', res); img.addEventListener('error', rej); }
    });
    loaded.then(function () { fig.appendChild(line); }, function () {
      if (img.complete && img.naturalWidth) fig.appendChild(line);
      else img.addEventListener('load', function () { fig.appendChild(line); });
    });
  }

  var figs = document.querySelectorAll('.draws[data-draw]');
  for (var i = 0; i < figs.length; i++) prepare(figs[i]);
})();
