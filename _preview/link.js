/* 🔗 «تحدّي التحصيلي» – نسخة المدرسة
   • اختيار الفصل (13 فصلًا لمعلمات الكيمياء) والاسم الثلاثي
   • الاختبار القبلي (10 أسئلة) شرط لدخول تحديات المقرر = إثبات الدخول لدرجة الأنشطة
   • الاختبار البعدي (10 أسئلة توائم) يُفتح بعد إنهاء جميع دروس المقرر، وهو شرط لشهادة التميّز لإتمام المقرر
   • تُحفظ النتائج في Firebase للوحة المعلمة، وتُرسل نتائج فصول أ. شيخه المطيري إلى «رصيدي الذهبي» */
(function(){
  var CLASSES = [
    ["أول 1","أ. بدرية الحربي"],["أول 2","أ. بدرية الحربي"],
    ["أول 3","أ. شيخه المطيري","ج"],["أول 4","أ. شيخه المطيري","د"],["أول 5","أ. شيخه المطيري","هـ"],
    ["ثاني 1","أ. بدرية الحربي"],["ثاني 2","أ. بدرية الحربي"],
    ["ثاني 3","أ. شيخه المطيري","ج"],["ثاني 4","أ. شيخه المطيري","د"],
    ["ثالث 1","أ. هند الصمعاني"],["ثالث 2","أ. هند الصمعاني"],["ثالث 3","أ. هند الصمعاني"],["ثالث 4","أ. هند الصمعاني"]
  ];
  var LETTER = {}, FROM_LETTER = {};
  CLASSES.forEach(function(c){ if (c[2]) { var l = c[0].split(" ")[0] + " " + c[2]; LETTER[c[0]] = l; FROM_LETTER[l] = c[0]; } });
  var CFG = {apiKey:"AIzaSyBq067CBAa0tLJxNMf60nObygvnRTgYwlI",authDomain:"chem-lab-shaikha.firebaseapp.com",projectId:"chem-lab-shaikha",storageBucket:"chem-lab-shaikha.firebasestorage.app",messagingSenderId:"305599144472",appId:"1:305599144472:web:ae27c01b81b925c238d96d"};
  var COL = "tahsili_results", COLS = "tahsili_school";
  var PATH = location.pathname;
  var CK = /\/k21\//.test(PATH) ? "k21" : /\/k22\//.test(PATH) ? "k22" : /\/k3\//.test(PATH) ? "k3" : "k1";
  var COURSE = {k1:"كيمياء 1",k21:"كيمياء 2-1",k22:"كيمياء 2-2",k3:"كيمياء 3"}[CK];
  if (typeof results !== "function" || typeof store === "undefined" || typeof home !== "function") return;

  var PP = (function(e,k){try{var b=atob(e),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i)^k.charCodeAt(i%k.length);return JSON.parse(new TextDecoder().decode(u));}catch(x){return null;}})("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","tHs32QpPreP0st");
  var SET = PP && PP[CK];
  if (!SET) return;

  /* ---------- Firebase */
  var db = null, loading = null;
  function load(src){ return new Promise(function(ok, no){ var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }
  function getDb(){
    if (db) return Promise.resolve(db);
    if (!loading) loading = (window.firebase ? Promise.resolve() : load("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js"))
      .then(function(){ return firebase.firestore ? null : load("https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js"); })
      .then(function(){ var a = firebase.apps.find(function(x){ return x.name === "tahsili"; }) || firebase.initializeApp(CFG, "tahsili"); db = a.firestore(); return db; });
    return loading;
  }

  /* ---------- هوية الطالبة (مشتركة بين المقررات الأربعة) */
  function ls(k, v){ try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch(e){ return null; } }
  function cls(){
    var c = ls("tahsili_cls") || store.get("cls", "");
    if (FROM_LETTER[c]) { c = FROM_LETTER[c]; ls("tahsili_cls", c); }
    return CLASSES.some(function(x){ return x[0] === c; }) ? c : "";
  }
  function setCls(c){ ls("tahsili_cls", c); store.set("cls", c); }
  function fullName(){ return (ls("tahsili_name") || "").trim(); }
  function setName(n){ ls("tahsili_name", n); var p = prof(); p.name = n; saveProf(p); }
  function teacherOf(c){ var x = CLASSES.find(function(y){ return y[0] === c; }); return x ? x[1] : ""; }
  function label(c){ var x = CLASSES.find(function(y){ return y[0] === c; }); return x ? x[0] + (x[2] ? " (" + x[2] + ")" : "") : c; }
  function docId(){ return (cls() + "_" + fullName() + "_" + COURSE).replace(/[\/\s]+/g, "_"); }
  function lessonsDone(){ try { return doneLessons(); } catch(e){ return 0; } }
  function allDone(){ try { return doneLessons() >= LESSONS.length; } catch(e){ return false; } }

  function save(extra){
    var c = cls(), n = fullName(); if (!c || !n) return;
    var d = {name:n, cls:c, course:COURSE, ts:Date.now(), lessons:lessonsDone(), total:LESSONS.length};
    for (var k in (extra || {})) d[k] = extra[k];
    getDb().then(function(x){ return x.collection(COLS).doc(docId()).set(d, {merge:true}); }).catch(function(){});
  }

  /* ---------- رصيدي الذهبي: نتائج فصول أ. شيخه فقط (بأسماء الفصول بالحروف) */
  function titleOf(k){ return /^l\d+/.test(k) ? "الدرس " + k.slice(1) : /^t/.test(k) ? "أسئلة التحصيلي" : k; }
  function sendRaseedi(key, title, pct){
    var L = LETTER[cls()], name = fullName(); if (!L || !name) return;
    var set = {}; set[key] = {pct:pct, title:title, at:Date.now()};
    getDb().then(function(d){
      return d.collection(COL).doc((L + "_" + name + "_" + COURSE).replace(/[\/\s]+/g, "_")).set({name:name, cls:L, course:COURSE, ts:Date.now(), sets:set}, {merge:true});
    }).catch(function(){});
  }

  var originalResults = results;
  results = function(){
    var key = Q.key, title = Q.title, n = Q.list.length, pct = Math.round(Q.score / n * 100);
    var prevBest = (store.get("best", {}) || {})[key];
    var out = originalResults.apply(this, arguments);
    try {
      if (prevBest == null || pct > prevBest) sendRaseedi(key, title, pct);
      save({});
      if (allDone() && store.get("pre", null) && !store.get("post", null)) {
        var nav = app.querySelector(".res .nav");
        if (nav) nav.insertAdjacentHTML("beforeend", '<button class="btn" id="goPost" style="background:#F5B83D;box-shadow:0 4px 0 #C9923D;color:#16303B">الاختبار البعدي متاح الآن</button>');
        var gp = document.getElementById("goPost"); if (gp) gp.onclick = function(){ runTest("post"); };
      }
    } catch(e){}
    return out;
  };

  /* ---------- البوابة: الفصل ← الاسم ← الاختبار القبلي */
  var originalHome = home;
  function gateBox(inner){
    app.innerHTML = '<section class="hero" style="display:block;max-width:760px;margin:10px auto">' + inner + '</section>';
    scrollTo({top:0});
  }
  function pickClass(){
    var groups = ["أول","ثاني","ثالث"].map(function(g){
      var cs = CLASSES.filter(function(c){ return c[0].indexOf(g) === 0; });
      return '<div style="margin:12px 0 4px;font-weight:800">' + g + ' ثانوي</div><div class="chips">' +
        cs.map(function(c){ return '<button class="chipbtn" data-cls="' + c[0] + '">' + label(c[0]) + ' <small style="opacity:.75">– ' + c[1] + '</small></button>'; }).join("") + '</div>';
    }).join("");
    gateBox('<h2>أهلًا بكِ في «تحدّي التحصيلي» 👋</h2><p>اختاري فصلك (حسب كشف نور):</p>' + groups +
      '<p class="sub" style="color:var(--muted);margin-top:14px">دخولك للتحدي وحلّ الاختبار القبلي يُرصد لكِ في درجة الأنشطة.</p>');
    app.querySelectorAll("[data-cls]").forEach(function(b){ b.onclick = function(){ setCls(b.getAttribute("data-cls")); home(); }; });
  }
  function askFull(){
    var c = cls();
    gateBox('<h2>اكتبي اسمك الثلاثي</h2><p>فصلك: <b>' + label(c) + '</b> – ' + teacherOf(c) + ' <button class="btn ghost" id="chg" style="padding:4px 12px;font-size:14px">تغيير الفصل</button></p>' +
      '<p>اكتبي اسمك كما هو في كشف نور (الاسم الأول واسم الأب والعائلة)، ليُرصد دخولك باسمك الصحيح.</p>' +
      '<span style="display:flex;gap:8px;flex-wrap:wrap"><input class="namein" id="fn" maxlength="60" value="' + esc(fullName() || prof().name || "") + '" placeholder="مثال: نورة محمد العتيبي"><button class="btn" id="fnOk">متابعة</button></span>' +
      '<p id="fnErr" style="color:#b3261e;margin:6px 0 0"></p>');
    document.getElementById("chg").onclick = function(){ setCls(""); home(); };
    var go = function(){
      var v = document.getElementById("fn").value.trim().replace(/\s+/g, " ");
      if (v.split(" ").length < 2) { document.getElementById("fnErr").textContent = "اكتبي اسمك واسم العائلة على الأقل."; return; }
      setName(v); home();
    };
    document.getElementById("fnOk").onclick = go;
    document.getElementById("fn").onkeydown = function(e){ if (e.key === "Enter") go(); };
  }
  function preIntro(){
    var c = cls();
    gateBox('<h2>الاختبار القبلي – ' + COURSE + '</h2>' +
      '<p><b>' + esc(fullName()) + '</b> · ' + label(c) + ' – ' + teacherOf(c) + ' <button class="btn ghost" id="chg" style="padding:4px 12px;font-size:14px">تعديل البيانات</button></p>' +
      '<p>قبل أن تبدئي التحدي: <b>10 أسئلة قصيرة</b> تقيس مستواك الآن.</p>' +
      '<ul style="line-height:1.9;margin:6px 0 12px"><li>لا تُحتسب درجته عليكِ، فحلّيه بصدق ودون مساعدة.</li><li>يُحلّ مرة واحدة فقط، وتظهر لكِ درجتك في النهاية.</li><li>حلّه يُرصد لكِ دخولًا في <b>درجة الأنشطة</b>، ثم تُفتح لكِ جميع تحديات المقرر.</li></ul>' +
      '<button class="btn" id="goPre">ابدئي الاختبار القبلي</button>');
    document.getElementById("chg").onclick = function(){ askFull(); };
    document.getElementById("goPre").onclick = function(){ runTest("pre"); };
  }

  /* ---------- اختبار قبلي/بعدي (بدون عرض الإجابات الصحيحة) */
  function runTest(kind){
    try { stopTimer(); } catch(e){}
    var qs = SET[kind], i = 0, ans = [];
    var name = kind === "pre" ? "الاختبار القبلي" : "الاختبار البعدي";
    function render(){
      var q = qs[i], ord = ["A","B","C","D"];
      app.innerHTML = '<div class="qbar"><span class="pill">' + name + ' – ' + COURSE + '</span><div class="progress" aria-hidden="true"><i style="width:' + (i / qs.length * 100) + '%"></i></div><span class="pill">سؤال <b>' + (i + 1) + '</b> من ' + qs.length + '</span></div>' +
        '<article class="qcard"><div class="qtext">' + R(q.q) + '</div>' + (q.eq ? '<div class="eq">' + mk(q.eq) + '</div>' : '') +
        '<div class="opts">' + ord.map(function(L, j){ return '<button class="opt" data-k="' + L + '"><span class="L">' + L + '</span><span>' + R(q.o[j]) + '</span></button>'; }).join("") + '</div>' +
        '<div class="nav"><span></span><button class="btn" id="nx" disabled>' + (i + 1 < qs.length ? "التالي" : "إنهاء الاختبار") + '</button></div></article>';
      var chosen = null;
      app.querySelectorAll(".opt").forEach(function(b){ b.onclick = function(){
        app.querySelectorAll(".opt").forEach(function(x){ x.style.outline = ""; x.style.background = ""; });
        b.style.outline = "3px solid var(--petrol)"; b.style.background = "#EAF6F5"; chosen = b.getAttribute("data-k");
        document.getElementById("nx").disabled = false; }; });
      document.getElementById("nx").onclick = function(){ if (!chosen) return; ans.push(chosen); i++; i < qs.length ? render() : finish(); };
      scrollTo({top:0});
    }
    function finish(){
      var r = qs.map(function(q, j){ return ans[j] === q.a ? "1" : "0"; }).join("");
      var score = r.split("").filter(function(x){ return x === "1"; }).length;
      var pct = Math.round(score / qs.length * 100), at = Date.now();
      var rec = {pct:pct, at:at, r:r};
      store.set(kind, rec);
      var extra = {}; extra[kind] = rec; save(extra);
      try { sfx.win(); confetti(160); } catch(e){}
      var msg = kind === "pre"
        ? '<p>تم رصد دخولك ✅ وفُتحت لكِ جميع تحديات المقرر.</p><p>هدفك الآن: أنهي جميع دروس المقرر ليُفتح لكِ <b>الاختبار البعدي</b> وتحصلي على <b>شهادة التميّز لإتمام المقرر</b>.</p>'
        : '<p>أحسنتِ! أنهيتِ مقرر ' + COURSE + ' والاختبار البعدي 🎉</p>' + (store.get("pre", null) ? '<p>درجتك في القبلي كانت <b>' + store.get("pre").pct + '%</b>، وفي البعدي <b>' + pct + '%</b>.</p>' : '');
      app.innerHTML = '<section class="res"><h2>' + name + ' – انتهى</h2><div class="big"><bdi dir="ltr">' + score + '/' + qs.length + '</bdi></div>' + msg +
        '<div class="nav" style="justify-content:center">' + (kind === "post" ? '<button class="btn" id="getDone" style="background:#F5B83D;box-shadow:0 4px 0 #C9923D;color:#16303B">اعرضي شهادتك</button>' : '') +
        '<button class="btn alt" id="hm">' + (kind === "pre" ? "ابدئي التحدي" : "الرئيسية") + '</button></div></section>';
      document.getElementById("hm").onclick = function(){ home(); };
      var gd = document.getElementById("getDone"); if (gd) gd.onclick = doneCert;
      scrollTo({top:0});
    }
    render();
  }
  function doneCert(){ cert("إتمام جميع دروس مقرر " + COURSE + " وإنجاز الاختبار البعدي في مبادرة «تحدّي التحصيلي»"); }

  /* ---------- الصفحة الرئيسية بعد البوابة */
  home = function(){
    if (!cls()) return pickClass();
    if (!fullName()) return askFull();
    if (!store.get("pre", null)) return preIntro();
    originalHome();
    try {
      var post = store.get("post", null), d = lessonsDone(), t = LESSONS.length, box;
      if (post) box = '<div class="nudge"><span>🏅 أتممتِ مقرر ' + COURSE + ' واجتزتِ الاختبار البعدي.</span><button class="btn" id="goDone" style="background:#F5B83D;box-shadow:0 4px 0 #C9923D;color:#16303B">شهادة إتمام المقرر</button></div>';
      else if (d >= t) box = '<div class="nudge"><span><b>الاختبار البعدي متاح الآن!</b> أنهيتِ جميع دروس المقرر، حلّيه لتحصلي على شهادة التميّز لإتمام المقرر.</span><button class="btn" id="goPost">ابدئي الاختبار البعدي</button></div>';
      else box = '<div class="nudge"><span>🔒 <b>الاختبار البعدي وشهادة إتمام المقرر:</b> أنهي جميع دروس المقرر لفتحهما (أنهيتِ <b>' + d + '</b> من ' + t + ' درسًا).</span></div>';
      var me = app.querySelector(".me");
      if (me) me.insertAdjacentHTML("afterend", box); else app.insertAdjacentHTML("afterbegin", box);
      var gp = document.getElementById("goPost"); if (gp) gp.onclick = function(){ runTest("post"); };
      var gd = document.getElementById("goDone"); if (gd) gd.onclick = doneCert;
    } catch(e){}
  };

  setTimeout(function(){
    try {
      home();
      if (cls() && fullName() && store.get("pre", null)) save({});
    } catch(e){}
  }, 50);
})();
