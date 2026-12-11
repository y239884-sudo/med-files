/* Medicosis opening motion: the M lifts out of the word, the tile forms around it,
   the lockup settles into the header. Runs once per session, skippable by a tap. */
(function () {
  var CREAM = '#f7f6f1', GREEN = '#0f3b36', GOLD = '#f8c020';
  var WORD = 'MEDICOSIS', TOTAL = 4.55;

  var old = document.getElementById('intro');
  if (old) old.remove();
  document.documentElement.classList.remove('intro-on');

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var seen = false;
  try { seen = sessionStorage.getItem('medicosis.intro.v5') === '1'; } catch (e) {}
  var q = new URLSearchParams(location.search);
  if (q.get('noi')) return;
  var still = q.get('t') ? parseFloat(q.get('t')) : null;
  if (reduce || seen) { if (still === null) return; }

  var cv = document.createElement('canvas');
  cv.setAttribute('aria-hidden', 'true');
  cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:400;display:block;background:' + CREAM;
  document.documentElement.classList.add('i2-on');
  var st = document.createElement('style');
  st.textContent = 'html.i2-on,html.i2-on body{overflow:hidden!important}';
  document.head.appendChild(st);

  var ctx = cv.getContext('2d');
  var W = 0, H = 0, dpr = 1, barH = 64, raf = 0, t0 = 0, done = false;

  function size() {
    W = window.innerWidth; H = window.innerHeight;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    var tb = document.querySelector('.topbar');
    if (tb) { var r = tb.getBoundingClientRect(); if (r.height) barH = r.height; }
  }

  var clamp = function (x) { return Math.max(0, Math.min(1, x)); };
  var eo = function (t) { return 1 - Math.pow(1 - clamp(t), 5); };
  var eio = function (t) { t = clamp(t); return t < .5 ? 16 * t * t * t * t * t : 1 - Math.pow(-2 * t + 2, 5) / 2; };
  var lerp = function (a, b, t) { return a + (b - a) * t; };

  function rr(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function paint(t) {
    var VW = 480, VH = 852;
    var k = Math.min(W / VW, 1.45);
    var ox = (W - VW * k) / 2, oy = (H - VH * k) / 2;

    var pIn = eo(t / 0.85);
    var pLift = eio((t - 0.85) / 1.30);
    var pTile = eio((t - 1.15) / 0.90);
    var pSet = eio((t - 3.05) / 0.95);
    var pHdr = eio((t - 4.00) / 0.55);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalAlpha = 1;
    ctx.fillStyle = CREAM;
    ctx.globalAlpha = Math.max(0, 1 - pHdr);
    ctx.fillRect(0, 0, W, H);
    ctx.globalAlpha = 1;

    ctx.save();
    ctx.translate(ox, oy); ctx.scale(k, k);

    var fs = 54, tr = 1, tile = 104, gap = 22;
    ctx.font = '900 ' + fs + 'px Inter, system-ui, sans-serif';
    var lw = WORD.split('').map(function (ch) { return ctx.measureText(ch).width; });
    var wsum = lw.reduce(function (a, b) { return a + b; }, 0) + tr * (WORD.length - 1);
    var lockW = tile + gap + wsum;
    var shift = (tile + gap) / 2 * pSet;
    var wordLeft = (VW / 2 - wsum / 2) + shift;
    var cy = VH / 2;
    var dx = -(lw[0] + tr) * (pLift - pSet);
    var mWordA = Math.max(0, 1 - pLift + pSet);

    var lx = wordLeft + dx;
    for (var i = 0; i < WORD.length; i++) {
      var a = clamp(pIn * 1.5 - i * 0.06), e = eo(a);
      ctx.globalAlpha = e * (1 - 0.42 * pLift * (1 - pSet)) * (i === 0 ? mWordA : 1);
      ctx.fillStyle = GREEN;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText(WORD[i], lx + (1 - e) * 16, cy);
      lx += lw[i] + tr;
    }
    ctx.globalAlpha = 1;

    var mcx0 = wordLeft + dx + lw[0] / 2;
    var tileCx = VW / 2 - lockW / 2 + tile / 2;
    var mcx = lerp(lerp(mcx0, VW / 2, pLift), tileCx, pSet);
    var mcy = lerp(lerp(cy, cy - 108, pLift), cy, pSet);
    var msz = lerp(lerp(fs, fs * 2.15, pLift), fs, pSet);
    var tsz = msz * 1.38;

    if (pTile > 0.01) {
      ctx.save();
      ctx.globalAlpha = pTile;
      ctx.shadowColor = 'rgba(15,59,54,.22)';
      ctx.shadowBlur = 30 * (0.5 + pTile * 0.5); ctx.shadowOffsetY = 12;
      ctx.fillStyle = GREEN;
      rr(mcx - tsz / 2, mcy - tsz / 2, tsz, tsz, tsz * 0.28);
      ctx.fill();
      ctx.restore();
    }
    ctx.save();
    ctx.globalAlpha = clamp(pIn * 1.4);
    ctx.font = '900 ' + msz + 'px Inter, system-ui, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = pSet > 0.5 ? GOLD : (pLift > 0.4 ? GOLD : GREEN);
    ctx.fillText('M', mcx, mcy + msz * 0.03);
    ctx.restore();
    ctx.restore();

    if (pHdr > 0) {
      var tileH = 40, gapH = 9, fsH = 19;
      ctx.save();
      ctx.globalAlpha = pHdr;
      ctx.font = '900 ' + fsH + 'px Inter, system-ui, sans-serif';
      var hw = WORD.split('').map(function (ch) { return ctx.measureText(ch).width; });
      var hsum = hw.reduce(function (a, b) { return a + b; }, 0) - 1.2 * (WORD.length - 1);
      var x = 16, y = barH / 2;
      ctx.fillStyle = GREEN;
      rr(x, y - tileH / 2, tileH, tileH, tileH * 0.28); ctx.fill();
      ctx.fillStyle = GOLD;
      ctx.font = '900 ' + (fsH * 1.45) + 'px Inter, system-ui, sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('M', x + tileH / 2, y + 1);
      ctx.fillStyle = '#fffdf6';
      ctx.font = '900 ' + fsH + 'px Inter, system-ui, sans-serif';
      ctx.textAlign = 'left';
      var lx2 = x + tileH + gapH;
      for (var j = 0; j < WORD.length; j++) { ctx.fillText(WORD[j], lx2, y); lx2 += hw[j] - 1.2; }
      ctx.restore();
    }
  }

  function finish() {
    if (done) return;
    done = true;
    cancelAnimationFrame(raf);
    try { sessionStorage.setItem('medicosis.intro.v5', '1'); } catch (e) {}
    cv.style.transition = 'opacity .32s ease';
    cv.style.opacity = '0';
    setTimeout(function () {
      if (cv.parentNode) cv.parentNode.removeChild(cv);
      document.documentElement.classList.remove('i2-on');
    }, 340);
  }

  function tick(now) {
    if (!t0) t0 = now;
    var t = (now - t0) / 1000;
    if (t >= TOTAL) { paint(TOTAL); finish(); return; }
    try { paint(t); } catch (e) { finish(); return; }
    raf = requestAnimationFrame(tick);
  }

  function boot() {
    size();
    document.body.appendChild(cv);
    cv.addEventListener('click', finish);
    cv.addEventListener('touchstart', finish, { passive: true });
    document.addEventListener('keydown', finish, { once: true });
    window.addEventListener('resize', function () { size(); });
    var start = function () {
      if (still !== null) { paint(still); cv.style.cursor = 'default'; return; }
      raf = requestAnimationFrame(tick);
    };
    if (document.fonts && document.fonts.load) {
      document.fonts.load('900 54px Inter').then(function () {
        return document.fonts.load('900 116px Inter');
      }).then(start).catch(start);
    } else start();
    /* safety net: the page is never blocked by the opening motion */
    setTimeout(function () { if (!done) { try { paint(TOTAL); } catch (e) {} finish(); } }, 7200);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
