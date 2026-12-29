/* Site chrome shared by the home page and all 16 lecture pages:
   the M lockup in the header, and the notifications bell with its panel. */
(function () {
  if (window.__chrome) return;
  window.__chrome = 1;
  var GREEN = '#0f3b36', GOLD = '#f8c020', CREAM = '#fffdf6';
  var SEEN = 'medicosis.news.seen';

  var TILE = '<svg class="mk-tile" viewBox="0 0 100 100" aria-hidden="true"><rect x="2" y="2" width="96" height="96" rx="24" fill="' + GREEN + '" stroke="' + GOLD + '" stroke-opacity=".55" stroke-width="3"/><path d="M27 80 V26 L50 60 L73 26 V80" fill="none" stroke="' + GOLD + '" stroke-width="11"/></svg>';
  var BELL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.2 9.4a5.8 5.8 0 0 1 11.6 0c0 4.6 1.9 5.9 1.9 5.9H4.3s1.9-1.3 1.9-5.9"/><path d="M10 19.4a2.1 2.1 0 0 0 4 0"/></svg>';

  var CSS = ''
    + '.cl-lock{display:inline-flex;align-items:center;gap:7px;margin:0 8px 0 0;flex:0 0 auto;text-decoration:none;color:inherit}'
    + '.cl-lock .mk-tile{width:24px;height:24px;display:block;flex:0 0 auto}'
    + '.cl-lock .mk-word{font:900 12.5px/1 "Segoe UI",system-ui,sans-serif;letter-spacing:.06em;color:' + GREEN + ';white-space:nowrap}'
    + '.dark .cl-lock .mk-word{color:' + CREAM + '}'
    + '.cl-bell{position:relative;display:inline-flex;align-items:center;justify-content:center;width:34px;height:34px;'
    + 'flex:0 0 auto;padding:0;margin-left:6px;border-radius:99px;cursor:pointer;background:rgba(15,59,54,.08);'
    + 'border:1px solid rgba(15,59,54,.18);color:' + GREEN + ';-webkit-tap-highlight-color:transparent}'
    + '.cl-bell svg{width:17px;height:17px;display:block}'
    + '.cl-bell .cnt{position:absolute;top:-4px;right:-4px;min-width:17px;height:17px;padding:0 4px;border-radius:99px;'
    + 'background:' + GOLD + ';color:#3d2c00;font:800 10px/17px "Segoe UI",system-ui,sans-serif;text-align:center}'
    + '.cl-bell .cnt[hidden]{display:none}'
    + '.cl-bell .dot{position:absolute;top:2px;right:3px;width:9px;height:9px;border-radius:99px;background:' + GOLD + ';'
    + 'box-shadow:0 0 0 2px rgba(255,253,246,.55);animation:clpulse 2.4s ease-in-out infinite}'
    + '.cl-bell .dot[hidden]{display:none}'
    + '.topbar .cl-bell .dot{box-shadow:0 0 0 2px rgba(15,59,54,.45)}'
    + '@keyframes clpulse{0%,100%{opacity:1}50%{opacity:.5}}'
    + '@media (prefers-reduced-motion:reduce){.cl-bell .dot{animation:none}}'
    + '.topbar .cl-bell{background:rgba(255,255,255,.12);border-color:rgba(255,255,255,.2);color:' + CREAM + '}'
    + '.cl-panel{position:fixed;z-index:120;top:64px;right:14px;width:min(380px,calc(100vw - 24px));max-height:min(70vh,520px);'
    + 'overflow:auto;background:' + CREAM + ';border:1px solid rgba(15,59,54,.16);border-radius:16px;'
    + 'box-shadow:0 24px 50px rgba(10,42,38,.28);padding:14px;color:#172033}'
    + '.cl-panel[hidden]{display:none}'
    + '.cl-panel h4{margin:0 0 2px;font:800 14px/1.2 "Segoe UI",system-ui,sans-serif;color:' + GREEN + '}'
    + '.cl-panel .cl-empty{margin:2px 2px 6px;font:600 12.5px/1.55 "Segoe UI",system-ui,sans-serif;color:#6b7280}'
    + '.cl-panel .sub{display:block;font:600 11.5px/1.3 "Segoe UI",system-ui,sans-serif;color:#8a8f98;margin-bottom:11px}'
    + '.cl-row{display:flex;gap:10px;align-items:flex-start;background:#fff;border:1px solid rgba(15,59,54,.12);'
    + 'border-radius:12px;padding:10px 11px;margin-bottom:8px;text-decoration:none;color:inherit;'
    + 'box-shadow:0 2px 6px rgba(15,59,54,.05)}'
    + '.cl-row:last-child{margin-bottom:0}'
    + '.cl-row:hover{border-color:rgba(15,59,54,.3)}'
    + '.cl-ico{flex:0 0 auto;width:30px;height:30px;border-radius:9px;background:rgba(248,192,32,.18);color:#8a6a00;'
    + 'display:flex;align-items:center;justify-content:center;font-size:14px}'
    + '.cl-ico svg{width:15px;height:15px}'
    + '.cl-txt{min-width:0;display:flex;flex-direction:column;gap:3px}'
    + '.cl-t{font:800 13px/1.3 "Segoe UI",system-ui,sans-serif;color:' + GREEN + '}'
    + '.cl-e{font:500 11.5px/1.4 "Segoe UI",system-ui,sans-serif;color:#7b8189}'
    + '.newpill{display:inline-block;margin-inline-start:6px;padding:1px 6px;border-radius:99px;background:' + GOLD + ';'
    + 'color:#4a3700;font:800 9.5px/1.5 "Segoe UI",system-ui,sans-serif;letter-spacing:.08em;vertical-align:middle}'
    + '@media (max-width:600px){.cl-lock .mk-word{display:none}}'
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
    + '@media (max-width:560px){.cl-home{width:30px;height:30px;margin-left:2px}.cl-home svg{width:15px;height:15px}}'
    + '@media print{.cl-bell,.cl-panel,.newpill,.cl-home,.cl-homerow{display:none!important}}';

  function addCSS() {
    var st = document.createElement('style');
    st.id = 'cl-style';
    st.appendChild(document.createTextNode(CSS));
    document.head.appendChild(st);
  }

  function lockup() {
    var a = document.createElement('span');
    a.className = 'cl-lock';
    a.innerHTML = TILE + '<span class="mk-word">MEDICOSIS</span>';
    return a;
  }

  var news = null, panel = null, bell = null;
  /* every file that was already on the site when the baseline was set counts as seen,
     on every device, so the bell starts at zero and nothing carries NEW until a real addition */
  var BASE = 0;

  function seenAt() { try { return +(localStorage.getItem(SEEN) || 0); } catch (e) { return 0; } }
  function markSeen() { try { localStorage.setItem(SEEN, String(Date.now())); } catch (e) {} }

  function isFresh(n) {
    var t = new Date(n.at).getTime();
    if (!isFinite(t)) return false;
    var days = (n.days > 0 ? n.days : 14);
    return Date.now() - t <= days * 864e5;
  }

  function unread() {
    if (!news) return 0;
    var s = seenAt();
    if (!s) return 0;                    /* never opened the panel on this device: no badge */
    var t = Math.max(s, BASE);
    return news.filter(function (n) { return new Date(n.at).getTime() > t; }).length;
  }

  function when(iso) {
    var d = new Date(iso), now = Date.now(), diff = now - d.getTime();
    if (diff < 36e5) return 'Added just now';
    if (diff < 864e5) return 'Added ' + Math.round(diff / 36e5) + ' h ago';
    var days = Math.round(diff / 864e5);
    if (days === 1) return 'Added yesterday';
    if (days < 30) return 'Added ' + days + ' days ago';
    return 'Added ' + d.toLocaleDateString();
  }

  function buildPanel() {
    panel = document.createElement('div');
    panel.className = 'cl-panel';
    panel.hidden = true;
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'Recent additions');
    document.body.appendChild(panel);
    panel.addEventListener('click', function (e) { e.stopPropagation(); });
  }

  function paintPanel() {
    if (!panel || !news) return;
    var fresh = news.filter(isFresh);
    if (!fresh.length) {
      panel.innerHTML = '<h4>Recent additions</h4><span class="sub">Nothing new yet</span>'
        + '<p class="cl-empty">New files will appear here as they are added.</p>';
      return;
    }
    var rows = fresh.slice(0, 12).map(function (n) {
      return '<a class="cl-row" href="' + n.file + '">'
        + '<span class="cl-ico">' + BELL + '</span>'
        + '<span class="cl-txt"><span class="cl-t">' + n.title + '</span>'
        + '<span class="cl-e">' + n.module + ' · ' + when(n.at) + '</span></span></a>';
    }).join('');
    panel.innerHTML = '<h4>Recent additions</h4><span class="sub">Newest first · ' + news.length + ' in the library</span>' + rows;
  }

  function syncCount() {
    if (!bell) return;
    var c = bell.querySelector('.cnt'), d = bell.querySelector('.dot');
    var n = unread();
    /* a device that never opened the panel has no baseline to count from, so it gets a dot
       (something was added inside the window); a device that opened before gets the number */
    var fresh = !!(news && news.filter(isFresh).length);
    var dot = !seenAt() && fresh;
    c.textContent = n;
    c.hidden = dot || n === 0;
    if (d) d.hidden = !dot;
    bell.setAttribute('aria-label', (dot || n > 0) ? 'Recent additions, new' : 'Recent additions');
  }

  function toggle(open) {
    if (!panel) return;
    var on = typeof open === 'boolean' ? open : panel.hidden;
    panel.hidden = !on;
    if (bell) bell.setAttribute('aria-expanded', on ? 'true' : 'false');
    if (on) { paintPanel(); markSeen(); syncCount(); }
  }

  function makeBell() {
    bell = document.createElement('button');
    bell.type = 'button';
    bell.className = 'cl-bell';
    bell.setAttribute('aria-label', 'Recent additions');
    bell.setAttribute('aria-expanded', 'false');
    bell.innerHTML = BELL + '<span class="cnt" hidden>0</span><span class="dot" hidden></span>';
    bell.addEventListener('click', function (e) { e.stopPropagation(); toggle(); });
    document.addEventListener('click', function () { if (panel && !panel.hidden) toggle(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && panel && !panel.hidden) toggle(false); });
    return bell;
  }

  function placeHome() {
    var nav = document.querySelector('.topbar-in .nav');
    if (!nav) return false;
    var go = nav.querySelector('.go');
    nav.insertBefore(makeBell(), go || null);
    return true;
  }

  function placeLecture() {
    var tools = document.querySelector('.tools') || document.querySelector('.top');
    if (!tools) return false;
    tools.insertBefore(lockup(), tools.firstChild);
    /* the notifications bell lives on the home page only */
    return true;
  }

  function markNew() {
    if (!news) return;
    /* only the single newest addition is ever flagged, and only while it is inside its window */
    var now = Date.now(), top = null, topT = 0;
    news.forEach(function (n) {
      if (!n || !n.file) return;
      var t = new Date(n.at).getTime();
      if (!isFinite(t) || t > now) return;
      var days = (n.days > 0 ? n.days : 14);
      if (now - t > days * 864e5) return;
      if (t > topT) { topT = t; top = n; }
    });
    if (!top) return;
    var links = document.querySelectorAll('a[href]');
    for (var i = 0; i < links.length; i++) {
      var a = links[i], f = (a.getAttribute('href') || '').split('/').pop().split('?')[0];
      if (f !== top.file) continue;
      if (a.closest('.newbar')) continue;
      if (a.querySelector('.newpill')) continue;
      var s = document.createElement('span');
      s.className = 'newpill'; s.textContent = 'NEW';
      a.appendChild(s);
    }
  }

  var HOUSE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.3 11.6 12 2.2l9.7 9.4"/><path d="M5.1 10.4v9.9a1.5 1.5 0 0 0 1.5 1.5h10.8a1.5 1.5 0 0 0 1.5-1.5v-9.9"/></svg>';

  function makeHome() {
    var a = document.createElement('a');
    a.className = 'cl-home';
    a.href = 'index.html';
    a.setAttribute('aria-label', 'Home');
    a.title = 'Home';
    a.innerHTML = HOUSE;
    return a;
  }

  /* the home page ships its own button; every other page gets one inside a real control row */
  function vis(el) {
    if (!el || !el.getBoundingClientRect) return false;
    var r = el.getBoundingClientRect(), cs = window.getComputedStyle(el);
    return r.width > 2 && r.height > 2 && cs.display !== 'none' && cs.visibility !== 'hidden' && cs.opacity !== '0';
  }

  var TARGETS = ['.cl-bell', '#topbar .bar-row', '#top', '.tools', '#topbar', '.nav', '.tb', '#yn-theme', 'header.top'];

  function findRow() {
    for (var i = 0; i < TARGETS.length; i++) {
      var els = document.querySelectorAll(TARGETS[i]);
      for (var j = 0; j < els.length; j++) {
        var el = els[j];
        if (!vis(el)) continue;
        var host = el;
        if (i === 0 && el.parentNode && vis(el.parentNode)) host = el.parentNode;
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

  function placeHomeIn(a) {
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

  function placeHomeBtn() {
    if (document.querySelector('.cl-home')) return;
    var a = makeHome();
    placeHomeIn(a);
    [120, 400, 900, 1600, 2600, 4000].forEach(function (t) {
      setTimeout(function () { if (a.parentNode) placeHomeIn(a); }, t);
    });
  }

  /* news.json is re-read on every visit, on tab return and every minute while the page
     stays open, so a file added now shows in the bell without a reload */
  var lastFetch = 0;
  function loadNews(first) {
    lastFetch = Date.now();
    return fetch('news.json?t=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (!d) return;
        BASE = d.base ? new Date(d.base).getTime() : 0;
        news = (d.items || []).slice();
        news.sort(function (a, b) { return new Date(b.at) - new Date(a.at); });
        syncCount(); markNew();
        if (panel && !panel.hidden) paintPanel();
        if (first) {
          var app = document.getElementById('app');
          if (app && window.MutationObserver) {
            new MutationObserver(function () { markNew(); }).observe(app, { childList: true, subtree: true });
          }
        }
      })
      .catch(function () {});
  }

  function refreshNews(force) {
    if (document.visibilityState === 'hidden') return;
    if (!force && Date.now() - lastFetch < 15000) return;
    loadNews(false);
  }

  function boot() {
    addCSS();
    var isHome = !!document.querySelector('.topbar');
    if (isHome) placeHome(); else placeLecture();
    placeHomeBtn();
    buildPanel();
    loadNews(true);
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') refreshNews(true);
    });
    window.addEventListener('pageshow', function (e) { if (e.persisted) refreshNews(true); });
    window.addEventListener('focus', function () { refreshNews(false); });
    setInterval(function () { refreshNews(false); }, 60000);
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
