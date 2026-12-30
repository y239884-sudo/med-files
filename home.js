/* Study progress: load the shared saver on any page that has answerable questions.
   Pages that already include progress.js skip this; pages that do not get it from
   here, so answers, the wrong-question list and the resume point work everywhere. */
(function () {
  if (window.__mprogBoot) return;
  window.__mprogBoot = 1;
  var tries = 0;
  function needs() {
    try {
      if (window.__mprogLoaded) return false;
      if (document.querySelector('script[src*="progress.js?v=2"]')) return false;
      return !!document.querySelector('.opt,.o,.choice,[data-l],[data-c]');
    } catch (e) { return false; }
  }
  function load() {
    if (!needs()) return;
    var s = document.createElement('script');
    s.src = 'progress.js?v=2';
    s.async = true;
    (document.head || document.documentElement).appendChild(s);
  }
  function tick() {
    if (window.__mprogLoaded) return;
    if (needs()) { load(); return; }
    if (tries++ < 24) setTimeout(tick, 500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tick);
  else tick();
})();

/* Home button for every page.
   It is always placed inside a real control row (bell row, top bar, tools row) so it
   never sits on top of content. If the page has no such row, it takes a reserved slot
   in the page header / top of the content area. No fixed or absolute positioning. */
(function () {
  if (window.__medHome) return;
  window.__medHome = 1;
  if (document.querySelector('.cl-home')) return;

  var HOUSE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.3 11.6 12 2.2l9.7 9.4"/><path d="M5.1 10.4v9.9a1.5 1.5 0 0 0 1.5 1.5h10.8a1.5 1.5 0 0 0 1.5-1.5v-9.9"/></svg>';

  var CSS = ''
    + '.cl-home{display:inline-flex;align-items:center;justify-content:center;width:34px;height:34px;box-sizing:border-box;'
    + 'flex:0 0 auto;padding:0!important;margin:0 0 0 2px;border-radius:99px;cursor:pointer;text-decoration:none;'
    + 'background:rgba(15,59,54,.06);border:1px solid rgba(248,192,32,.85);color:#0f3b36;-webkit-tap-highlight-color:transparent}'
    + '.cl-home svg{width:17px;height:17px;display:block;margin:0!important}'
    + '.cl-home:hover{background:rgba(15,59,54,.12)}'
    + '.dark .cl-home{background:rgba(255,255,255,.10);color:#fffdf6}'
    + '.cl-homerow{display:flex;direction:ltr;justify-content:flex-end;align-items:center;gap:6px;width:100%;'
    + 'margin:0 0 8px;padding:0;box-sizing:border-box}'
    + '.cl-homerow .cl-home{margin:0}'
    + 'header.top>.cl-homerow{margin:0 0 10px}'
    + 'header.top.cl-has-home{display:grid;grid-template-columns:auto 1fr;column-gap:10px;align-items:start}'
    + 'header.top.cl-has-home>.cl-home{grid-column:1;grid-row:1;margin:2px 0 0}'
    + 'header.top.cl-has-home>*:not(.cl-home){grid-column:2}'
    + '@media (max-width:560px){.cl-home{width:30px;height:30px}.cl-home svg{width:15px;height:15px}}'
    + '@media print{.cl-home,.cl-homerow{display:none!important}}';

  function addCSS() {
    if (document.getElementById('med-home-style')) return;
    var st = document.createElement('style');
    st.id = 'med-home-style';
    st.appendChild(document.createTextNode(CSS));
    document.head.appendChild(st);
  }

  function make() {
    var a = document.createElement('a');
    a.className = 'cl-home';
    a.href = 'index.html';
    a.setAttribute('aria-label', 'Home');
    a.title = 'Home';
    a.innerHTML = HOUSE;
    return a;
  }

  function vis(el) {
    if (!el || !el.getBoundingClientRect) return false;
    var r = el.getBoundingClientRect(), cs = window.getComputedStyle(el);
    return r.width > 2 && r.height > 2 && cs.display !== 'none' && cs.visibility !== 'hidden' && cs.opacity !== '0';
  }

  /* the rows a page can offer, best first */
  var TARGETS = ['.cl-bell', '#topbar .bar-row', '#top', '.tools', '#topbar', '.nav', '.tb', '#yn-theme', 'header.top'];

  function findRow() {
    for (var i = 0; i < TARGETS.length; i++) {
      var els = document.querySelectorAll(TARGETS[i]);
      for (var j = 0; j < els.length; j++) {
        var el = els[j];
        if (!vis(el)) continue;
        var host = el;
        if (i === 0 && el.parentNode && vis(el.parentNode)) host = el.parentNode;   /* the bell's own row */
        var d = window.getComputedStyle(host).display;
        var isHeader = /(^|\s)top(\s|$)/.test(host.className || '') && host.tagName === 'HEADER';
        return { el: host, flex: /flex|grid/.test(d), grid: (!/flex|grid/.test(d) && isHeader) };
      }
    }
    return null;
  }

  function findHost() {
    var list = ['header.top', 'main', '.wrap', '#app', '.content'];
    for (var i = 0; i < list.length; i++) {
      var el = document.querySelector(list[i]);
      if (vis(el)) return el;
    }
    return document.body;
  }

  var slotRow = null;

  function place(a) {
    var t = findRow();
    if (t) {
      if (a.getAttribute('data-medplace') === 'row' && a.parentNode === t.el) return;
      if (slotRow && slotRow.parentNode) { slotRow.parentNode.removeChild(slotRow); slotRow = null; }
      a.setAttribute('data-medplace', 'row');
      a.style.order = '9';
      a.style.margin = '0';
      if (t.grid) {
        t.el.classList.add('cl-has-home');
        t.el.appendChild(a);
      } else if (t.flex) {
        t.el.appendChild(a);
      } else {
        slotRow = document.createElement('div');
        slotRow.className = 'cl-homerow';
        slotRow.appendChild(a);
        t.el.appendChild(slotRow);
      }
      return;
    }
    if (a.getAttribute('data-medplace') === 'slot' && slotRow && slotRow.parentNode) return;
    a.setAttribute('data-medplace', 'slot');
    a.style.order = '';
    a.style.margin = '0';
    slotRow = document.createElement('div');
    slotRow.className = 'cl-homerow';
    slotRow.appendChild(a);
    var host = findHost();
    host.insertBefore(slotRow, host.firstChild);
  }

  function boot() {
    addCSS();
    var a = make();
    place(a);
    [120, 400, 900, 1600, 2600, 4000].forEach(function (t) {
      setTimeout(function () { if (a.parentNode) place(a); }, t);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

/* The owner's name is a link to his Telegram chat, everywhere it appears.
   Visible text stays exactly "Yahya Ali"; no @username is shown anywhere. */
(function () {
  var A = 'https://t.me/JustYahya';
  function addCSS() {
    if (document.getElementById('yl-style')) return;
    var st = document.createElement('style');
    st.id = 'yl-style';
    st.appendChild(document.createTextNode(
      'a.yl-name{color:inherit!important;text-decoration:none!important;cursor:pointer;font:inherit}'
      + 'a.yl-name:hover,a.yl-name:focus-visible{text-decoration:underline!important;text-underline-offset:2px}'
    ));
    document.head.appendChild(st);
  }
  function walk() {
    if (!document.body) return;
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), ns = [], n;
    while ((n = w.nextNode())) ns.push(n);
    ns.forEach(function (node) {
      var p = node.parentNode;
      if (!p || !p.closest) return;
      if (p.closest('a,script,style,textarea,option,[contenteditable]')) return;
      var v = node.nodeValue || '';
      if (v.indexOf('Yahya Ali') < 0) return;
      var parts = v.split(/(Yahya\s+Ali)/);
      var frag = document.createDocumentFragment();
      parts.forEach(function (t) {
        if (/^Yahya\s+Ali$/.test(t)) {
          var a = document.createElement('a');
          a.href = A; a.target = '_blank'; a.rel = 'noopener'; a.className = 'yl-name';
          a.textContent = t;
          frag.appendChild(a);
        } else if (t) frag.appendChild(document.createTextNode(t));
      });
      p.replaceChild(frag, node);
    });
    var w2 = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), ns2 = [];
    while ((n = w2.nextNode())) ns2.push(n);
    ns2.forEach(function (node) {
      if (!node.nodeValue || node.nodeValue.indexOf('@JustYahya') < 0) return;
      node.nodeValue = node.nodeValue.replace(/@JustYahya/g, 'Telegram');
    });
  }
  function boot() { addCSS(); walk(); [500, 1500, 3000, 6000].forEach(function (t) { setTimeout(walk, t); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
