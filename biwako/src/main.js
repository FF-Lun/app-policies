import { Fishing, P, persp, long } from './fishing.js';
import { FISHES } from '../data/fishes.js';
import { sfx, unlock, toggle, sound } from './audio.js';

const $ = id => document.getElementById(id);
const cv = $('view'), c = cv.getContext('2d');
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t;
const mouse = matchMedia('(hover: hover) and (pointer: fine)').matches;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const W = 480, H = 270, HORIZON = 84;

// 載入圖 ---------------------------------------------------
const load = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error(src)); i.src = src; });
const A = {};
await Promise.all([
  ...[['lake', 'scene/lake_spring'], ['rod', 'gear/rod_handle'], ['bob', 'gear/bobber_s'], ['splash', 'gear/splash']]
    .map(async ([k, f]) => { A[k] = await load(`assets/${f}.png`); }),
  ...FISHES.map(async f => { f.pic = await load(f.img); }),
]).catch(e => { $('say').textContent = '圖片載入失敗，請重新整理'; $('say').style.opacity = 1; throw e; });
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
let T = 0, flashes = [], rings = [], tip = { x: 240, y: 96, vx: 0, vy: 0 }, arm = { a: 0, v: 0 }, casts = 0, tick = 0, started = false, recordsOK = true;
let note = null, rel = null, records = {}; try { records = JSON.parse(localStorage.getItem('biwako.records') || '{}') || {}; } catch { recordsOK = false; }
let pid = null, px = 0, dragged = 0;
const press = () => { unlock(); if (g.state === 'card') return; started = true; g.press(); };
addEventListener('pointerdown', e => {
  if (e.target.closest('button,#card') || pid !== null || e.button) return;
  pid = e.pointerId; px = e.clientX; press();
});
addEventListener('pointermove', e => {       // 滑鼠不用按，移動就是左右帶；手指要按著滑
  const mine = e.pointerId === pid; if (!mine && e.pointerType !== 'mouse') return;
  const dx = e.clientX - px; px = e.clientX;
  if (mine || g.state === 'wait') g.aim(dx * (g.state === 'wait' ? 0.7 : 1.6) / V.s, mine && e.pointerType !== 'mouse' ? 0.35 : 0.6);
});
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
const ring = (x, y, n = 1) => { for (let i = 0; i < n; i++) rings.push({ x, y, t: -i * 0.25 }); };
const burst = (x, y, k) => { flashes.push({ x, y, t: 0, k: k * lerp(0.15, 1, persp(y)) }); ring(x, y, 2); };
function handle(e) {
  if (e.name === 'splash') { sfx.plop(); casts++; burst(e.x, e.y, 0.5); }
  else if (e.name === 'nibble') { sfx.nibble(); ring(e.x, e.y); }
  else if (e.name === 'lift') { sfx.lift(); ring(e.x, e.y); }
  else if (e.name === 'lose') { sfx.miss(); note = { s: WHY[e.why], till: T + 3.4 }; }
  else if (e.name === 'wake') { sfx.wake(); dragged++; rings.push({ x: e.x, y: e.y + 2, t: 0.02, r: 0.5 }); }
  else if (e.name === 'bite') { sfx.bite(); ring(e.x, e.y, 3); }
  else if (e.name === 'hook') { sfx.hook(); if (e.perfect) pop('提得正好'); burst(g.fish.x, g.fish.y, 0.7); tip.vy += 90; arm.v += 0.5; }
  else if (e.name === 'run') { sfx.run(); burst(e.x, e.y, 0.8); }
  else if (e.name === 'land') { sfx.land(); burst(e.x, e.y, 1); }
  else if (e.name === 'fail') { (e.why === 'break' ? sfx.snap : sfx.miss)(); if (e.why === 'break') { tip.vy -= 200; arm.v += 0.8; } }
  else if (e.name === 'card') showCard();
  else if (e.name === 'cast') { sfx.cast(); rel = null; }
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

const WHY = { early: '早了一點，魚游走了', late: '魚吐了餌，溜走了', break: '線斷了，再綁一條就好', slack: '線太鬆，魚脫鉤了' };
function say() {
  const k = g.fight, teach = !Object.keys(records).length || casts < 1 || (casts === 1 && g.state !== 'idle');
  if (g.state === 'wait' && note && T < note.till) return note.s;
  switch (g.state) {
    case 'idle': case 'charge': return teach ? '按住再放開，就會拋竿' : '';
    case 'cast': case 'wait': return teach && (g.state === 'cast' || g.t < 5) ? '坐著等一會兒，浮標沉下去再提竿' : g.state === 'wait' && g.t > 2 && dragged < 3 ? mouse ? '點一下收一點線，移動滑鼠帶浮標' : '點一下收一點線，按著滑帶浮標' : '';
    case 'bite': return '浮標沉了，點一下提竿';
    case 'fight': return k.tension > 0.82 ? '線有點緊，先鬆手' : k.slack > 1 ? '線鬆了，按住慢慢收' : teach ? '魚用力時鬆手，休息時按住收線' : '';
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
// 整支竿子繞著握把尾端轉，arm.a 是手抬起的角度；竿身從握把頂端接出去，所以後半截也跟著動
const GRIP = { x: 278, y: 205 }, BUTT = { x: GRIP.x + 60, y: GRIP.y + 90 };
const turn = (x, y, a) => { const s = Math.sin(a), k = Math.cos(a), dx = x - BUTT.x, dy = y - BUTT.y; return { x: BUTT.x + dx * k - dy * s, y: BUTT.y + dx * s + dy * k }; };

const size = y => Math.max(0.36, persp(y));   // 浮標再遠也要看得見
function lineEnd() {
  if (g.state === 'cast') {
    if (!rel) return trail();                     // 還在甩：浮標跟在竿尖後面
    const t = clamp((g.t - P.swing) / P.flyTime, 0, 1);
    return { x: lerp(rel.x, g.from.x, t), y: lerp(rel.y, g.from.y, t) - Math.sin(t * Math.PI) * 38, fly: t };
  }
  if (g.state === 'fight') return { x: g.fish.x + g.fish.dir * long(g.fish) * 0.48, y: g.fish.y };   // 線接在嘴上
  if (g.state === 'lift') { const t = clamp(g.t / 1.3, 0, 1), u = t * t * (3 - 2 * t); return { x: lerp(g.bob.x, tip.x - 2, u), y: lerp(g.bob.y - 6, tip.y + 26, u), lift: u }; }
  if (g.bob) return { x: g.bob.x, y: g.bob.y + (g.bob.dip * 13 - 6) * size(g.bob.y) };
  if (g.state === 'land') { const t = clamp(g.t / 2.5, 0, 1), u = t * t * (3 - 2 * t), a = Math.sin(g.t * 2.2) * 0.05 * u; return { x: g.caught.x + Math.sin(a) * 50, y: lerp(g.caught.y, 128, u), land: u, a }; }   // 直直往上提
  return trail();
}
function trail() {                             // 掛在竿尖的浮標，竿子動得快就往後飄
  const x = clamp(-tip.vx * 0.07, -24, 24); return { x: tip.x - 2 + x, y: tip.y + Math.sqrt(26 * 26 - x * x) + Math.sin(T * 2) * 1.5, hang: true };
}

function moveRod(dt) {
  let q = { x: 240, y: 96 + Math.sin(T * 1.3) };
  const k = g.fight;
  const side = g.target.x < 240 ? 1 : -1, wide = Math.abs(g.target.x - 240), fwd = clamp((g.target.x - 240) * 0.35, -45, 45);
  const k2 = g.state === 'cast' ? clamp((g.t - P.swing - 0.25) / 0.9, 0, 1) : 0;   // 甩完慢慢回到平常的位置
  if (g.state === 'charge') q = { x: 240 + side * (16 + g.power * 22 + wide * 0.1), y: 80 - g.power * 14 };   // 往目標的反方向帶
  else if (g.state === 'cast') q = { x: lerp(240 + fwd - side * 8, 240, k2), y: lerp(128, 96, k2) };          // 甩向目標
  else if (g.state === 'wait' && g.lead) { q.x += (g.lead.x - g.bob.x) * 0.9; q.y += 5; }
  else if (g.reeling) { q.x += (g.bob.x - 240) * 0.12; q.y += 9; }
  else if (g.state === 'lift') q.y -= 14;
  else if (g.state === 'bite') q.y += 6;
  else if (g.state === 'fight') {
    const e = lineEnd(), b = 0.12 + k.tension * 0.5; q = { x: lerp(246, e.x, b * 0.75), y: lerp(92, Math.max(e.y, 150), b) };
  } else if (g.state === 'land') q = { x: 240, y: 74 };
  // 手：蓄力往後帶、拋出往前送、收線往後抬、魚衝時被往前拉
  let a = Math.sin(T * 0.8) * 0.012;
  if (g.state === 'charge') a = side * (0.06 + g.power * 0.16);
  else if (g.state === 'cast') a = (-side * 0.09 + fwd * 0.0025) * (1 - k2);
  else if (g.state === 'fight') a = (g.held ? 0.07 : -0.03) - k.tension * 0.1 + (g.held ? 0.02 * Math.sin(T * 5) : 0) + (g.fish.x - 240) * 0.0003;
  else if (g.state === 'wait' && g.lead) a = (g.lead.x - g.bob.x) * 0.0035;   // 往旁邊帶竿
  else if (g.reeling) a = 0.05 + 0.012 * Math.sin(T * 4);
  else if (g.state === 'lift') a = 0.1;
  else if (g.state === 'land') a = 0.12;
  const whip = g.state === 'cast' && g.t < P.swing + 0.25;   // 甩竿那一下要俐落
  arm.v += ((a - arm.a) * (whip ? 130 : 45) - arm.v * (whip ? 17 : 10)) * dt; arm.a += arm.v * dt;
  q.x += Math.sin(arm.a) * 90; q.y += g.state !== 'charge' && arm.a < 0 ? -arm.a * 50 : 0;
  if (g.state === 'land') q.x = g.caught.x + 2; if (g.state === 'lift') q.x = g.bob.x + 2;   // 竿尖在正上方
  const sk = whip ? 150 : 70, sd = whip ? 16 : 10;
  tip.vx += ((q.x - tip.x) * sk - tip.vx * sd) * dt; tip.vy += ((q.y - tip.y) * sk - tip.vy * sd) * dt;
  tip.x += tip.vx * dt; tip.y += tip.vy * dt;
}

function camera(dt) {
  let want = 245;
  if (g.state === 'charge') want = lerp(245, g.target.x, 0.35);
  else if (g.state === 'cast') want = lerp(245, g.from.x, 0.7);
  else if (g.bob && g.state !== 'fight') want = lerp(245, g.bob.x, 0.7);
  else if (g.state === 'fight') {   // 中央 40% 是死區，魚衝出去鏡頭才跟
    const mid = V.cx + V.w / 2, d = g.fish.x - mid, z = V.w * 0.2; want = mid + (Math.abs(d) > z ? d - Math.sign(d) * z : 0);
  }
  const low = g.state === 'fight' ? Math.min(74, W - V.w) : 0;   // 搏魚時竿子要留在畫面裡
  V.cx += (clamp(want - V.w / 2, low, W - V.w) - V.cx) * (1 - Math.exp(-2 * dt));
}

function draw() {
  c.setTransform(1, 0, 0, 1, 0, 0);
  const ox = -Math.round(V.cx), oy = V.oy;
  if (oy > 0) c.drawImage(A.lake, 0, 0, W, 1, ox, 0, W, oy);                                // 天空往上補
  if (oy + H < V.h) c.drawImage(A.lake, 0, H - 1, W, 1, ox, oy + H - 1, W, V.h - oy - H + 1); // 棧道往下補
  c.translate(ox, oy);
  c.drawImage(A.lake, 0, 0);
  // 水面晃動：逐列左右移 1～2 像素
  if (!calm) for (let y = HORIZON + 10; y < 223; y += 2) {
    const d = Math.round(Math.sin(y * 0.33 + T * 0.9) * lerp(0.7, 1.9, (y - HORIZON) / 140)); if (d) c.drawImage(A.lake, 0, y, W, 2, d, y, W, 2);
  }
  for (const s of glints) { const a = Math.sin(T * 1.4 + s.p); if (a > 0.35) { c.fillStyle = `rgba(255,255,255,${(a - 0.35) * 0.8})`; c.fillRect(Math.round(s.x + Math.sin(T * 0.4 + s.p) * 4), s.y, s.w, 1); } }
  // 魚影
  for (const f of g.state === 'fight' ? [...g.school, g.fish] : g.school) {
    c.globalAlpha = lerp(0.2, 0.5, persp(f.y)) * (f.fear > 0 ? 0.7 : 1);
    sprite(f.kind.shade, f.x, f.y + Math.sin(f.ph * 1.2) * 0.8, long(f), f.dir < 0, 0.8 + Math.sin(f.ph * 3) * 0.06);
  }
  c.globalAlpha = 1;
  for (const r of rings) if (r.t > 0) oval(r.x, r.y, (3 + r.t * 22 * (r.r || 1)) * persp(r.y), `rgba(232,248,255,${0.75 * (1 - r.t)})`);
  // 落點
  if (g.state === 'charge') {
    const r = 15 * persp(g.target.y); oval(g.target.x, g.target.y, r + Math.sin(T * 3), '#fff'); oval(g.target.x, g.target.y, r * 0.45, '#ffdf5e');
  }
  const e = lineEnd();
  const fw = A.splash.width / 3; c.imageSmoothingEnabled = true;
  for (const s of flashes) { const i = Math.min(2, Math.floor(s.t / 0.24)); c.globalAlpha = s.t > 0.75 ? 1 - (s.t - 0.75) / 0.35 : 1; c.drawImage(A.splash, i * fw, 0, fw, A.splash.height, Math.round(s.x - fw * s.k / 2), Math.round(s.y - A.splash.height * s.k * 0.94), Math.round(fw * s.k), Math.round(A.splash.height * s.k)); }
  c.globalAlpha = 1; c.imageSmoothingEnabled = false;
  // 浮標：水面以下裁掉
  const bob = (x, y, k, cut) => { c.imageSmoothingEnabled = k < 0.7; const h = A.bob.height * k, top = y - h * 0.62, show = cut ? clamp(1 - (top + h - cut) / h, 0, 1) : 1; if (show > 0) c.drawImage(A.bob, 0, 0, A.bob.width, A.bob.height * show, Math.round(x - 5.5 * k), Math.round(top), Math.round(A.bob.width * k), Math.round(h * show)); c.imageSmoothingEnabled = false; };
  if (e.fly !== undefined) bob(e.x, e.y + 7, lerp(0.75, size(g.from.y), e.fly));
  else if (e.lift !== undefined) bob(e.x, e.y + 7, lerp(1, 0.75, e.lift));
  else if (e.hang) bob(e.x, e.y + 7, 0.75);
  else if (g.bob && g.state !== 'fight') {
    const b = g.bob, k = size(b.y), y = b.y + Math.sin(T * 2.2) * 0.8 * k + b.dip * 13 * k; bob(b.x, y, k, b.y + 3 * k);
    if (b.dip < 0.9) { c.fillStyle = 'rgba(235,248,255,.7)'; c.fillRect(Math.round(b.x - 6 * k), Math.round(b.y + 3 * k), Math.round(12 * k), 1); }
  }
  if (e.land !== undefined) {          // 嘴巴掛在線上、頭朝上，水面以下還看不到
    const f = g.caught, [mx, my] = f.kind.mouth, w = Math.round(long(f) * 1.15), h = Math.round(w * f.kind.pic.height / f.kind.pic.width);
    c.save(); c.beginPath(); c.rect(0, -400, W, 400 + f.y + 2); c.clip(); c.imageSmoothingEnabled = true;
    c.translate(Math.round(e.x), Math.round(e.y)); c.rotate(-Math.PI / 2 - e.a + Math.sin(T * 7) * 0.03); c.drawImage(f.kind.pic, Math.round(-w * mx), Math.round(-h * my), w, h); c.restore();
  }
  // 竿身（BASE 往握把的方向伸出，再彎向竿尖）
  const ang = Math.round(arm.a * 90) / 90, BASE = turn(GRIP.x + 24, GRIP.y + 3, ang), SPOOL = turn(GRIP.x + 20, GRIP.y + 27, ang);
  const len = Math.hypot(tip.x - BASE.x, tip.y - BASE.y), ux = -0.36 * Math.cos(ang) + 0.93 * Math.sin(ang), uy = -0.93 * Math.cos(ang) - 0.36 * Math.sin(ang), mid = { x: BASE.x + ux * len * 0.55, y: BASE.y + uy * len * 0.55 };
  curve(BASE, mid, tip, (x, y, t) => { c.fillStyle = '#14251f'; dot(x, y, t < 0.35 ? 5 : t < 0.7 ? 4 : 3); });
  curve(BASE, mid, tip, (x, y, t) => { c.fillStyle = t > 0.96 ? '#d8d2b8' : '#2f5b45'; dot(x, y, t < 0.35 ? 3 : t < 0.7 ? 2 : 1); });
  c.fillStyle = 'rgba(240,246,250,.8)'; let last = SPOOL;
  for (const t of [0.22, 0.48, 0.72, 0.9]) {
    const p = quad(BASE, mid, tip, t), r = { x: p.x - 4 + t * 2, y: p.y + 1 };
    curve(last, { x: (last.x + r.x) / 2, y: (last.y + r.y) / 2 }, r, (x, y) => dot(x, y)); last = r;
  }
  for (const t of [0.22, 0.48, 0.72, 0.9]) { const p = quad(BASE, mid, tip, t); c.fillStyle = '#14251f'; dot(p.x - 3 + t * 2, p.y + 1, 3); c.fillStyle = '#b9c4c4'; dot(p.x - 3 + t * 2, p.y + 1, 1); }
  // 釣線：越鬆越垂
  const ten = g.state === 'fight' ? g.fight.tension : g.state === 'land' ? 0.8 : g.state === 'cast' ? 0.6 : g.state === 'bite' ? 0.5 : g.bob ? 0.1 + Math.min(0.6, g.bob.v * 0.05) : 0.1;
  if (g.state !== 'fail') { c.fillStyle = ten > 0.8 ? '#ffb3a0' : 'rgba(244,249,252,.9)'; curve(tip, { x: (tip.x + e.x) / 2, y: (tip.y + e.y) / 2 + (1 - ten) * (e.hang ? 0 : 26) }, e, (x, y) => dot(x, y)); }
  c.save(); c.translate(BUTT.x, BUTT.y); c.rotate(ang); c.drawImage(A.rod, GRIP.x - BUTT.x, GRIP.y - BUTT.y); c.restore();
  if (oy + H > 0) for (const p of petals) { c.fillStyle = p.p % 3 ? '#f6b7cc' : '#fde3ec'; const x = Math.round(p.x), y = Math.round(p.y), f = Math.sin(T * 3 + p.p) > 0; c.fillRect(x, y, f ? 3 : 2, f ? 1 : 2); }
  // 咬鉤驚嘆號
  if (g.state === 'bite') { const x = Math.round(g.bob.x), y = Math.round(g.bob.y - 27 - 8 * size(g.bob.y)); c.fillStyle = '#2a1712'; c.fillRect(x - 4, y - 2, 8, 24); c.fillStyle = g.t < P.perfect ? '#ffe14d' : '#fff'; c.fillRect(x - 2, y, 4, 13); c.fillRect(x - 2, y + 16, 4, 4); }
}

// 主迴圈 ---------------------------------------------------
function step(dt) {
  T += dt;
  if (keys.ArrowLeft) g.aim(-130 * dt); if (keys.ArrowRight) g.aim(130 * dt);
  g.step(dt); for (const e of g.events.splice(0)) handle(e);
  moveRod(dt); if (g.state === 'cast' && !rel && g.t >= P.swing) { const e = trail(); rel = { x: e.x, y: e.y }; }
  camera(dt);
  for (const r of rings) r.t += dt * 0.55; rings = rings.filter(r => r.t < 1);
  for (const s of flashes) s.t += dt; flashes = flashes.filter(s => s.t < 1.1);
  if (!calm) for (const p of petals) { p.x -= (p.s + Math.sin(T + p.p) * 5) * dt; p.y += p.s * 0.7 * dt; if (p.x < -5 || p.y > H + 40) { p.x = (p.x + 300 + p.p * 31) % W + 30; p.y = -V.oy - 10; } }
  if (g.state === 'wait' && g.reeling && (tick -= dt) <= 0) { sfx.reel(); tick = 0.24; }
  if (g.state === 'fight') {
    const k = g.fight, run = k.run && k.st > 0; tick -= dt;
    if (tick <= 0) { if (k.tension > 0.82) { sfx.strain(); tick = 0.5; } else if (g.held) { sfx.reel(); tick = run ? 0.3 : 0.17; } else if (run) { sfx.drag(); tick = 0.11; } }
  }
}
let shown = '', since = -9, fading = 0;
function hud() {
  // 提示慢慢淡出再換，每句至少停 2.5 秒；提竿和線太緊、太鬆的提醒不能等
  const s = say(), now = performance.now() / 1000, el = $('say');
  if (fading) { if (now > fading) { fading = 0; shown = s; since = now; el.textContent = s; el.style.opacity = s ? 1 : 0; } }
  else if (s !== shown && (g.state === 'bite' || g.state === 'fail' || /^線/.test(s) || now - since > 2.5)) { el.style.opacity = 0; fading = now + (shown && g.state !== 'bite' ? 0.5 : 0.05); }
  const k = g.fight, on = g.state === 'fight';
  $('title').hidden = started; $('meter').hidden = !on;
  if (on) {
    $('ten').style.width = `${k.tension * 100}%`; $('ten').className = k.tension > 0.8 ? 'hot' : k.tension < 0.08 ? 'low' : '';
    $('sta').style.width = `${k.st * 100}%`; $('far').textContent = k.run && k.st > 0 ? '用力中' : '休息中';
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
