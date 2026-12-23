(() => {
const C = globalThis.CARD, $ = id => document.getElementById(id), B = document.body, root = document.documentElement.style;
root.setProperty("--holo", C.color); root.setProperty("--accent", C.accent);
$("name").textContent = C.name; $("kicker").textContent = C.kicker; document.title = C.name;
const inPreview = location.hostname.endsWith("claudeusercontent.com") || !!window.claude;

let toastT; const toast = m => { $("toast").textContent = m; $("toast").classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => $("toast").classList.remove("show"), 3600); };

/* ---------- hologram and layout ---------- */
let holo; try { holo = new Hologram($("holo"), C); } catch (e) { console.error(e); toast("This browser can't draw the hologram, but Save contact still works."); }
let W, H, home = { x: 0, y: 0, h: 400 }, ar = null;
function layout() {
  W = innerWidth; H = innerHeight;
  holo?.size(W, H, Math.min(devicePixelRatio || 1, 2));
  if (!ar) { const s = $("stage").getBoundingClientRect(), w = Math.min(W, 520); home.h = Math.min(s.height * .90, w * 1.2); home.x = W / 2; home.y = s.bottom - home.h * .075 - 4; }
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
const clip = (src, loop) => { if (!src) return null; const v = document.createElement("video"); v.src = src; v.playsInline = true; v.setAttribute("playsinline", ""); v.preload = "auto"; v.loop = !!loop; v.muted = !!loop; return v; };
const idle = clip(C.video.idle, true), clips = [C.greeting, ...C.questions];
clips.forEach(c => c.el = clip(c.video));
if (idle) { holo?.source(idle); const go = () => idle.play().catch(() => {}); go(); addEventListener("pointerdown", go, { once: true }); }
let now = null, timers = [];
function stop() {
  timers.forEach(clearTimeout); timers = []; if (now?.el) { now.el.pause(); now.el.onended = now.el.ontimeupdate = null; }
  window.speechSynthesis?.cancel(); now = null; C.questions.forEach(q => q.btn?.setAttribute("aria-pressed", "false")); B.classList.remove("talking"); $("save").classList.remove("glow");
  if (holo) { holo.speaking = holo.pointing = false; holo.source(idle); } idle?.play().catch(() => {}); hearLabel();
}
const point = () => { $("save").classList.add("glow"); if (holo) holo.pointing = true; };
// one sentence at a time, paced by length over the clip (or the estimated speaking time)
function captions(c) {
  const parts = c.text.split(/(?<=[.!?])\s+/), total = c.text.length, secs = (c.el?.duration > 0 ? c.el.duration : total / 14.5); let at = 0;
  parts.forEach(p => { timers.push(setTimeout(() => { $("cap").textContent = p; }, at / total * secs * 1000)); at += p.length + 1; });
  $("cap").textContent = parts[0];
}
function say(c) {
  const again = now === c; stop(); if (again) return;
  now = c; B.classList.add("talking"); c.btn?.setAttribute("aria-pressed", "true"); captions(c); if (holo) holo.speaking = true; hearLabel();
  if (c.el) {
    c.el.currentTime = 0; idle?.pause(); holo?.source(c.el);
    c.el.ontimeupdate = () => { if (c.pointAt && c.el.currentTime >= c.pointAt) point(); };
    c.el.onended = stop; c.el.play().catch(() => { stop(); toast("Tap once more to start the sound."); });
  } else { // placeholder voice until the real recording is added
    const secs = c.text.length / 14.5; let end = false; const done = () => { if (!end && now === c) { end = true; stop(); } };
    if (window.speechSynthesis) { const u = new SpeechSynthesisUtterance(c.text); u.rate = 1; u.lang = "en-US"; u.onend = () => timers.push(setTimeout(done, 700)); speechSynthesis.speak(u); }
    if (c.pointAt) timers.push(setTimeout(point, c.pointAt * 1000)); timers.push(setTimeout(done, secs * 1000 + 3500));
  }
}
const ICON = { play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path fill="currentColor" stroke-linejoin="round" d="M4 9.500h3l4-3.500v12l-4-3.500H4z"/><path d="M15 9a4.500 4.500 0 0 1 0 6M17.500 6.500a8 8 0 0 1 0 11"/></svg>', stop: '<svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/></svg>', lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>' };
function hearLabel() { $("hear").innerHTML = now ? ICON.stop + "Stop" : ICON.play + "Tap to hear me"; }
$("hear").onclick = () => now ? stop() : say(C.greeting); hearLabel();
C.questions.forEach(q => { const b = document.createElement("button"); b.textContent = q.ask; q.btn = b; b.setAttribute("aria-pressed", "false"); b.onclick = () => say(q); $("asks").append(b); });
document.addEventListener("visibilitychange", () => { if (document.hidden && now) stop(); });

/* ---------- save contact, QR ---------- */
$("save").onclick = e => { if (inPreview) { e.preventDefault(); toast("Saving the contact works once the card is on its own web address."); } };
$("qr").onclick = () => { const q = qrcode(0, "M"); q.addData(C.url || location.href.split(/[?#]/)[0]); q.make(); $("qrimg").innerHTML = q.createSvgTag({ cellSize: 6, margin: 12, scalable: true }); $("qrbox").showModal(); };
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
$("holo").onpointerdown = e => { pts.set(e.pointerId, e); try { $("holo").setPointerCapture(e.pointerId); } catch {} pinch = 0; };
$("holo").onpointermove = e => {
  const p = pts.get(e.pointerId); if (!p) return; pts.set(e.pointerId, e); if (!ar || ar.anchor || ar.fixed) return;
  if (pts.size === 1) { ar.x += e.clientX - p.clientX; ar.y += e.clientY - p.clientY; }
  else { const [a, b] = [...pts.values()], d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); if (pinch) { ar.k = Math.min(2, Math.max(.35, ar.k * d / pinch)); $("scale").value = ar.k; } pinch = d; }
};
$("holo").onpointerup = $("holo").onpointercancel = e => { pts.delete(e.pointerId); pinch = 0; };

/* ---------- frame loop ---------- */
const born = performance.now();
function frame(ms) {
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
  if (!window.__still) requestAnimationFrame(frame);
}
window.__card = { frame, holo, say, stop }; requestAnimationFrame(frame);
})();
