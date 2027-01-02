(function () {
  "use strict";
  var $ = function (s) { return document.querySelector(s); };
  var all = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

  /* ---------- language ---------- */
  var T = {
    en: { n: "English", lead: "Small, odd, fun things for your phone.", bs: "Slice burgers to the beat", pp: "Pop blackheads, hear the ASMR", cw: "Your chat's year as a story", mw: "Tuck sleepy cats onto the rug", fl: "A fish your knife can never cut", mail: "Contact" },
    tr: { n: "Türkçe", lead: "Telefonun için küçük, tuhaf, eğlenceli şeyler.", bs: "Burgerleri ritme göre dilimle", pps: ": Siyah Nokta", pp: "Siyah noktaları ASMR'la patlat", cws: ": Mesaj Analizi", fls: ": Kesilemeyen Balık", cw: "Sohbetinin bir yıllık hikâyesi", mw: "Uykulu kedileri halıya sığdır", fl: "Bıçağından hep kaçan bir balık", mail: "İletişim" },
    es: { n: "Español", lead: "Cosas pequeñas, raras y divertidas para tu móvil.", bs: "Corta hamburguesas al ritmo", pp: "Revienta puntos negros con ASMR", cw: "El año de tu chat en una historia", mw: "Acomoda gatos dormilones en la alfombra", fl: "Un pez que tu cuchillo nunca corta", mail: "Contacto" },
    "pt-BR": { n: "Português", lead: "Coisas pequenas, estranhas e divertidas para o seu celular.", bs: "Corte hambúrgueres no ritmo", pp: "Estoure cravos ao som de ASMR", cw: "O ano da sua conversa em uma história", mw: "Encaixe gatos sonolentos no tapete", fl: "Um peixe que sua faca nunca corta", mail: "Contato" },
    de: { n: "Deutsch", lead: "Kleine, schräge, lustige Dinge fürs Handy.", bs: "Burger im Takt zerschneiden", pp: "Mitesser ausdrücken mit ASMR-Sound", cw: "Das Jahr deines Chats als Story", mw: "Schläfrige Katzen auf den Teppich puzzeln", fl: "Ein Fisch, den kein Messer erwischt", mail: "Kontakt" },
    it: { n: "Italiano", lead: "Cose piccole, strane e divertenti per il tuo telefono.", bs: "Affetta burger a ritmo", pp: "Via i punti neri, a suon di ASMR", cw: "L'anno della tua chat in una storia", mw: "Sistema gatti assonnati sul tappeto", fl: "Un pesce che il coltello non prende mai", mail: "Contatti" },
    id: { n: "Indonesia", lead: "Hal-hal kecil, aneh, dan seru untuk ponselmu.", bs: "Iris burger mengikuti irama", pp: "Pencet komedo, nikmati ASMR-nya", cw: "Setahun obrolanmu jadi cerita", mw: "Susun kucing mengantuk di atas karpet", fl: "Ikan yang tak pernah bisa kamu potong", mail: "Kontak" },
    ar: { n: "العربية", lead: "أشياء صغيرة وغريبة وممتعة لهاتفك.", bs: "قطّع البرغر على الإيقاع", pp: "أزل الرؤوس السوداء مع أصوات ASMR", cw: "عام من محادثتك في قصة", mw: "رتّب القطط الناعسة على السجادة", fl: "سمكة لا تستطيع سكينك قطعها أبدًا", mail: "تواصل" }
  };
  function match(code) {
    var c = String(code || "").toLowerCase().split(/[-_]/)[0];
    if (c === "in") c = "id";
    if (c === "pt") return "pt-BR";
    return T[c] ? c : null;
  }
  function firstLang() {
    var saved; try { saved = localStorage.getItem("link-lang"); } catch (e) {}
    var c = [new URLSearchParams(location.search).get("lang"), saved].concat(navigator.languages || [navigator.language]);
    for (var i = 0; i < c.length; i++) { var m = match(c[i]); if (m) return m; }
    return "en";
  }
  function setLang(l) {
    document.documentElement.lang = l;
    document.documentElement.dir = l === "ar" ? "rtl" : "ltr";
    all("[data-t]").forEach(function (el) { el.textContent = T[l][el.getAttribute("data-t")] || ""; });
    sel.value = l;
    // without a country Apple's website falls back to the US store, so Turkish visitors get the Turkish one
    all(".apps a").forEach(function (x) { x.href = "https://apps.apple.com/" + (l === "tr" ? "tr/" : "") + "app/" + x.href.match(/id\d+/)[0] + (l === "tr" ? "?l=tr" : ""); });
  }
  var sel = $("#lang");
  Object.keys(T).forEach(function (l) { sel.add(new Option(T[l].n, l)); });
  sel.addEventListener("change", function () {
    try { localStorage.setItem("link-lang", sel.value); } catch (e) {}
    setLang(sel.value);
  });
  setLang(firstLang());

  /* ---------- list: the white pill follows you, and so does the cat ---------- */
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var links = all(".apps a"), pill = $(".pill"), sim = null, cur = 0;
  function show(i) {
    cur = i;
    links.forEach(function (a, k) { a.classList.toggle("on", k === i); });
    fit();
  }
  function fit() { pill.style.transform = "translateY(" + links[cur].offsetTop + "px)"; pill.style.height = links[cur].offsetHeight + "px"; }
  if (window.ResizeObserver) new ResizeObserver(fit).observe($("#apps")); // long words, big system fonts, language change
  links.forEach(function (a, i) {
    a.addEventListener("pointerenter", function () { show(i); });
    a.addEventListener("focus", function () { show(i); if (sim) sim.look(a); });
    a.addEventListener("click", function (e) {
      if (!sim || reduce || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault(); show(i); sim.burst();
      setTimeout(function () { location.href = a.href; }, 420);
    });
  });
  addEventListener("pageshow", function (e) { if (e.persisted && sim) sim.settle(); });
  show(0);

  /* ---------- pangu, the cat made of dust ----------
     The older burger / face / chat bubble clouds are commented out in old-clouds.js.
     MAP is pangu's picture as a 418 x 418 label map: a letter (what it is) and a run length in base 36.
     A empty, B fur, C blue shine, D ear light, E ">" eye, F "_" eye, G smile, H hoodie, I dark line, J strings */
  var MAP = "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";
  var SIZE = 418, SCALE = 190;

  function sample(total) {
    var L = new Uint8Array(SIZE * SIZE), at = 0;
    MAP.replace(/([A-J])([0-9a-z]+)/g, function (_, c, n) { n = parseInt(n, 36); L.fill(c.charCodeAt(0) - 65, at, at + n); at += n; });
    var sets = { fur: [], rim: [], blue: [], ear: [], eyeA: [], eyeB: [], smile: [], hood: [], seam: [], cord: [] };
    function near(i, a, b) { for (var y = -2; y <= 2; y++) for (var x = -2; x <= 2; x++) { var q = L[i + y * SIZE + x]; if (q === a || q === b) return true; } return false; }
    for (var i = SIZE * 2; i < L.length; i++) {
      var k = L[i]; if (!k || k === 8) continue;
      if (k === 1) (near(i, 0, 0) ? sets.rim : sets.fur).push(i);
      else if (k === 7) (near(i, 8, 1) ? sets.seam : sets.hood).push(i);
      else sets[[, , "blue", "ear", "eyeA", "eyeB", "smile", , , "cord"][k]].push(i);
    }
    // share of the dust, colour, brightness, part (0 body, 1 head, 2 ">" eye, 3 "_" eye, 4 cords)
    var recipe = [["fur", .15, [.42, .5, .95], .2, 1], ["rim", .13, [.62, .74, 1], .62, 1], ["blue", .17, [.3, .5, 1], .75, 1], ["ear", .035, [1, .93, .8], .9, 1],
      ["eyeA", .13, [1, .4, .04], 1, 2], ["eyeB", .075, [1, .4, .04], 1, 3], ["smile", .025, [1, .95, .86], 1, 1],
      ["hood", .15, [1, .9, .74], .44, 0], ["seam", .1, [1, .92, .8], .62, 0], ["cord", .035, [1, .4, .04], .95, 4]];
    var out = [];
    recipe.forEach(function (r) {
      var set = sets[r[0]];
      for (var n = 0; n < total * r[1]; n++) {
        var p = set[Math.random() * set.length | 0], u = p % SIZE + Math.random(), v = (p / SIZE | 0) + Math.random();
        var dx = (u - 208) / 168, dy = (v - 215) / 122, z = r[4] === 0 || r[4] === 4 ? .22 * (1 - Math.pow((u - 208) / 210, 2)) : .62 * Math.sqrt(Math.max(0, 1 - dx * dx - dy * dy));
        var q = sets.eyeA[Math.random() * sets.eyeA.length | 0]; // "_" can open into "<"
        out.push({ x: (u - 209) / SCALE, y: (205 - v) / SCALE, z: z, c: r[2], l: r[3] * Math.min(1, (SIZE - v) / 60), part: r[4],
          hx: ((271 - (q % SIZE - 157) * .88) + Math.random() - 209) / SCALE, hy: (205 - (225 + ((q / SIZE | 0) - 219) * .88) - Math.random()) / SCALE });
      }
    });
    return out;
  }
  function rnd(a, b) { return a + Math.random() * (b - a); }

  function Sim(cv) {
    var gl = cv.getContext("webgl", { alpha: false, antialias: false, powerPreference: "high-performance" });
    if (!gl) return null;
    var small = Math.min(innerWidth, innerHeight) < 600;
    var pts = sample(small ? 17000 : 27000), N = pts.length, STARS = small ? 240 : 560, M = N + STARS, dpr, W, H, cx, cy, unit, i;
    var p = new Float32Array(N * 3), v = new Float32Array(N * 3), out = new Float32Array(M * 7), stars = new Float32Array(STARS * 4);
    for (i = 0; i < N; i++) {
      var a = rnd(0, 6.283), r = rnd(1.5, 7), o = pts[i];
      p[i * 3] = Math.cos(a) * r; p[i * 3 + 1] = Math.sin(a) * r; p[i * 3 + 2] = rnd(-3, 1.5);
      o.s = Math.random(); o.s2 = Math.random();
      // some of the coat keeps blowing off as loose dust
      o.dust = (o.part < 2 && Math.random() < .13) ? rnd(.1, .22) : 0;
    }
    for (i = 0; i < STARS; i++) { stars[i * 4] = Math.random(); stars[i * 4 + 1] = Math.random(); stars[i * 4 + 2] = Math.pow(Math.random(), 3); stars[i * 4 + 3] = rnd(0, 6.283); }

    function sh(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; }
    var pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, "attribute vec3 a;attribute vec4 c;varying vec4 k;void main(){gl_Position=vec4(a.xy,0.,1.);gl_PointSize=a.z;k=c;}"));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, "precision mediump float;varying vec4 k;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(k.rgb,k.a*smoothstep(.5,.22,d));}"));
    gl.bindAttribLocation(pr, 0, "a"); gl.bindAttribLocation(pr, 1, "c");
    gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
    gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, out.byteLength, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(0); gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 28, 0); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 28, 12);
    gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE); gl.clearColor(0, 0, 0, 1);

    var stage = $("#stage");
    function place() {
      var b = stage.getBoundingClientRect();
      unit = Math.min(b.height * .47, b.width * .44, 215);
      cx = b.left + b.width / 2; cy = b.top + scrollY + b.height * .5 - unit * .09;
    }
    function size() {
      var w = cv.clientWidth, h = cv.clientHeight, d = Math.min(devicePixelRatio || 1, 2);
      if (w === W && h === H && d === dpr) return place(); // the address bar sliding away is not a resize
      dpr = d; W = w; H = h;
      cv.width = W * dpr; cv.height = H * dpr; gl.viewport(0, 0, cv.width, cv.height); place();
      if (reduce) draw(true);
    }

    /* ----- behaviour ----- */
    var now = 0, dt = 1 / 60, free = false, mx = 1e4, my = 1e4;
    var gaze = { x: 0, y: 0 }, eye = { x: 0, y: 0 }, head = { x: 0, y: 0 }, held = -9, nextLook = 3, nextBlink = 2.6, blinkAt = -9, joyUntil = -9, nextJoy = 7.5, joy = 0, twitchAt = -9, nextTwitch = 5;
    var SPOTS = [[-1, .05], [1, .05], [0, 0], [-.7, .5], [.8, .45], [0, 0], [-.9, -.35], [.9, -.3]];
    function lookAt(x, y) {
      var dx = (x - cx) / (innerWidth * .32), dy = -(y - cy) / (innerHeight * .4), l = Math.max(1, Math.hypot(dx, dy));
      gaze.x = dx / l; gaze.y = dy / l; held = now;
    }
    function smile(sec) { joyUntil = now + sec; }
    addEventListener("pointermove", function (e) { mx = e.pageX; my = e.pageY; lookAt(mx, my); }, { passive: true });
    addEventListener("pointerdown", function (e) {
      lookAt(e.pageX, e.pageY);
      if (Math.hypot(e.pageX - cx, e.pageY - cy) < unit) { // poke the cat
        smile(1.6); twitchAt = now;
        var px = (e.pageX - cx) / unit, py = -(e.pageY - cy) / unit;
        for (var i = 0; i < N; i++) { var j = i * 3, x = p[j] - px, y = p[j + 1] - py, d = Math.hypot(x, y) + .02, f = Math.max(0, .5 - d) * (.1 + pts[i].s * .2) / d; v[j] += x * f; v[j + 1] += y * f; v[j + 2] += f * .1; }
      }
    }, { passive: true });
    function away(e) { if (e.type !== "pointerup" || e.pointerType !== "mouse") { mx = my = 1e4; } }
    addEventListener("pointerup", away); addEventListener("pointercancel", away); document.addEventListener("mouseleave", away);

    function live(s) {
      if (now - held > 2.2 && now > nextLook) { var k = SPOTS[Math.random() * SPOTS.length | 0]; gaze.x = k[0]; gaze.y = k[1]; nextLook = now + rnd(1, 2.6); if (Math.random() < .35) nextBlink = now; }
      if (now > nextBlink) { blinkAt = now; nextBlink = now + (Math.random() < .22 ? .3 : rnd(2, 4.6)); }
      if (now > nextJoy) { smile(rnd(.9, 1.5)); nextJoy = now + rnd(6, 11); }
      if (now > nextTwitch) { twitchAt = now; nextTwitch = now + rnd(3.5, 8); }
      eye.x += (gaze.x - eye.x) * Math.min(1, .2 * s); eye.y += (gaze.y - eye.y) * Math.min(1, .2 * s);
      head.x += (gaze.x - head.x) * .065 * s; head.y += (gaze.y - head.y) * .065 * s;
      joy += ((now < joyUntil ? 1 : 0) - joy) * Math.min(1, .2 * s);
    }

    function draw(still) {
      var s = Math.min(2, dt * 60);
      if (!still) live(s);
      var b = (now - blinkAt) / .2, lid = b > 0 && b < 1 ? 1 - .92 * Math.sin(b * Math.PI) : 1;
      var yaw = head.x * .32, pit = -head.y * .3, roll = -head.x * .05 + Math.sin(now * .7) * .018;
      var sy = Math.sin(yaw), cyw = Math.cos(yaw), sp = Math.sin(pit), cp = Math.cos(pit), sr = Math.sin(roll), cr = Math.cos(roll);
      var breath = Math.sin(now * 1.7), tq = (now - twitchAt) / .5, tw = tq > 0 && tq < 1 ? Math.sin(tq * 18.8) * (1 - tq) * .16 : 0;
      var damp = Math.pow(.86, s), mwx = (mx - cx) / unit, mwy = -(my - cy) / unit, o = 0;
      var ax = (157 - 209) / SCALE, ay = (205 - 219) / SCALE, bx = (271 - 209) / SCALE, by = (205 - 233) / SCALE;

      for (var i = 0; i < N; i++) {
        var q = pts[i], j = i * 3, x = q.x, y = q.y, z = q.z, L = q.l, part = q.part, sd = q.s;
        // 1. the particle's own flight, in pangu's resting pose
        if (still) { p[j] = x; p[j + 1] = y; p[j + 2] = z; }
        else {
          var k = free ? 0 : (.014 + sd * .034) * s;
          v[j] += (x - p[j]) * k; v[j + 1] += (y - p[j + 1]) * k; v[j + 2] += (z - p[j + 2]) * k;
          var ex = p[j] - mwx, ey = p[j + 1] - mwy, ed = ex * ex + ey * ey;
          if (ed < .07) { var e = Math.sqrt(ed), push = (.265 - e) * .05 * s / (e + .05); v[j] += ex * push; v[j + 1] += ey * push; v[j + 2] += push * .12; }
          var dm = free ? .985 : damp;
          v[j] *= dm; v[j + 1] *= dm; v[j + 2] *= dm;
          p[j] += v[j] * s; p[j + 1] += v[j + 1] * s; p[j + 2] += v[j + 2] * s;
        }
        x = p[j]; y = p[j + 1]; z = p[j + 2];
        // 2. pangu's movement on top of it, so blinks and turns stay crisp
        if (part === 2) { x = ax + (x - ax) * (1 + (1 - lid) * .12) + eye.x * .06; y = ay + (y - ay) * lid + eye.y * .05; }
        else if (part === 3) {
          x += (q.hx - q.x) * joy; y += (q.hy - q.y) * joy;
          x = bx + (x - bx) * (1 + (1 - lid) * .12) + eye.x * .06; y = by + (y - by) * lid + eye.y * .05;
        }
        if (part && part < 4) {
          if (tw && q.y > .5) x += tw * (q.y - .5) * (q.x > 0 ? 1 : -.4);
          z += .25; y += .05;
          var x1 = x * cyw + z * sy, z1 = z * cyw - x * sy, y1 = y * cp - z1 * sp;
          z = z1 * cp + y * sp - .25;
          x = x1 * cr - (y1 + .6) * sr; y = x1 * sr + (y1 + .6) * cr - .65 + breath * .008;
        } else {
          y += breath * .012 * (y + 1.1); x += head.x * .03 * (y + 1.1);
          if (part === 4) x += Math.sin(now * 1.5 + q.x * 6) * .035 * Math.max(0, -.82 - q.y);
        }
        if (q.dust && !still) { // blown away, up and to the side, then born again
          var f = (now * q.dust + sd) % 1, g = f * f;
          x += (q.x * .7 + .25 + Math.sin(now * .8 + sd * 9) * .12) * g; y += (q.y * .35 + .3 + q.s2 * .3) * g; z += (q.s2 - .4) * g;
          L = Math.min(1, f * 6) * (1 - f) * .75;
        }
        L *= (.78 + .22 * Math.sin(now * (1 + sd * 2) + sd * 40)) * (sd > .965 ? 1.6 : 1);
        var w = 5 / Math.max(.6, 5 - z);
        out[o++] = (cx + x * unit * w) / W * 2 - 1; out[o++] = 1 - (cy - y * unit * w) / H * 2;
        out[o++] = (sd > .965 ? 2.3 : 1.25 + q.s2 * .55) * dpr * w;
        out[o++] = q.c[0]; out[o++] = q.c[1]; out[o++] = q.c[2]; out[o++] = Math.min(1, L);
      }
      for (i = 0; i < STARS; i++) {
        var n = i * 4, dep = stars[n + 2], sx = ((stars[n] + now * .0015 * (.3 + dep) - head.x * .012 * (.2 + dep)) % 1 + 1) % 1, st = stars[n + 1] + head.y * .012 * (.2 + dep);
        out[o++] = sx * 2 - 1; out[o++] = 1 - st * 2; out[o++] = (1.1 + dep * 1.5) * dpr;
        out[o++] = 1; out[o++] = 1; out[o++] = 1; out[o++] = (.2 + dep * .5) * (.75 + .25 * Math.sin(now * 1.4 + stars[n + 3]));
      }
      gl.clear(gl.COLOR_BUFFER_BIT); gl.bufferSubData(gl.ARRAY_BUFFER, 0, out); gl.drawArrays(gl.POINTS, 0, M);
    }

    var last = 0;
    function frame(ms) { dt = Math.min(.034, (ms - last) / 1000 || .016); last = ms; now += dt; draw(false); requestAnimationFrame(frame); }
    addEventListener("resize", size); if (window.ResizeObserver) new ResizeObserver(size).observe(document.body);
    size(); if (!reduce) requestAnimationFrame(frame);

    return {
      look: function (el) { var b = el.getBoundingClientRect(); lookAt(b.left + b.width / 2, b.top + scrollY + b.height / 2); },
      burst: function () {
        free = true; smile(2);
        for (var i = 0; i < N; i++) { var j = i * 3, f = .05 + pts[i].s * .16; v[j] += p[j] * f; v[j + 1] += p[j + 1] * f; v[j + 2] += .04 + pts[i].s * .12; }
      },
      settle: function () { free = false; }
    };
  }

  try { sim = Sim($("#sky")); } catch (e) { sim = null; }
})();
