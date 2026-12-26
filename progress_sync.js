/* cross-device progress sync (Firebase). local storage stays the source of truth; signing in merges. */
(function () {
  var CFG = {
    apiKey: "AIzaSyC9kCm9KSbxRH-7HWDwseS1Q_t4iUq9nkw",
    authDomain: "med-files-progress.firebaseapp.com",
    projectId: "med-files-progress",
    storageBucket: "med-files-progress.firebasestorage.app",
    messagingSenderId: "540558362710",
    appId: "1:540558362710:web:4299b7084a0d5594ca53f7"
  };
  var SDK = "https://www.gstatic.com/firebasejs/10.12.2/";
  var TS_KEY = "medicosis:_ts";
  var SCOPE = /^(medicosis:|embryo_wrong_v1$|cvs_|micro_)/;
  var reloadFlag = "medicosis:_synced_once";

  function ls(fn) { try { return fn(); } catch (e) { return null; } }
  function readTS() { return ls(function () { return JSON.parse(localStorage.getItem(TS_KEY) || "{}"); }) || {}; }
  function writeTS(t) { ls(function () { localStorage.setItem(TS_KEY, JSON.stringify(t)); }); }
  function touch(k) { var t = readTS(); t[k] = Date.now(); writeTS(t); }
  function keys() {
    var out = [], t = readTS();
    ls(function () {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && k !== TS_KEY && SCOPE.test(k)) out.push(k);
      }
    });
    return out;
  }
  function localState() {
    var s = {}, t = readTS();
    keys().forEach(function (k) {
      var v = ls(function () { return localStorage.getItem(k); });
      if (v === null) return;
      try { s[k] = JSON.parse(v); } catch (e) { s[k] = v; }
      if (!t[k]) t[k] = 0;
    });
    writeTS(t);
    return { v: s, t: t };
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
    var out = { v: {}, t: {} };
    var lv = local.v || {}, lt = local.t || {}, rv = remote.v || {}, rt = remote.t || {};
    var ks = Object.keys(lv).concat(Object.keys(rv)).filter(function (k, i, a) { return a.indexOf(k) === i; });
    ks.forEach(function (k) {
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
  function changed(local, merged) {
    var lv = local.v || {};
    return Object.keys(merged.v).some(function (k) {
      return JSON.stringify(lv[k]) !== JSON.stringify(merged.v[k]);
    });
  }
  function apply(merged) {
    ls(function () {
      Object.keys(merged.v).forEach(function (k) {
        localStorage.setItem(k, JSON.stringify(merged.v[k]));
      });
      localStorage.setItem(TS_KEY, JSON.stringify(merged.t));
    });
  }

  /* catch every page write so we know when a key changed */
  var rawSet = localStorage.setItem.bind(localStorage);
  try {
    localStorage.setItem = function (k, v) {
      rawSet(k, v);
      if (k && k !== TS_KEY && SCOPE.test(k)) touch(k);
    };
  } catch (e) {}

  var fb = null, user = null, pushTimer = null, chip = null, busy = false;

  function chipText(txt, cls) {
    if (!chip) return;
    chip.textContent = txt;
    chip.setAttribute("data-state", cls || "");
  }
  function mountChip() {
    if (chip || !document.body) return;
    chip = document.createElement("button");
    chip.type = "button";
    chip.id = "mf-sync";
    chip.style.cssText = "position:fixed;inset-inline-start:12px;bottom:12px;z-index:60;font:inherit;font-size:12.5px;font-weight:800;padding:8px 14px;border-radius:999px;border:1px solid #cfd9e6;background:#fff;color:#0f2b46;box-shadow:0 3px 12px rgba(15,43,70,.15);cursor:pointer;opacity:.95";
    chipText("مزامنة", "off");
    chip.addEventListener("click", function () {
      if (busy) return;
      if (user) {
        if (window.confirm("تسجيل الخروج من المزامنة؟ التقدم هيفضل محفوظ على الجهاز.")) fb.auth().signOut();
      } else signIn();
    });
    document.body.appendChild(chip);
  }

  function loadScript(src) {
    return new Promise(function (res, rej) {
      var s = document.createElement("script");
      s.src = src; s.onload = res; s.onerror = rej;
      document.head.appendChild(s);
    });
  }
  function ensureFB() {
    if (fb) return Promise.resolve(fb);
    return loadScript(SDK + "firebase-app-compat.js")
      .then(function () { return loadScript(SDK + "firebase-auth-compat.js"); })
      .then(function () { return loadScript(SDK + "firebase-firestore-compat.js"); })
      .then(function () {
        fb = window.firebase;
        if (!fb.apps.length) fb.initializeApp(CFG);
        return fb;
      });
  }
  function docRef() { return fb.firestore().collection("progress").doc(user.uid); }

  function push(force) {
    if (!user || !fb) return;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(function () {
      var st = localState();
      chipText("بيزامن…", "work");
      docRef().set({ v: st.v, t: st.t, updatedAt: Date.now() }, { merge: false }).then(function () {
        chipText("متزامن ✓", "on");
      }).catch(function () { chipText("مزامنة", "err"); });
    }, force ? 0 : 1200);
  }

  function pull() {
    if (!user || !fb) return Promise.resolve();
    chipText("بيزامن…", "work");
    return docRef().get().then(function (snap) {
      var local = localState();
      var remote = snap.exists ? (snap.data() || {}) : { v: {}, t: {} };
      var m = merge(local, remote);
      if (changed(local, m)) {
        apply(m);
        if (!sessionStorage.getItem(reloadFlag)) {
          sessionStorage.setItem(reloadFlag, "1");
          location.reload();
          return;
        }
      }
      return docRef().set({ v: m.v, t: m.t, updatedAt: Date.now() }).then(function () {
        chipText("متزامن ✓", "on");
      });
    }).catch(function () { chipText("مزامنة", "err"); });
  }

  function signIn() {
    busy = true;
    chipText("بيفتح جوجل…", "work");
    ensureFB().then(function () {
      var p = new fb.auth.GoogleAuthProvider();
      return fb.auth().signInWithPopup(p).catch(function (e) {
        if (e && (e.code === "auth/popup-blocked" || e.code === "auth/operation-not-supported-in-this-environment")) {
          return fb.auth().signInWithRedirect(p);
        }
        throw e;
      });
    }).catch(function () {
      chipText("مزامنة", "err");
    }).then(function () { busy = false; });
  }

  function boot() {
    mountChip();
    if (!navigator.onLine) return;
    ensureFB().then(function () {
      fb.auth().onAuthStateChanged(function (u) {
        user = u;
        if (u) {
          chipText(u.displayName ? u.displayName.split(" ")[0] + " ✓" : "متزامن ✓", "on");
          pull();
          window.addEventListener("pagehide", function () { if (user) { var st = localState(); try { docRef().set({ v: st.v, t: st.t, updatedAt: Date.now() }); } catch (e) {} } });
          document.addEventListener("visibilitychange", function () {
            if (document.visibilityState === "hidden" && user) push(true);
          });
        } else {
          chipText("مزامنة", "off");
        }
      });
      fb.auth().getRedirectResult().catch(function () {});
    }).catch(function () {});
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
