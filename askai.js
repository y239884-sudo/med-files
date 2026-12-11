/* Ask ChatGPT floating button: shared by every lecture page. */
(function () {
  if (window.__askai) return;
  window.__askai = 1;

  var MARK = '<svg class="oai" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z"/></svg>';
  var COPY = '<svg class="cp" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M15 5.5A2.5 2.5 0 0 0 12.5 3H6.5A2.5 2.5 0 0 0 4 5.5v6A2.5 2.5 0 0 0 6.5 14"/></svg>';

  var CSS = '.askai{position:fixed;right:12px;bottom:70px;z-index:60;display:inline-flex;align-items:stretch;'
    + 'border-radius:99px;background:#12453d;color:#fffdf6;overflow:hidden;'
    + 'box-shadow:0 8px 20px rgba(10,42,38,.30),0 2px 0 rgba(255,255,255,.08) inset;'
    + 'border:1px solid rgba(248,192,32,.45);font:700 12px/1 "Segoe UI",system-ui,sans-serif;'
    + 'transition:width .22s ease,background .15s ease;max-width:calc(100vw - 24px)}'
    + '.askai a,.askai button{display:inline-flex;align-items:center;gap:8px;background:none;border:0;color:inherit;'
    + 'font:inherit;letter-spacing:.01em;cursor:pointer;padding:0 11px;text-decoration:none;'
    + '-webkit-tap-highlight-color:transparent;min-height:40px}'
    + '.askai a:hover,.askai button:hover{background:rgba(255,255,255,.08)}'
    + '.askai button{border-left:1px solid rgba(255,255,255,.18);min-width:38px;justify-content:center;padding:0 10px}'
    + '.askai .oai{width:17px;height:17px;flex:0 0 auto;color:#fff;display:block}'
    + '.askai b{font-weight:800}'
    + '.askai .cp{width:16px;height:16px;display:block;color:#f8c020}'
    + '.askai button.done{background:rgba(248,192,32,.22)}'
    + '.askai .lbl,.askai #askaiCopy{display:none}'
    + '.askai:not(.open) a{padding:0 10px}'
    + '.askai.open .lbl{display:inline}'
    + '.askai.open #askaiCopy{display:inline-flex}'
    + '.askai .cpmsg{display:none;align-items:center;padding:0 12px;min-height:40px;color:#f8c020;font-weight:800}'
    + '.askai.copied .cpmsg{display:inline-flex}'
    + '.askai.copied .lbl,.askai.copied #askaiCopy{display:none}'
    + '@media print{.askai{display:none}}';

  var st = document.createElement('style');
  st.id = 'askai-style';
  st.appendChild(document.createTextNode(CSS));
  document.head.appendChild(st);

  var box = document.createElement('div');
  box.className = 'askai';
  box.id = 'askai';
  box.innerHTML = '<a id="askaiGo" href="https://chatgpt.com/" target="_blank" rel="noopener">' + MARK
    + '<span class="lbl">Ask <b>ChatGPT</b></span></a>'
    + '<button id="askaiCopy" type="button" title="Copy the question" aria-label="Copy the question">' + COPY + '</button>'
    + '<span class="cpmsg" role="status">On its way - paste if ChatGPT is empty</span>';
  document.body.appendChild(box);

  var go = document.getElementById('askaiGo'), cp = document.getElementById('askaiCopy');
  var CP_ICON = COPY;
  var TICK = '<svg class="cp" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 12.8 9.4 17.6 19.5 6.8"/></svg>';
  var QUESTION = 'Explain this question in Arabic, in the simplest possible way, for a student who understands nothing about it yet. Go step by step, keep every sentence short, give one clinical example, and finish with a short funny memory hook that helps me remember it.';

  function clean(t) { return String(t || '').replace(/\s+/g, ' ').replace(/([.?!])(?=[A-Z])/g, '$1 ').trim(); }
  function trim(t, max) {
    t = clean(t);
    if (t.length <= max) return t;
    var cut = t.slice(0, max);
    var stop = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('? '), cut.lastIndexOf('! '));
    if (stop > max * 0.55) return cut.slice(0, stop + 1);
    var sp = cut.lastIndexOf(' ');
    return (sp > 0 ? cut.slice(0, sp) : cut) + '...';
  }
  /* ---- pick whatever is under the middle of the screen, on any page ---- */
  function isJunk(el) {
    if (!el || el.nodeType !== 1) return true;
    if (/^(HEADER|NAV|FOOTER|SCRIPT|STYLE|BUTTON|SVG|ASIDE)$/.test(el.tagName)) return true;
    var cls = ' ' + (el.className && el.className.baseVal !== undefined ? el.className.baseVal : (el.className || '')) + ' ';
    return / hero | masthead | askai | fnav | mbar | chips | toolbar | tabs | menu | nav | hud | prog | dots | on /.test(cls);
  }
  function textOf(el) {
    var c = el.cloneNode(true);
    var junk = c.querySelectorAll('.askai,.toolbar,.chips,.badge,nav,script,style,svg,.mbar,.cpmsg,.fnav,.me');
    for (var i = 0; i < junk.length; i++) if (junk[i].parentNode) junk[i].parentNode.removeChild(junk[i]);
    return clean(c.innerText || c.textContent || '');
  }
  var TIGHT = '.wq,.card,.q,.qb,.box,details,blockquote,li,.grid>*';
  var COARSE = 'section,article,.panel,.flow>*';
  var CARDISH = TIGHT + ',' + COARSE;
  function okBlock(el, minLen) {
    if (!el || el.nodeType !== 1 || el === document.body || el === document.documentElement) return false;
    if (isJunk(el)) return false;
    var r = el.getBoundingClientRect();
    if (r.height < 24 || r.width < 40) return false;
    var t = textOf(el);
    if (t.length < (minLen || 60)) return false;
    if (t.length > 6000) return false;
    if (t.length < 220 && !/[.?!]/.test(t)) return false;
    return true;
  }
  function blockUnderMiddle() {
    var vh = window.innerHeight || 800, vw = window.innerWidth || 390, mid = vh / 2;
    var pts = [[vw * 0.5, mid], [vw * 0.35, mid], [vw * 0.65, mid],
               [vw * 0.5, mid + Math.min(140, vh * 0.16)], [vw * 0.5, mid - Math.min(140, vh * 0.16)]];
    var coarse = null;
    for (var p = 0; p < pts.length; p++) {
      var el = null;
      try { el = document.elementFromPoint(pts[p][0], pts[p][1]); } catch (e) { el = null; }
      while (el && el !== document.body && el !== document.documentElement) {
        if (el.matches && el.matches(TIGHT) && okBlock(el, 50)) return el;
        if (!coarse && el.matches && el.matches(COARSE) && okBlock(el, 100)) coarse = el;
        el = el.parentElement;
      }
    }
    return coarse;
  }
  function nearestBlock() {
    var vh = window.innerHeight || 800, mid = vh / 2, best = null, bestD = 1e9, above = null, aboveD = 1e9, below = null, belowD = 1e9;
    var cs = document.querySelectorAll(CARDISH);
    for (var i = 0; i < cs.length; i++) {
      var el = cs[i];
      if (!okBlock(el, 60)) continue;
      var r = el.getBoundingClientRect();
      if (r.bottom > 0 && r.top < vh) {
        var d = Math.abs((r.top + r.bottom) / 2 - mid);
        if (d < bestD) { bestD = d; best = el; }
      } else if (r.bottom <= 0 && -r.bottom < aboveD) { aboveD = -r.bottom; above = el; }
      else if (r.top >= vh && r.top - vh < belowD) { belowD = r.top - vh; below = el; }
    }
    return best || above || below;
  }
  function headingFor(el) {
    var h = el.querySelector ? el.querySelector('h1,h2,h3,h4') : null;
    if (h) return clean(h.textContent);
    var n = el;
    while (n && n !== document.body) {
      var prev = n.previousElementSibling;
      while (prev) {
        if (/^H[1-4]$/.test(prev.tagName)) return clean(prev.textContent);
        prev = prev.previousElementSibling;
      }
      n = n.parentElement;
    }
    return '';
  }
  function looseUnderMiddle() {
    var vh = window.innerHeight || 800, vw = window.innerWidth || 390, mid = vh / 2;
    var pts = [[vw * 0.5, mid], [vw * 0.35, mid], [vw * 0.65, mid]];
    for (var p = 0; p < pts.length; p++) {
      var el = null;
      try { el = document.elementFromPoint(pts[p][0], pts[p][1]); } catch (e) { el = null; }
      var last = null;
      while (el && el !== document.body && el !== document.documentElement) {
        if (!isJunk(el)) {
          var r = el.getBoundingClientRect();
          var t = textOf(el);
          if (r.height >= 20 && t.length >= 40 && t.length <= 6000) last = el;
          else if (last) break;
        }
        el = el.parentElement;
      }
      if (last) return last;
    }
    return null;
  }
  function passage() {
    var sel = '';
    try { sel = String(window.getSelection ? window.getSelection().toString() : ''); } catch (e) {}
    sel = clean(sel);
    if (sel.length > 3) return { text: trim(sel, 900), fromSelection: true, el: null };
    var el = blockUnderMiddle() || nearestBlock() || looseUnderMiddle();
    if (el) {
      var t = textOf(el);
      if (t.length > 40) return { text: t, card: true, el: el };
    }
    var main = document.querySelector('main') || document.querySelector('article') || document.body;
    return { text: textOf(main), el: null };
  }
  function question(full) {
    var h1 = document.querySelector('h1');
    var lecture = h1 ? clean(h1.textContent) : clean(document.title.split('\u00b7')[0]);
    var p = passage();
    var sec = p.el ? headingFor(p.el) : '';
    if (sec && sec === lecture) sec = '';
    function build(body) {
      var out = 'I am a second-year medical student at Al-Azhar University.\n';
      out += 'Lecture: "' + lecture + '"' + (sec ? ' | Section: ' + sec : '') + '\n\n';
      if (body) {
        out += (p.fromSelection ? 'The passage I selected:\n' : 'The card I am looking at, with its answer:\n');
        out += '"' + body + '"\n\n';
      }
      out += 'My question: ' + QUESTION;
      return out;
    }
    if (full) return build(p.text ? trim(p.text, 3000) : '');
    var caps = [950, 700, 500, 320, 0], out = '';
    for (var i = 0; i < caps.length; i++) {
      out = build(p.text && caps[i] ? trim(p.text, caps[i]) : '');
      if (encodeURIComponent(out).length <= 1900) return out;
    }
    return out;
  }
  window.__askaiPick = { passage: passage, question: question, underMiddle: blockUnderMiddle, nearest: nearestBlock };
  function sync() { go.href = 'https://chatgpt.com/?q=' + encodeURIComponent(question()); }
  ['pointerdown', 'mouseenter', 'focus'].forEach(function (ev) { go.addEventListener(ev, sync); });
  sync();

  var fold;
  function open(ms) {
    box.classList.add('open');
    clearTimeout(fold);
    if (ms) fold = setTimeout(function () { box.classList.remove('open'); }, ms);
  }
  function shut() { clearTimeout(fold); box.classList.remove('open'); }
  open(3000);
  box.addEventListener('mouseenter', function () { open(0); });
  box.addEventListener('mouseleave', function () { shut(); });
  box.addEventListener('focusin', function () { open(0); });
  box.addEventListener('focusout', function () { shut(); });

  var press = null, copied = false, msgTimer;
  function showCopied() {
    box.classList.add('copied');
    clearTimeout(msgTimer);
    clearTimeout(fold);
    msgTimer = setTimeout(function () { box.classList.remove('copied'); }, 4000);
  }
  function done() {
    cp.classList.add('done'); cp.innerHTML = TICK;
    showCopied();
    setTimeout(function () { cp.classList.remove('done'); cp.innerHTML = CP_ICON; }, 1600);
  }
  function writeClip(text) {
    function legacy() {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.top = '-1000px';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch (err) {}
      document.body.removeChild(ta); done();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, legacy);
    else legacy();
  }
  go.addEventListener('pointerdown', function () {
    copied = false;
    clearTimeout(press);
    press = setTimeout(function () { copied = true; writeClip(question(true)); }, 550);
  });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) {
    go.addEventListener(ev, function () { clearTimeout(press); });
  });
  go.addEventListener('click', function (e) {
    if (copied) { e.preventDefault(); copied = false; return; }
    /* the same tap that opens ChatGPT also puts the question on the clipboard */
    writeClip(question(true));
    showCopied();
  });
  go.addEventListener('contextmenu', function (e) { if (!box.classList.contains('open')) e.preventDefault(); });
  cp.addEventListener('click', function (e) { e.preventDefault(); writeClip(question(true)); });
})();
/* Note tools shared by every lecture page: highlight, pen, per-section notes.
   Everything is kept on the device (localStorage), one record per page. */
