import { Fishing, P } from './fishing.js';
import { FISHES } from '../data/fishes.js';
import { sfx, unlock, toggle, sound } from './audio.js';

const $ = id => document.getElementById(id);
const cv = $('view'), c = cv.getContext('2d');
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const W = 480, H = 270, HORIZON = 84;

// 載入圖 ---------------------------------------------------
const load = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error(src)); i.src = src; });
const A = {};
await Promise.all([
  ...[['lake', 'scene/lake_spring'], ['rod', 'gear/rod_handle'], ['bob', 'gear/bobber_s'], ['splash', 'gear/splash']]
    .map(async ([k, f]) => { A[k] = await load(`assets/${f}.png`); }),
  ...FISHES.map(async f => { f.pic = await load(f.img); }),
]).catch(e => { $('say').textContent = '圖片載入失敗，請重新整理'; throw e; });
for (const f of FISHES) {           // 水中魚影：同一張圖壓成單色
  const s = document.createElement('canvas'); s.width = f.pic.width; s.height = f.pic.height;
  const x = s.getContext('2d'); x.drawImage(f.pic, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = '#0d2c3a'; x.fillRect(0, 0, s.width, s.height);
  f.shade = s;
}

// 版面：寬螢幕看全景，直式只看一部分，多出來的高度往上補天空、往下補棧道 ------
const V = { w: W, h: H, s: 1, oy: 0, cx: 0 };
function fit() {
  const w = innerWidth, h = innerHeight, r = w / h;
  V.w = Math.round(clamp(330 * r, 230, W)); V.s = w / V.w; V.h = Math.ceil(h / V.s);
  const extra = V.h - H; V.oy = Math.round(extra > 0 ? extra * 0.4 : extra * 0.3);
  cv.width = V.w; cv.height = V.h; c.imageSmoothingEnabled = false; V.cx = clamp(V.cx, 0, W - V.w);
}
addEventListener('resize', fit); fit(); V.cx = clamp(245 - V.w / 2, 0, W - V.w);

// 狀態與輸入 -----------------------------------------------
const g = new Fishing(FISHES);
let T = 0, flashes = [], rings = [], tip = { x: 240, y: 96, vx: 0, vy: 0 }, shake = 0, tick = 0, started = false, recordsOK = true;
let records = {}; try { records = JSON.parse(localStorage.getItem('biwako.records') || '{}') || {}; } catch { recordsOK = false; }
let pid = null, px = 0;
const press = () => { unlock(); if (g.state === 'card') return; started = true; g.press(); };
addEventListener('pointerdown', e => {
  if (e.target.closest('button,#card') || pid !== null || e.button) return;
  pid = e.pointerId; px = e.clientX; press();
});
addEventListener('pointermove', e => { if (e.pointerId === pid) { g.aim((e.clientX - px) / V.s * 1.6); px = e.clientX; } });
const up = e => { if (e.pointerId === pid) { pid = null; g.release(); } };
addEventListener('pointerup', up); addEventListener('pointercancel', up);
addEventListener('contextmenu', e => e.preventDefault());
const keys = {};
addEventListener('keydown', e => {
  if (e.code.startsWith('Arrow')) keys[e.code] = true;
  if (e.code !== 'Space' || e.target.closest?.('button')) return;
  e.preventDefault(); if (!e.repeat) press();
});
addEventListener('keyup', e => { keys[e.code] = false; if (e.code === 'Space') g.release(); });
const letGo = () => { pid = null; g.release(); for (const k in keys) keys[k] = false; };
addEventListener('blur', letGo);
document.addEventListener('visibilitychange', () => { if (document.hidden) letGo(); });
$('again').onclick = () => { $('card').hidden = true; g.next(); };
const mute = () => { $('mute').textContent = sound.on ? '音效開' : '音效關'; }; mute();
$('mute').onclick = () => { toggle(); mute(); };

// 事件 → 聲音與特效 ----------------------------------------
const persp = y => lerp(0.5, 1, clamp((y - 100) / 115, 0, 1));
const ring = (x, y, n = 1) => { for (let i = 0; i < n; i++) rings.push({ x, y, t: -i * 0.22 }); };
const burst = (x, y, k) => { flashes.push({ x, y, t: 0, k: k * lerp(0.6, 1, persp(y)) }); ring(x, y, 2); };
function handle(e) {
  if (e.name === 'splash') { sfx.splash(); burst(e.x, e.y, 0.8); }
  else if (e.name === 'nibble') { sfx.nibble(); ring(e.x, e.y); }
  else if (e.name === 'twitch') { sfx.twitch(); g.bob.dip = 0.3; ring(g.bob.x, g.bob.y); }
  else if (e.name === 'bite') { sfx.bite(); ring(e.x, e.y, 3); }
  else if (e.name === 'hook') { sfx.hook(); if (e.perfect) sfx.perfect(); pop(e.perfect ? '完美揚竿！' : '上鉤了！'); burst(g.fish.x, g.fish.y, 0.9); tip.vy += 260; }
  else if (e.name === 'run') { sfx.run(); burst(e.x, e.y, 0.8); }
  else if (e.name === 'land') { sfx.land(); burst(e.x, e.y, 1); }
  else if (e.name === 'fail') { (e.why === 'break' ? sfx.snap : sfx.miss)(); if (e.why === 'break') { shake = 0.3; tip.vy -= 300; } }
  else if (e.name === 'card') showCard();
  else if (e.name === 'cast') { sfx.cast(); tip.vx -= 420; tip.vy += 120; }
}
function pop(s) { const p = $('pop'); p.textContent = s; p.classList.remove('go'); void p.offsetWidth; p.classList.add('go'); }
function showCard() {
  const f = g.caught, k = f.kind, old = records[k.id], best = !old || f.cm > old.max;
  records[k.id] = { count: (old?.count || 0) + 1, max: best ? f.cm : old.max };
  try { localStorage.setItem('biwako.records', JSON.stringify(records)); } catch { recordsOK = false; }
  sfx.card();
  $('pic').src = k.img; $('pic').alt = k.name; $('name').textContent = k.name; $('cm').textContent = `${f.cm.toFixed(1)} 公分`;
  $('best').textContent = !old ? '第一次釣到！' : best ? `新紀錄！原本 ${old.max.toFixed(1)} 公分` : `最大 ${records[k.id].max.toFixed(1)} 公分，共 ${records[k.id].count} 尾`;
  $('best').classList.toggle('new', best); $('note').textContent = k.note;
  $('card').hidden = false; $('again').focus({ preventScroll: true });
}

const WHY = { early: '太早了，魚嚇跑了', late: '太慢了，餌被吃掉了', break: '線斷了！拉太緊', slack: '線太鬆，魚脫鉤了' };
function say() {
  const k = g.fight;
  switch (g.state) {
    case 'idle': return '按住蓄力，放開拋竿';
    case 'charge': return '左右滑動瞄準，放開拋出';
    case 'wait': return g.fish && g.nibbles !== null ? '牠在試探，先別動' : g.fish ? '有魚靠近了…' : '等待中，輕點可以逗魚';
    case 'bite': return '咬了！快點！';
    case 'fight': return k.tension > 0.8 ? '快斷了，放開！' : k.slack > 0.25 ? '太鬆了，按住！' : k.run && k.st > 0 ? '魚在衝，放開讓牠跑' : '牠累了，按住收線';
    case 'fail': return WHY[g.why];
    default: return '';
  }
}

// 畫圖小工具（都落在整數像素上）------------------------------
const dot = (x, y, w = 1, h = w) => c.fillRect(Math.round(x - w / 2), Math.round(y - h / 2), w, h);
const quad = (a, b, d, t) => ({ x: (1 - t) ** 2 * a.x + 2 * (1 - t) * t * b.x + t * t * d.x, y: (1 - t) ** 2 * a.y + 2 * (1 - t) * t * b.y + t * t * d.y });
function curve(a, b, d, fn) {
  const n = Math.ceil((Math.hypot(b.x - a.x, b.y - a.y) + Math.hypot(d.x - b.x, d.y - b.y)) * 1.1) + 1;
  for (let i = 0; i <= n; i++) { const p = quad(a, b, d, i / n); fn(p.x, p.y, i / n); }
}
function oval(x, y, r, color) {
  c.fillStyle = color; const n = Math.ceil(r * 5);
  for (let i = 0; i < n; i++) { const a = i / n * 6.2832; c.fillRect(Math.round(x + Math.cos(a) * r), Math.round(y + Math.sin(a) * r * 0.32), 1, 1); }
}
function sprite(img, x, y, w, flip, sq = 1, rot = 0) {
  const h = w * img.height / img.width * sq; c.save(); c.translate(Math.round(x), Math.round(y)); c.rotate(rot); if (flip) c.scale(-1, 1);
  c.drawImage(img, Math.round(-w / 2), Math.round(-h / 2), Math.round(w), Math.round(h)); c.restore();
}

const petals = Array.from({ length: 16 }, (_, i) => ({ x: i * 53 % W, y: i * 97 % 300 - 20, s: 7 + i % 5 * 2, p: i }));
const glints = Array.from({ length: 34 }, (_, i) => ({ x: 130 + i * 137 % 330, y: 92 + (i * 71 % 100), p: i * 1.7, w: 2 + i % 4 }));
const GRIP = { x: 278, y: 205 }, BASE = { x: GRIP.x + 24, y: GRIP.y + 3 }, SPOOL = { x: GRIP.x + 20, y: GRIP.y + 27 };

function lineEnd() {
  if (g.state === 'cast') {
    const t = clamp((g.t - 0.12) / (P.flyTime - 0.12), 0, 1);
    return { x: lerp(tip.x, g.from.x, t), y: lerp(tip.y, g.from.y, t) - Math.sin(t * Math.PI) * 45, fly: t };
  }
  if (g.state === 'fight') return { x: g.fish.x + Math.sign(g.fight.vx) * 6, y: g.fish.y - 2 };
  if (g.bob) return { x: g.bob.x, y: g.bob.y - 6 + g.bob.dip * 7 };
  if (g.state === 'land') { const t = clamp(g.t / 0.8, 0, 1); return { x: lerp(g.caught.x, 235, t), y: lerp(g.caught.y, 175, t) - Math.sin(t * Math.PI) * 70, land: t }; }
  return { x: tip.x - 2, y: tip.y + 26 + Math.sin(T * 2) * 1.5, hang: true };
}

function moveRod(dt) {
  let q = { x: 240, y: 96 + Math.sin(T * 1.3) };
  const k = g.fight;
  if (g.state === 'charge') q = { x: 285 + g.power * 45, y: 78 - g.power * 6 };
  else if (g.state === 'cast') q = { x: lerp(222, 240, g.t / P.flyTime), y: 112 };
  else if (g.state === 'bite') q.y += 7;
  else if (g.state === 'fight') {
    const e = lineEnd(), b = 0.12 + k.tension * 0.5; q = { x: lerp(246, e.x, b * 0.75), y: lerp(92, Math.max(e.y, 150), b) };
    if (k.tension > 0.75) { q.x += Math.sin(T * 70) * 1.2; }
  } else if (g.state === 'land') q = { x: 262, y: 70 };
  tip.vx += ((q.x - tip.x) * 190 - tip.vx * 17) * dt; tip.vy += ((q.y - tip.y) * 190 - tip.vy * 17) * dt;
  tip.x += tip.vx * dt; tip.y += tip.vy * dt;
}

function camera(dt) {
  let want = 245;
  if (g.state === 'charge') want = lerp(245, g.target.x, 0.6);
  else if (g.state === 'cast') want = lerp(245, g.from.x, 0.7);
  else if (g.bob && g.state !== 'fight') want = lerp(245, g.bob.x, 0.7);
  else if (g.state === 'fight') {   // 中央 40% 是死區，魚衝出去鏡頭才跟
    const mid = V.cx + V.w / 2, d = g.fish.x - mid, z = V.w * 0.2; want = mid + (Math.abs(d) > z ? d - Math.sign(d) * z : 0);
  }
  const low = g.state === 'fight' ? Math.min(74, W - V.w) : 0;   // 搏魚時竿子要留在畫面裡
  V.cx += (clamp(want - V.w / 2, low, W - V.w) - V.cx) * (1 - Math.exp(-5 * dt));
}

function draw() {
  const sh = shake > 0 && !calm ? Math.round(Math.sin(T * 90) * 3) : 0;
  c.setTransform(1, 0, 0, 1, 0, 0);
  const ox = -Math.round(V.cx) + sh, oy = V.oy;
  if (oy > 0) c.drawImage(A.lake, 0, 0, W, 1, ox, 0, W, oy);                                // 天空往上補
  if (oy + H < V.h) c.drawImage(A.lake, 0, H - 1, W, 1, ox, oy + H - 1, W, V.h - oy - H + 1); // 棧道往下補
  c.translate(ox, oy);
  c.drawImage(A.lake, 0, 0);
  // 水面晃動：逐列左右移 1～2 像素
  if (!calm) for (let y = HORIZON + 10; y < 223; y += 2) {
    const d = Math.round(Math.sin(y * 0.33 + T * 1.5) * lerp(0.7, 1.9, (y - HORIZON) / 140)); if (d) c.drawImage(A.lake, 0, y, W, 2, d, y, W, 2);
  }
  for (const s of glints) { const a = Math.sin(T * 1.4 + s.p); if (a > 0.35) { c.fillStyle = `rgba(255,255,255,${(a - 0.35) * 0.8})`; c.fillRect(Math.round(s.x + Math.sin(T * 0.4 + s.p) * 4), s.y, s.w, 1); } }
  // 魚影
  for (const f of g.state === 'fight' ? [...g.school, g.fish] : g.school) {
    c.globalAlpha = lerp(0.2, 0.5, persp(f.y)) * (f.fear > 0 ? 0.7 : 1);
    sprite(f.kind.shade, f.x, f.y + Math.sin(f.ph * 2) * 0.8, Math.max(9, f.cm * 1.5 * persp(f.y)), f.dir < 0, 0.8 + Math.sin(f.ph * 5) * 0.06);
  }
  c.globalAlpha = 1;
  for (const r of rings) if (r.t > 0) oval(r.x, r.y, (3 + r.t * 22) * persp(r.y), `rgba(232,248,255,${0.75 * (1 - r.t)})`);
  // 落點
  if (g.state === 'charge') {
    const r = 15 * persp(g.target.y); oval(g.target.x, g.target.y, r + Math.sin(T * 8), '#fff'); oval(g.target.x, g.target.y, r * 0.45, '#ffdf5e');
  }
  const e = lineEnd();
  const fw = A.splash.width / 3; c.imageSmoothingEnabled = true;
  for (const s of flashes) { const i = Math.min(2, Math.floor(s.t / 0.13)); c.globalAlpha = s.t > 0.4 ? 1 - (s.t - 0.4) / 0.15 : 1; c.drawImage(A.splash, i * fw, 0, fw, A.splash.height, Math.round(s.x - fw * s.k / 2), Math.round(s.y - A.splash.height * s.k * 0.94), Math.round(fw * s.k), Math.round(A.splash.height * s.k)); }
  c.globalAlpha = 1; c.imageSmoothingEnabled = false;
  // 浮標：水面以下裁掉
  const bob = (x, y, k, cut) => { const h = A.bob.height * k, top = y - h * 0.62, show = cut ? clamp(1 - (top + h - cut) / h, 0, 1) : 1; if (show > 0) c.drawImage(A.bob, 0, 0, A.bob.width, A.bob.height * show, Math.round(x - 5.5 * k), Math.round(top), Math.round(A.bob.width * k), Math.round(h * show)); };
  if (e.fly !== undefined) bob(e.x, e.y + 6, lerp(1, persp(g.from.y), e.fly));
  else if (e.hang) bob(e.x, e.y + 7, 0.75);
  else if (g.bob && g.state !== 'fight') {
    const b = g.bob, k = persp(b.y), y = b.y + Math.sin(T * 2.2) * 0.8 + b.dip * 13 * k; bob(b.x, y, k, b.y + 3 * k);
    if (b.dip < 0.9) { c.fillStyle = 'rgba(235,248,255,.7)'; c.fillRect(Math.round(b.x - 6 * k), Math.round(b.y + 3 * k), Math.round(12 * k), 1); }
  }
  if (e.land !== undefined) { const f = g.caught; sprite(f.kind.pic, e.x, e.y + 10, lerp(0.35, 1, e.land) * Math.min(f.kind.pic.width, 60 + f.cm * 1.6), g.caught.dir < 0, 1, Math.sin(T * 22) * 0.18 - 0.5 * (1 - e.land)); }
  // 竿身（BASE 往握把的方向伸出，再彎向竿尖）
  const len = Math.hypot(tip.x - BASE.x, tip.y - BASE.y), mid = { x: BASE.x - 0.36 * len * 0.55, y: BASE.y - 0.93 * len * 0.55 };
  curve(BASE, mid, tip, (x, y, t) => { c.fillStyle = '#14251f'; dot(x, y, t < 0.35 ? 5 : t < 0.7 ? 4 : 3); });
  curve(BASE, mid, tip, (x, y, t) => { c.fillStyle = t > 0.96 ? '#d8d2b8' : '#2f5b45'; dot(x, y, t < 0.35 ? 3 : t < 0.7 ? 2 : 1); });
  c.fillStyle = 'rgba(240,246,250,.8)'; let last = SPOOL;
  for (const t of [0.22, 0.48, 0.72, 0.9]) {
    const p = quad(BASE, mid, tip, t), r = { x: p.x - 4 + t * 2, y: p.y + 1 };
    curve(last, { x: (last.x + r.x) / 2, y: (last.y + r.y) / 2 }, r, (x, y) => dot(x, y)); last = r;
  }
  for (const t of [0.22, 0.48, 0.72, 0.9]) { const p = quad(BASE, mid, tip, t); c.fillStyle = '#14251f'; dot(p.x - 3 + t * 2, p.y + 1, 3); c.fillStyle = '#b9c4c4'; dot(p.x - 3 + t * 2, p.y + 1, 1); }
  // 釣線：越鬆越垂
  const ten = g.state === 'fight' ? g.fight.tension : g.state === 'land' ? 0.8 : g.state === 'cast' ? 0.6 : g.state === 'bite' ? 0.5 : 0.1;
  if (g.state !== 'fail') { c.fillStyle = ten > 0.8 ? '#ffb3a0' : 'rgba(244,249,252,.9)'; curve(tip, { x: (tip.x + e.x) / 2, y: (tip.y + e.y) / 2 + (1 - ten) * (e.hang ? 0 : 26) }, e, (x, y) => dot(x, y)); }
  const jig = g.state === 'fight' && g.held ? Math.round(Math.sin(T * 30) * 0.6) : 0;
  c.drawImage(A.rod, GRIP.x + jig, GRIP.y);
  if (oy + H > 0) for (const p of petals) { c.fillStyle = p.p % 3 ? '#f6b7cc' : '#fde3ec'; const x = Math.round(p.x), y = Math.round(p.y), f = Math.sin(T * 3 + p.p) > 0; c.fillRect(x, y, f ? 3 : 2, f ? 1 : 2); }
  // 咬鉤驚嘆號
  if (g.state === 'bite') { const x = Math.round(g.bob.x), y = Math.round(g.bob.y - 34 - Math.abs(Math.sin(T * 12)) * 4); c.fillStyle = '#2a1712'; c.fillRect(x - 4, y - 2, 8, 24); c.fillStyle = g.t < P.perfect ? '#ffe14d' : '#fff'; c.fillRect(x - 2, y, 4, 13); c.fillRect(x - 2, y + 16, 4, 4); }
}

// 主迴圈 ---------------------------------------------------
function step(dt) {
  T += dt; shake = Math.max(0, shake - dt);
  if (keys.ArrowLeft) g.aim(-130 * dt); if (keys.ArrowRight) g.aim(130 * dt);
  g.step(dt); for (const e of g.events.splice(0)) handle(e);
  moveRod(dt); camera(dt);
  for (const r of rings) r.t += dt * 1.1; rings = rings.filter(r => r.t < 1);
  for (const s of flashes) s.t += dt; flashes = flashes.filter(s => s.t < 0.55);
  if (!calm) for (const p of petals) { p.x -= (p.s + Math.sin(T + p.p) * 5) * dt; p.y += p.s * 0.7 * dt; if (p.x < -5 || p.y > H + 40) { p.x = (p.x + 300 + p.p * 31) % W + 30; p.y = -V.oy - 10; } }
  if (g.state === 'fight') {
    const k = g.fight, run = k.run && k.st > 0; tick -= dt;
    if (tick <= 0) { if (k.tension > 0.8) { sfx.creak(); tick = 0.09; } else if (g.held) { sfx.reel(); tick = run ? 0.16 : 0.07; } else if (run) { sfx.drag(); tick = 0.05; } }
  }
}
let shown = '';
function hud() {
  const s = say(); if (s !== shown) { shown = s; $('say').textContent = s; $('say').hidden = !s; }
  const k = g.fight, on = g.state === 'fight';
  $('title').hidden = started; $('meter').hidden = !on;
  $('say').className = g.state === 'bite' || (on && (k.tension > 0.8 || k.slack > 0.25)) ? 'hot' : on && !(k.run && k.st > 0) ? 'go' : '';
  if (on) {
    $('ten').style.width = `${k.tension * 100}%`; $('ten').className = k.tension > 0.8 ? 'hot' : k.tension < 0.08 ? 'low' : '';
    $('sta').style.width = `${k.st * 100}%`; $('far').textContent = `${(k.dist * 18).toFixed(0)} 公尺`;
  }
}
let prev = performance.now(), acc = 0;
function frame(now) {
  acc += Math.min(0.1, (now - prev) / 1000); prev = now;
  while (acc >= 1 / 60) { step(1 / 60); acc -= 1 / 60; }
  draw(); hud(); requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
globalThis.biwako = { g, step, V };
