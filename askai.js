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
