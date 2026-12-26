/* مزامنة التقدم بين الأجهزة بكود ربط — من غير تسجيل دخول. */
(function () {
  var PROJ = "med-files-progress";
  var API_KEY = "AIzaSyC9kCm9KSbxRH-7HWDwseS1Q_t4iUq9nkw";
  var BASE = "https://firestore.googleapis.com/v1/projects/" + PROJ + "/databases/(default)/documents/sync/";
  var CODE_KEY = "medicosis:pair";
  var TS_KEY = "medicosis:_ts";
  var SCOPE = /^(medicosis:|embryo_wrong_v1$)/;
  var RELOAD_FLAG = "medicosis:_pulled";

  function ls(fn) { try { return fn(); } catch (e) { return null; } }
  function getCode() { return ls(function () { return localStorage.getItem(CODE_KEY); }) || ""; }
  function setCode(c) { ls(function () { localStorage.setItem(CODE_KEY, c); }); }

  function readTS() { return ls(function () { return JSON.parse(localStorage.getItem(TS_KEY) || "{}"); }) || {}; }
  function writeTS(t) { ls(function () { localStorage.setItem(TS_KEY, JSON.stringify(t)); }); }
  function touch(k) { var t = readTS(); t[k] = Date.now(); writeTS(t); }

  function localState() {
    var v = {}, t = readTS();
    ls(function () {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (!k || k === TS_KEY || k === CODE_KEY || !SCOPE.test(k)) continue;
        var raw = localStorage.getItem(k);
        try { v[k] = JSON.parse(raw); } catch (e) { v[k] = raw; }
        if (!t[k]) t[k] = 0;
      }
    });
    writeTS(t);
    return { v: v, t: t };
  }

  function union(a, b) {
    var seen = {}, out = [];
    (a || []).concat(b || []).forEach(function (x) {
      var j = JSON.stringify(x);
      if (!seen[j]) { seen[j] = 1; out.push(x); }
    });
    return out;
  }

  function merge(local, remote) {
    var lv = local.v || {}, lt = local.t || {}, rv = remote.v || {}, rt = remote.t || {}, out = { v: {}, t: {} };
    Object.keys(lv).concat(Object.keys(rv)).filter(function (k, i, a) { return a.indexOf(k) === i; }).forEach(function (k) {
      var inL = k in lv, inR = k in rv;
      if (!inR) { out.v[k] = lv[k]; out.t[k] = lt[k] || 0; return; }
      if (!inL) { out.v[k] = rv[k]; out.t[k] = rt[k] || 0; return; }
      if (Array.isArray(lv[k]) && Array.isArray(rv[k])) {
        out.v[k] = union(lv[k], rv[k]);
        out.t[k] = Math.max(lt[k] || 0, rt[k] || 0);
        return;
      }
      if ((rt[k] || 0) > (lt[k] || 0)) { out.v[k] = rv[k]; out.t[k] = rt[k]; }
      else { out.v[k] = lv[k]; out.t[k] = lt[k] || 0; }
    });
    return out;
  }

  function differs(a, b) {
    var av = a.v || {}, bv = b.v || {};
    var ks = Object.keys(av).concat(Object.keys(bv));
    for (var i = 0; i < ks.length; i++) {
      if (JSON.stringify(av[ks[i]]) !== JSON.stringify(bv[ks[i]])) return true;
    }
    return false;
  }

  function apply(m) {
    ls(function () {
      Object.keys(m.v).forEach(function (k) { localStorage.setItem(k, JSON.stringify(m.v[k])); });
      localStorage.setItem(TS_KEY, JSON.stringify(m.t));
    });
  }

  var rawSet = localStorage.setItem.bind(localStorage);
  try {
    localStorage.setItem = function (k, v) {
      rawSet(k, v);
      if (k && k !== TS_KEY && k !== CODE_KEY && SCOPE.test(k)) { touch(k); if (getCode()) push(false); }
    };
  } catch (e) {}

  /* ---------- firestore over REST ---------- */
  function pull() {
    var code = getCode();
    if (!code) return Promise.resolve();
    return fetch(BASE + encodeURIComponent(code) + "?key=" + API_KEY)
      .then(function (r) { return r.status === 404 ? null : r.json(); })
      .then(function (doc) {
        var local = localState();
        var remote = { v: {}, t: {} };
        try {
          var f = doc && doc.fields && doc.fields.json && doc.fields.json.stringValue;
          if (f) remote = JSON.parse(f);
        } catch (e) {}
        var m = merge(local, remote);
        if (differs(local, m)) {
          apply(m);
          if (!sessionStorage.getItem(RELOAD_FLAG)) {
            sessionStorage.setItem(RELOAD_FLAG, "1");
            location.reload();
            return;
          }
        }
        return push(true);
      })
      .catch(function () {});
  }

  var timer = null;
  function push(now) {
    var code = getCode();
    if (!code) return Promise.resolve();
    clearTimeout(timer);
    return new Promise(function (res) {
      timer = setTimeout(function () {
        var st = localState();
        var body = JSON.stringify({
          fields: {
            json: { stringValue: JSON.stringify(st) },
            at: { integerValue: String(Date.now()) }
          }
        });
        fetch(BASE + encodeURIComponent(code) + "?key=" + API_KEY, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: body
        }).then(function () { res(true); }).catch(function () { res(false); });
      }, now ? 0 : 1500);
    });
  }

  /* ---------- ui ---------- */
  function newCode() {
    var abc = "abcdefghjkmnpqrstuvwxyz23456789", out = "", buf = new Uint8Array(12);
    (window.crypto || {}).getRandomValues ? crypto.getRandomValues(buf) : buf.forEach(function (_, i) { buf[i] = Math.floor(Math.random() * 256); });
    for (var i = 0; i < 12; i++) out += abc[buf[i] % abc.length];
    return out.slice(0, 4) + "-" + out.slice(4, 8) + "-" + out.slice(8, 12);
  }

  function panel() {
    var p = document.getElementById("mf-sync-panel");
    if (p) { p.remove(); return; }
    var code = getCode();
    p = document.createElement("div");
    p.id = "mf-sync-panel";
    p.dir = "rtl";
    p.style.cssText = "position:fixed;inset-inline-start:10px;bottom:58px;z-index:61;width:min(320px,92vw);background:#fff;border:1px solid #cfd9e6;border-radius:16px;padding:14px;box-shadow:0 8px 28px rgba(15,43,70,.22);font:14px/1.7 system-ui,Tahoma,sans-serif;color:#16202b;text-align:right";
    var html = "";
    if (code) {
      html += '<div style="font-weight:800;margin-bottom:6px">مزامنة التقدم</div>';
      html += '<div style="font-size:12.5px;color:#5b6b7c;margin-bottom:6px">الكود بتاعك — اكتبه على أي جهاز تاني عشان التقدم يتزامن.</div>';
      html += '<div style="display:flex;gap:8px;align-items:center;margin-bottom:10px"><code id="mf-code" style="flex:1;font:700 15px/1.6 ui-monospace,monospace;letter-spacing:.5px;background:#f4f7fb;border:1px solid #dde5ee;border-radius:10px;padding:7px 9px;text-align:center;direction:ltr">' + code + "</code>";
      html += '<button id="mf-copy" type="button" style="font:inherit;font-size:12.5px;font-weight:800;padding:7px 12px;border-radius:10px;border:1px solid #cfd9e6;background:#fff;cursor:pointer">نسخ</button></div>';
      html += '<div style="font-size:12.5px;color:#5b6b7c;margin-bottom:6px">أو اربط بكود جهاز تاني:</div>';
    } else {
      html += '<div style="font-weight:800;margin-bottom:6px">مزامنة التقدم</div>';
      html += '<div style="font-size:12.5px;color:#5b6b7c;margin-bottom:8px">اعمل كود، وبعدين اكتبه على جهازك التاني عشان تقدمك يتزامن بينهم.</div>';
    }
    html += '<div style="display:flex;gap:8px;margin-bottom:8px"><input id="mf-in" placeholder="xxxx-xxxx-xxxx" style="flex:1;font:inherit;font-size:13px;padding:7px 9px;border:1px solid #cfd9e6;border-radius:10px;direction:ltr;text-align:center"><button id="mf-link" type="button" style="font:inherit;font-size:12.5px;font-weight:800;padding:7px 12px;border-radius:10px;border:0;background:#1d4ed8;color:#fff;cursor:pointer">ربط</button></div>';
    if (!code) html += '<button id="mf-make" type="button" style="width:100%;font:inherit;font-size:13px;font-weight:800;padding:9px;border-radius:10px;border:1px solid #cfd9e6;background:#f4f7fb;cursor:pointer;margin-bottom:6px">اعمل كود جديد</button>';
    html += '<div id="mf-msg" style="font-size:12px;color:#0f7a3d;min-height:18px"></div>';
    if (code) html += '<button id="mf-off" type="button" style="width:100%;font:inherit;font-size:12px;padding:6px;border:0;background:transparent;color:#b3261e;cursor:pointer">إيقاف المزامنة على الجهاز ده</button>';
    p.innerHTML = html;
    document.body.appendChild(p);

    function msg(t, bad) { var m = p.querySelector("#mf-msg"); m.textContent = t; m.style.color = bad ? "#b3261e" : "#0f7a3d"; }
    var mk = p.querySelector("#mf-make");
    if (mk) mk.onclick = function () {
      var c = newCode(); setCode(c);
      push(true).then(function (ok) {
        if (chip) chip.textContent = "متزامن";
        p.remove(); panel();
        var m2 = document.querySelector("#mf-msg");
        if (m2) { m2.textContent = ok ? "الكود جاهز" : "مش قادر أوصل للسيرفر، جرّب تاني"; }
      });
    };
    var cp = p.querySelector("#mf-copy");
    if (cp) cp.onclick = function () {
      var txt = getCode();
      var done = function () { msg("اتنسخ"); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, function () { msg("انسخه بإيدك: " + txt, true); });
      else msg("انسخه بإيدك: " + txt);
    };
    p.querySelector("#mf-link").onclick = function () {
      var v = (p.querySelector("#mf-in").value || "").trim().toLowerCase();
      if (!/^[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}$/.test(v)) return msg("الكود مش مظبوط", true);
      setCode(v);
      msg("بيجيب تقدمك…");
      pull().then(function () { p.remove(); });
    };
    var off = p.querySelector("#mf-off");
    if (off) off.onclick = function () {
      ls(function () { localStorage.removeItem(CODE_KEY); });
      p.remove(); mount(true);
    };
  }

  var chip = null;
  function mount(reset) {
    if (reset && chip) { chip.remove(); chip = null; }
    if (chip || !document.body) return;
    chip = document.createElement("button");
    chip.type = "button";
    chip.id = "mf-sync";
    chip.textContent = getCode() ? "متزامن" : "مزامنة";
    chip.style.cssText = "position:fixed;inset-inline-start:12px;bottom:12px;z-index:60;font:inherit;font-size:12.5px;font-weight:800;padding:8px 14px;border-radius:999px;border:1px solid #cfd9e6;background:#fff;color:#0f2b46;box-shadow:0 3px 12px rgba(15,43,70,.15);cursor:pointer;opacity:.95";
    chip.addEventListener("click", panel);
    document.body.appendChild(chip);
  }

  function boot() {
    mount();
    if (!getCode()) return;
    pull();
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "hidden") push(true);
      else pull();
    });
    window.addEventListener("online", function () { pull(); });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
