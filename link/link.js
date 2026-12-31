(function () {
  "use strict";

  /* ================= i18n ================= */
  var I18N = {
    en: { _n: "English", status: "3 apps live on the App Store", role: "Indie app developer", tagline: "Small apps, big fun. Made with care.", apps: "My apps",
      bsCat: "Rhythm game", bsDesc: "Slice flying ingredients to the beat and build every burger.",
      ppCat: "ASMR game", ppName: "Pore Pop Spa", ppDesc: "A cozy nose spa with real ASMR pops.",
      cwCat: "Chat stats", cwName: "Chat Wrapped", cwDesc: "Your chat's year as a story: who texts most, top emoji and more.",
      cta: "Get", contact: "Say hi", foot: "No templates. Built from scratch.", opening: "Opening the App Store…" },
    tr: { _n: "Türkçe", status: "3 uygulama App Store'da yayında", role: "Bağımsız uygulama geliştiricisi", tagline: "Küçük uygulamalar, büyük eğlence. Özenle yapıldı.", apps: "Uygulamalarım",
      bsCat: "Ritim oyunu", bsDesc: "Uçan malzemeleri ritimle dilimle, her burgeri hazırla.",
      ppCat: "ASMR oyunu", ppName: "Pore Pop Spa: Siyah Nokta", ppDesc: "Gerçek ASMR sesleriyle rahatlatan bir burun spası.",
      cwCat: "Sohbet analizi", cwName: "Chat Wrapped: Mesaj Analizi", cwDesc: "Sohbetinin yılı hikâye olarak: en çok kim yazıyor, favori emoji ve fazlası.",
      cta: "İndir", contact: "Merhaba de", foot: "Şablon yok. Sıfırdan kodlandı.", opening: "App Store açılıyor…" },
    es: { _n: "Español", status: "3 apps en la App Store", role: "Desarrollo independiente de apps", tagline: "Apps pequeñas, diversión enorme. Hechas con cariño.", apps: "Mis apps",
      bsCat: "Juego de ritmo", bsDesc: "Corta ingredientes al ritmo y arma cada hamburguesa.",
      ppCat: "Juego ASMR", ppName: "Pore Pop Spa", ppDesc: "Un spa nasal relajante con sonidos ASMR reales.",
      cwCat: "Análisis de chats", cwName: "Chat Wrapped", cwDesc: "El año de tu chat como historia: quién escribe más, emoji top y más.",
      cta: "Obtener", contact: "Escríbeme", foot: "Sin plantillas. Hecho desde cero.", opening: "Abriendo App Store…" },
    pt: { _n: "Português", status: "3 apps na App Store", role: "Desenvolvimento independente de apps", tagline: "Apps pequenos, diversão enorme. Feitos com carinho.", apps: "Meus apps",
      bsCat: "Jogo de ritmo", bsDesc: "Corte ingredientes no ritmo e monte cada hambúrguer.",
      ppCat: "Jogo ASMR", ppName: "Pore Pop Spa", ppDesc: "Um spa de nariz relaxante com sons ASMR reais.",
      cwCat: "Análise de conversas", cwName: "Chat Wrapped", cwDesc: "O ano da sua conversa como story: quem manda mais mensagens, emoji favorito e mais.",
      cta: "Baixar", contact: "Fale comigo", foot: "Sem templates. Feito do zero.", opening: "Abrindo a App Store…" },
    de: { _n: "Deutsch", status: "3 Apps live im App Store", role: "Indie-App-Entwicklung", tagline: "Kleine Apps, großer Spaß. Mit Liebe gemacht.", apps: "Meine Apps",
      bsCat: "Rhythmusspiel", bsDesc: "Schneide fliegende Zutaten im Takt und bau jeden Burger.",
      ppCat: "ASMR-Spiel", ppName: "Pore Pop Spa", ppDesc: "Ein entspannendes Nasen-Spa mit echten ASMR-Sounds.",
      cwCat: "Chat-Analyse", cwName: "Chat Wrapped", cwDesc: "Das Jahr deines Chats als Story: wer am meisten schreibt, Top-Emoji und mehr.",
      cta: "Laden", contact: "Schreib mir", foot: "Keine Vorlage. Von Grund auf gebaut.", opening: "App Store wird geöffnet…" },
    it: { _n: "Italiano", status: "3 app sull'App Store", role: "Sviluppo indipendente di app", tagline: "Piccole app, tanto divertimento. Fatte con cura.", apps: "Le mie app",
      bsCat: "Gioco ritmico", bsDesc: "Taglia gli ingredienti a ritmo e componi ogni burger.",
      ppCat: "Gioco ASMR", ppName: "Pore Pop Spa", ppDesc: "Una spa del naso rilassante con veri suoni ASMR.",
      cwCat: "Analisi chat", cwName: "Chat Wrapped", cwDesc: "L'anno della tua chat come una storia: chi scrive di più, emoji preferita e altro.",
      cta: "Scarica", contact: "Scrivimi", foot: "Nessun template. Fatto da zero.", opening: "Apertura dell'App Store…" },
    id: { _n: "Bahasa Indonesia", status: "3 aplikasi tersedia di App Store", role: "Pengembang aplikasi indie", tagline: "Aplikasi kecil, keseruan besar. Dibuat sepenuh hati.", apps: "Aplikasi saya",
      bsCat: "Game ritme", bsDesc: "Iris bahan yang melayang mengikuti irama dan rakit tiap burger.",
      ppCat: "Game ASMR", ppName: "Pore Pop Spa", ppDesc: "Spa hidung yang menenangkan dengan suara ASMR asli.",
      cwCat: "Analisis chat", cwName: "Chat Wrapped", cwDesc: "Setahun obrolanmu jadi cerita: siapa paling sering chat, emoji favorit, dan lainnya.",
      cta: "Unduh", contact: "Sapa saya", foot: "Tanpa template. Dibuat dari nol.", opening: "Membuka App Store…" },
    ar: { _n: "العربية", status: "3 تطبيقات على App Store", role: "تطوير تطبيقات مستقلة", tagline: "تطبيقات صغيرة، متعة كبيرة. صُنعت بعناية.", apps: "تطبيقاتي",
      bsCat: "لعبة إيقاع", bsDesc: "قطّع المكونات الطائرة على الإيقاع واصنع كل برغر.",
      ppCat: "لعبة ASMR", ppName: "Pore Pop Spa", ppDesc: "سبا مريح للأنف بأصوات ASMR حقيقية.",
      cwCat: "تحليل المحادثات", cwName: "Chat Wrapped", cwDesc: "عام محادثتك كقصة: من يراسل أكثر، الإيموجي المفضل والمزيد.",
      cta: "تنزيل", contact: "راسلني", foot: "بدون قوالب. مبني من الصفر.", opening: "جارٍ فتح App Store…" }
  };
  var ORDER = ["en", "tr", "es", "pt", "de", "it", "id", "ar"];
  var HTML_LANG = { pt: "pt-BR" };

  function pickLang() {
    var q = new URLSearchParams(location.search).get("lang");
    var list = [];
    if (q) list.push(q);
    try { var s = localStorage.getItem("ek-lang"); if (s) list.push(s); } catch (e) {}
    list = list.concat(navigator.languages || [navigator.language || "en"]);
    for (var i = 0; i < list.length; i++) {
      var c = String(list[i]).toLowerCase().split(/[-_]/)[0];
      if (c === "in") c = "id";
      if (I18N[c]) return c;
    }
    return "en";
  }

  var lang = pickLang();
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function applyLang(l) {
    lang = l;
    var t = I18N[l], h = document.documentElement;
    h.lang = HTML_LANG[l] || l;
    h.dir = l === "ar" ? "rtl" : "ltr";
    $$("[data-i18n]").forEach(function (el) {
      var v = t[el.getAttribute("data-i18n")];
      if (v != null) el.textContent = v;
    });
    document.title = "Erkan Kolakan · " + t.apps;
    $("#langCur").textContent = l.toUpperCase();
    $$("#langList button").forEach(function (b) { b.setAttribute("aria-selected", b.dataset.l === l ? "true" : "false"); });
  }

  // language menu
  var list = $("#langList"), btn = $("#langBtn");
  ORDER.forEach(function (l) {
    var li = document.createElement("li"), b = document.createElement("button");
    b.type = "button"; b.dataset.l = l; b.setAttribute("role", "option");
    var n = document.createElement("span"); n.textContent = I18N[l]._n;
    var c = document.createElement("small"); c.textContent = l.toUpperCase();
    b.appendChild(n); b.appendChild(c); li.appendChild(b); list.appendChild(li);
    b.addEventListener("click", function () {
      try { localStorage.setItem("ek-lang", l); } catch (e) {}
      applyLang(l); closeMenu(); relayout();
      if (window.gsap) gsap.fromTo(".hero .role,.tagline,.card .body,.mini,.foot p", { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: .4, stagger: .03, ease: "power2.out" });
    });
  });
  function closeMenu() { list.hidden = true; btn.setAttribute("aria-expanded", "false"); }
  btn.addEventListener("click", function (e) {
    e.stopPropagation();
    var open = list.hidden; list.hidden = !open; btn.setAttribute("aria-expanded", String(open));
    if (open && window.gsap) gsap.fromTo(list, { opacity: 0, y: -8, scale: .97 }, { opacity: 1, y: 0, scale: 1, duration: .25, ease: "power2.out" });
  });
  document.addEventListener("click", function (e) { if (!list.hidden && !e.target.closest("#lang")) closeMenu(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });

  applyLang(lang);

  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  var relayout = function () {};

  function start() {
    window.__linkReady = true;
    if (!window.gsap) { document.documentElement.classList.remove("js"); return; }
    if (window.SplitText) gsap.registerPlugin(SplitText);
    if (window.ScrambleTextPlugin) gsap.registerPlugin(ScrambleTextPlugin);

    var html = document.documentElement;
    var reveal = $$(".hero > *, .apps > *, .foot");

    /* ---------- typed terminal ---------- */
    var typed = $("#typed");
    var SCRIPT = [
      ["ls apps/", "burger  porepop  chats"],
      ["git push origin main", "✓ shipped"],
      ["whoami", "builds fun things"]
    ];
    function typeLoop() {
      if (reduce) { typed.textContent = SCRIPT[0][0]; return; }
      var i = 0;
      (function next() {
        var cmd = SCRIPT[i % SCRIPT.length]; i++;
        var o = { n: 0 };
        var tl = gsap.timeline({ onComplete: next });
        tl.to(o, { n: cmd[0].length, duration: cmd[0].length * .055, ease: "none",
          onUpdate: function () { typed.textContent = cmd[0].slice(0, Math.round(o.n)); } })
          .add(function () {
            typed.textContent = "";
            var s = document.createElement("span"); s.className = "ok"; typed.appendChild(s);
            gsap.to(s, { duration: .7, scrambleText: { text: "→ " + cmd[1], chars: "01<>/{}#$%", speed: .6 } });
          }, "+=.35")
          .to({}, { duration: 2.2 })
          .add(function () { typed.textContent = ""; });
      })();
    }

    /* ---------- orbit around avatar ---------- */
    var orbs = $$(".orbit img"), avatar = $("#avatar");
    var orbitT = { t: 0 };
    function placeOrbit() {
      var R = 92, r = 26;
      orbs.forEach(function (img, k) {
        var a = orbitT.t + k * (Math.PI * 2 / orbs.length);
        var s = Math.sin(a), depth = (s + 1) / 2; // 0 back .. 1 front
        gsap.set(img, { x: Math.cos(a) * R, y: s * r + 4, scale: .72 + depth * .45, zIndex: s > 0 ? 3 : -1, opacity: .55 + depth * .45 });
      });
    }
    if (!reduce) gsap.to(orbitT, { t: Math.PI * 2, duration: 9, repeat: -1, ease: "none", onUpdate: placeOrbit });
    placeOrbit();

    /* ---------- floating things ---------- */
    var floaters = $("#floaters");
    var ICONS = ["/burgerslash/img/icon.png", "/porepop/img/icon.png", "/assets/icon.png"];
    var GLYPHS = ["</>", "{ }", "=>", "&&", "fn()", "0x3F", "#!", "git push", "npm run", "✦", "[ ]", "// ship it"];
    var BUBBLES = ["😂😂😂", "lol", "❤️", "🔥🔥", "brb", "omg", "🍔", "✨"];
    var floatEls = [];
    function rand(a, b) { return a + Math.random() * (b - a); }
    function makeFloaters() {
      var W = innerWidth, H = innerHeight, mobile = W < 700;
      var count = { icon: mobile ? 6 : 9, glyph: mobile ? 7 : 12, bubble: mobile ? 4 : 7 };
      function add(kind, i) {
        var el = document.createElement("div"); el.className = "fl " + kind;
        var depth = rand(.25, 1);
        if (kind === "icon") {
          var img = document.createElement("img"); img.alt = ""; img.src = ICONS[i % 3]; el.appendChild(img);
          var size = (mobile ? 34 : 46) * (0.6 + depth);
          el.style.width = el.style.height = size + "px";
        } else {
          el.textContent = kind === "glyph" ? GLYPHS[i % GLYPHS.length] : BUBBLES[i % BUBBLES.length];
        }
        el.style.filter = depth < .5 ? "blur(" + ((.5 - depth) * 8).toFixed(1) + "px)" : "";
        el.style.opacity = ((kind === "glyph" ? .5 : .35) + depth * .5) * (mobile ? .7 : 1);
        el.style.zIndex = Math.round(depth * 10);
        floaters.appendChild(el);
        // keep the centre column calmer
        var side = Math.random() < .5 ? -1 : 1;
        var x = W / 2 + side * rand(mobile ? W * .42 : 330, W * .55) - 20;
        var y = rand(0, H);
        if (!mobile && Math.random() < .12) x = rand(0, W);
        var o = { el: el, depth: depth, x: x, y: y };
        floatEls.push(o);
        gsap.set(el, { x: x, y: y, rotation: rand(-25, 25) });
        // drift forever
        gsap.to(el, { x: "+=" + (mobile ? rand(-18, 18) : rand(-80, 80)), y: "+=" + rand(-120, 120), rotation: "+=" + rand(-40, 40),
          duration: rand(6, 14), ease: "sine.inOut", repeat: -1, yoyo: true, delay: rand(0, 2) });
        return o;
      }
      for (var i = 0; i < count.icon; i++) add("icon", i);
      for (i = 0; i < count.glyph; i++) add("glyph", i);
      for (i = 0; i < count.bubble; i++) add("bubble", i);
    }

    // parallax layer: shift the floaters container per-element via a wrapper transform
    var par = { x: 0, y: 0 }, parT = { x: 0, y: 0 };
    function parallaxTick() {
      par.x += (parT.x - par.x) * .06; par.y += (parT.y - par.y) * .06;
      for (var i = 0; i < floatEls.length; i++) {
        var f = floatEls[i];
        f.el.style.translate = (par.x * f.depth * 40).toFixed(1) + "px " + (par.y * f.depth * 40 - scrollY * f.depth * .35).toFixed(1) + "px";
      }
    }

    /* ---------- particle field ---------- */
    var cv = $("#field"), ctx = cv.getContext("2d"), pts = [], dpr = Math.min(devicePixelRatio || 1, 2);
    var mouse = { x: -9999, y: -9999 };
    function sizeField() {
      cv.width = innerWidth * dpr; cv.height = innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(90, innerWidth * innerHeight / 14000));
      pts = [];
      for (var i = 0; i < n; i++) pts.push({ x: rand(0, innerWidth), y: rand(0, innerHeight), vx: rand(-.18, .18), vy: rand(-.18, .18), r: rand(.6, 1.8) });
    }
    function drawField() {
      var W = innerWidth, H = innerHeight;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i];
        if (!reduce) { p.x += p.vx; p.y += p.vy; }
        if (p.x < 0) p.x = W; if (p.x > W) p.x = 0; if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
        var dx = p.x - mouse.x, dy = p.y - mouse.y, md = dx * dx + dy * dy;
        if (md < 22000 && md > 1) { var f = 1.2 / Math.sqrt(md); p.x += dx * f; p.y += dy * f; }
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fillStyle = "rgba(255,255,255,.55)"; ctx.fill();
        for (var j = i + 1; j < pts.length; j++) {
          var q = pts[j], ex = p.x - q.x, ey = p.y - q.y, d = ex * ex + ey * ey;
          if (d < 11000) {
            ctx.strokeStyle = "rgba(180,170,255," + (0.16 * (1 - d / 11000)).toFixed(3) + ")";
            ctx.lineWidth = .7; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
        if (md < 26000) {
          ctx.strokeStyle = "rgba(198,255,92," + (0.35 * (1 - md / 26000)).toFixed(3) + ")";
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
      }
    }

    /* ---------- aurora ---------- */
    if (!reduce) $$(".aurora i").forEach(function (b, k) {
      gsap.to(b, { xPercent: rand(-30, 30), yPercent: rand(-25, 25), scale: rand(.85, 1.25), duration: rand(9, 15), ease: "sine.inOut", repeat: -1, yoyo: true, delay: k });
    });

    /* ---------- cards ---------- */
    var cards = $$(".card");
    cards.forEach(function (card, k) {
      if (!reduce) gsap.to(card, { "--ang": "360deg", duration: 6 + k, ease: "none", repeat: -1, delay: -k * 1.7 });
      if (!fine || reduce) return;
      var rx = gsap.quickTo(card, "rotationX", { duration: .5, ease: "power3.out" });
      var ry = gsap.quickTo(card, "rotationY", { duration: .5, ease: "power3.out" });
      var icon = $(".icon", card);
      var ix = gsap.quickTo(icon, "x", { duration: .6, ease: "power3.out" });
      var iy = gsap.quickTo(icon, "y", { duration: .6, ease: "power3.out" });
      gsap.set(card, { transformPerspective: 900 });
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        card.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
        card.style.setProperty("--my", (py * 100).toFixed(1) + "%");
        rx((.5 - py) * 10); ry((px - .5) * 12); ix((px - .5) * 10); iy((py - .5) * 10);
      });
      card.addEventListener("pointerleave", function () { rx(0); ry(0); ix(0); iy(0); });
    });

    /* ---------- click burst → App Store ---------- */
    var toast = $("#toast");
    function burst(x, y, c1, c2) {
      for (var i = 0; i < 22; i++) {
        var s = document.createElement("i"); s.className = "spark";
        s.style.background = i % 2 ? c1 : c2; document.body.appendChild(s);
        var a = Math.random() * 6.283, d = rand(40, 140);
        gsap.fromTo(s, { x: x, y: y, scale: rand(.6, 1.4) }, { x: x + Math.cos(a) * d, y: y + Math.sin(a) * d, scale: 0, duration: rand(.5, .9), ease: "expo.out", onComplete: s.remove.bind(s) });
      }
    }
    cards.forEach(function (card) {
      card.addEventListener("click", function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0 || reduce) return;
        e.preventDefault();
        var cs = getComputedStyle(card), x = e.clientX, y = e.clientY;
        if (!x && !y) { var r = card.getBoundingClientRect(); x = r.left + r.width / 2; y = r.top + r.height / 2; }
        burst(x, y, cs.getPropertyValue("--c1").trim(), cs.getPropertyValue("--c2").trim());
        gsap.fromTo(card, { scale: .97 }, { scale: 1, duration: .5, ease: "elastic.out(1,.45)" });
        toast.textContent = I18N[lang].opening;
        gsap.fromTo(toast, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .3, ease: "power2.out" });
        gsap.to(toast, { opacity: 0, delay: 2.2, duration: .3 });
        var href = card.href;
        setTimeout(function () { location.href = href; }, 420);
      });
    });

    /* ---------- cursor + magnet ---------- */
    if (fine && !reduce) {
      var cur = $(".cursor"), dot = $(".dot", cur), ring = $(".ring", cur);
      var dx = gsap.quickTo(dot, "x", { duration: .08 }), dy = gsap.quickTo(dot, "y", { duration: .08 });
      var rgx = gsap.quickTo(ring, "x", { duration: .35, ease: "power3.out" }), rgy = gsap.quickTo(ring, "y", { duration: .35, ease: "power3.out" });
      addEventListener("pointermove", function (e) { dx(e.clientX); dy(e.clientY); rgx(e.clientX); rgy(e.clientY); });
      $$("a,button").forEach(function (el) {
        el.addEventListener("pointerenter", function () { cur.classList.add("hot"); });
        el.addEventListener("pointerleave", function () { cur.classList.remove("hot"); });
      });
      var ax = gsap.quickTo(avatar, "x", { duration: .8, ease: "elastic.out(1,.4)" }), ay = gsap.quickTo(avatar, "y", { duration: .8, ease: "elastic.out(1,.4)" });
      avatar.addEventListener("pointermove", function (e) { var r = avatar.getBoundingClientRect(); ax((e.clientX - r.left - r.width / 2) * .3); ay((e.clientY - r.top - r.height / 2) * .3); });
      avatar.addEventListener("pointerleave", function () { ax(0); ay(0); });
    }
    addEventListener("pointermove", function (e) {
      mouse.x = e.clientX; mouse.y = e.clientY;
      parT.x = e.clientX / innerWidth - .5; parT.y = e.clientY / innerHeight - .5;
    }, { passive: true });
    addEventListener("pointerleave", function () { mouse.x = mouse.y = -9999; });
    addEventListener("deviceorientation", function (e) {
      if (e.gamma == null) return;
      parT.x = Math.max(-1, Math.min(1, e.gamma / 30)) * .5; parT.y = Math.max(-1, Math.min(1, (e.beta - 40) / 30)) * .5;
    }, { passive: true });

    /* ---------- loop ---------- */
    sizeField();
    gsap.ticker.add(function () { drawField(); parallaxTick(); });
    var rt;
    addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(sizeField, 150); });

    /* ---------- entrance ---------- */
    var split;
    function entrance() {
      reveal.forEach(function (el) { el.style.visibility = "visible"; });
      if (reduce) { typeLoop(); return; }
      makeFloaters();
      var tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      var nameEl = $("#name");
      if (window.SplitText) {
        split = new SplitText(nameEl, { type: "chars", charsClass: "ch" });
        tl.from(split.chars, {
          x: function () { return rand(-innerWidth * .5, innerWidth * .5); },
          y: function () { return rand(-innerHeight * .5, innerHeight * .4); },
          z: function () { return rand(-400, 300); },
          rotation: function () { return rand(-180, 180); },
          rotationX: function () { return rand(-120, 120); },
          opacity: 0, scale: function () { return rand(.3, 2.4); },
          duration: 1.4, stagger: { each: .035, from: "random" }
        }, 0);
      } else tl.from(nameEl, { opacity: 0, y: 30, duration: .8 }, 0);
      tl.from(avatar, { scale: 0, rotation: -120, duration: 1.2, ease: "back.out(1.6)" }, .05)
        .from(".status", { opacity: 0, y: -16, duration: .7 }, .35)
        .from(".role", { opacity: 0, duration: .3 }, .7)
        .add(function () {
          if (lang === "ar" || !window.ScrambleTextPlugin) return; // scrambling breaks Arabic letter joining
          var t = I18N[lang].role;
          gsap.to(".role", { duration: 1, scrambleText: { text: t, chars: "upperAndLowerCase", speed: .5, revealDelay: .2 } });
        }, .7)
        .from(".term", { opacity: 0, y: 14, scaleX: .6, duration: .8 }, .85)
        .add(typeLoop, 1.2)
        .from(".tagline", { opacity: 0, y: 14, duration: .8 }, 1)
        .from(".section-title", { opacity: 0, x: html.dir === "rtl" ? 30 : -30, duration: .8 }, 1.05)
        .from(".section-title .line", { scaleX: 0, transformOrigin: html.dir === "rtl" ? "right" : "left", duration: 1.2 }, 1.15)
        .from(".card", { opacity: 0, y: 70, rotationX: -35, transformPerspective: 900, transformOrigin: "50% 0%", duration: 1.1, stagger: .12 }, 1.1)
        .from(".card .icon", { scale: 0, rotation: -40, duration: .9, stagger: .12, ease: "back.out(2)" }, 1.25)
        .from(".mini", { opacity: 0, y: 30, duration: .8 }, 1.5)
        .from(".foot", { opacity: 0, duration: 1 }, 1.7)
        .from(".fl", { opacity: 0, scale: 0, duration: 1.4, stagger: { each: .03, from: "random" }, ease: "power3.out" }, .2)
        .from(".lang", { opacity: 0, y: -20, duration: .6 }, 1.4);
    }
    relayout = function () { if (split) { split.revert(); split = null; } };

    /* ---------- boot ---------- */
    var boot = $("#boot");
    if (html.classList.contains("no-boot")) { entrance(); return; }
    try { sessionStorage.setItem("ek-booted", "1"); } catch (e) {}
    var pct = { v: 0 }, pctEl = $("#bootPct");
    var bt = gsap.timeline();
    bt.to("[data-boot]", { opacity: 1, duration: .01, stagger: .22 }, 0)
      .to(pct, { v: 100, duration: 1.25, ease: "power2.inOut", onUpdate: function () { pctEl.textContent = String(Math.round(pct.v)).padStart(2, "0"); } }, 0)
      .to("#bootBar", { scaleX: 1, duration: 1.25, ease: "power2.inOut" }, 0)
      .to(boot, { clipPath: "inset(0 0 100% 0)", duration: .8, ease: "expo.inOut" }, "+=.15")
      .add(entrance, "-=.45")
      .add(function () { boot.remove(); });
    boot.addEventListener("click", function () { bt.progress(.86); });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
