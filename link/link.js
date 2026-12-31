(function () {
  "use strict";
  var $ = function (s) { return document.querySelector(s); };
  var all = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

  /* ---------- language ---------- */
  var T = {
    en: { n: "English", lead: "I make games and apps for iPhone.", bs: "Slice burgers to the beat", ppn: "Pore Pop Spa", pp: "Pop blackheads, hear the ASMR", cwn: "Chat Wrapped", cw: "Your chat's year as a story", mail: "Contact" },
    tr: { n: "Türkçe", lead: "iPhone için oyunlar ve uygulamalar yapıyorum.", bs: "Burgerleri ritme göre dilimle", ppn: "Pore Pop Spa: Siyah Nokta", pp: "Siyah noktaları patlat, ASMR'ı dinle", cwn: "Chat Wrapped: Mesaj Analizi", cw: "Sohbetinin bir yıllık hikâyesi", mail: "İletişim" },
    es: { n: "Español", lead: "Hago juegos y apps para iPhone.", bs: "Corta hamburguesas al ritmo", ppn: "Pore Pop Spa", pp: "Revienta puntos negros con ASMR", cwn: "Chat Wrapped", cw: "El año de tu chat en una historia", mail: "Contacto" },
    "pt-BR": { n: "Português", lead: "Faço jogos e apps para iPhone.", bs: "Corte hambúrgueres no ritmo", ppn: "Pore Pop Spa", pp: "Estoure cravos ao som de ASMR", cwn: "Chat Wrapped", cw: "O ano da sua conversa em uma história", mail: "Contato" },
    de: { n: "Deutsch", lead: "Ich mache Spiele und Apps fürs iPhone.", bs: "Burger im Takt zerschneiden", ppn: "Pore Pop Spa", pp: "Mitesser ausdrücken mit ASMR-Sound", cwn: "Chat Wrapped", cw: "Das Jahr deines Chats als Story", mail: "Kontakt" },
    it: { n: "Italiano", lead: "Creo giochi e app per iPhone.", bs: "Affetta burger a ritmo", ppn: "Pore Pop Spa", pp: "Via i punti neri, a suon di ASMR", cwn: "Chat Wrapped", cw: "L'anno della tua chat in una storia", mail: "Contatti" },
    id: { n: "Indonesia", lead: "Saya membuat game dan aplikasi untuk iPhone.", bs: "Iris burger mengikuti irama", ppn: "Pore Pop Spa", pp: "Pencet komedo, nikmati ASMR-nya", cwn: "Chat Wrapped", cw: "Setahun obrolanmu jadi cerita", mail: "Kontak" },
    ar: { n: "العربية", lead: "أصنع ألعابًا وتطبيقات للآيفون.", bs: "قطّع البرغر على الإيقاع", ppn: "Pore Pop Spa", pp: "أزل الرؤوس السوداء مع أصوات ASMR", cwn: "Chat Wrapped", cw: "عام من محادثتك في قصة", mail: "تواصل" }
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
    all("[data-t]").forEach(function (el) { el.textContent = T[l][el.getAttribute("data-t")]; });
    sel.value = l;
  }
  var sel = $("#lang");
  Object.keys(T).forEach(function (l) { sel.add(new Option(T[l].n, l)); });
  sel.addEventListener("change", function () {
    try { localStorage.setItem("link-lang", sel.value); } catch (e) {}
    setLang(sel.value);
  });
  setLang(firstLang());

  /* ---------- list: the white pill marks the app the particles are showing ---------- */
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var links = all(".apps a"), pill = $(".pill"), cur = -1, timer, sim = null;
  function show(i) {
    if (i === cur) return;
    cur = i;
    links.forEach(function (a, k) { a.classList.toggle("on", k === i); });
    pill.style.transform = "translateY(" + links[i].offsetTop + "px)";
    if (sim) sim.to(i);
  }
  function auto(delay) {
    clearTimeout(timer);
    if (!reduce) timer = setTimeout(function () { show((cur + 1) % links.length); auto(5200); }, delay);
  }
  links.forEach(function (a, i) {
    function hold() { clearTimeout(timer); show(i); }
    a.addEventListener("pointerenter", hold);
    a.addEventListener("focus", hold);
    a.addEventListener("pointerleave", function () { auto(3500); });
    a.addEventListener("blur", function () { auto(3500); });
    a.addEventListener("click", function (e) {
      if (!sim || reduce || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault(); show(i); clearTimeout(timer); sim.burst();
      setTimeout(function () { location.href = a.href; }, 420);
    });
  });
  addEventListener("pageshow", function (e) { if (e.persisted && sim) { sim.settle(); auto(5200); } });

  /* ---------- 3D models, sampled into points ----------
     point = x y z | normal x y z | r g b | tag */
  var STRIDE = 10;
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function smin(a, b, k) { var h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; }
  function sph(x, y, z, cx, cy, cz, r) { return Math.hypot(x - cx, y - cy, z - cz) - r; }
  function box(x, y, z, a, b, c, r) {
    var qx = Math.abs(x) - a + r, qy = Math.abs(y) - b + r, qz = Math.abs(z) - c + r;
    return Math.hypot(Math.max(qx, 0), Math.max(qy, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qy, qz), 0) - r;
  }
  function cyl(x, y, z, R, h, r) {
    var dx = Math.hypot(x, z) - R + r, dy = Math.abs(y) - h + r;
    return Math.min(Math.max(dx, dy), 0) + Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) - r;
  }
  function cap(x, y, z, a, b, ra, rb) {
    var bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2], px = x - a[0], py = y - a[1], pz = z - a[2];
    var h = Math.min(1, Math.max(0, (px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz)));
    return Math.hypot(px - bx * h, py - by * h, pz - bz * h) - (ra + (rb - ra) * h);
  }
  function grad(f, x, y, z) {
    var e = .004, a = f(x + e, y, z) - f(x - e, y, z), b = f(x, y + e, z) - f(x, y - e, z), c = f(x, y, z + e) - f(x, y, z - e), l = Math.hypot(a, b, c) || 1;
    return [a / l, b / l, c / l];
  }
  // throw random points into a box and slide them onto the surface f = 0
  function skin(out, n, f, lo, hi, color, tag, keep) {
    for (var made = 0, tries = 0; made < n && tries < n * 14; tries++) {
      var x = rnd(lo[0], hi[0]), y = rnd(lo[1], hi[1]), z = rnd(lo[2], hi[2]), d = f(x, y, z), g;
      if (Math.abs(d) > .16) continue;
      for (var i = 0; i < 3; i++) { g = grad(f, x, y, z); x -= g[0] * d; y -= g[1] * d; z -= g[2] * d; d = f(x, y, z); }
      if (Math.abs(d) > .01 || (keep && !keep(x, y, z))) continue;
      var c = typeof color === "function" ? color(x, y, z) : color;
      out.push(x, y, z, g[0], g[1], g[2], c[0], c[1], c[2], tag || 0); made++;
    }
  }
  function burger(n) {
    var o = [], bun = [1, .66, .3], i;
    var dome = function (x, y, z) { var e = (Math.hypot(x, (y - .2) / .74, z) - 1.02) * .8; return -smin(-e, y - .2, .12); };
    skin(o, n * .36 | 0, dome, [-1.1, .1, -1.1], [1.1, 1.1, 1.1], bun);
    skin(o, n * .17 | 0, function (x, y, z) { return cyl(x, y + .56, z, 1, .2, .16); }, [-1.1, -.85, -1.1], [1.1, -.3, 1.1], bun);
    skin(o, n * .17 | 0, function (x, y, z) { return cyl(x, y + .22, z, 1.03, .13, .1); }, [-1.15, -.4, -1.15], [1.15, -.05, 1.15], [.78, .3, .18]);
    for (i = 0; i < n * .15; i++) { // lettuce frill
      var a = rnd(0, 6.283), r = .8 + .36 * Math.sqrt(Math.random());
      var w = Math.sin(a * 11) * .09 * (r - .75) / .3;
      o.push(Math.cos(a) * r, .13 + w - (r - .8) * .15, Math.sin(a) * r, Math.cos(a) * .8, .6 * Math.cos(a * 11), Math.sin(a) * .8, .42, .95, .35, 0);
    }
    for (i = 0; i < n * .09; i++) { // cheese, corners melting over the patty
      var u = rnd(-1, 1) * .92, v = rnd(-1, 1) * .92, R = Math.hypot(u, v), k = .7071;
      o.push((u - v) * k, .0 - Math.max(0, R - .86) * .75, (u + v) * k, (u - v) * .6, .45, (u + v) * .6, 1, .83, .2, 30);
    }
    for (i = 0; i < 34; i++) { // sesame
      var t = i * 2.4, q = Math.sqrt((i + .6) / 34) * .82, y0 = .2 + .74 * Math.sqrt(1.04 - q * q);
      for (var j = 0; j < n * .06 / 34; j++) {
        var s = rnd(0, 6.283), m = Math.sqrt(Math.random()), dx = Math.cos(s) * m * .055, dz = Math.sin(s) * m * .032;
        var cx = Math.cos(t) * q, cz = Math.sin(t) * q;
        o.push(cx + dx, y0 + .03 - (cx * dx + cz * dz) * .8, cz + dz, cx * .9, .75, cz * .9, 1, .97, .86, 0);
      }
    }
    return o;
  }
  function face(n) { // a spa client: towel, closed eyes, pores that pop
    var o = [];
    function ell(x, y, z, a, b, c) { var k = Math.hypot(x / a, y / b, z / c), g = Math.hypot(x / a / a, y / b / b, z / c / c); return k * (k - 1) / (g || 1); }
    var skinF = function (x, y, z) {
      var ax = Math.abs(x), d = smin(ell(x, y - .12, z, .82, .86, .72), ell(x, y + .5, z - .06, .56, .56, .56), .3); // skull + jaw
      d = -smin(-d, sph(ax, y, z, .34, .12, .98, .3), .16);                          // eye sockets
      d = smin(d, ell(ax - .33, y - .08, z - .6, .17, .1, .1), .06);                 // lids
      d = smin(d, cap(ax, y, z, [0, .2, .62], [0, -.2, .82], .05, .12), .14);        // bridge
      d = smin(d, sph(ax, y, z, .13, -.24, .7, .1), .07);                            // nostril wings
      d = smin(d, ell(x, y + .53, z - .6, .22, .05, .08), .04);                      // lips
      return smin(d, ell(x, y + .63, z - .59, .18, .055, .08), .04);
    };
    var towel = function (x, y, z) {
      var tw = Math.sin(x * 7 + y * 9) * .025;
      return smin(ell(x, y - .72 - x * .12, z + .06, .93, .5, .82), ell(x - .1, y - 1.12, z + .02, .5, .3, .42), .25) + tw;
    };
    skin(o, n * .42 | 0, skinF, [-.95, -1.15, -.2], [.95, .75, 1], [1, .68, .55], 0, function (x, y, z) { return towel(x, y, z) > .01 && z > -.15; });
    skin(o, n * .32 | 0, towel, [-1.05, .1, -.95], [1.05, 1.5, .85], [.45, .95, .82], 0, function (x, y, z) { return z > -.5; });
    function front(x, y) { var z = 1.3; for (var k = 0; k < 40; k++) z -= skinF(x, y, z) * .7; return z; }
    function line(m, at, c) {
      for (var i = 0; i < m; i++) {
        var q = at(rnd(-1, 1)), x = q[0] + rnd(-.008, .008), y = q[1] + rnd(-.008, .008), z = front(x, y) + .01;
        o.push(x, y, z, 0, 0, 1, c[0], c[1], c[2], 30);
      }
    }
    [-1, 1].forEach(function (s) {
      line(n * .035 | 0, function (t) { return [s * .33 + t * .17, .03 + t * t * .07]; }, [1, .9, .84]);                 // closed eye
      for (var l = -2; l <= 2; l++) (function (l) { // lashes
        line(n * .004 | 0, function (t) { var u = (t + 1) / 2, r = l * .4; return [s * .33 + r * .17 + l * .018 * u, .03 + r * r * .07 - .065 * u]; }, [1, .9, .84]);
      })(l);
      line(n * .02 | 0, function (t) { return [s * .34 + t * .17, .29 - t * t * .05]; }, [.85, .5, .38]);                // brow
    });
    line(n * .03 | 0, function (t) { return [t * .22, -.58 + t * t * .06]; }, [1, .42, .5]);                              // smile
    line(n * .02 | 0, function (t) { return [t * .16, -.31 + Math.pow(Math.abs(t), 3) * .11]; }, [1, .74, .62]);               // nose
    var pores = [[0, -.1], [-.07, -.19], [.07, -.18], [0, .02], [-.36, -.24], [.36, -.2], [-.5, -.14], [.5, -.24], [.3, -.36], [-.27, -.4], [.09, -.8], [-.13, -.76]];
    pores.forEach(function (p, i) {
      var z = front(p[0], p[1]), g = grad(skinF, p[0], p[1], z), m = n * .07 / pores.length;
      for (var k = 0; k < m; k++) {
        var a = rnd(0, 6.283), r = Math.sqrt(Math.random()) * .014, h = rnd(0, .03);
        o.push(p[0] + Math.cos(a) * r + g[0] * h, p[1] + Math.sin(a) * r + g[1] * h, z + g[2] * h, g[0], g[1], g[2], 1, 1, 1, 1 + i);
      }
    });
    return o;
  }
  function chat(n) {
    var o = [], f = function (x, y, z) {
      return smin(box(x, y - .14, z, 1.18, .82, .3, .29), cap(x, y, z, [-.55, -.5, 0], [-.86, -1.02, 0], .2, .04), .16);
    };
    skin(o, n * .66 | 0, f, [-1.35, -1.2, -.45], [1.35, 1.1, .45], [.74, .68, 1]);
    [[-.5, .42, [1, .45, .36]], [0, .7, [1, .75, .2]], [.5, 1, [.3, .92, .55]]].forEach(function (b, i) {
      var h = b[1] / 2;
      skin(o, n * (.07 + .04 * i) | 0, function (x, y, z) { return box(x - b[0], y + .38 - h, z - .36, .155, h, .12, .07); },
        [b[0] - .25, -.45, .15], [b[0] + .25, .75, .55], b[2], 20 + i, function (x, y, z) { return z > .28; });
    });
    return o;
  }

  /* ---------- particles ---------- */
  function Sim(cv) {
    var gl = cv.getContext("webgl", { alpha: false, antialias: false, powerPreference: "high-performance" });
    if (!gl) return null;
    var small = Math.min(innerWidth, innerHeight) < 600;
    var N = small ? 15000 : 26000, STARS = small ? 260 : 620, M = N + STARS, dpr, W, H, cx, cy, unit;
    var models = [burger, face, chat].map(function (make) {
      var src = make(N), len = src.length / STRIDE, a = new Float32Array(N * STRIDE);
      // shuffle, so every flight between two models crosses the whole cloud
      var idx = []; for (var i = 0; i < N; i++) idx.push(i % len);
      for (i = N - 1; i > 0; i--) { var j = Math.random() * (i + 1) | 0, t = idx[i]; idx[i] = idx[j]; idx[j] = t; }
      for (i = 0; i < N; i++) for (var k = 0; k < STRIDE; k++) a[i * STRIDE + k] = src[idx[i] * STRIDE + k];
      return a;
    });
    var p = new Float32Array(N * 3), v = new Float32Array(N * 3), col = new Float32Array(N * 3), lit = new Float32Array(N), seed = new Float32Array(N), dust = new Float32Array(N);
    var out = new Float32Array(M * 7), stars = new Float32Array(STARS * 4), i;
    for (i = 0; i < N; i++) {
      var a = rnd(0, 6.283), r = rnd(1.5, 7);
      p[i * 3] = Math.cos(a) * r; p[i * 3 + 1] = Math.sin(a) * r; p[i * 3 + 2] = rnd(-3, 1.5);
      col[i * 3] = col[i * 3 + 1] = col[i * 3 + 2] = 1;
      seed[i] = Math.random(); dust[i] = Math.random() < .055 ? 1 + Math.pow(Math.random(), 2) * .75 : 1;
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
    function size() {
      dpr = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = cv.clientHeight || innerHeight;
      cv.width = W * dpr; cv.height = H * dpr; gl.viewport(0, 0, cv.width, cv.height); place();
      if (reduce) draw(true);
    }
    function place() {
      var b = stage.getBoundingClientRect();
      cx = b.left + b.width / 2; cy = b.top + b.height * .5; unit = Math.min(b.height * .35, b.width * .36, 175);
    }

    var id = 0, since = 0, now = 0, free = false, mx = 1e4, my = 1e4, lx = 0, ly = 0, tx = 0, ty = 0;
    addEventListener("pointermove", function (e) { mx = e.clientX; my = e.clientY; tx = e.clientX / innerWidth - .5; ty = e.clientY / innerHeight - .5; }, { passive: true });
    function away(e) { if (e.type !== "pointerup" || e.pointerType !== "mouse") { mx = my = 1e4; tx = ty = 0; } }
    addEventListener("pointerup", away); addEventListener("pointercancel", away); document.addEventListener("mouseleave", away);

    function pulse(t, at, len) { var q = (t - at) / len; return q <= 0 || q >= 1 ? 0 : (q < .12 ? q / .12 : Math.pow(1 - (q - .12) / .88, 2)); }

    function draw(jump) {
      var m = models[id], t = now - since, s = Math.min(1, dt * 60);
      lx += (tx - lx) * .05 * s; ly += (ty - ly) * .05 * s;
      var yaw = Math.sin(now * .55) * .42 + lx * .9 + (id === 2 ? -.3 : 0), pit = (id === 0 ? .3 : id === 1 ? .04 : .06) + Math.sin(now * .4) * .06 + ly * .5;
      var cyw = Math.cos(yaw), syw = Math.sin(yaw), cp = Math.cos(pit), sp = Math.sin(pit), damp = Math.pow(.86, s);
      var lift = id === 0 ? -.12 : id === 1 ? -.16 : .05;
      // Burger Slash: a diagonal cut runs through it every few seconds
      var cut = id === 0 && !reduce ? pulse((t - 1.5) % 3.4, 0, 1.5) * .34 : 0;
      var bars = [0, 1, 2].map(function (b) { return reduce ? 1 : .72 + .28 * Math.sin(now * 2.6 + b * 1.7); });
      var mwx = (mx - cx) / unit, mwy = -(my - cy) / unit, o = 0;

      for (var i = 0; i < N; i++) {
        var q = i * STRIDE, j = i * 3, x = m[q], y = m[q + 1], z = m[q + 2], nx = m[q + 3], ny = m[q + 4], nz = m[q + 5], tag = m[q + 9], sd = seed[i], glow = 0;
        if (cut) { var side = y - .1 + x * .55 > 0 ? 1 : -1; x += side * cut * .55; y += side * cut * .8; }
        else if (tag === 30) glow = .22;
        else if (tag >= 20) { y = -.38 + (y + .38) * bars[tag - 20]; glow = .25; }
        else if (tag) {
          var pop = reduce ? 0 : pulse((t - 1.2 + 9 - tag * .32) % 4.5, 0, .9 + sd * .5);
          if (t < 1.2) pop = 0;
          x += nx * pop * (.35 + sd * .75) + pop * ((sd * 37) % 1 - .5) * .45; y += ny * pop * (.35 + sd * .75) + pop * ((sd * 91) % 1 - .3) * .4; z += nz * pop * (.35 + sd * .75); glow = .55;
        }
        if (dust[i] > 1) { x *= dust[i]; y *= dust[i]; z *= dust[i]; }
        y += lift;
        // rotate the target, then let the particle chase it on a spring
        var x1 = x * cyw + z * syw, z1 = z * cyw - x * syw, y1 = y * cp - z1 * sp, z2 = z1 * cp + y * sp;
        var fz = nz * cyw - nx * syw, fx = nx * cyw + nz * syw, fy = ny * cp - fz * sp; fz = fz * cp + ny * sp;
        if (jump) { p[j] = x1; p[j + 1] = y1; p[j + 2] = z2; }
        else {
          var k = free ? 0 : (.012 + sd * .03) * s;
          v[j] += (x1 - p[j]) * k; v[j + 1] += (y1 - p[j + 1]) * k; v[j + 2] += (z2 - p[j + 2]) * k;
          var ex = p[j] - mwx, ey = p[j + 1] - mwy, ed = ex * ex + ey * ey;
          if (ed < .16) { var push = (.4 - Math.sqrt(ed)) * .055 * s / (Math.sqrt(ed) + .05); v[j] += ex * push; v[j + 1] += ey * push; v[j + 2] += push * .15; }
          var dm = free ? .985 : damp;
          v[j] *= dm; v[j + 1] *= dm; v[j + 2] *= dm;
          p[j] += v[j] * s; p[j + 1] += v[j + 1] * s; p[j + 2] += v[j + 2] * s;
        }
        // light: key from upper left, bright silhouette, faint far side
        var facing = fz > 0 ? 1 : .12, rim = 1 - Math.abs(fz); rim = rim * rim * rim;
        var L = facing * (.22 + .55 * Math.max(0, -fx * .45 + fy * .6 + fz * .5) + .55 * rim + glow);
        if (dust[i] > 1) L = .32;
        var ce = jump ? 1 : .05 * s;
        lit[i] += (L - lit[i]) * (jump ? 1 : .12 * s);
        col[j] += (m[q + 6] - col[j]) * ce; col[j + 1] += (m[q + 7] - col[j + 1]) * ce; col[j + 2] += (m[q + 8] - col[j + 2]) * ce;
        var w = 5 / Math.max(.6, 5 - p[j + 2]);
        out[o++] = (cx + p[j] * unit * w) / W * 2 - 1; out[o++] = 1 - (cy - p[j + 1] * unit * w) / H * 2;
        out[o++] = (sd > .97 ? 2.3 : 1.25 + sd * .5) * dpr * w;
        out[o++] = col[j]; out[o++] = col[j + 1]; out[o++] = col[j + 2]; out[o++] = Math.min(1, lit[i] * (sd > .97 ? 1.5 : 1));
      }
      for (i = 0; i < STARS; i++) {
        var g = i * 4, dep = stars[g + 2], sx = ((stars[g] + now * .0015 * (.3 + dep) - lx * .03 * (.2 + dep)) % 1 + 1) % 1, sy = stars[g + 1] - ly * .03 * (.2 + dep);
        out[o++] = sx * 2 - 1; out[o++] = 1 - sy * 2; out[o++] = (1.1 + dep * 1.5) * dpr;
        out[o++] = 1; out[o++] = 1; out[o++] = 1; out[o++] = (.22 + dep * .5) * (.75 + .25 * Math.sin(now * 1.4 + stars[g + 3]));
      }
      gl.clear(gl.COLOR_BUFFER_BIT); gl.bufferSubData(gl.ARRAY_BUFFER, 0, out); gl.drawArrays(gl.POINTS, 0, M);
    }

    var last = 0, dt = 1 / 60;
    function frame(ms) { dt = Math.min(.034, (ms - last) / 1000 || .016); last = ms; now += dt; draw(false); requestAnimationFrame(frame); }
    addEventListener("resize", size); addEventListener("scroll", function () { place(); if (reduce) draw(true); }, { passive: true });
    size(); if (!reduce) requestAnimationFrame(frame);

    return {
      to: function (n) {
        id = n; since = now;
        if (reduce) return draw(true);
        for (var i = 0; i < N; i++) { // swirl out before regrouping
          var j = i * 3, f = .03 + seed[i] * .07;
          v[j] += -p[j + 1] * f + rnd(-.03, .03); v[j + 1] += p[j] * f + rnd(-.03, .03); v[j + 2] += rnd(-.07, .07);
        }
      },
      burst: function () {
        free = true;
        for (var i = 0; i < N; i++) { var j = i * 3, f = .05 + seed[i] * .16; v[j] += p[j] * f; v[j + 1] += p[j + 1] * f; v[j + 2] += .04 + seed[i] * .12; }
      },
      settle: function () { free = false; }
    };
  }

  show(0);
  try { sim = Sim($("#sky")); } catch (e) { sim = null; }
  if (sim && reduce) sim.to(0);
  auto(6500);
})();
