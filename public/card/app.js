(() => {
const C = globalThis.CARD, $ = id => document.getElementById(id), B = document.body, root = document.documentElement.style;
root.setProperty("--holo", C.color); root.setProperty("--accent", C.accent);
$("name").textContent = C.name; document.title = C.name;
const inPreview = location.hostname.endsWith("claudeusercontent.com") || !!window.claude;

let toastT; const toast = m => { $("toast").textContent = m; $("toast").classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => $("toast").classList.remove("show"), 3600); };

/* ---------- hologram and layout ---------- */
let holo; try { holo = new Hologram($("holo"), C); } catch (e) { console.error(e); toast("This browser can't draw the hologram, but Save contact still works."); }
let W, H, home = { x: 0, y: 0, h: 400 }, ar = null, sharp = 1;   // sharp drops below 1 only on phones that can't keep up
function layout() {
  W = innerWidth; H = innerHeight;
  holo?.size(W, H, Math.min(devicePixelRatio || 1, 2.5) * sharp);
  if (!ar) { const s = $("stage").getBoundingClientRect(), w = Math.min(W, 520); home.h = Math.min(s.height * .885, w * 1.2); home.x = W / 2; home.y = s.bottom - home.h * .088 - 8; }
}
addEventListener("resize", layout); layout(); document.fonts?.ready.then(layout);

/* ---------- floating social icons ---------- */
const S = {
  youtube: ["YouTube", "#ff2d2d", '<path fill="currentColor" d="M21.600 7.200a2.500 2.500 0 0 0-1.800-1.800C18.200 5 12 5 12 5s-6.200 0-7.800.4A2.500 2.500 0 0 0 2.400 7.200 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.800 2.500 2.500 0 0 0 1.800 1.800C5.800 19 12 19 12 19s6.200 0 7.800-.4a2.500 2.500 0 0 0 1.800-1.800A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.800zM10 15V9l5.200 3z"/>'],
  instagram: ["Instagram", "#ff4f9a", '<g fill="none" stroke="currentColor" stroke-width="2"><rect x="3.500" y="3.500" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/></g><circle cx="17" cy="7" r="1.300" fill="currentColor"/>'],
  facebook: ["Facebook", "#3d8bff", '<path fill="currentColor" d="M13.500 21v-8h2.700l.4-3.200h-3.100V7.800c0-.9.3-1.500 1.600-1.500h1.600V3.400A21 21 0 0 0 14.300 3.300c-2.400 0-4 1.400-4 4.100v2.400H7.600V13h2.700v8z"/>'],
  linkedin: ["LinkedIn", "#4aa8ff", '<path fill="currentColor" d="M4 9h3.500v11H4zM5.700 3.800a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM10 9h3.300v1.500c.5-.9 1.700-1.800 3.400-1.800 3.600 0 4.300 2.300 4.300 5.400V20h-3.500v-5.200c0-1.300 0-2.900-1.800-2.900s-2.100 1.400-2.100 2.800V20H10z"/>'],
  x: ["X", "#dfe7e6", '<path fill="currentColor" d="M17.500 3.500h3l-6.700 7.600 7.900 9.900h-6.200l-4.800-6-5.500 6h-3l7.100-8.100L1.800 3.500h6.300l4.400 5.500zm-1.100 15.700h1.700L7 5.200H5.200z"/>'],
  tiktok: ["TikTok", "#25f4ee", '<path fill="currentColor" d="M16.500 3c.3 2.300 1.600 3.700 3.900 3.900v2.900c-1.400.1-2.700-.3-3.900-1.100v6.100c0 7.100-9.100 7.600-10.900 2.400C4.300 13 7.400 9.500 11.400 10v3.100c-1.900-.5-3.300.6-3 2.200.4 2 4.900 2 4.900-1.200V3z"/>'],
  whatsapp: ["WhatsApp", "#25d366", '<path fill="none" stroke="currentColor" stroke-width="2" d="M4 20l1.200-4A8.300 8.300 0 1 1 8.300 19z"/><path fill="currentColor" d="M9 7.800c-1 .8-.7 2.300.6 4 1.600 2.100 3.900 3.300 5.300 2.700.9-.4 1.200-1.300 1-1.700l-1.900-1-1 1c-1-.4-2-1.400-2.400-2.400l.9-.9-.8-1.900z"/>'],
  web: ["Website", "#7dffd9", '<g fill="none" stroke="currentColor" stroke-width="1.800"><circle cx="12" cy="12" r="8.500"/><path d="M3.500 12h17M12 3.500c5 5.500 5 11.500 0 17M12 3.500c-5 5.500-5 11.500 0 17"/></g>']
};
const list = C.links.filter(l => S[l.type] && (/^https:\/\//.test(l.url) || C.demo)), left = Math.ceil(list.length / 2);
const socs = list.map((l, i) => {
  const [label, col, svg] = S[l.type], a = document.createElement("a");
  a.className = "soc"; a.style.setProperty("--c", col); a.setAttribute("aria-label", label);
  a.innerHTML = `<svg viewBox="0 0 24 24">${svg}</svg>`;
  if (l.url) { a.href = l.url; a.target = "_blank"; a.rel = "noopener"; }
  else { a.tabIndex = 0; a.setAttribute("role", "button"); a.onclick = () => toast(`Your ${label} link goes here.`); }
  $("socials").append(a);
  const L = i < left, k = L ? i : i - left, n = L ? left : list.length - left;
  return { a, side: L ? -1 : 1, row: n - 1 - k, i };
});

/* ---------- playing clips ---------- */
// iPhones only play media served with partial (range) responses, which the host gives only for files its edge has cached.
// So the page downloads each file itself and plays the copy. If that fails, the plain address is used.
const copies = new Map(), ready = new Map();
const copy = src => { if (!copies.has(src)) copies.set(src, fetch(src).then(r => { if (!r.ok) throw r.status; return r.blob(); }).then(b => { const u = URL.createObjectURL(b); ready.set(src, u); return u; }).catch(() => src)); return copies.get(src); };
const clip = (src, loop) => { if (!src) return null; const v = document.createElement("video"); if (loop) copy(src).then(u => { v.src = u; if (!now?.el) v.play().catch(() => {}); }); else v.src = src; v.playsInline = true; v.setAttribute("playsinline", ""); v.preload = "auto"; v.loop = !!loop; v.muted = !!loop; return v; };
const voice = C.greeting.video ? null : globalThis.VOICE;   // spoken greeting made by notes/voice.py
let sound = null; const getSound = () => { if (voice) { const u = ready.get(voice.src) || voice.src; if (!sound) { sound = new Audio(u); sound.preload = "auto"; } else if (sound.paused && ready.has(voice.src) && sound.src !== u) sound.src = u; } return sound; };
if (voice) copy(voice.src);
[C.greeting, ...C.questions].forEach(c => c.el = clip(c.video));
let now = null, timers = [];
// Standing clips ("looks"). With more than one, each plays through, then he glitches into the next. A tap on him skips ahead.
const looks = [].concat(C.video.idle || []).map(l => typeof l === "string" ? { src: l } : l); let at = 0, idle = null, swapping = false;
const look = i => { const l = looks[i]; if (!l.el) { l.el = clip(l.src, looks.length < 2); l.el.muted = true; if (l.head) l.el.fit = [l.head, l.feet]; l.el.onended = () => { if (now && !now.el && l.el === idle) { l.el.currentTime = 0; l.el.play().catch(() => {}); } else nextLook(); }; } return l.el; };
function nextLook() {
  if (looks.length < 2 || swapping || now) return;
  swapping = true; const from = idle, i = (at + 1) % looks.length, el = look(i); try { el.currentTime = 0; } catch {}
  const wait = setTimeout(() => { if (swapping) { swapping = false; el.pause(); from.currentTime = 0; from.play().catch(() => {}); } }, 6000);   // slow connection: repeat this look
  el.play().then(() => { if (!swapping) return el.pause(); clearTimeout(wait); swapping = false; from.pause(); at = i; idle = el; if (now) return el.pause(); holo?.source(el); look((i + 1) % looks.length); }).catch(() => { clearTimeout(wait); swapping = false; });
}
if (looks.length) { idle = look(0); holo?.source(idle); if (C.video.poster) holo?.poster(C.video.poster); idle.addEventListener("playing", () => voice && copy(voice.src).then(getSound), { once: true }); const go = () => idle.play().catch(() => {}); go(); addEventListener("pointerdown", go, { once: true }); idle.addEventListener("playing", () => looks.length > 1 && look(1), { once: true }); }
function stop() {
  timers.forEach(clearTimeout); timers = []; if (now?.el) { now.el.pause(); now.el.onended = now.el.ontimeupdate = null; } if (sound) { sound.onended = sound.onerror = null; sound.pause(); }
  window.speechSynthesis?.cancel(); now = null; C.questions.forEach(q => q.btn?.setAttribute("aria-pressed", "false")); B.classList.remove("talking"); $("save").classList.remove("glow");
  if (holo) { holo.speaking = holo.pointing = false; holo.level = 0; holo.source(idle); } if (idle) { if (idle.ended) idle.currentTime = 0; idle.play().catch(() => {}); } hearLabel();
}
const point = () => { $("save").classList.add("glow"); if (holo) holo.pointing = true; };
// one sentence at a time; its words light up as they are spoken
let words = [];
function sentence(text, secs) {
  $("cap").textContent = ""; let n = 0;
  words = text.split(" ").map(w => { const e = document.createElement("span"); e.textContent = w; $("cap").append(e, " "); const at = n / text.length * secs; n += w.length + 1; return { e, at }; });
}
const light = t => words.forEach(w => w.e.classList.toggle("said", t >= w.at));
function captions(c) {
  const parts = c.text.split(/(?<=[.!?])\s+/), total = c.text.length, secs = (c.el?.duration > 0 ? c.el.duration : total / 14.5); let at = 0;
  parts.forEach((p, i) => { const from = at / total * secs, len = p.length / total * secs; const show = () => { sentence(p, len); words.forEach(w => timers.push(setTimeout(() => w.e.classList.add("said"), w.at * 1000))); }; i ? timers.push(setTimeout(show, from * 1000)) : show(); at += p.length + 1; });
}
// Follows the recorded greeting: right sentence, right word, and light that moves with the real loudness.
let line = -1;
function follow() {
  if (!voice || !now || now.el || !sound || sound.paused) return;
  const t = sound.currentTime, L = voice.lines; let i = 0; while (i + 1 < L.length && t >= L[i + 1].at) i++;
  if (i !== line) { line = i; sentence(L[i].text, ((L[i + 1]?.at ?? voice.secs) - L[i].at) - .55); }
  light(t - L[i].at); if (t >= voice.pointAt && !holo?.pointing) point();
  if (holo) { const k = t * voice.step, a = +voice.levels[k | 0] || 0, b = +voice.levels[(k | 0) + 1] || 0; holo.level = (a + (b - a) * (k % 1)) / 9; }
}
function say(c) {
  const again = now === c; stop(); if (again) return;
  now = c; B.classList.add("talking"); c.btn?.setAttribute("aria-pressed", "true"); if (c.el || c !== C.greeting || !voice) captions(c); if (holo) holo.speaking = true; hearLabel();
  if (c === C.greeting && voice) {
    const s = getSound(); line = -1; $("cap").textContent = ""; s.currentTime = 0; const mine = () => now === c;
    s.onended = () => mine() && stop(); s.onerror = () => { if (mine()) { stop(); toast("The sound didn't load. Check your connection and tap again."); } };
    s.play().catch(e => { if (mine() && e.name === "NotAllowedError") { stop(); toast("Tap once more to start the sound."); } });
  } else if (c.el) {
    c.el.currentTime = 0; idle?.pause(); holo?.source(c.el);
    c.el.ontimeupdate = () => { if (c.pointAt && c.el.currentTime >= c.pointAt) point(); };
    c.el.onended = stop; if (holo) holo.level = .6; c.el.play().catch(() => { stop(); toast("Tap once more to start the sound."); });
  } else { // the phone's own voice, only when there is no recording
    if (holo) holo.level = .6;
    const secs = c.text.length / 14.5; let end = false; const done = () => { if (!end && now === c) { end = true; stop(); } };
    if (window.speechSynthesis) { const u = new SpeechSynthesisUtterance(c.text); u.rate = 1; u.lang = "en-US"; u.onend = () => timers.push(setTimeout(done, 700)); speechSynthesis.speak(u); }
    if (c.pointAt) timers.push(setTimeout(point, c.pointAt * 1000)); timers.push(setTimeout(done, secs * 1000 + 3500));
  }
}
const ICON = { play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path fill="currentColor" stroke-linejoin="round" d="M4 9.500h3l4-3.500v12l-4-3.500H4z"/><path d="M15 9a4.500 4.500 0 0 1 0 6M17.500 6.500a8 8 0 0 1 0 11"/></svg>', stop: '<svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/></svg>', lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>' };
function hearLabel() { $("hear").innerHTML = now ? ICON.stop + "Stop" : ICON.play + "Tap to hear me"; }
$("hear").onclick = () => now ? stop() : say(C.greeting); hearLabel();
(C.buttons || []).filter(l => /^https:\/\//.test(l.url)).forEach(l => { const a = document.createElement("a"); a.className = "btn"; if (l.neon) a.style.setProperty("--n", `var(--${l.neon})`); a.textContent = l.label; a.href = l.url; a.target = "_blank"; a.rel = "noopener"; $("asks").append(a); });
C.questions.forEach(q => { const b = document.createElement("button"); b.textContent = q.ask; q.btn = b; b.setAttribute("aria-pressed", "false"); b.onclick = () => say(q); $("asks").append(b); });
document.addEventListener("visibilitychange", () => { if (document.hidden && now) stop(); });

/* ---------- save contact, QR ---------- */
$("save").onclick = e => { if (inPreview) { e.preventDefault(); toast("Saving the contact works once the card is on its own web address."); } };
const script = src => new Promise((ok, no) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = no; document.head.append(s); });
$("qr").onclick = async () => { if (!window.qrcode) try { await script("qrcode.js"); } catch { return toast("The QR code didn't load. Tap again."); } const q = qrcode(0, "M"); q.addData(C.url || location.href.split(/[?#]/)[0]); q.make(); $("qrimg").innerHTML = q.createSvgTag({ cellSize: 6, margin: 12, scalable: true }); $("qrbox").showModal(); };
$("qrclose").onclick = () => $("qrbox").close(); $("qrbox").onclick = e => { if (e.target === $("qrbox")) $("qrbox").close(); };

/* ---------- AR: camera behind, drag / size / lock ---------- */
let ori = null; const rad = Math.PI / 180;
addEventListener("deviceorientation", e => { if (e.alpha != null) ori = matrix(e.alpha * rad, e.beta * rad, e.gamma * rad); });
function matrix(a, b, g) { // device axes to world axes (Z-X'-Y'')
  const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), cg = Math.cos(g), sg = Math.sin(g);
  return [ca*cg - sa*sb*sg, -sa*cb, ca*sg + sa*sb*cg, sa*cg + ca*sb*sg, ca*cb, sa*sg - ca*sb*cg, -cb*sg, sb, cb*cg];
}
const mul = (m, v) => [0, 3, 6].map(i => m[i]*v[0] + m[i+1]*v[1] + m[i+2]*v[2]), mulT = (m, v) => [0, 1, 2].map(i => m[i]*v[0] + m[i+3]*v[1] + m[i+6]*v[2]);
const focal = () => Math.max(W, H) * .82;   // close to a phone's main camera
const lockLabel = () => { $("state").textContent = ar?.anchor || ar?.fixed ? "Locked. Look around" : "Drag me, size me, lock me"; $("lock").innerHTML = ICON.lock + (ar?.anchor || ar?.fixed ? "Move me" : "Lock me here"); };
$("anywhere").onclick = async () => {
  stop();
  try { // iPhones ask for motion access, and only straight after a tap
    if (typeof DeviceOrientationEvent !== "undefined" && DeviceOrientationEvent.requestPermission) await DeviceOrientationEvent.requestPermission().catch(() => {});
    const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" } }, audio: false });
    $("cam").srcObject = s; await $("cam").play();
    ar = { x: W / 2, y: H * .66, k: 1, s }; $("scale").value = 1; B.classList.add("ar"); B.classList.remove("locked"); lockLabel();
  } catch (e) {
    toast(inPreview ? "The camera view works once the card is on its own web address." : e.name === "NotAllowedError" ? "Allow the camera to see me in your room." : "I couldn't open the camera. The page needs https and a phone camera.");
  }
};
$("exit").onclick = () => { stop(); ar?.s.getTracks().forEach(t => t.stop()); $("cam").srcObject = null; ar = null; B.classList.remove("ar", "locked"); $("who").style.transform = ""; layout(); };
$("lock").onclick = () => {
  if (ar.anchor || ar.fixed) { ar.anchor = null; ar.fixed = false; B.classList.remove("locked"); }
  else { if (ori) { const f = focal(); ar.anchor = mul(ori, [(ar.x - W/2) / f, -(ar.y - H/2) / f, -1]); } else ar.fixed = true; B.classList.add("locked"); }
  lockLabel();
};
$("scale").oninput = e => { if (ar) ar.k = +e.target.value; };
const pts = new Map(); let pinch = 0;
let tap = null; $("holo").addEventListener("pointerdown", e => { tap = [e.clientX, e.clientY, e.timeStamp]; });
$("holo").addEventListener("pointerup", e => { // a short tap on him, not a drag
  if (!tap || pts.size > 1 || e.timeStamp - tap[2] > 350 || Math.hypot(e.clientX - tap[0], e.clientY - tap[1]) > 10 || !holo) return;
  const [fx, fy] = holo.foot, h = holo.H; if (Math.abs(e.clientX - fx) < h * .24 && e.clientY < fy + 10 && e.clientY > fy - h * 1.05) nextLook();
});
$("holo").onpointerdown = e => { pts.set(e.pointerId, e); try { $("holo").setPointerCapture(e.pointerId); } catch {} pinch = 0; };
$("holo").onpointermove = e => {
  const p = pts.get(e.pointerId); if (!p) return; pts.set(e.pointerId, e); if (!ar || ar.anchor || ar.fixed) return;
  if (pts.size === 1) { ar.x += e.clientX - p.clientX; ar.y += e.clientY - p.clientY; }
  else { const [a, b] = [...pts.values()], d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); if (pinch) { ar.k = Math.min(2, Math.max(.35, ar.k * d / pinch)); $("scale").value = ar.k; } pinch = d; }
};
$("holo").onpointerup = $("holo").onpointercancel = e => { pts.delete(e.pointerId); pinch = 0; };

/* ---------- frame loop ---------- */
const born = performance.now(); let prev = 0, slow = 0, count = 0;
// Phones that can't keep up get a slightly softer picture instead of a jerky one.
let before = 0;
function pace(ms) {
  const gap = ms - prev; if (before < 0 || gap > 200 || ms - born < 3000) return;
  slow += gap; if (++count < 60) return;
  const each = slow / 60; slow = count = 0;
  if (before && each > before * .9) { sharp = 1; before = -1; layout(); }        // no gain, so the phone itself is holding the rate down (battery saver)
  else if (each > 26 && sharp > .6) { before = each; sharp *= .8; layout(); }
}
function frame(ms) {
  if (!window.__still) { requestAnimationFrame(frame); if (ms - prev < 13) return; pace(ms); }   // 120 Hz screens: every second frame is enough
  prev = ms; if ($("qrbox").open) return; follow();
  let x = home.x, y = home.y, h = home.h;
  if (ar) {
    if (ar.anchor && ori) { const d = mulT(ori, ar.anchor), f = focal(); if (d[2] < -.05) { const tx = W/2 + d[0] / -d[2] * f, ty = H/2 - d[1] / -d[2] * f; ar.x += (tx - ar.x) * .45; ar.y += (ty - ar.y) * .45; } else ar.x = -9999; }
    x = ar.x; y = ar.y; h = Math.min(H * .5, W * 1.15) * ar.k;
    $("who").style.transform = `translate(${x - 150}px,${y - h * 1.03}px) translateY(-100%) scale(${Math.min(1.25, Math.max(.5, ar.k))})`; $("who").style.transformOrigin = "50% 100%";
  }
  if (holo) { holo.foot = [x, y]; holo.H = h; holo.draw(ms); }
  const t = (ms - born) / 1000, w = Math.min(W, 520);
  for (const s of socs) {
    const r = Math.min(1, Math.max(0, (t - 1.3 - s.i * .13) / .8)), e = 1 - (1 - r) ** 3, k = ar ? Math.min(1.1, Math.max(.6, ar.k * .8)) : 1, up = h * .13 + s.row * Math.max(h * .135, 58 * k), half = s.a.offsetWidth / 2;
    const dx = ar ? h * .36 : Math.min(h * .37, w / 2 - half - 8);
    s.a.style.opacity = e; s.a.style.transform = `translate(${x + s.side * dx * e - half}px,${y - up * e + Math.sin(t * 1.4 + s.i * 1.7) * 5 - half}px) scale(${(.3 + .7 * e) * k})`;
  }
}
window.__card = { frame, holo, say, stop }; requestAnimationFrame(frame);
})();