(function () {
  if (window.__ynotes) return;
  window.__ynotes = 1;

  var KEY = 'medicosis.notes.v1';
  var PID = (location.pathname || '/').replace(/\/+$/, '') || '/';
  var DB = {};
  try { DB = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { DB = {}; }
  if (typeof DB !== 'object' || !DB) DB = {};

  function P() {
    var p = DB[PID];
    if (!p || typeof p !== 'object') { p = {}; DB[PID] = p; }
    p.hl = p.hl || []; p.pen = p.pen || []; p.notes = p.notes || {};
    return p;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(DB)); } catch (e) {} }

  var GREEN = '#0f3b36', GOLD = '#f8c020', CREAM = '#fffdf6';

  /* ---------- styles ---------- */
  var CSS = ''
    + '.yn-dock{position:fixed;left:10px;bottom:10px;z-index:58;display:flex;gap:6px;align-items:center;'
    + 'background:' + GREEN + ';border:1px solid rgba(248,192,32,.45);border-radius:99px;padding:4px;'
    + 'box-shadow:0 8px 20px rgba(10,42,38,.28);font:700 12px/1 "Segoe UI",system-ui,sans-serif;color:' + CREAM + '}'
    + '.yn-dock button{display:inline-flex;align-items:center;gap:6px;background:none;border:0;color:inherit;'
    + 'font:inherit;padding:0 10px;min-height:34px;border-radius:99px;cursor:pointer;'
    + '-webkit-tap-highlight-color:transparent}'
    + '.yn-dock button.on{background:rgba(248,192,32,.22);color:' + GOLD + '}'
    + '.yn-dock button:active{background:rgba(255,255,255,.12)}'
    + '.yn-dock svg{width:15px;height:15px;display:block}'
    + '.yn-dock .yn-txt{display:none}'
    + '.yn-dock.open .yn-txt{display:inline}'
    + '.yn-chip{position:absolute;z-index:59;background:' + GREEN + ';color:' + CREAM + ';border:1px solid ' + GOLD + ';'
    + 'border-radius:99px;padding:7px 12px;font:700 12px/1 "Segoe UI",system-ui,sans-serif;'
    + 'box-shadow:0 6px 16px rgba(10,42,38,.3);cursor:pointer;-webkit-tap-highlight-color:transparent}'
    + 'mark.yn-hl{background:linear-gradient(transparent 8%,rgba(248,192,32,.62) 8%);color:inherit;'
    + 'border-radius:3px;padding:0 1px;cursor:pointer;box-decoration-break:clone;-webkit-box-decoration-break:clone}'
    + 'canvas.yn-pen{position:absolute;left:0;top:0;width:100%;z-index:54;pointer-events:none;touch-action:none}'
    + 'canvas.yn-pen.on{pointer-events:auto;cursor:crosshair}'
    + '.yn-b{position:absolute;right:6px;top:6px;z-index:6;width:28px;height:28px;border-radius:8px;'
    + 'border:1px solid rgba(15,59,54,.25);background:' + CREAM + ';color:' + GREEN + ';font:700 13px/1 system-ui;'
    + 'display:flex;align-items:center;justify-content:center;cursor:pointer;opacity:.55;padding:0}'
    + '.yn-b:hover,.yn-b.on{opacity:1;border-color:' + GREEN + '}'
    + '.yn-b.has{background:' + GOLD + ';border-color:' + GREEN + ';opacity:1}'
    + '.yn-box{margin:8px 0 0;position:relative;z-index:5}'
    + '.yn-box textarea{width:100%;min-height:64px;resize:vertical;border-radius:10px;'
    + 'border:1px solid rgba(15,59,54,.3);background:' + CREAM + ';color:#172033;'
    + 'font:15px/1.55 system-ui,sans-serif;padding:8px 10px;box-sizing:border-box}'
    + '.yn-toast{position:fixed;left:50%;transform:translateX(-50%);bottom:64px;z-index:61;background:' + GREEN + ';'
    + 'color:' + CREAM + ';border:1px solid ' + GOLD + ';border-radius:99px;padding:8px 14px;'
    + 'font:700 12px/1 system-ui,sans-serif;opacity:0;transition:opacity .2s;pointer-events:none}'
    + '.yn-toast.on{opacity:1}'
    + '.dark .yn-b{background:#1d2739;color:' + GOLD + '}'
    + '.dark .yn-box textarea{background:#111827;color:#eef2ff;border-color:#f8c02066}'
    + '@media print{.yn-dock,.yn-chip,.yn-b,.yn-toast,canvas.yn-pen{display:none!important}'
    + 'mark.yn-hl{background:none;color:inherit}.yn-box{display:none!important}}';

  var st = document.createElement('style');
  st.id = 'yn-style';
  st.appendChild(document.createTextNode(CSS));
  document.head.appendChild(st);

  function toast(msg) {
    var t = document.getElementById('ynToast');
    if (!t) {
      t = document.createElement('div'); t.id = 'ynToast'; t.className = 'yn-toast';
      document.body.appendChild(t);
    }
    t.textContent = msg; t.classList.add('on');
    clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove('on'); }, 1500);
  }

  /* ---------- text offsets (shared by highlights) ---------- */
  var SKIP = /^(SCRIPT|STYLE|NOSCRIPT|CANVAS|TEXTAREA|svg|SVG)$/;
  function textMap() {
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode;
        if (!p || !n.nodeValue) return 2;
        if (SKIP.test(p.nodeName)) return 2;
        if (p.closest && p.closest('.yn-dock,.yn-chip,.yn-box,.yn-b,.yn-toast,#askai')) return 2;
        return 1;
      }
    });
    var a = [], n, i = 0, map = [];
    while ((n = w.nextNode())) { map.push({ node: n, start: i, len: n.nodeValue.length }); i += n.nodeValue.length; a.push(n); }
    return { map: map, total: i };
  }

  function startIn(range, node) {
    var r = document.createRange();
    r.setStart(node, 0);
    try { r.setEnd(range.startContainer, range.startOffset); } catch (e) { return 0; }
    return r.toString().length;
  }

  function spanOffsets(range) {
    var m = textMap().map, s = -1, e = -1, cum = 0;
    for (var k = 0; k < m.length; k++) {
      var it = m[k];
      var before = range.comparePoint(it.node, it.len) === -1;
      if (before) { cum += it.len; continue; }
      var after = range.comparePoint(it.node, 0) === 1;
      if (after) break;
      var so = range.comparePoint(it.node, 0) === -1 ? 0 : startIn(range, it.node);
      var v = document.createRange();
      v.setStart(it.node, 0);
      try { v.setEnd(range.endContainer, range.endOffset); } catch (err) { v.setEnd(it.node, it.len); }
      var eo = Math.min(it.len, v.toString().length);
      if (s < 0) s = cum + so;
      if (eo > so || e < 0) e = cum + eo;
      cum += it.len;
    }
    return { s: s, e: e };
  }

  function wrapSpan(s, e, id) {
    var m = textMap().map, cum = 0;
    for (var k = 0; k < m.length; k++) {
      var it = m[k], a = it.start, b = it.start + it.len;
      if (b <= s) continue;
      if (a >= e) break;
      var from = Math.max(s, a) - a, to = Math.min(e, b) - a;
      if (to <= from) continue;
      var node = it.node;
      if (node.parentNode && node.parentNode.classList && node.parentNode.classList.contains('yn-hl')) continue;
      try {
        var r = document.createRange();
        r.setStart(node, from); r.setEnd(node, to);
        var mk = document.createElement('mark');
        mk.className = 'yn-hl'; mk.setAttribute('data-hl', id);
        r.surroundContents(mk);
      } catch (err) {}
    }
  }

  function applyHighlights() {
    var p = P();
    if (!p.hl.length) return;
    for (var i = 0; i < p.hl.length; i++) {
      var h = p.hl[i];
      if (document.querySelector('mark.yn-hl[data-hl="' + h.id + '"]')) continue;
      var txt = textMap();
      var all = '';
      for (var k = 0; k < txt.map.length; k++) all += txt.map[k].node.nodeValue;
      var s = h.s, e = h.e;
      if (all.substr(s, h.t.length) !== h.t) {
        var at = all.indexOf(h.t);
        if (at < 0) continue;
        s = at; e = at + h.t.length;
      }
      wrapSpan(s, e, h.id);
    }
  }

  function addHighlight() {
    var sel = window.getSelection();
    if (!sel || sel.isCollapsed) return;
    var range = sel.getRangeAt(0);
    if (!range.toString().trim()) return;
    var o = spanOffsets(range);
    if (o.s < 0 || o.e <= o.s) return;
    var p = P();
    var id = 'h' + Date.now().toString(36) + Math.floor(Math.random() * 1e4).toString(36);
    p.hl.push({ id: id, s: o.s, e: o.e, t: range.toString() });
    save();
    wrapSpan(o.s, o.e, id);
    sel.removeAllRanges();
    hideChip();
    toast('Highlighted');
  }

  function removeHighlight(id) {
    var p = P(), out = [];
    for (var i = 0; i < p.hl.length; i++) if (p.hl[i].id !== id) out.push(p.hl[i]);
    p.hl = out; save();
    var marks = document.querySelectorAll('mark.yn-hl[data-hl="' + id + '"]');
    for (var k = 0; k < marks.length; k++) {
      var mk = marks[k], par = mk.parentNode;
      while (mk.firstChild) par.insertBefore(mk.firstChild, mk);
      par.removeChild(mk);
      par.normalize();
    }
    toast('Highlight removed');
  }

  /* ---------- selection chip ---------- */
  var chip = null;
  function hideChip() { if (chip) { chip.remove(); chip = null; } }
  function showChip(rect) {
    hideChip();
    chip = document.createElement('button');
    chip.type = 'button'; chip.className = 'yn-chip'; chip.textContent = 'Highlight';
    chip.style.left = Math.max(8, Math.min(window.innerWidth - 110, rect.left + window.scrollX + rect.width / 2 - 45)) + 'px';
    chip.style.top = (rect.bottom + window.scrollY + 8) + 'px';
    chip.addEventListener('pointerdown', function (e) { e.preventDefault(); });
    chip.addEventListener('click', function (e) { e.preventDefault(); addHighlight(); });
    document.body.appendChild(chip);
  }
  function onSelect() {
    var sel = window.getSelection();
    if (!sel || sel.isCollapsed || !sel.rangeCount) { hideChip(); return; }
    var t = sel.toString();
    if (!t || !t.trim() || t.length > 4000) { hideChip(); return; }
    var r = sel.getRangeAt(0);
    if (document.querySelector('.yn-dock') && document.querySelector('.yn-dock').contains(r.commonAncestorContainer)) return;
    showChip(r.getBoundingClientRect());
  }
  document.addEventListener('mouseup', function () { setTimeout(onSelect, 10); });
  document.addEventListener('touchend', function () { setTimeout(onSelect, 140); });
  document.addEventListener('selectionchange', function () {
    var sel = window.getSelection();
    if (sel && sel.isCollapsed) hideChip();
  });
  document.addEventListener('pointerdown', function (e) {
    if (chip && e.target !== chip && !chip.contains(e.target)) {
      var sel = window.getSelection();
      if (!sel || sel.isCollapsed) hideChip();
    }
  }, true);
  document.addEventListener('click', function (e) {
    var mk = e.target.closest ? e.target.closest('mark.yn-hl') : null;
    if (mk) {
      var id = mk.getAttribute('data-hl');
      if (id && confirm('Remove this highlight?')) removeHighlight(id);
    }
  });

  /* ---------- pen ---------- */
  var cv = document.createElement('canvas');
  cv.className = 'yn-pen';
  var ctx = cv.getContext('2d');
  var penOn = false, drawing = null;

  function docH() {
    return Math.max(document.documentElement.scrollHeight, document.body.scrollHeight, window.innerHeight);
  }
  function sizePen() {
    var w = document.documentElement.clientWidth || window.innerWidth;
    var h = docH(), dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.style.height = h + 'px';
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    cv.style.width = w + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    redrawPen();
  }
  function strokePath(pts) {
    if (!pts || pts.length < 2) return;
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.stroke();
  }
  function redrawPen() {
    var w = cv.clientWidth, h = cv.clientHeight;
    ctx.clearRect(0, 0, w, h);
    var p = P();
    if (!p.pen.length) return;
    ctx.strokeStyle = 'rgba(214,48,49,.85)';
    ctx.lineWidth = 2.6; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (var i = 0; i < p.pen.length; i++) strokePath(p.pen[i]);
  }
  function penPoint(e) {
    var r = cv.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  }
  cv.addEventListener('pointerdown', function (e) {
    if (!penOn) return;
    e.preventDefault();
    try { cv.setPointerCapture(e.pointerId); } catch (err) {}
    drawing = [penPoint(e)];
    ctx.strokeStyle = 'rgba(214,48,49,.85)';
    ctx.lineWidth = 2.6; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  });
  cv.addEventListener('pointermove', function (e) {
    if (!drawing) return;
    var pt = penPoint(e), last = drawing[drawing.length - 1];
    if (Math.abs(pt[0] - last[0]) + Math.abs(pt[1] - last[1]) < 1.5) return;
    drawing.push(pt);
    ctx.beginPath();
    ctx.moveTo(last[0], last[1]); ctx.lineTo(pt[0], pt[1]);
    ctx.stroke();
  });
  function endStroke() {
    if (!drawing) return;
    if (drawing.length > 1) { P().pen.push(drawing); save(); }
    drawing = null;
    syncDock();
  }
  cv.addEventListener('pointerup', endStroke);
  cv.addEventListener('pointercancel', endStroke);
  cv.addEventListener('pointerleave', endStroke);

  /* ---------- dock ---------- */
  var PEN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15.5 4.5 19.5 8.5 8 20H4v-4z"/><path d="M13.5 6.5 17.5 10.5"/></svg>';
  var UNDO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 7 4 12l5 5"/><path d="M4 12h10a6 6 0 0 1 0 12h-2"/></svg>';
  var TRASH = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6 7l1 13h10l1-13"/></svg>';

  var dock = document.createElement('div');
  dock.className = 'yn-dock';
  dock.innerHTML = '<button type="button" id="ynPen" title="Pen">' + PEN + '<span class="yn-txt">Pen</span></button>'
    + '<button type="button" id="ynUndo" title="Undo last stroke">' + UNDO + '</button>'
    + '<button type="button" id="ynClear" title="Clear this page">' + TRASH + '</button>';

  function syncDock() {
    var p = P();
    var pen = document.getElementById('ynPen');
    if (pen) pen.classList.toggle('on', penOn);
    var u = document.getElementById('ynUndo');
    if (u) u.style.opacity = p.pen.length ? '1' : '.45';
  }

  function startNotes() {
    document.body.appendChild(cv);
    document.body.appendChild(dock);
    sizePen();
    applyHighlights();
    buildBlockNotes();
    syncDock();

    document.getElementById('ynPen').addEventListener('click', function () {
      penOn = !penOn;
      cv.classList.toggle('on', penOn);
      if (penOn) { sizePen(); hideChip(); }
      syncDock();
      toast(penOn ? 'Pen on - draw on the page' : 'Pen off');
    });
    document.getElementById('ynUndo').addEventListener('click', function () {
      var p = P();
      if (!p.pen.length) { toast('Nothing to undo'); return; }
      p.pen.pop(); save(); redrawPen(); syncDock();
      toast('Stroke removed');
    });
    document.getElementById('ynClear').addEventListener('click', function () {
      var p = P();
      if (!p.pen.length && !p.hl.length && !Object.keys(p.notes).length) { toast('Nothing saved here'); return; }
      if (!confirm('Clear your highlights, pen marks and notes on this page?')) return;
      p.pen = []; p.hl = []; p.notes = {}; save();
      var marks = document.querySelectorAll('mark.yn-hl');
      for (var i = 0; i < marks.length; i++) {
        var mk = marks[i], par = mk.parentNode;
        while (mk.firstChild) par.insertBefore(mk.firstChild, mk);
        par.removeChild(mk); par.normalize();
      }
      var tas = document.querySelectorAll('.yn-box textarea');
      for (var k = 0; k < tas.length; k++) tas[k].value = '';
      var bs = document.querySelectorAll('.yn-b.has');
      for (var j = 0; j < bs.length; j++) bs[j].classList.remove('has');
      redrawPen(); syncDock();
      toast('Cleared');
    });

    var ro = null;
    if (window.ResizeObserver) {
      var lastH = 0;
      ro = new ResizeObserver(function () {
        var h = docH();
        if (Math.abs(h - lastH) > 40) { lastH = h; sizePen(); }
      });
      ro.observe(document.body);
    }
    window.addEventListener('resize', function () { sizePen(); });
    window.addEventListener('orientationchange', function () { setTimeout(sizePen, 350); });
    setInterval(function () {
      var h = docH();
      if (Math.abs(h - cv.clientHeight) > 60) sizePen();
    }, 1500);
  }

  /* ---------- per-section notes ---------- */
  function headingOf(el) {
    var h = el.querySelector('h1,h2,h3,h4,summary,b');
    var t = h ? (h.textContent || '') : '';
    return t.replace(/\s+/g, ' ').trim().slice(0, 70);
  }
  function keyOf(el, i) {
    var h = headingOf(el);
    if (h) return 'h:' + h;
    return 'i:' + i + ':' + (el.className || '');
  }
  function buildBlockNotes() {
    var main = document.querySelector('main') || document.body;
    var els = main.querySelectorAll('section,.card,.box,.q');
    var seen = {}, n = 0;
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.closest('.yn-box')) continue;
      if (el.querySelector('section,.card')) continue;   /* outer wrapper: skip */
      var key = keyOf(el, n++);
      if (seen[key]) continue;
      seen[key] = 1;
      attachNote(el, key);
    }
  }
  function attachNote(el, key) {
    if (el.querySelector(':scope > .yn-b')) return;
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'yn-b'; b.title = 'Note on this section';
    b.setAttribute('aria-label', 'Note on this section');
    b.textContent = '\u270E';
    var box = document.createElement('div');
    box.className = 'yn-box'; box.hidden = true;
    var ta = document.createElement('textarea');
    ta.placeholder = 'Your note on this section...';
    ta.setAttribute('aria-label', 'Note');
    box.appendChild(ta);
    el.appendChild(b);
    el.appendChild(box);

    var p = P();
    if (p.notes[key]) {
      ta.value = p.notes[key];
      b.classList.add('has');
    }
    b.addEventListener('click', function (e) {
      e.preventDefault(); e.stopPropagation();
      box.hidden = !box.hidden;
      b.classList.toggle('on', !box.hidden);
      if (!box.hidden) { ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); }
    });
    var tmr = null;
    ta.addEventListener('input', function () {
      clearTimeout(tmr);
      tmr = setTimeout(function () {
        var q = P();
        var v = ta.value.trim();
        if (v) { q.notes[key] = ta.value; b.classList.add('has'); }
        else { delete q.notes[key]; b.classList.remove('has'); }
        save();
      }, 400);
    });
    ta.addEventListener('click', function (e) { e.stopPropagation(); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startNotes);
  else startNotes();
})();
