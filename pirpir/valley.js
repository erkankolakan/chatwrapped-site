// when the game is out, write its addresses here: the line "Soon ..." turns into links by itself
const STORES = { "App Store": "", "Google Play": "" };

const $$ = (s) => [...document.querySelectorAll(s)];
/* ---- language */
const button = document.getElementById("lang");
for (const e of $$("[data-tr]")) e.dataset.en = e.textContent;
for (const e of $$("[data-tr-alt]")) e.dataset.enAlt = e.alt;
const TITLE = { en: document.title, tr: "PIRPIR: Kuş Vadisi Uçuşu" };
function speak(l) {
  document.documentElement.lang = l; document.title = TITLE[l];
  for (const e of $$("[data-tr]")) e.textContent = e.dataset[l];
  for (const e of $$("[data-tr-alt]")) e.alt = e.dataset[`${l}Alt`] ?? e.dataset.trAlt;
  button.textContent = l === "tr" ? "English" : "Türkçe"; button.lang = l === "tr" ? "en" : "tr";
  for (const a of $$('a[href^="/pirpir/privacy/"], a[href^="/pirpir/support/"]')) a.href = a.pathname + (l === "tr" ? "#tr" : "");
  const open = Object.entries(STORES).filter(([, url]) => url);
  if (open.length) for (const p of $$(".stores")) p.replaceChildren(...open.map(([name, url]) => Object.assign(document.createElement("a"), { href: url, textContent: name })));
}
button.addEventListener("click", () => speak(document.documentElement.lang === "tr" ? "en" : "tr"));
speak((new URLSearchParams(location.search).get("lang") ?? navigator.language ?? "en").startsWith("tr") ? "tr" : "en");

/* ---- the flight */
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const scenes = $$(".scene").map((el) => ({ el, view: el.querySelector(".view"), img: el.querySelector("img"), say: el.querySelector(".say"), bird: el.dataset.bird, top: 0, height: 1, shown: -1 }));
const bird = document.getElementById("bird"), clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), soft = (x) => x * x * (3 - 2 * x);
let H = innerHeight, running = false, last = 0, y = 0, v = 0, beat = 1, look = "", seen = scrollY, tilt = 0, wanted = 0;
const measure = () => { H = innerHeight; for (const s of scenes) { const r = s.el.getBoundingClientRect(); s.top = r.top + scrollY; s.height = r.height; } wake(); };
function flap() { v = -1.05; beat = 0; wake(); }
const ready = {};
function dress(name) { if (look === name) return; if (!ready[name]) { ready[name] = new Image(); ready[name].src = `/pirpir/img/kus-${name}.webp`; } if (ready[name].complete) { look = name; bird.style.backgroundImage = `url(/pirpir/img/kus-${name}.webp)`; } }

function frame(now) {
  const dt = Math.min(0.04, (now - last) / 1000 || 0.016); last = now;
  const at = scrollY, speed = (at - seen) / H; seen = at;
  let front = null, show = 0;
  scenes.forEach((s, i) => {
    // comes while the one before it leaves: 0 … 1 over the last half screen before its own beginning
    const into = i ? clamp((at - (s.top - H * 0.55)) / (H * 0.55)) : 1, next = scenes[i + 1], gone = next ? clamp((at - (next.top - H * 0.55)) / (H * 0.55)) : 0;
    const through = clamp((at - (s.top - H * 0.55)) / (s.height + H * 0.0));
    const on = into > 0 && gone < 1;
    s.view.style.visibility = on ? "visible" : "hidden";
    if (!on) return;
    s.view.style.opacity = soft(into); s.view.style.zIndex = i;
    s.img.style.transform = `scale(${(1 + 0.42 * through * through + 0.06 * through).toFixed(4)})`;
    const say = soft(clamp((into - 0.45) / 0.55)) * (1 - soft(clamp(gone / 0.45)));
    s.say.style.opacity = say; s.say.style.transform = `translateY(${((1 - soft(into)) * 34 - gone * 34).toFixed(1)}px)`;
    if (s.bird && into * (1 - gone) >= show) { show = into * (1 - gone); front = s; }
  });
  // the same game: it falls, and one beat of the wings lifts it
  if (front) dress(front.bird);
  wanted += (Math.min(1, show * 1.6) - wanted) * Math.min(1, dt * 9);
  v += 2.5 * dt; y += v * dt;
  if (y > 0.05 && v > 0) { v = -0.5; beat = 0; }
  if (y < -0.3) { y = -0.3; v = Math.max(0, v); }
  beat = Math.min(1, beat + dt * 2.1); tilt += (clamp(v * 9 + speed * 60, -14, 16) - tilt) * Math.min(1, dt * 8);
  const n = beat < 1 ? Math.min(7, Math.floor(beat * 8)) : 7;
  bird.style.opacity = wanted.toFixed(3);
  bird.style.backgroundPositionX = `${(n / 7) * 100}%`;
  bird.style.transform = `translate3d(${(Math.sin(now / 1900) * 1.4).toFixed(2)}vw, ${(y * H * 0.55).toFixed(1)}px, 0) rotate(${(Math.sin(now / 1900 + 1.2) * 2.4).toFixed(2)}deg) scaleY(${(1 - Math.abs(tilt) * 0.004).toFixed(3)})`;
  // nothing to see of the bird and nothing moves: rest
  if (wanted > 0.01 || show > 0 || Math.abs(speed) > 0) requestAnimationFrame(frame); else running = false;
}
function wake() { if (!running && !calm.matches) { running = true; last = performance.now(); requestAnimationFrame(frame); } }
function begin() {
  document.documentElement.classList.toggle("fly", !calm.matches);
  if (calm.matches) for (const s of scenes) for (const e of [s.view, s.img, s.say]) e.removeAttribute("style");
  measure();
}
calm.addEventListener("change", begin); addEventListener("resize", measure); addEventListener("load", measure); addEventListener("scroll", wake, { passive: true });
addEventListener("pointerdown", (e) => { if (!e.target.closest("a, button")) flap(); });
addEventListener("keydown", (e) => { if (e.code === "ArrowUp") flap(); });
document.addEventListener("visibilitychange", () => { last = performance.now(); });
begin(); for (const b of ["sade", "kasif", "noel"]) setTimeout(() => { ready[b] = new Image(); ready[b].src = `/pirpir/img/kus-${b}.webp`; }, 600);
