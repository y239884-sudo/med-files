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
    /* tablet spacing: breathing room in the header, room at the bottom for the tools */
    + '.tools{padding-right:14px;gap:9px}'
    + 'main{padding-bottom:132px}'
    + '.me{bottom:132px!important;left:14px!important}'
    + '@media (max-width:880px){.tools{gap:7px;padding:8px 12px 5px}.cl-lock .mk-word{display:none}}'
    + '@media (max-width:880px){#q{padding:8px 10px}}'
    /* highlight */
    + 'mark.yn-hl{background:linear-gradient(transparent 8%,rgba(248,192,32,.62) 8%);color:inherit;'
    + 'border-radius:3px;padding:0 1px;cursor:pointer;box-decoration-break:clone;-webkit-box-decoration-break:clone}'
    /* the collapsed pill */
    + '.yn-open{position:fixed;left:14px;bottom:74px;z-index:58;width:46px;height:46px;border-radius:99px;'
    + 'display:grid;place-items:center;background:' + GREEN + ';color:' + CREAM + ';border:1px solid rgba(248,192,32,.6);'
    + 'box-shadow:0 10px 22px rgba(10,42,38,.34);cursor:pointer;-webkit-tap-highlight-color:transparent}'
    + '.yn-open svg{width:20px;height:20px;display:block}'
    + '.yn-open.on{background:' + GOLD + ';color:#3d2c00;border-color:#c99a10}'
    /* the panel */
    + '.yn-dock{position:fixed;left:14px;bottom:74px;z-index:58;width:min(332px,calc(100vw - 24px));'
    + 'background:' + CREAM + ';border:1px solid rgba(15,59,54,.18);border-radius:18px;padding:10px;'
    + 'box-shadow:0 18px 40px rgba(10,42,38,.32);font:700 12px/1 "Segoe UI",system-ui,sans-serif;color:#172033;'
    + 'display:none}'
    + '.yn-dock.open{display:block}'
    + '.yn-head{display:flex;align-items:center;justify-content:space-between;margin:0 2px 8px}'
    + '.yn-head b{font:800 12.5px/1 "Segoe UI",system-ui,sans-serif;color:' + GREEN + ';letter-spacing:.02em}'
    + '.yn-x{width:26px;height:26px;border-radius:99px;border:1px solid rgba(15,59,54,.18);background:#fff;'
    + 'color:' + GREEN + ';cursor:pointer;display:grid;place-items:center;padding:0}'
    + '.yn-x svg{width:13px;height:13px}'
    + '.yn-row{display:flex;gap:6px;align-items:center;flex-wrap:wrap}'
    + '.yn-row + .yn-row{margin-top:8px}'
    + '.yn-tool{flex:1 1 0;min-width:0;display:flex;flex-direction:column;align-items:center;gap:3px;padding:7px 2px;'
    + 'border:1px solid rgba(15,59,54,.14);background:#fff;border-radius:12px;color:' + GREEN + ';cursor:pointer;'
    + 'font:700 10px/1 "Segoe UI",system-ui,sans-serif;-webkit-tap-highlight-color:transparent}'
    + '.yn-tool svg{width:17px;height:17px;display:block}'
    + '.yn-tool.on{background:' + GREEN + ';color:' + GOLD + ';border-color:' + GREEN + '}'
    + '.yn-sw{width:26px;height:26px;border-radius:99px;border:2px solid #fff;box-shadow:0 0 0 1px rgba(15,59,54,.2);'
    + 'cursor:pointer;padding:0;-webkit-tap-highlight-color:transparent}'
    + '.yn-sw.on{box-shadow:0 0 0 2px ' + GREEN + '}'
    + '.yn-cw{position:relative;width:26px;height:26px;border-radius:99px;overflow:hidden;'
    + 'background:conic-gradient(#ff4d4d,#ffd24d,#5ce07a,#4dc3ff,#a76bff,#ff4d4d);'
    + 'box-shadow:0 0 0 1px rgba(15,59,54,.2);cursor:pointer}'
    + '.yn-cw input{position:absolute;inset:-6px;opacity:0;width:40px;height:40px;cursor:pointer;border:0;padding:0}'
    + '.yn-size{flex:1 1 0;display:grid;place-items:center;height:30px;border-radius:10px;border:1px solid rgba(15,59,54,.14);'
    + 'background:#fff;cursor:pointer;padding:0}'
    + '.yn-size i{display:block;border-radius:99px;background:' + GREEN + '}'
    + '.yn-size.on{border-color:' + GREEN + ';background:rgba(15,59,54,.06)}'
    + '.yn-ic{display:grid;place-items:center;height:30px;border-radius:10px;border:1px solid rgba(15,59,54,.14);'
    + 'background:#fff;color:' + GREEN + ';cursor:pointer;padding:0 9px}'
    + '.yn-ic svg{width:15px;height:15px;display:block}'
    + '.yn-ic.wide{flex:1 1 0;font:700 10.5px/1 "Segoe UI",system-ui,sans-serif;display:inline-flex;gap:5px;align-items:center;justify-content:center}'
    + '.yn-chip{position:absolute;z-index:59;background:' + GREEN + ';color:' + CREAM + ';border:1px solid ' + GOLD + ';'
    + 'border-radius:99px;padding:7px 12px;font:700 12px/1 "Segoe UI",system-ui,sans-serif;'
    + 'box-shadow:0 6px 16px rgba(10,42,38,.3);cursor:pointer;-webkit-tap-highlight-color:transparent}'
    + 'canvas.yn-pen{position:absolute;left:0;top:0;width:100%;z-index:54;pointer-events:none;touch-action:none}'
    + 'canvas.yn-pen.on{pointer-events:auto;cursor:crosshair}'
    + 'canvas.yn-laser{position:fixed;left:0;top:0;width:100%;height:100%;z-index:57;pointer-events:none;touch-action:none}'
    + 'canvas.yn-laser.on{pointer-events:auto;cursor:none}'
    + '.yn-toast{position:fixed;left:50%;transform:translateX(-50%);bottom:74px;z-index:61;background:' + GREEN + ';'
    + 'color:' + CREAM + ';border:1px solid ' + GOLD + ';border-radius:99px;padding:8px 14px;'
    + 'font:700 12px/1 system-ui,sans-serif;opacity:0;transition:opacity .2s;pointer-events:none}'
    + '.yn-toast.on{opacity:1}'
    + '@media print{.yn-open,.yn-dock,.yn-chip,.yn-toast,canvas.yn-pen,canvas.yn-laser{display:none!important}'
    + 'mark.yn-hl{background:none;color:inherit}}';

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
        if (p.closest && p.closest('.yn-dock,.yn-chip,.yn-toast,#askai')) return 2;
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

  /* ---------- ink canvas ---------- */
  var cv = document.createElement('canvas');
  cv.className = 'yn-pen';
  var ctx = cv.getContext('2d');
  var tool = null;               /* pen | pencil | marker | eraser | laser */
  var color = '#d63031';
  var sizeIdx = 1;
  var WID = [2.4, 4.2, 6.8];
  var drawing = null, erasing = false;
  try {
    var PREFS = JSON.parse(localStorage.getItem('medicosis.draw.v1')) || {};
    if (PREFS.c) color = PREFS.c;
    if (typeof PREFS.s === 'number') sizeIdx = Math.max(0, Math.min(2, PREFS.s));
  } catch (e) {}
  function savePrefs() {
    try { localStorage.setItem('medicosis.draw.v1', JSON.stringify({ c: color, s: sizeIdx })); } catch (e) {}
  }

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

  /* older strokes were plain point arrays; give them a tool and a colour */
  function upgrade() {
    var p = P();
    for (var i = 0; i < p.pen.length; i++) {
      var s = p.pen[i];
      if (Object.prototype.toString.call(s) === '[object Array]') p.pen[i] = { t: 'pen', c: '#d63031', w: 2.6, p: s };
    }
  }

  function setStyle(s) {
    var w = s.w || 3;
    ctx.strokeStyle = s.c || '#d63031';
    ctx.lineJoin = 'round';
    if (s.t === 'marker') { ctx.globalAlpha = 0.26; ctx.lineWidth = w * 4.4; ctx.lineCap = 'butt'; }
    else if (s.t === 'pencil') { ctx.globalAlpha = 0.8; ctx.lineWidth = Math.max(1, w * 0.72); ctx.lineCap = 'round'; }
    else { ctx.globalAlpha = 1; ctx.lineWidth = w; ctx.lineCap = 'round'; }
  }
  function path(pts) {
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.stroke();
  }
  function redrawPen() {
    var w = cv.clientWidth, h = cv.clientHeight;
    ctx.clearRect(0, 0, w, h);
    var p = P();
    for (var i = 0; i < p.pen.length; i++) {
      var s = p.pen[i];
      if (!s || !s.p || !s.p.length) continue;
      setStyle(s);
      if (s.p.length === 1) {
        ctx.beginPath();
        ctx.arc(s.p[0][0], s.p[0][1], Math.max(1, (s.w || 3) / 2), 0, Math.PI * 2);
        ctx.fillStyle = s.c || '#d63031';
        ctx.fill();
      } else path(s.p);
    }
    ctx.globalAlpha = 1;
  }
  function penPoint(e) {
    var r = cv.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  }

  /* eraser: a stroke that touches the pointer is removed whole */
  function eraseAt(pt) {
    var p = P(), keep = [], removed = 0, R = 16 * 16;
    for (var i = 0; i < p.pen.length; i++) {
      var s = p.pen[i], hit = false;
      if (s && s.p) {
        for (var j = 0; j < s.p.length; j++) {
          var dx = s.p[j][0] - pt[0], dy = s.p[j][1] - pt[1];
          if (dx * dx + dy * dy < R) { hit = true; break; }
        }
      }
      if (hit) removed++; else keep.push(s);
    }
    if (removed) { p.pen = keep; save(); redrawPen(); syncDock(); }
    return removed;
  }

  cv.addEventListener('pointerdown', function (e) {
    if (!tool || tool === 'laser') return;
    e.preventDefault();
    try { cv.setPointerCapture(e.pointerId); } catch (err) {}
    var pt = penPoint(e);
    if (tool === 'eraser') { erasing = true; eraseAt(pt); return; }
    drawing = { t: tool, c: color, w: WID[sizeIdx], p: [pt] };
    setStyle(drawing);
    ctx.beginPath();
    ctx.arc(pt[0], pt[1], Math.max(1, drawing.w / 2), 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.globalAlpha = tool === 'marker' ? 0.26 : (tool === 'pencil' ? 0.8 : 1);
    ctx.fill();
    ctx.globalAlpha = 1;
  });
  cv.addEventListener('pointermove', function (e) {
    if (erasing) { eraseAt(penPoint(e)); return; }
    if (!drawing) return;
    var pt = penPoint(e), last = drawing.p[drawing.p.length - 1];
    if (Math.abs(pt[0] - last[0]) + Math.abs(pt[1] - last[1]) < 1.2) return;
    drawing.p.push(pt);
    setStyle(drawing);
    ctx.beginPath();
    ctx.moveTo(last[0], last[1]); ctx.lineTo(pt[0], pt[1]);
    ctx.stroke();
  });
  function endStroke() {
    if (erasing) { erasing = false; return; }
    if (!drawing) return;
    if (drawing.p.length > 1) { P().pen.push(drawing); save(); }
    drawing = null;
    syncDock();
  }
  cv.addEventListener('pointerup', endStroke);
  cv.addEventListener('pointercancel', endStroke);
  cv.addEventListener('pointerleave', function () { if (drawing || erasing) endStroke(); });

  /* ---------- laser pointer: a trail that fades, never saved ---------- */
  var lz = document.createElement('canvas');
  lz.className = 'yn-laser';
  var lx = lz.getContext('2d');
  var trail = [], lzRaf = 0;
  function sizeLz() {
    var w = window.innerWidth, h = window.innerHeight, dpr = Math.min(2, window.devicePixelRatio || 1);
    lz.width = Math.round(w * dpr); lz.height = Math.round(h * dpr);
    lz.style.width = w + 'px'; lz.style.height = h + 'px';
    lx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function lzStep() {
    var now = performance.now();
    trail = trail.filter(function (q) { return now - q.t < 850; });
    lx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    if (!trail.length) { lzRaf = 0; return; }
    lx.lineCap = 'round'; lx.lineJoin = 'round'; lx.strokeStyle = '#ff2d2d';
    for (var i = 1; i < trail.length; i++) {
      var a = Math.max(0, 1 - (now - trail[i].t) / 850);
      lx.globalAlpha = a * 0.85;
      lx.lineWidth = 2 + 5 * a;
      lx.beginPath();
      lx.moveTo(trail[i - 1].x, trail[i - 1].y);
      lx.lineTo(trail[i].x, trail[i].y);
      lx.stroke();
    }
    var last = trail[trail.length - 1];
    lx.globalAlpha = 1;
    lx.shadowColor = 'rgba(255,45,45,.9)'; lx.shadowBlur = 16;
    lx.fillStyle = '#ff3b3b';
    lx.beginPath(); lx.arc(last.x, last.y, 6, 0, Math.PI * 2); lx.fill();
    lx.shadowBlur = 0;
    lzRaf = requestAnimationFrame(lzStep);
  }
  function lzPush(e) {
    trail.push({ x: e.clientX, y: e.clientY, t: performance.now() });
    if (trail.length > 400) trail.shift();
    if (!lzRaf) lzRaf = requestAnimationFrame(lzStep);
  }
  lz.addEventListener('pointerdown', function (e) { e.preventDefault(); lzPush(e); });
  lz.addEventListener('pointermove', function (e) { if (tool === 'laser') lzPush(e); });
  lz.addEventListener('pointerup', function () { /* trail fades on its own */ });

  /* ---------- toolbar ---------- */
  var IC = {
    pen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15.5 4.5 19.5 8.5 8 20H4v-4z"/><path d="M13.5 6.5 17.5 10.5"/></svg>',
    pencil: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/><path d="M4 20l1-4"/></svg>',
    marker: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14 5 18v2h4l4-4"/><path d="M12 3h5l4 4v5l-9 9-5-5z"/></svg>',
    eraser: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 20h12"/><path d="M14 4 5 13l6 6h3l6-6-6-6z"/></svg>',
    laser: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M6 6l2 2M16 16l2 2M18 6l-2 2M8 16l-2 2"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    undo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 7 4 12l5 5"/><path d="M4 12h10a6 6 0 0 1 0 12h-2"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6 7l1 13h10l1-13"/></svg>'
  };
  var TOOLS = [['pen', 'Pen'], ['pencil', 'Pencil'], ['marker', 'Marker'], ['eraser', 'Eraser'], ['laser', 'Laser']];
  var PRESETS = ['#d63031', '#1d6ff2', '#0f9d58', '#7c3aed', '#f59e0b', '#111827', '#ffffff'];

  var opener = document.createElement('button');
  opener.type = 'button';
  opener.className = 'yn-open';
  opener.setAttribute('aria-label', 'Drawing tools');
  opener.innerHTML = IC.pen;

  var dock = document.createElement('div');
  dock.className = 'yn-dock';
  dock.innerHTML = '<div class="yn-head"><b>Draw</b>'
      + '<button type="button" class="yn-x" id="ynClose" aria-label="Close tools">' + IC.x + '</button></div>'
    + '<div class="yn-row" id="ynTools">'
      + TOOLS.map(function (t) {
          return '<button type="button" class="yn-tool" data-tool="' + t[0] + '">' + IC[t[0]] + '<span>' + t[1] + '</span></button>';
        }).join('')
    + '</div>'
    + '<div class="yn-row" id="ynColors">'
      + PRESETS.map(function (c) {
          return '<button type="button" class="yn-sw" data-c="' + c + '" style="background:' + c + '"></button>';
        }).join('')
      + '<span class="yn-cw" title="Pick any colour"><input type="color" id="ynPick" value="' + color + '"></span>'
    + '</div>'
    + '<div class="yn-row" id="ynSizes">'
      + [0, 1, 2].map(function (i) {
          return '<button type="button" class="yn-size" data-s="' + i + '"><i style="width:' + (4 + i * 4) + 'px;height:' + (4 + i * 4) + 'px"></i></button>';
        }).join('')
    + '</div>'
    + '<div class="yn-row">'
      + '<button type="button" class="yn-ic wide" id="ynUndo">' + IC.undo + 'Undo</button>'
      + '<button type="button" class="yn-ic wide" id="ynClear">' + IC.trash + 'Clear</button>'
    + '</div>';

  function setTool(t) {
    tool = (tool === t) ? null : t;
    cv.classList.toggle('on', !!tool && tool !== 'laser');
    lz.classList.toggle('on', tool === 'laser');
    opener.classList.toggle('on', !!tool);
    if (tool && tool !== 'laser') sizePen();
    syncDock();
    if (tool) hideChip();
  }
  function syncDock() {
    var p = P();
    var btns = dock.querySelectorAll('.yn-tool');
    for (var i = 0; i < btns.length; i++) btns[i].classList.toggle('on', btns[i].getAttribute('data-tool') === tool);
    var sws = dock.querySelectorAll('.yn-sw');
    for (var j = 0; j < sws.length; j++) {
      var c = sws[j].getAttribute('data-c');
      sws[j].classList.toggle('on', String(c).toLowerCase() === String(color).toLowerCase());
    }
    var sz = dock.querySelectorAll('.yn-size');
    for (var k = 0; k < sz.length; k++) sz[k].classList.toggle('on', +sz[k].getAttribute('data-s') === sizeIdx);
    var u = document.getElementById('ynUndo');
    if (u) u.style.opacity = p.pen.length ? '1' : '.45';
    var pk = document.getElementById('ynPick');
    if (pk) pk.value = color;
  }
  function openDock(on) {
    dock.classList.toggle('open', on);
    opener.style.display = on ? 'none' : 'grid';
    if (on) { sizePen(); syncDock(); }
  }

  function startNotes() {
    upgrade();
    document.body.appendChild(cv);
    document.body.appendChild(lz);
    document.body.appendChild(opener);
    document.body.appendChild(dock);
    sizePen(); sizeLz();
    applyHighlights();
    syncDock();

    opener.addEventListener('click', function () { openDock(true); });
    document.getElementById('ynClose').addEventListener('click', function () { openDock(false); });

    var tbtns = dock.querySelectorAll('.yn-tool');
    for (var i = 0; i < tbtns.length; i++) {
      tbtns[i].addEventListener('click', function () {
        var t = this.getAttribute('data-tool');
        setTool(t);
        var names = { pen: 'Pen', pencil: 'Pencil', marker: 'Marker', eraser: 'Eraser', laser: 'Laser pointer' };
        toast(tool ? names[t] + ' on' : 'Drawing off');
      });
    }
    var sws = dock.querySelectorAll('.yn-sw');
    for (var j = 0; j < sws.length; j++) {
      sws[j].addEventListener('click', function () {
        color = this.getAttribute('data-c');
        if (tool === 'eraser') setTool('pen');
        savePrefs(); syncDock();
      });
    }
    var pk = document.getElementById('ynPick');
    pk.addEventListener('input', function () {
      color = this.value;
      if (tool === 'eraser') setTool('pen');
      savePrefs(); syncDock();
    });
    var szs = dock.querySelectorAll('.yn-size');
    for (var k = 0; k < szs.length; k++) {
      szs[k].addEventListener('click', function () {
        sizeIdx = +this.getAttribute('data-s');
        savePrefs(); syncDock();
      });
    }
    document.getElementById('ynUndo').addEventListener('click', function () {
      var p = P();
      if (!p.pen.length) { toast('Nothing to undo'); return; }
      p.pen.pop(); save(); redrawPen(); syncDock();
      toast('Stroke removed');
    });
    document.getElementById('ynClear').addEventListener('click', function () {
      var p = P();
      if (!p.pen.length && !p.hl.length) { toast('Nothing saved here'); return; }
      if (!confirm('Clear your highlights and pen marks on this page?')) return;
      p.pen = []; p.hl = []; if (p.notes) delete p.notes; save();
      var marks = document.querySelectorAll('mark.yn-hl');
      for (var i = 0; i < marks.length; i++) {
        var mk = marks[i], par = mk.parentNode;
        while (mk.firstChild) par.insertBefore(mk.firstChild, mk);
        par.removeChild(mk); par.normalize();
      }
      redrawPen(); syncDock();
      toast('Cleared');
    });

    var ro = null, lastH = 0;
    if (window.ResizeObserver) {
      ro = new ResizeObserver(function () {
        var h = docH();
        if (Math.abs(h - lastH) > 40) { lastH = h; sizePen(); }
      });
      ro.observe(document.body);
    }
    window.addEventListener('resize', function () { sizePen(); sizeLz(); });
    window.addEventListener('orientationchange', function () { setTimeout(function () { sizePen(); sizeLz(); }, 350); });
    setInterval(function () {
      var h = docH();
      if (Math.abs(h - cv.clientHeight) > 60) sizePen();
    }, 1500);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startNotes);
  else startNotes();
})();

/* shared site chrome: the M lockup in the header and the notifications bell */
(function () {
  if (document.getElementById('cl-loader')) return;
  var s = document.createElement('script');
  s.id = 'cl-loader'; s.src = 'chrome.js?v=2'; s.defer = true;
  document.head.appendChild(s);
})();
