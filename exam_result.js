/* med-files — one result screen for every question page.
   Self-contained: no fonts, no images, no network. Reads the page's own
   answer marking (right/wrong, correct/wrong, ok/bad, ok/no) and scores it. */
(function () {
  'use strict';
  if (window.__medResult) { return; }
  window.__medResult = true;

  var CORRECT = ['right', 'correct', 'ok', 'good', 'true', 'ans-ok', 'c'];
  var WRONG = ['wrong', 'bad', 'no', 'false', 'incorrect', 'ans-no', 'w'];
  var OPT = '.opt,.o,.option,button.opt,button.o';
  var KEY = 'medfiles_result:' + location.pathname;

  function has(el, list) {
    if (!el || !el.classList) { return false; }
    for (var i = 0; i < list.length; i++) { if (el.classList.contains(list[i])) { return true; } }
    return false;
  }

  function groups() {
    var opts = document.querySelectorAll(OPT), seen = [], out = [];
    for (var i = 0; i < opts.length; i++) {
      var g = opts[i].parentElement;
      if (!g) { continue; }
      if (seen.indexOf(g) === -1) { seen.push(g); out.push(g); }
    }
    return out;
  }

  function score() {
    var gs = groups(), answered = 0, right = 0, wrong = 0;
    for (var i = 0; i < gs.length; i++) {
      var kids = gs[i].querySelectorAll(OPT), ok = false, no = false;
      for (var j = 0; j < kids.length; j++) {
        if (has(kids[j], CORRECT)) { ok = true; }
        if (has(kids[j], WRONG)) { no = true; }
      }
      if (no) { wrong++; answered++; } else if (ok) { right++; answered++; }
    }
    return { total: gs.length, answered: answered, right: right, wrong: wrong };
  }

  /* the page's own counter sometimes knows the real bank size (x / 867) */
  function pageTotal() {
    var nodes = document.querySelectorAll('[id],[class]'), best = 0;
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var idc = (el.id || '') + ' ' + (el.className && el.className.toString ? el.className.toString() : '');
      if (!/score|prog|bar|count|counter|stat|sc\b|st\b/i.test(idc)) { continue; }
      var t = (el.textContent || '').slice(0, 120);
      var m = t.match(/\/\s*(\d{2,4})\b/);
      if (m) { var n = parseInt(m[1], 10); if (n > best) { best = n; } }
    }
    return best;
  }

  /* some banks keep the score inside their own script; read their printed counter */
  function counters() {
    var t = '';
    try { t = (document.body && document.body.textContent) || ''; } catch (e) { return {}; }
    t = t.replace(/\s+/g, ' ').slice(0, 4000);
    var a = t.match(/(?:Answered|\u062c\u0627\u0648\u0628\u062a|\u062a\u0645\u062a \u0627\u0644\u0625\u062c\u0627\u0628\u0629)\s*[:\u00b7]?\s*(\d+)\s*\/\s*(\d+)/i);
    var sc = t.match(/(?:Score|\u0627\u0644\u062f\u0631\u062c\u0629)\s*[:\u00b7]?\s*(\d+)/i);
    return { ans: a ? parseInt(a[1], 10) : null, tot: a ? parseInt(a[2], 10) : null, sc: sc ? parseInt(sc[1], 10) : null };
  }

  function grade(p) {
    if (p >= 85) { return 'امتياز'; }
    if (p >= 75) { return 'جيد جدا'; }
    if (p >= 65) { return 'جيد'; }
    if (p >= 50) { return 'مقبول'; }
    return 'محتاج مراجعة';
  }

  function fmt(ts) {
    try {
      return new Date(ts).toLocaleDateString('ar-EG-u-nu-latn', { day: 'numeric', month: 'long' });
    } catch (e) { return ''; }
  }

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; }
  }
  function save(o) {
    try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {}
  }

  function build() {
    var css = document.createElement('style');
    css.textContent =
      '#mres-chip{position:fixed;inset-inline-end:14px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:9998;' +
      'background:#39471a;color:#fffdf8;border:0;border-radius:999px;padding:11px 18px;font:600 14px/1 inherit;' +
      'box-shadow:0 6px 18px rgba(44,37,25,.28);cursor:pointer}' +
      '#mres-chip:active{transform:scale(.98)}' +
      '#mres-ov{position:fixed;inset:0;background:rgba(44,37,25,.45);z-index:9999;display:flex;align-items:center;' +
      'justify-content:center;padding:16px}' +
      '#mres-card{background:#fffdf8;color:#2c2519;border:1px solid #e6dcc8;border-radius:16px;width:100%;' +
      'max-width:420px;padding:18px 18px 14px;box-shadow:0 18px 50px rgba(44,37,25,.3);direction:rtl;' +
      'font-family:inherit;max-height:88vh;overflow:auto}' +
      '#mres-card h3{margin:0 0 2px;font-size:15px;color:#6b5c46;font-weight:600}' +
      '#mres-score{font-size:38px;font-weight:800;color:#39471a;line-height:1.1;margin:2px 0 0;direction:ltr;text-align:right}' +
      '#mres-pct{font-size:15px;color:#2c3a12;font-weight:700;margin:0 0 10px}' +
      '#mres-grade{display:inline-block;background:#f4ecda;color:#39471a;border:1px solid #e6dcc8;border-radius:999px;' +
      'padding:4px 12px;font-size:13px;font-weight:700;margin:0 0 12px}' +
      '.mres-row{display:flex;justify-content:space-between;gap:10px;font-size:13.5px;padding:7px 0;border-top:1px solid #f0e8d6}' +
      '.mres-row b{color:#2c2519}' +
      '.mres-row span{color:#6b5c46}' +
      '#mres-last{margin:10px 0 0;font-size:12.5px;color:#6b5c46;background:#faf6ee;border:1px solid #e6dcc8;' +
      'border-radius:10px;padding:9px 11px;line-height:1.5}' +
      '#mres-btns{display:flex;gap:8px;margin-top:12px}' +
      '#mres-btns button{flex:1;border-radius:10px;padding:11px 8px;font:600 14px/1 inherit;cursor:pointer}' +
      '#mres-again{background:#39471a;color:#fffdf8;border:1px solid #39471a}' +
      '#mres-close{background:#fffdf8;color:#6b5c46;border:1px solid #e6dcc8}' +
      '@media(max-width:480px){#mres-card{padding:16px 14px 12px}#mres-score{font-size:34px}}';
    document.head.appendChild(css);

    var chip = document.createElement('button');
    chip.id = 'mres-chip';
    chip.type = 'button';
    chip.textContent = 'نتيجتي';
    chip.addEventListener('click', open);
    window.__mresChip = chip;
  }

  /* pages that build their questions with JS get the chip as soon as they exist */
  function watch() {
    var tries = 0;
    (function tick() {
      var chip = window.__mresChip;
      if (!chip) { return; }
      var has = groups().length > 0;
      if (has && !chip.parentNode) { document.body.appendChild(chip); }
      if (!has && chip.parentNode) { chip.parentNode.removeChild(chip); }
      tries++;
      if (tries < 60) { setTimeout(tick, 800); }
    })();
  }

  var ov = null;
  function open() {
    if (ov && ov.parentNode) { ov.parentNode.removeChild(ov); ov = null; }
    var s = score(), c = counters();
    var total = Math.max(s.total, pageTotal(), c.tot || 0);
    if (!s.answered && c.ans) {
      s.answered = c.ans;
      s.right = (c.sc === null ? 0 : c.sc);
      s.wrong = Math.max(0, s.answered - s.right);
    } else if (s.answered && c.sc !== null && c.sc > s.right) {
      s.right = c.sc; s.wrong = Math.max(0, s.answered - s.right);
    }
    var pct = total ? Math.round(s.right * 100 / total) : 0;
    var prev = load();

    ov = document.createElement('div');
    ov.id = 'mres-ov';
    var delta = '';
    if (prev && prev.t) {
      var d = pct - prev.p;
      delta = d > 0 ? ' · أحسنت، +' + d + '٪ عن آخر مرة' : (d < 0 ? ' · نزلت ' + Math.abs(d) + '٪ عن آخر مرة' : ' · نفس نتيجتك السابقة');
    }
    var lastHtml = prev && prev.t
      ? '<div id="mres-last">آخر نتيجة: <b>' + prev.s + ' / ' + prev.t + '</b> (' + prev.p + '٪) يوم ' + fmt(prev.ts) + delta + '</div>'
      : '<div id="mres-last">دي أول نتيجة ليك على الصفحة دي، وهنحفظها ونقارنها باللي بعدها.</div>';

    ov.innerHTML =
      '<div id="mres-card">' +
      '<h3>نتيجتك في الصفحة دي</h3>' +
      '<div id="mres-score">' + s.right + ' / ' + total + '</div>' +
      '<div id="mres-pct">' + pct + '٪</div>' +
      '<div id="mres-grade">' + grade(pct) + '</div>' +
      '<div class="mres-row"><span>جاوبت</span><b>' + s.answered + ' من ' + total + '</b></div>' +
      '<div class="mres-row"><span>غلط</span><b>' + s.wrong + '</b></div>' +
      '<div class="mres-row"><span>لسه فاضل</span><b>' + Math.max(0, total - s.answered) + '</b></div>' +
      lastHtml +
      '<div id="mres-btns"><button id="mres-again" type="button">احسب تاني</button>' +
      '<button id="mres-close" type="button">إغلاق</button></div>' +
      '</div>';
    document.body.appendChild(ov);
    ov.addEventListener('click', function (e) { if (e.target === ov) { close(); } });
    document.getElementById('mres-close').addEventListener('click', close);
    document.getElementById('mres-again').addEventListener('click', function () {
      var s2 = score(), t2 = Math.max(s2.total, pageTotal());
      var p2 = t2 ? Math.round(s2.right * 100 / t2) : 0;
      save({ s: s2.right, t: t2, p: p2, ts: Date.now() });
      close();
      open();
    });
  }

  function close() {
    if (ov && ov.parentNode) { ov.parentNode.removeChild(ov); }
    ov = null;
  }

  /* the page's own "Show result" trigger is replaced by the one screen */
  function hideOld() {
    var btns = document.querySelectorAll('button,a');
    for (var i = 0; i < btns.length; i++) {
      var t = (btns[i].textContent || '').trim();
      if (/^(show result|عرض النتيجة|اعرض النتيجة|النتيجة)$/i.test(t) && btns[i].id !== 'mres-chip') {
        btns[i].style.display = 'none';
      }
    }
  }

  function boot() {
    if (!document.body) { return setTimeout(boot, 50); }
    build();
    watch();
    setTimeout(hideOld, 300);
    setTimeout(hideOld, 1500);
    setTimeout(hideOld, 4000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else { boot(); }
})();
