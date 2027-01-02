import { Fishing, P, TURN, lineRow, metres, depth, rowOf, wide, EDGE, HORIZON as FARLINE, persp, long, heavy, loadTime } from './fishing.js';
import { ROD, bendRod, heading, flat, deep, mix, unit, dot3 } from './rod.js';
import { FISHES } from '../data/fishes.js';
import { RODS } from '../data/rods.js';
import { TIMES, SEASONS } from '../data/palettes.js';
import { tinted, shade, grade, CAP } from './palette.js';
import { sfx, unlock, toggle, sound, scene } from './audio.js';

const $ = id => document.getElementById(id);
const cv = $('view'), c = cv.getContext('2d');
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t;
const mouse = matchMedia('(hover: hover) and (pointer: fine)').matches;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const W = 480, H = 270;

// 載入圖 ---------------------------------------------------
const fetchPic = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error(src)); i.src = src; });
const A = {}, keep = k => { try { return localStorage.getItem(`biwako.${k}`); } catch { return null; } };
let season = SEASONS.find(s => s.id === keep('season')) || SEASONS[0];
// 一季三張圖：湖景、棧道、棧道前緣。玩到哪一季才載哪一季
const scenes = s => Promise.all([`lake_${s.id}`, `dock_${s.dock}`, `dock_front_${s.dock}`].map(n => fetchPic(`assets/scene/${n}.png`)));
await Promise.all([
  scenes(season).then(p => { [A.lake, A.dock, A.front] = p; }),
  ...[['crank_arm', 'gear/crank_arm'], ['crank_arm_silver', 'gear/crank_arm_silver'], ['bob', 'gear/bobber_s'], ['splash', 'gear/splash'], ...RODS.flatMap(r => [r.bait.img, r.hold.img, ...(r.reel ? [r.reel.hand.img, r.reel.fore.img, ...(r.reel.rotor ? [r.reel.rotor.img, r.reel.rotor.spool] : [])] : [])]).map(n => [n, `gear/${n}`])]
    .map(async ([k, f]) => { A[k] = await fetchPic(`assets/${f}.png`); }),
  ...FISHES.flatMap(f => { f.look = { side: { img: f.img, mouth: f.mouth, hang: -Math.PI / 2 }, ...f.poses }; return Object.values(f.look).map(async p => { p.pic = await fetchPic(p.img); }); }),
]).catch(e => { $('say').textContent = '圖片載入失敗，請重新整理'; $('say').style.opacity = 1; throw e; });
for (const f of FISHES) for (const p of Object.values(f.look)) {   // 水中魚影：同一張圖壓成單色
  const s = document.createElement('canvas'); s.width = p.pic.width; s.height = p.pic.height;
  const x = s.getContext('2d'); x.drawImage(p.pic, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = '#0d2c3a'; x.fillRect(0, 0, s.width, s.height);
  p.raw = p.pic; p.shade = s; p.mist = p.haze = haze(s); p.wide = p.pic.width / f.look.side.pic.width;   // 各姿勢同一個比例
}

// 隔著水看的魚影：輪廓往四周暈開，腹部漸漸看不見。四邊多留空白，kx、ky 是連空白一起算的放大倍數
function haze(s) {
  const R = 9, q = document.createElement('canvas'), x = q.getContext('2d'), dots = [[0, 0, 1]]; q.width = s.width + R * 2; q.height = s.height + R * 2; q.kx = q.width / s.width; q.ky = q.height / s.height;
  for (const r of [0.33, 0.66, 1]) for (let i = 0; i < 12; i++) dots.push([Math.cos(i * 0.5236 + r) * r * R, Math.sin(i * 0.5236 + r) * r * R, r * Math.exp(-1.6 * r * r)]);
  const sum = dots.reduce((a, d) => a + d[2], 0); x.globalCompositeOperation = 'lighter'; for (const [dx, dy, w] of dots) { x.globalAlpha = w / sum; x.drawImage(s, R + dx, R + dy); }
  const g = x.createLinearGradient(0, R, 0, R + s.height); for (const [t, a] of [[0, 1], [0.38, 0.95], [0.62, 0.45], [0.85, 0.1], [1, 0.03]]) g.addColorStop(t, `rgba(0,0,0,${a})`);      // 從上面看下去，深色的背最明顯，白肚子融進水裡
  x.globalCompositeOperation = 'destination-in'; x.globalAlpha = 1; x.fillStyle = g; x.fillRect(0, 0, q.width, q.height); return q;
}

// 時段：換的時候把湖景和所有素材重新調色，舊畫面留一張疊在上面慢慢淡掉
const RAW = { ...A }, WHITE = [1, 1, 1]; let now = TIMES[1], sky = null, near = WHITE, foam = WHITE, old = null, melt = 0; const inks = new Map(), made = new Map();      // made：這一季算過的時段
const wood = s => inks.get(s) || (inks.set(s, shade(s, near)), inks.get(s)), white = s => shade(s, foam), pale = a => `rgba(${foam.map(v => Math.round(v * 250))},${a})`;      // 竿子和手的顏色；釣線、水花、波紋的顏色
function setTime(t) {
  scene(season.id, t.id); now = t; near = t.near || WHITE; foam = t.foam || WHITE; inks.clear(); const soft = near.map(v => (v + 1) / 2), day = near === WHITE;
  [A.lake, sky] = made.get(t) || (made.set(t, grade(RAW.lake, t)), made.get(t));
  for (const k in RAW) if (k !== 'lake') A[k] = day ? RAW[k] : tinted(RAW[k], k === 'bob' ? soft : k === 'splash' ? foam : near);      // 浮標亮一點，晚上才找得到
  for (const f of FISHES) for (const p of Object.values(f.look)) { p.pic = day ? p.raw : tinted(p.raw, near); p.haze = day ? p.mist : tinted(p.mist, near.map(v => v * v * 0.8)); }      // 天色暗，魚影要更深才看得到
}

// 版面：寬螢幕看全景，直式只看一部分，多出來的高度往上補天空、往下補棧道 ------
const K = 3;                       // 畫布是遊戲像素的 3 倍，湖景仍是大像素，手和釣竿可以細一點
const V = { hs: 1, tx: 0.54, w: W, h: H, s: 1, oy: 0, top: 0, ty: 28, cx: 0, dip: 0, sag: 0 };
let stand = null;                   // 平常拿竿的仰角、側傾和手的角度，換畫面大小時重算
function fit() {
  const w = innerWidth, h = innerHeight, r = w / h;
  V.w = Math.round(clamp(330 * r, 212, W)); V.s = w / V.w; V.h = Math.ceil(h / V.s);
  const extra = V.h - H; const dock = clamp(18 + extra * 0.23, 4, 60); V.top = V.oy = Math.round(V.h - 242 - dock); V.ty = 28 - Math.max(0, V.oy - 100); V.dip = clamp(42 + extra * (extra < 0 ? 0.6 : 0.12), 12, 66); V.sag = dock * 0.45;   // 棧道只露出底下一小條，多的高度給天空；竿尖跟著往上
 
  cv.width = V.w * K; cv.height = V.h * K; V.hs = 1.17 * Math.min(clamp(V.w / 384, 0.68, 0.9), V.h / 300);
  V.tx = lerp(0.54, 0.66, clamp((V.w - 230) / 250, 0, 1)); c.imageSmoothingEnabled = false; V.cx = clamp(V.cx, 0, W - V.w); stand = null;
}
// 低頭：魚拉到腳邊時，湖景往上移 dip、棧道往下退 sag，露出棧道前面的淺水。湖面座標不變，只動 V.oy，所以魚、線、水花、竿尖一起走
// 靠近 7 公尺開始低頭，低下去就不再抬起來，除非魚又衝到 11 公尺外，這樣魚在邊界來回時畫面才不會上下晃
const gaze = { a: 0, v: 0, want: 0 }; let deck = 0;      // deck：棧道在湖面座標裡往下移了多少
function look(dt) {
  const d = g.state === 'fight' ? depth(g.fish.y) : 0;
  if (g.state === 'fight' && g.t > STRIKE) gaze.want = d > 11 ? 0 : Math.max(gaze.want, clamp((7 - d) / 4.5, 0, 1));
  else if (g.state === 'land' || g.state === 'card') gaze.want = 1; else if (g.state !== 'fight') gaze.want = 0;
  const w = gaze.want > gaze.a ? 2.4 : 1.7; gaze.v += ((gaze.want - gaze.a) * w * w - gaze.v * 2 * w) * dt; gaze.a = clamp(gaze.a + gaze.v * dt, 0, 1);
  const k = calm ? 0 : gaze.a; V.oy = V.top - Math.round(V.dip * k * K) / K; deck = Math.round((V.dip + V.sag) * k * K) / K;
}
addEventListener('resize', fit); fit(); V.cx = clamp(245 - V.w / 2, 0, W - V.w);

// 狀態與輸入 -----------------------------------------------
const g = new Fishing(FISHES);
let T = 0, flashes = [], rings = [], tip = { x: 240, y: 96, vx: 0, vy: 0 }, arm = { a: 0, v: 0 }, bend = { a: 0, v: 0 }, flex = { a: 0, v: 0 }, load = { a: 0.1, v: 0 }, aim = { x: 0, y: -0.5, z: 0.85 }, pitch = { a: 0, v: 0 }, from = null, lee = 0, sink = 0, casts = 0, tick = 0, started = false, recordsOK = true;
let leapt = true, thrash = 0, act = null, note = null, rel = null, records = {}; try { records = JSON.parse(localStorage.getItem('biwako.records') || '{}') || {}; } catch { recordsOK = false; }
let pid = null, px = 0, dragged = 0;
const press = () => { unlock(); if (g.state === 'card') return; started = true; if (g.state === 'idle') $('pop').classList.remove('go'); g.press(); };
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
const swapRod = (r, tell) => {                  // 換竿：拋之前才能換
  if (!g.equip(r)) return; Object.assign(ROD, r.shape); stand = null; setTip(); $('rod').textContent = r.name;
  try { localStorage.setItem('biwako.rod', r.id); } catch {} if (tell) pop(`${r.name}，${r.reach[0]}～${r.reach[1]} 公尺`);
};
$('rod').onclick = () => swapRod(RODS[(RODS.indexOf(g.rod) + 1) % RODS.length], true);
const melting = () => {                          // 留住現在的畫面，新的畫面慢慢透出來
  if (!calm) { old = old || document.createElement('canvas'); old.width = cv.width; old.height = cv.height; old.getContext('2d').drawImage(cv, 0, 0); melt = 1; }
};
const swapTime = t => {
  melting(); setTime(t); $('time').textContent = t.name; try { localStorage.setItem('biwako.time', t.id); } catch {}
};
$('time').onclick = () => swapTime(TIMES[(TIMES.indexOf(now) + 1) % TIMES.length]);
const label = () => { $('season').innerHTML = `${season.name[0]}<span>${season.name[1]}</span>`; };      // 直式只留「春」一個字，五顆按鈕才排得進一行
const swapSeason = async s => {
  const b = $('season'); b.disabled = true;
  try { const p = await scenes(s); melting(); season = s; [RAW.lake, RAW.dock, RAW.front] = p; made.clear(); setTime(now); label(); try { localStorage.setItem('biwako.season', s.id); } catch {} }
  catch { pop('圖片載入失敗，再按一次'); }
  b.disabled = false;
};
$('season').onclick = () => swapSeason(SEASONS[(SEASONS.indexOf(season) + 1) % SEASONS.length]);
const side = () => { $('hand').textContent = hd > 0 ? '右手' : '左手'; document.body.classList.toggle('left', hd < 0); };
$('hand').onclick = () => { hd = -hd; try { localStorage.setItem('biwako.hand', hd > 0 ? 'right' : 'left'); } catch {} side(); setTip(); };

// 事件 → 聲音與特效 ----------------------------------------
const ring = (x, y, n = 1) => { for (let i = 0; i < n; i++) rings.push({ x, y, t: -i * 0.25 }); };
const burst = (x, y, k) => { flashes.push({ x, y, t: 0, k: k * Math.max(0.3, persp(y) ** 1.5) }); ring(x, y, 2); };
function handle(e) {
  if (e.name === 'splash') { sfx.plop(); casts++; burst(e.x, e.y, 0.75); spray(e.x, e.y, 16, 1.1); sunk = 0; }
  else if (e.name === 'nibble') { sfx.nibble(); ring(e.x, e.y); }
  else if (e.name === 'lift') { sfx.lift(); ring(e.x, e.y); }
  else if (e.name === 'lose') { sfx.miss(); note = { s: WHY[e.why], till: T + 3.4 }; }
  else if (e.name === 'wake') { sfx.wake(); dragged++; rings.push({ x: e.x, y: e.y + 2, t: 0.02, r: 0.5 }); }
  else if (e.name === 'bite') { sfx.bite(); ring(e.x, e.y, 3); }
  else if (e.name === 'hook') { sfx.hook(); if (e.perfect) pop('提得正好'); burst(g.fish.x, g.fish.y, 0.7); act = null; }
  else if (e.name === 'run') { sfx.run(); burst(e.x, e.y, 0.8); spray(e.x, e.y, 14, 1); act = { t: 0, leap: !!g.fish.kind.poses && Math.random() < 0.6, dir: Math.sign(g.fight.vx) }; }
  else if (e.name === 'land') { sfx.lift(); ring(e.x, e.y, 2); leapt = false; thrash = 0.25; }
  else if (e.name === 'fail') { (e.why === 'break' ? sfx.snap : sfx.miss)(); if (e.why === 'break') { flex.v += 9; arm.v += 0.8; } }
  else if (e.name === 'card') showCard();
  else if (e.name === 'cast') { sfx.cast(g.fly, g.swing); rel = null; }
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
  const it = g.rod.bait.float ? '浮標' : '餌', k = g.fight, teach = !Object.keys(records).length || casts < 1 || (casts === 1 && g.state !== 'idle');
  if (g.state === 'wait' && note && T < note.till) return note.s;
  switch (g.state) {
    case 'idle': case 'charge': return teach ? '按住再放開，就會拋竿' : '';
    case 'cast': case 'wait': return teach && (g.state === 'cast' || g.t < 5) ? `坐著等一會兒，${it}沉下去再提竿` : g.state === 'wait' && g.t > 2 && dragged < 3 ? mouse ? `點一下收一點線，移動滑鼠帶${it}` : `點一下收一點線，按著滑帶${it}` : '';
    case 'bite': return `${it}沉了，點一下提竿`;
    case 'fight': return k.tension > 0.82 ? '線有點緊，先鬆手' : k.slack > 1 ? '線鬆了，按住慢慢收' : teach ? '魚用力時鬆手，休息時按住收線' : '';
    case 'fail': return WHY[g.why];
    default: return '';
  }
}

// 畫圖小工具（都落在整數像素上）------------------------------
// 水珠：有重力，落回水面就消失
let drops = [];
function spray(x, y, n, k) { k *= lerp(0.3, 1, persp(y)); for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (Math.random() - 0.5) * 1.7, v = (70 + Math.random() * 130) * k; drops.push({ x: x + (Math.random() - 0.5) * 10 * k, y, y0: y + 2, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: Math.max(0.7, (1 + Math.random() * 1.4) * k) }); } }
let wake = [], sunk = 9;                 // 飛行中浮標的殘影；浮標落水後幾秒
const snap = v => Math.round(v * K) / K;
const dot = (x, y, w = 1, h = w) => c.fillRect(snap(x - w / 2), snap(y - h / 2), snap(w), snap(h));
const quad = (a, b, d, t) => ({ x: (1 - t) ** 2 * a.x + 2 * (1 - t) * t * b.x + t * t * d.x, y: (1 - t) ** 2 * a.y + 2 * (1 - t) * t * b.y + t * t * d.y });
function curve(a, b, d, fn) {
  const n = Math.ceil((Math.hypot(b.x - a.x, b.y - a.y) + Math.hypot(d.x - b.x, d.y - b.y)) * 2.4) + 1;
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

// 魚影有多清楚（0 看不到）。上鉤的魚和來試探的魚會浮上來一點，才知道牠在哪
function murk(f, mine) {
  const near = clamp((persp(f.y) - 0.5) / 0.45, 0, 1), s = f.cm * 7.3, come = clamp(0.5 + 0.7 * Math.sin(T * 0.42 + s) + 0.35 * Math.sin(T * 0.97 + s * 2), 0, 1);
  if (mine && g.state === 'fight') return (0.17 + 0.2 * near + 0.05 * Math.sin(T * 1.9)) * (1 - 0.2 * sink) * (1 + 0.9 * gaze.a * near);      // 潛得越深越淡；低頭看腳邊時最清楚
  if (mine && g.nibbles !== null) return Math.max(0.1, 0.3 * near);
  return 0.4 * near * come * (f.fear > 0 ? 0.6 : 1);
}
const resting = () => g.state === 'fight' && g.t > STRIKE && !(g.fight.run && g.fight.st > 0);
function facing(f) {                           // 正面剪影：把側面壓窄，看起來就是瘦高的魚身，兩邊再加胸鰭
  const p = f.kind.look.side, w = long(f);
  return { img: p.haze, w: w * 0.3, h: w * p.pic.height / p.pic.width * 0.95, flip: f.dir > 0, mouth: [0.5, 0.58] };
}
function ripple(img, x, y, w, h, flip, a) {    // 一排一排畫，每排跟著水波左右晃、時深時淺
  w *= img.kx || 1; h *= img.ky || 1; const n = Math.max(2, Math.round(h / 1.5)), sh = img.height / n, dh = h / n;
  c.save(); c.imageSmoothingEnabled = true; c.translate(snap(x), snap(y - h / 2)); if (flip) c.scale(-1, 1);
  for (let i = 0; i < n; i++) { const v = (y + i * dh) * 0.55; c.globalAlpha = a * (0.8 + 0.2 * Math.sin(v * 1.1 - T * 1.6)); c.drawImage(img, 0, i * sh, img.width, sh, -w / 2 + Math.sin(v + T * 1.3) * Math.min(1.2, w * 0.03), snap(i * dh), w, snap((i + 1) * dh) - snap(i * dh)); }
  c.restore();
}
function body(b, img) { const kx = img.kx || 1, ky = img.ky || 1; c.save(); c.imageSmoothingEnabled = true; c.translate(b.x, b.y); c.scale(b.d, 1); c.rotate(b.r); c.drawImage(img, -b.w * kx / 2, -b.h * ky / 2, b.w * kx, b.h * ky); c.restore(); }

const petals = Array.from({ length: 46 }, (_, i) => ({ x: i * 53 % W, y: i * 97 % 300 - 20, s: 7 + i % 5 * 2, p: i }));
// 水面反光：撒在真實距離上（離岸 0.6～110 公尺），再用和魚、釣線同一把標尺換到畫面，所以近的疏而寬、遠的密而細
const glints = Array.from({ length: 110 }, (_, i) => { const u = (i * 0.618034) % 1, z = 0.6 + 109 * u ** 2, px = wide(z); return { x: 240 + ((i * 0.754878) % 1 - 0.5) * 500, y: rowOf(z), p: i * 1.7, w: Math.max(1, (0.1 + 0.07 * (i % 4)) * px), h: px > 30 ? 1 : 0.67, sway: 0.09 * px }; });
// 整支竿子跟著手轉，arm.a 是手抬起的角度；竿身從握把頂端接出去，所以後半截也跟著動
// 手固定在畫面角落（不是固定在湖上）。座標以右手圖的左上角為原點，左手就整個鏡像
let hd = 1; try { if (localStorage.getItem('biwako.hand') === 'left') hd = -1; } catch {}
const U = 170 / 1024, PALM = { x: 690 * U, y: 560 * U }, AXIS = 0.6, spot = ([x, y]) => ({ x: x * U, y: y * U });      // 手的圖：一像素多大、轉動的軸心（掌心）、圖上竿子往左斜幾弧度
let hand = 0;                           // 手在畫面上轉了多少：跟著竿根投影出來的方向
let cast = 1, crank = 1.2, turn = 0, wound = 0, was = '', strain = 0, paid = 0, slid = 0;   // 搖把角度、轉速、上一刻的線長、上一刻的狀態、僵持使勁的程度、魚正拉走多少線、線杯被拉著倒轉到哪
// pitch：竿子往後舉過肩（正）或往前指向湖面（負）。往後比較近、看起來大而長，往前就縮短
const HS = () => V.hs * (1 + (pitch.a > 0 ? 0.26 : 0.08) * pitch.a);
// 手以掌心為軸跟著竿子左右轉，整隻手比畫面底部再低一點。往內側轉時捲線器會往下掉，手就抬高一點，收線的手才看得到
const base = () => { c.setTransform(K, 0, 0, K, 0, 0); if (hd < 0) { c.translate(V.w, 0); c.scale(-1, 1); } };      // 手的座標：固定在畫面上，左手整個鏡像
const pose = rest => { const a = hand, d = rest ? 0 : Math.max(0, (stand?.hand ?? a) - a), z = rest ? V.hs : HS(); return { a, x: V.w + 3 + (d * 22 - 61) * z, y: V.h + (lerp(0, 15, clamp((V.h - 270) / 150, 0, 1)) - g.rod.hold.rise - d * 66) * z }; };
function grip(p) {                              // 圖上的點 → 湖面座標
  const o = pose(), s = Math.sin(o.a), k = Math.cos(o.a), dx = (p.x - PALM.x) * HS(), dy = (p.y - PALM.y) * HS(), x = o.x + dx * k - dy * s;
  return { x: (hd > 0 ? x : V.w - x) + V.cx, y: o.y + dx * s + dy * k - V.oy };
}
const rest = () => ({ x: V.cx + V.w * (hd > 0 ? V.tx : 1 - V.tx), y: V.ty });   // 平常竿尖的位置

// 竿身在 rod.js 的 3D 空間裡算，這裡負責接到手上、投影到畫面。眼睛看向地平線正中央；左手時左右鏡像
const swap = x => hd > 0 ? x - V.cx : V.w - x + V.cx, back = x => (hd > 0 ? x : V.w - x) + V.cx;      // 湖面 x ↔ 右手視角的畫面 x
const see = p => { const q = flat(p); return { x: q.x + V.w / 2, y: q.y + FARLINE, z: q.z }; };
const space = (x, y, z) => deep(swap(x) - V.w / 2, y - FARLINE, z);                                    // 湖面上的點，深度 z 公尺
const BASE = 1.5;                              // 竿根深度（公尺）。比真的遠一點，平常仰角才會落在 60 度上下，彎曲看得清楚
let rod = [];
function blank() {
  const u = heading(stand.up + pitch.a * 0.38, stand.side + arm.a * 0.8); let b, bent;
  for (let i = 0; i < 4; i++) {                // 手的角度和竿根位置互相影響，來回幾次就穩定
    const o = grip(spot(g.rod.hold.top)); b = space(o.x, o.y, BASE); bent = bendRod(b, u, aim, load.a, bend.a, flex.a);
    const p = see(bent[0]), q = see(bent[3]); hand = clamp(Math.atan2(q.x - p.x, p.y - q.y) + AXIS, -0.55, 1.15);      // 對著竿子剛離開握把那一小段的方向
  }
  return bent;
}
function settle() {                            // 平常拿著的樣子：竿尖要落在 rest()，倒推仰角和側傾。一律用沒低頭的畫面算
  const oy = V.oy; V.oy = V.top;
  stand = { up: 0.8, side: -0.1 }; const R = rest(), keep = [pitch, arm, load, bend, flex].map(v => [v, v.a]), a0 = aim; for (const [v] of keep) v.a = 0; load.a = 0.12; aim = unit({ x: 0, y: -0.45, z: 1 });
  const at = (up, side) => { stand = { up, side }; stand.hand = undefined; const e = see(blank()[ROD.n]); return [e.x - swap(R.x), e.y - R.y]; };
  let { up, side } = stand; for (let i = 0; i < 14; i++) {
    const [x, y] = at(up, side), [xu, yu] = at(up + 0.01, side), [xs, ys] = at(up, side + 0.01), a = (xu - x) * 100, b = (xs - x) * 100, c = (yu - y) * 100, d = (ys - y) * 100, k = a * d - b * c || 1;
    up = clamp(up - clamp((d * x - b * y) / k, -0.2, 0.2), 0.2, 1.3); side = clamp(side - clamp((a * y - c * x) / k, -0.2, 0.2), -0.9, 0.4);
  }
  at(up, side); stand.hand = hand; for (const [v, a] of keep) v.a = a; aim = a0; V.oy = oy;
}
function setTip(dt) {
  if (!stand) settle(); rod = blank(); const q = see(rod[ROD.n]), e = { x: back(q.x), y: q.y };
  if (dt) { const k = Math.min(1, 16 * dt); tip.vx += ((e.x - tip.x) / dt - tip.vx) * k; tip.vy += ((e.y - tip.y) / dt - tip.vy) * k; } tip.x = e.x; tip.y = e.y;
}

const size = y => Math.max(0.14 + 0.57 * persp(y), persp(y) ** 1.6);   // 浮標越遠越小，最遠剩三四個像素
let nose = 1;                           // 水面餌的頭朝哪一邊（朝我們這頭收線的方向）
function lineEnd() {
  if (g.state === 'cast') {
    if (!rel) return trail();                     // 還在甩：浮標跟在竿尖後面
    const t = clamp((g.t - g.swing) / g.fly, 0, 1);
    const s = 1 - (1 - t) ** 1.9, far = g.far;   // 一開始最快，越飛越慢；高度照重力走，最後直直掉進水裡
    return { x: lerp(rel.x, g.from.x, s), y: lerp(rel.y, g.from.y, t * t * 0.75 + t * 0.25) - 4 * t * (1 - t) * (P.farY < 130 ? 72 : lerp(50, 84, far)), fly: s };
  }
  if (g.state === 'fight') { const b = actPose(), q = !b && resting() && facing(g.fish); return b ? b.at : q ? { x: g.fish.x + (q.flip ? -1 : 1) * (q.mouth[0] - 0.5) * q.w, y: g.fish.y + (q.mouth[1] - 0.5) * q.h } : { x: g.fish.x + g.fish.face * long(g.fish) * 0.48, y: g.fish.y }; }   // 線接在嘴上
  if (g.state === 'lift') { const t = clamp(g.t / 0.7, 0, 1), u = 1 - (1 - t) ** 2.4; return { x: lerp(g.bob.x, tip.x - 2, u), y: lerp(g.bob.y - 6, tip.y + DROP, u), lift: u }; }
  if (g.bob && !g.rod.bait.float) { const k = size(g.bob.y), b = g.rod.bait; return { x: g.bob.x + nose * b.w * k * 0.46, y: g.bob.y + (g.bob.dip * 13 - 1 + plunge()) * k }; }      // 水面餌：線綁在嘴上
  if (g.bob) return { x: g.bob.x, y: g.bob.y + (g.bob.dip * 13 - 6 + plunge()) * size(g.bob.y) };
  if (g.state === 'land') {                       // 小魚：先沉一下，再一口氣拔出水面。大魚：頭先露出來，提起一點又沉回去，最後才拖上來
    const f = g.caught, w = heavy(f), t = Math.max(0, g.t - loadTime(f)), ease = k => { k = clamp(k, 0, 1); return k * k * (3 - 2 * k); };
    const quick = t ? 1 - Math.exp(-4.2 * t) * Math.cos(6.5 * t) : 0, slow = ease(t / 0.45) * 0.42 - ease((t - 0.5) / 0.4) * 0.3 + ease((t - 1.05) / 1.3) * 0.88;
    const u = lerp(quick, slow, w), head = w * (7 + Math.sin(g.t * 16) * 2.5) * clamp(g.t * 4, 0, 1) * (1 - u);          // 還沒離水時頭在水面掙扎
    const top = clamp(214 - long(f) * 1.12, 92, 118), a = Math.sin(t * lerp(4.4, 2.6, w)) * lerp(0.3, 0.16, w) * Math.exp(-t * lerp(0.8, 0.5, w));
    return { x: lerp(f.x, tip.x, clamp(u, 0, 1)) + Math.sin(a) * 55 * Math.min(1, t * 3) + w * Math.sin(g.t * 11) * 2.5 * (1 - u), y: lerp(f.y + 3, Math.max(top, tip.y + 16), u) - head, land: u, a };
  }
  return trail();
}
// 魚的姿勢：躍出水面、在水面翻騰。回傳姿勢、中心、角度，和嘴巴的位置
function actPose() {
  if (!act || g.state !== 'fight') return null;
  const f = g.fish, L = f.kind.look, w = Math.max(22, long(f) * 1.15), d = act.dir, u = act.t / (act.leap ? LEAP : THRASH); let p = L.side, y, r;
  if (act.leap) { p = u < 0.42 ? L.leap : u < 0.68 ? L.front : L.twist; r = u < 0.42 ? -0.3 : u < 0.68 ? 0.15 : lerp(0.5, 1.1, (u - 0.68) / 0.32); y = f.y + w * 0.3 - 4 * u * (1 - u) * w * lerp(1.5, 0.75, heavy(f)); }
  else { const n = Math.floor(act.t / 0.22); if (L.leap && n % 2 === 0) p = L.leap; r = p === L.side ? -0.35 + Math.sin(act.t * 13) * 0.16 : -0.05; y = f.y + w * 0.04 + Math.sin(act.t * 9) * w * 0.05; }
  const pw = w * p.wide, ph = pw * p.pic.height / p.pic.width, mx = (p.mouth[0] - 0.5) * pw, my = (p.mouth[1] - 0.5) * ph;
  return { p, x: f.x, y, w: pw, h: ph, r, d, at: { x: f.x + d * (mx * Math.cos(r) - my * Math.sin(r)), y: y + mx * Math.sin(r) + my * Math.cos(r) } };
}
const LEAP = 0.85, THRASH = 1.2;
// 釣起來時在線上甩尾扭動：[姿勢, 是否翻面]，大魚甩得比較慢
const WRIGGLE = [['leap', 1], ['twist', -1], ['front', 1], ['leap', -1], ['side', 1], ['twist', 1], ['front', -1], ['side', -1]];
const wriggle = f => { const t = g.t - loadTime(f), w = heavy(f); return t > lerp(1.9, 3, w) ? ['side', 1] : WRIGGLE[Math.max(0, Math.floor(t / lerp(0.17, 0.3, w))) % WRIGGLE.length]; };
const plunge = () => sunk > 1.6 ? 0 : 15 * Math.exp(-3.2 * sunk) * Math.cos(10 * sunk);   // 落水先沉下去，再彈上來晃幾下
const DROP = 40;                                // 拋竿前竿尖垂下的線，大約 40 公分
function trail() {                             // 掛在竿尖的浮標，竿子動得快就往後飄
  const x = -tip.vx * 0.07, y = DROP - tip.vy * 0.05, d = Math.hypot(x, y) || 1;
  return { x: tip.x - 2 + x / d * DROP, y: tip.y + y / d * DROP + Math.sin(T * 2) * 1.5, hang: true };
}

const STRIKE = 0.45;                            // 提竿往上揚的時間
// 魚離水面多深（公尺）：用力時往下鑽，休息時浮上來，躍出水面是 0。近的時候水深占的比例大，竿尖就更往下壓；遠的時候拉力幾乎是平的
const deepest = () => { const k = g.fight; return g.state === 'bite' ? 0.4 : g.state !== 'fight' || actPose() ? 0 : Math.min(k.run && k.st > 0 ? lerp(0.9, 1.9, k.tension) : 0.35, depth(g.fish.y) * 0.35); };
const below = (y, k) => ROD.focal * sink * k / Math.max(3, depth(y) + 1.5);               // 水深換成畫面上往下幾個像素
// 線往哪裡拉：從竿尖指向浮標或魚（掛在空中時往下）。竿子就往那個方向彎，所以竿子、線、魚永遠在同一個平面
function pull(dt) {
  const t = rod[ROD.n], e = lineEnd(), hang = e.hang || e.land !== undefined || e.lift !== undefined, w = g.state === 'fight' ? g.fish : g.bob;
  sink += (deepest() - sink) * (1 - Math.exp(-(deepest() > sink ? 2.5 : 1.6) * dt));
  const to = hang || !w ? { x: 0, y: -1, z: 0.35 } : mix(space(e.x, e.y + below(w.y, 0.5), clamp(depth(w.y) + 1.5, t.z + 0.4, t.z + 1.1)), t, -1);      // 魚在同一條視線上拉近一點來算，畫面上的線不變，竿子的弧比較看得出來
  aim = unit(mix(aim, mix(unit(to), aim, -1), 1 - Math.exp(-9 * dt)));
}
const roomy = () => clamp(V.w / 400, 0.5, 1);    // 直式畫面窄，往後帶少一點，竿子才不會整支跑出去
const ease = k => { k = clamp(k, 0, 1); return k * k * k * (k * (k * 6 - 15) + 10); };
function moveRod(dt) {
  const R = rest(), k = g.fight, out = x => (x - R.x) * hd;      // out：在竿子的外側（正）還是內側（負）
  pull(dt);
  // 每個階段想要的 手的角度 a、受力 f、前後 p。下面再讓它們順順地跟過去
  let a = Math.sin(T * 0.8) * 0.012, f = 0.1 + Math.sin(T * 1.3) * 0.01, p = 0, kin = false;
  if (g.state === 'charge') {                  // 往目標的反方向、過肩往後帶，越遠帶得越多
    const d = clamp(-out(g.target.x) / 80, -1, 1), w = ease(g.t / 0.35) * (0.35 + 0.65 * g.power); a = (0.14 + 0.3 * d) * w * roomy(); p = w; from = null;
  } else if (g.state === 'cast') {             // 再往後壓一點，然後加速往前揮，揮過頭再慢慢收回來
    if (!from) from = { a: arm.a, p: pitch.a, d: clamp(-out(g.from.x) / 80, -1, 1) };
    f = 0.05; const S = g.swing, far = g.far, t = g.t / S, back = ease(t / 0.42), go = ease((t - 0.3) / 0.95), calm = ease((g.t - S * 1.3 - 0.08) / 0.95);
    const a1 = clamp(out(g.from.x) * 0.0026, -0.26, 0.26), p1 = -0.5 - 0.3 * far, set = (v, x) => { const old = v.v; v.v = (x - v.a) / dt; v.a = x; return (v.v - old) / dt; };
    const acc = set(arm, lerp(lerp(from.a + back * (0.05 + 0.1 * far) * (from.d + 0.3) * roomy(), a1, go), -0.08, calm)), push = set(pitch, lerp(lerp(from.p + back * 0.22 * far, p1, go), 0, calm));
    bend.v -= acc * 1.1 * dt; flex.v -= push * 0.6 * dt; kin = true;       // 竿尖有慣性：手往前揮，竿子先往後彎，再彈回來
  } else if (g.state === 'wait' && g.lead) { const d = (g.lead.x - g.bob.x) * hd; a = d * 0.0045; f = 0.2 + Math.abs(d) * 0.004; }   // 往旁邊帶，竿子被線拖著往回彎
  else if (g.state === 'wait') { a = g.reeling ? 0.03 + 0.012 * Math.sin(T * 4) : -0.07; f = g.reeling ? 0.24 : 0.14; p = g.reeling ? 0 : -0.06; }
  else if (g.state === 'bite') { a = -0.07; f = 0.42; p = -0.1; }                       // 竿尖被拉下去
  else if (g.state === 'lift') { a = 0.1; f = 0.2; p = 0.2; }
  else if (g.state === 'fight') {              // 休息時斜斜拉著，用力時滿弓、微微發抖
    const run = k.run && k.st > 0, o = grip(spot(g.rod.hold.top)), gap = swap(g.fish.x) - swap(o.x);      // 魚在握竿手的哪一側
    if (!lee || gap * lee < -8) lee = Math.sign(gap) || -1;                          // 魚真的游過手的位置才換邊，換邊時整支竿子掃過去，不停在中間變直棍
    const near = clamp(1 - Math.abs(gap) / 70, 0, 1), lat = lee > 0 ? 1.9 : -Math.tanh(Math.max(-gap, 30) / 30) - 0.9 * near;      // 魚越靠近竿子，手讓開越多，弧才看得出來
    f = run ? clamp(0.55 + 0.4 * k.tension, 0.55, 0.96) + 0.012 * Math.sin(T * 39) : clamp(0.22 + 0.3 * k.tension, 0.2, 0.5);
    a = (g.held ? 0.05 + 0.02 * Math.sin(T * 5) : run ? -0.04 : 0) - lat * (0.12 + 0.26 * k.tension); p = g.held ? 0.18 : run ? -0.12 : 0;      // 手往魚的反方向撐
    if (g.t < STRIKE) { a = 0.16; f = 0.4; p = 0.6; }                                // 揚竿
  } else if (g.state === 'land') {             // 先被壓彎，魚離水後彈起來，跟著魚點頭
    const w = heavy(g.caught), t = g.t - loadTime(g.caught); a = -0.1;
    f = t < 0 ? 0.72 + 0.14 * w + 0.03 * w * Math.sin(g.t * 10) : lerp(0.36, lerp(0.62, 0.46, clamp((t - 0.9) / 1.4, 0, 1)), w) + Math.sin(g.t * 9) * 0.05 * Math.exp(-t); p = t < 0 ? 0 : 0.3;
  }
  // 竹竿沒有捲線器，線長固定：把竿子往上、往後抬，浮標或魚就被帶過來
  if (!g.rod.reel) {
    if (g.state === 'wait' && was !== 'wait') cast = metres(g.bob.x, g.bob.y);
    p += 0.75 * (g.state === 'wait' ? clamp(1 - metres(g.bob.x, g.bob.y) / cast, 0, 1) : g.state === 'fight' ? clamp(1 - k.dist, 0, 1) : g.state === 'land' ? 0.5 : 0);
  }
  if (g.state === 'fight' || g.state === 'land') p -= gaze.a * (g.rod.reel ? 0.12 : 0.34);      // 低頭時地平線往上跑，竿子跟著往前壓一點，竿尖才不會跑出畫面
  const whip = (g.state === 'fight' && g.t < STRIKE) || (g.state === 'land' && heavy(g.caught) < 0.5 && g.t < loadTime(g.caught) + 0.75), W = whip ? 17 : 9;
  const go = (v, x, w, z) => { v.v += ((x - v.a) * w * w - v.v * 2 * z * w) * dt; v.a += v.v * dt; };
  if (g.state !== 'fight') lee = 0;
  if (!kin) { const w = whip ? 19 : g.state === 'charge' ? 12 : 6.5, v0 = arm.v, p0 = pitch.v; go(arm, a, w, 0.85); go(pitch, p, w, 0.9); bend.v -= (arm.v - v0) * 0.8; flex.v -= (pitch.v - p0) * 0.35; }
  go(load, f, W, 0.6); load.a = clamp(load.a, 0, 1); go(bend, 0, 15, 0.3); go(flex, 0, 15, 0.3); bend.a = clamp(bend.a, -1.2, 1.2); flex.a = clamp(flex.a, -1.2, 1.2);
  setTip(dt);
  // 搖把：轉多少看真正收回多少線。魚把線拉出去、或僵持拉不動時，手就停在那裡
  const m = lineEnd(), L = g.state === 'fight' ? metres(P.footX, lineRow(k.dist)) : g.state === 'wait' ? metres(g.bob.x, g.bob.y) : Math.hypot(tip.x - m.x, tip.y - m.y) * 0.014; let pulled = 0;   // 公尺
  if (g.state === was) {
    if (g.state === 'wait') pulled = g.lead ? 0 : (wound - L) / dt;
    else if (g.state === 'fight') pulled = k.dist > 0 ? (wound - L) / dt : g.held && !(k.run && k.st > 0) ? 0.35 : 0;
    else if (g.state === 'land' || g.state === 'lift') pulled = Math.min(0.9, (wound - L) / dt);
  }
  const gone = g.state === 'fight' && was === 'fight' && k.dist > 0 ? Math.max(0, L - wound) / dt : 0; paid += (Math.min(1, gone / 1.5) - paid) * Math.min(1, 8 * dt); slid += paid * 11 * dt;
  wound = L; was = g.state; turn += (Math.max(0, pulled) / TURN * 2 * Math.PI - turn) * Math.min(1, 12 * dt);
  const c0 = Math.floor(crank / 1.57); crank += turn * 1.016 * (1 - 0.18 * Math.cos(crank)) * dt; if (Math.floor(crank / 1.57) !== c0 && g.rod.reel) sfx.reel();     // 手往下壓比往上提快；轉到哪，喀到哪
  const stuck = g.state === 'fight' && g.held && k.run && k.st > 0; strain += ((stuck ? 1 : 0) - strain) * Math.min(1, 8 * dt);
}

// 圖的右邊在手腕被切平，手轉動時會露出來，所以順著前臂多畫一截
const slab = (pts, col) => { c.fillStyle = wood(col); c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); c.fill(); };
const edge = (x, y, dx, dy) => { c.strokeStyle = wood('#2c1a14'); c.lineWidth = 1.2; c.beginPath(); c.moveTo(x, y); c.lineTo(x + dx, y + dy); c.stroke(); };
function stretch() {
  slab([[168, 104], [168, 144], [248, 214], [248, 166]], '#e6ae84'); slab([[168, 134], [168, 144], [248, 214], [248, 200]], '#c98468'); slab([[168, 97], [168, 105], [176, 108], [176, 102]], '#403a2e'); edge(169, 144, 80, 70); edge(169, 98, 80, 66);
}

// 紡車式捲線器：線杯不轉，線架帶著線繞著它轉，跟搖把連動（搖把停它就停）。near 是線架在線杯前面的那一半
const spin = q => (crank - 1.2) * q.ratio;
function outlet(q) {                             // 線從捲線器哪裡出來（手的圖上的像素）
  const w = q.rotor; if (!w) return q.line; const a = spin(w), k = w.r * Math.cos(a), v = w.up + w.deep * Math.sin(a);
  return [w.hub[0] + 0.824 * k - 0.566 * v, w.hub[1] - 0.566 * k - 0.824 * v];
}
function rotor(q, near) {
  const i = ((Math.round(spin(q) / 6.28319 * q.cells) % q.cells) + q.cells) % q.cells, z = q.size, u = 170 / 512;
  c.drawImage(A[q.img], i * z, near ? z : 0, z, z, q.at[0] * u, q.at[1] * u, z * u, z * u);
}

function spool(q) {                              // 線杯：收線時沿著軸心前後小幅來回，線才捲得平均；魚把線拉走時，杯上的反光往反方向繞
  const u = 170 / 512, m = 1.9 * (1 + Math.sin(crank * 0.8)) * u, z = q.size * u; c.save(); c.translate(-0.566 * m, -0.824 * m); c.drawImage(A[q.spool], q.at[0] * u, q.at[1] * u, z, z);
  if (paid > 0.05) for (let i = 0; i < 3; i++) {
    const a = -slid + i * 2.0944, s = Math.sin(a); if (s < 0.1) continue;
    const at = (r, v) => { const k = r * Math.cos(a), h = v + 0.3 * r * s; return [(q.hub[0] / 2 + 0.824 * k - 0.566 * h) * u, (q.hub[1] / 2 - 0.566 * k - 0.824 * h) * u]; };
    c.globalAlpha = Math.min(1, paid * 1.5) * s * 0.75; c.strokeStyle = white('#fffbe6'); c.lineWidth = 4 * u; for (const [r, v0, v1] of [[33, 34, 64], [38, 0, 26]]) { c.beginPath(); c.moveTo(...at(r, v0)); c.lineTo(...at(r, v1)); c.stroke(); }
  }
  c.restore();
}
function coils(ring, t) {                        // 拋竿：線從線杯前緣一圈圈脫出來，越靠近第一個導環圈越小，很快就收直
  const w = g.rod.reel.rotor, P = (k, v) => grip(spot([w.hub[0] + 0.824 * k - 0.566 * v, w.hub[1] - 0.566 * k - 0.824 * v])), O = P(0, 176), X = P(74, 176), D = P(0, 246), big = 1 - ease(clamp((t - 0.25) / 0.2, 0, 1)), N = 340;
  c.fillStyle = white('#f4f9fc'); for (let i = 0; i <= N; i++) {
    const q = i / N, a = q * 3 * 6.2832 - t * 42, r = (1 - q) * (q < 0.04 ? 1 : big), x = Math.cos(a) * r, y = Math.sin(a) * r;
    c.globalAlpha = 0.6 + 0.3 * y; dot(lerp(O.x, ring.x, q) + (X.x - O.x) * x + (D.x - O.x) * y, lerp(O.y, ring.y, q) + (X.y - O.y) * x + (D.y - O.y) * y, 0.67);
  }
  c.globalAlpha = 1;
}

// 收線：搖把的桿子繞著軸心轉；手連同捏著的握丸是一張圖、前臂是另一張（剪自 Gemini 依透視畫的收線圖），握丸在桿子尾端自己會轉，所以不跟著桿子翻。
// 從搖把這一側看，收線是上緣往竿尖的方向走，所以在畫面上是逆時針。手捏著握丸走圓圈，手肘固定在畫面左下角外面不動，前臂繞著它轉，手腕跟著彎一半
function reelCrank() {
  const q = g.rod.reel, [hx, hy] = q.hub.map(v => v * U), R = q.arm * U, k = Math.cos(crank), s = -Math.sin(crank), shake = strain * Math.sin(T * 47) * 0.6;
  const ex = hx + (k * q.flat + s * q.tilt) * R + shake, ey = hy + s * R + shake * 0.5, u = R / 123;     // 桿子圖上從軸心到尾端是 128，多的一點插進握丸裡
  c.save(); c.translate(hx, hy); c.transform(q.flat, 0, q.tilt, 1, 0, 0); c.rotate(-crank); c.scale(u / 2, u * 0.72); c.drawImage(A[q.img], -43, -45); c.restore();
  const o = pose(), h = HS(), sn = Math.sin(o.a), cs = Math.cos(o.a), x = ex - PALM.x, y = ey - PALM.y, { hand: m, fore: f } = q, z = q.size;
  const kx = o.x + (x * cs - y * sn) * h, ky = o.y + (x * sn + y * cs) * h, S = V.hs, rest = pose(true);      // 握丸在畫面上的位置
  const bx = rest.x + (hx - PALM.x + q.elbow[0] * z) * S, by = rest.y + (hy - PALM.y + q.elbow[1] * z) * S;   // 手肘
  const px = (m.wrist[0] - m.pinch[0]) * z * h, py = (m.wrist[1] - m.pinch[1]) * z * h;
  let wx, wy, turn = 0, bend = 0;                  // 手腕的位置和前臂的方向互相影響，算幾次就穩了
  for (let i = 0; i < 4; i++) { bend = turn / 2; const a = Math.cos(bend), b = Math.sin(bend); wx = kx + px * a - py * b; wy = ky + px * b + py * a; turn = f.arm - Math.atan2(by - wy, wx - bx); }
  const long = Math.max(0.75, Math.min(1.6, Math.hypot(bx - wx, by - wy) / (f.len * z * h)));                  // 前臂朝向或遠離鏡頭，看起來就短一點或長一點
  c.restore(); c.save(); base(); c.translate(wx, wy); c.rotate(turn - f.arm); c.scale(long, 1); c.rotate(f.arm); c.scale(z * h, z * h); c.drawImage(A[f.img], -f.wrist[0], -f.wrist[1]);
  base(); c.translate(kx, ky); c.rotate(bend); c.scale(z * h, z * h); c.drawImage(A[m.img], -m.pinch[0], -m.pinch[1]);
}

function camera(dt) {
  let want = 245;
  if (g.state === 'charge') want = lerp(245, g.target.x, 0.35);
  else if (g.state === 'cast') want = lerp(245, g.from.x, 0.7);
  else if (g.bob && g.state !== 'fight') want = lerp(245, g.bob.x, 0.7);
  else if (g.state === 'fight') {   // 中央 40% 是死區，魚衝出去鏡頭才跟
    const mid = V.cx + V.w / 2, d = g.fish.x - mid, z = V.w * 0.2; want = mid + (Math.abs(d) > z ? d - Math.sign(d) * z : 0);
  }
  V.cx += (clamp(want - V.w / 2, 0, W - V.w) - V.cx) * (1 - Math.exp(-(g.state === 'cast' ? 4.5 : 2) * dt));
}

function halo(x, y, r, a, flat) {                // 一團柔和的光
  c.save(); c.globalCompositeOperation = 'lighter'; c.translate(x, y); c.scale(1, flat); const q = c.createRadialGradient(0, 0, 0, 0, 0, r); for (const [t, k] of [[0, 1], [0.25, 0.5], [0.6, 0.14], [1, 0]]) q.addColorStop(t, `rgba(150,255,120,${a * k})`);
  c.fillStyle = q; c.fillRect(-r, -r, r * 2, r * 2); c.restore();
}

function draw() {
  c.setTransform(K, 0, 0, K, 0, 0);
  const ox = -Math.round(V.cx), oy = V.oy;
  if (oy > 0) if (sky) c.drawImage(sky, 0, Math.max(0, CAP - oy), W, Math.min(CAP, oy), ox, 0, W, oy); else c.drawImage(A.lake, 0, 0, W, 1, ox, 0, W, oy);                                // 天空往上補
  c.translate(ox, oy);
  c.drawImage(A.lake, 0, 0);
  // 水面晃動：逐列左右移 1～2 像素
  if (!calm) for (let y = Math.ceil(FARLINE) + 11; y < Math.min(A.lake.height, V.h - oy); y += 2) {      // 波紋也照距離排：近的一道道寬而慢，遠的細而密
    const near = (y - FARLINE) / 140, d = Math.round(Math.sin(14 * Math.log(y - FARLINE) + T * 0.9) * lerp(0.6, 2, near)); if (d) c.drawImage(A.lake, 0, y, W, 2, d, y, W, 2);
  }
  for (const s of glints) { const a = Math.sin(T * 1.4 + s.p); if (a > 0.35) { c.fillStyle = pale((a - 0.35) * (now.sky ? 0.45 : 0.8)); c.fillRect(snap(s.x + Math.sin(T * 0.4 + s.p) * s.sway), snap(s.y), snap(s.w), s.h); } }
  if (now.orb) for (let i = 0; i < 46; i++) {     // 太陽或月亮在水面拖出一條光，越近越散
    const u = i / 46, y = rowOf(7 + 190 * (1 - u) ** 3), a = Math.min(0.95, (0.35 + 0.45 * Math.sin(T * 1.7 + i * 2.4)) * (1 - u) ** 0.6 * (now.orb.shine || 1)), w = lerp(5, 15, u) * (0.6 + 0.4 * Math.sin(i * 5.3)); if (a < 0.05) continue;
    c.fillStyle = `rgba(${now.orb.path},${a})`; c.fillRect(Math.round(now.orb.x + Math.sin(i * 7.7) * lerp(3, 17, u) + Math.sin(T * 0.6 + i) * 1.5 - w / 2), Math.round(y), Math.round(w), 1);
  }
  // 魚影：隨水波忽隱忽現，越遠越深越看不到
  for (const f of g.state === 'fight' ? [...g.school, g.fish] : g.school) {
    const L = f.kind.look, mine = f === g.fish, b = mine && actPose(), a = Math.min(0.85, murk(f, mine) * now.fish);
    if (b) { c.globalAlpha = a * (act.leap ? 0.7 : 1.1); if (act.leap) sprite(L.side.shade, f.x, f.y + 2, long(f) * 0.8, f.dir < 0, 0.6); else body(b, b.p.haze); continue; }
    if (a < 0.015) continue;
    const clear = mine && g.state === 'fight' ? Math.min(0.85, 0.62 * now.fish) * gaze.a * clamp((persp(f.y) - 0.7) / 0.4, 0, 1) : 0;      // 腳邊的水清，看得到魚身上的顏色
    const y = f.y + Math.sin(f.ph * 1.2) * 0.8;
    if (mine && resting()) {                     // 沒力了被拉過來：正面朝著我們
      const q = facing(f); ripple(q.img, f.x + Math.sin(T * 2.4) * 0.8, y, q.w, q.h, q.flip, a);
      if (L.front) { const w = long(f) * L.front.wide, h = w * L.front.pic.height / L.front.pic.width; ripple(L.front.pic, f.x + Math.sin(T * 2.4) * 0.8 + (0.5 - L.front.mouth[0]) * w, y + (0.5 - L.front.mouth[1]) * h, w, h, false, clear); }
      c.fillStyle = '#0d2c3a'; c.globalAlpha = a * 0.8; const n = Math.max(2, Math.round(q.h * 0.26)), droop = 0.35 + 0.35 * Math.sin(T * 5);      // 胸鰭慢慢划
      for (const d of [-1, 1]) for (let i = 0; i < n; i++) dot(f.x + d * (q.w * 0.42 + i), y + q.h * 0.1 + i * droop, 1, Math.max(0.7, (1 - Math.abs(i / n - 0.6)) * q.h * 0.13));
      continue;
    }
    const p = g.state === 'fight' && mine && L.leap && Math.sin(f.ph * 1.5) > 0.2 ? L.leap : L.side, w = long(f) * p.wide;   // 用力時身體會捲起來
    ripple(p.haze, f.x, y, w * Math.max(0.3, Math.abs(f.face)), w * p.pic.height / p.pic.width * (0.8 + Math.sin(f.ph * 3) * 0.06), f.face < 0, a);      // 轉身時身體變窄，轉過去再變長
    if (clear > 0.02) ripple(p.pic, f.x, y, w * Math.max(0.3, Math.abs(f.face)), w * p.pic.height / p.pic.width * (0.8 + Math.sin(f.ph * 3) * 0.06), f.face < 0, clear);
  }
  c.globalAlpha = 1;
  for (const r of rings) if (r.t > 0) oval(r.x, r.y, (3 + r.t * 22 * (r.r || 1)) * persp(r.y), pale(0.75 * (1 - r.t)));
  // 落點
  if (g.state === 'charge') {
    const r = Math.max(5, 15 * persp(g.target.y)); oval(g.target.x, g.target.y, r + Math.sin(T * 3), '#fff'); oval(g.target.x, g.target.y, r * 0.45, '#ffdf5e');
  }
  const e = lineEnd(), jump = actPose();
  if (jump) { const y = g.fish.y + 2; c.save(); c.beginPath(); c.rect(0, -400, W, 400 + y); c.clip(); body(jump, jump.p.pic); c.restore(); }   // 水面以下不畫
  const fw = A.splash.width / 3; c.imageSmoothingEnabled = true;
  for (const s of flashes) { const i = s.t < 0.07 ? 0 : s.t < 0.32 ? 1 : 2; c.globalAlpha = s.t > 0.5 ? 1 - (s.t - 0.5) / 0.3 : 1; c.drawImage(A.splash, i * fw, 0, fw, A.splash.height, Math.round(s.x - fw * s.k / 2), Math.round(s.y - A.splash.height * s.k * 0.94), Math.round(fw * s.k), Math.round(A.splash.height * s.k)); }
  c.globalAlpha = 1; c.imageSmoothingEnabled = false;
  for (const d of drops) { c.fillStyle = white(d.r > 1.4 ? '#f4fcff' : '#bfe3ef'); dot(d.x, d.y, d.r, d.r * (1 + Math.min(1.5, Math.abs(d.vy) / 90))); }
  // 浮標飛出去的殘影
  for (let i = 1; i < wake.length; i++) { const a = wake[i - 1], b = wake[i], n = Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) * 2) + 1; c.fillStyle = pale(0.55 * i / wake.length); for (let j = 0; j < n; j++) dot(lerp(a.x, b.x, j / n), lerp(a.y, b.y, j / n), b.k * 5 * i / wake.length); }
  // 浮標：水面以下裁掉
  const bob = (x, y, k, cut) => { c.imageSmoothingEnabled = k < 0.7; const h = A.bob.height * k, top = y - h * 0.62, show = cut ? clamp(1 - (top + h - cut) / h, 0, 1) : 1; if (show > 0) c.drawImage(A.bob, 0, 0, A.bob.width, A.bob.height * show, snap(x - 5.5 * k), snap(top), snap(A.bob.width * k), snap(h * show)); c.imageSmoothingEnabled = false; };
  // 餌：綁線的位置在 (x, y)，r 是轉幾弧度
  const bait = (x, y, k, r, flip = 1, cut) => {
    const b = g.rod.bait, lit = b.glow && now.lure, p = lit ? RAW[b.img] : A[b.img], w = b.w * k, h = w * p.height / p.width;
    if (lit) halo(x, y + 3 * k, lerp(9, 30, k) * (0.94 + 0.06 * Math.sin(T * 2.1)), lit * 0.75, 1);
    c.save(); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
    if (cut !== undefined) { c.beginPath(); c.rect(0, -400, W, 400 + cut); c.clip(); } c.translate(x, y); c.scale(flip, 1); c.rotate(r); c.drawImage(p, -w * b.eye[0], -h * b.eye[1], w, h); c.restore();
  };
  if (g.rod.bait.glow && now.lure && g.bob && g.state !== 'fight' && g.state !== 'lift') { const k = size(g.bob.y); halo(g.bob.x, g.bob.y + 7 * k, Math.max(8, 46 * k) * (0.94 + 0.06 * Math.sin(T * 2.1)), now.lure * 0.8, 0.45); }      // 餌在水裡，光從水面透出來
  const away = Math.atan2(e.y - tip.y, e.x - tip.x), air = k => g.rod.bait.float ? bait(e.x - 0.5 * k, e.y + 11 * k, k, clamp((away - Math.PI / 2) * 0.6, -0.9, 0.9)) : bait(e.x, e.y, k, away);      // 在空中：浮標下面掛著餌，或餌自己吊在線上
  if (e.fly !== undefined) air(lerp(1, size(g.from.y), e.fly)); else if (e.lift !== undefined) air(lerp(1, 0.75, e.lift)); else if (e.hang) air(0.75);
  else if (g.bob && g.state !== 'fight' && !g.rod.bait.float) {
    const b = g.bob, k = size(b.y); if (Math.abs(P.footX - b.x) > 6) nose = Math.sign(P.footX - b.x);
    bait(e.x, e.y + Math.sin(T * 2.2) * 0.6 * k, k, 0.06 * Math.sin(T * 1.7), -nose, b.y + 2.2 * k);
    if (b.dip < 0.9) { c.fillStyle = pale(0.7); c.fillRect(snap(b.x - 9 * k), snap(b.y + 2.2 * k), snap(18 * k), 0.67); }
  }
  if (!g.rod.bait.float) ; else if (e.fly !== undefined) bob(e.x, e.y + 7, lerp(1, size(g.from.y), e.fly));
  else if (e.lift !== undefined) bob(e.x, e.y + 7, lerp(1, 0.75, e.lift));
  else if (e.hang) bob(e.x, e.y + 7, 0.75);
  else if (g.bob && g.state !== 'fight') {
    const b = g.bob, k = size(b.y), y = b.y + Math.sin(T * 2.2) * 0.8 * k + (b.dip * 13 + plunge()) * k; bob(b.x, y, k, b.y + 3 * k);
    if (b.dip < 0.9) { c.fillStyle = pale(0.7); c.fillRect(Math.round(b.x - 6 * k), Math.round(b.y + 3 * k), Math.round(12 * k), 1); }
  }
  if (e.land !== undefined) {          // 嘴巴掛在線上、頭朝上，水面以下還看不到
    const f = g.caught, L = f.kind.look, still = Math.exp(-g.t * 0.9), [name, face] = L.leap ? wriggle(f) : ['side', 1], p = L[name];
    const [mx, my] = p.mouth, w = long(f) * 1.15 * p.wide, h = w * p.pic.height / p.pic.width;
    let turn = L.leap ? 1 : Math.cos(Math.sin(g.t * 2.6) * 3 * still); if (Math.abs(turn) < 0.3) turn = turn < 0 ? -0.3 : 0.3;   // 沒有其他姿勢的魚：在線上轉身
    for (const wet of [true, false]) {        // 水面下的半截淡淡的，水面上的才清楚
    c.save(); c.beginPath(); c.rect(0, wet ? f.y + 4 : -400, W, wet ? 200 : 404 + f.y); c.clip(); if (wet) c.globalAlpha = 0.5; c.imageSmoothingEnabled = true;
    c.translate(Math.round(e.x), Math.round(e.y)); c.scale(face, 1); c.rotate(p.hang - e.a + Math.sin(g.t * 11) * (0.03 + 0.22 * still)); c.scale(1, turn); c.drawImage(p.pic, -w * mx, -h * my, w, h); c.restore(); }
  }
  // 棧道畫在水、魚和水花的前面：魚可以游到棧道底下，再從邊緣後面被拉上來
  const low = H + deck;
  if (oy + low + A.dock.height < V.h) c.drawImage(A.dock, 0, A.dock.height - 1, W, 1, 0, low, W, V.h - oy - low);
  if (oy + low < V.h) c.drawImage(A.dock, 0, low);
  c.drawImage(A.front, 0, low - A.front.height);
  // 螢火蟲：只在棧道附近偶爾飛過一兩隻，一明一暗；遠處的看不到。每隻隔一陣子才來，每次從不同的地方飛
  if (season.fly && (now.id === 'dusk' || now.id === 'night')) for (let i = 0; i < season.fly; i++) {
    const every = 30 + i * 11, n = Math.floor(T / every + i * 0.45), t = (T / every + i * 0.45 - n) * every, stay = 9; if (t > stay) continue;
    const h = (n * 0.618034 + i * 0.37) % 1, k = (n * 0.754878 + i * 0.21) % 1, go = h < 0.5 ? 1 : -1, blink = clamp(Math.sin(t * 2.5 - 0.6) * 1.5, 0, 1), a = blink * Math.min(1, t, stay - t) * (now.id === 'night' ? 1 : 0.7); if (a < 0.03) continue;
    const x = 245 + (h - 0.5) * V.w * 0.64 + go * t * 3.2 + Math.sin(t * 1.1 + i) * 6, y = 200 + k * 46 + deck * 0.6 - t * 1.6 + Math.sin(t * 1.7 + i * 2) * 5;
    halo(x, y, 15, a * 0.5, 1); c.fillStyle = `rgba(226,255,140,${a})`; dot(x, y, 2); c.fillStyle = `rgba(255,255,225,${a})`; dot(x, y, 1);
  }
  // 竿身：3D 節點投影下來，越遠越細
  const N = ROD.n, flatRod = rod.map(p => { const q = see(p); return { x: back(q.x), y: q.y, z: p.z }; }), fat = HS() / 0.9; tip.x = flatRod[N].x; tip.y = flatRod[N].y;
  const at = t => { const i = Math.min(N - 1, Math.floor(t * N)), f = t * N - i, a = flatRod[i], b = flatRod[i + 1]; return { x: lerp(a.x, b.x, f), y: lerp(a.y, b.y, f), z: lerp(a.z, b.z, f) }; };
  const along = fn => { for (let i = 0; i < N; i++) { const a = flatRod[i], b = flatRod[i + 1], n = Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) * 2.6) + 1; for (let j = 0; j < n; j++) fn(lerp(a.x, b.x, j / n), lerp(a.y, b.y, j / n), (i + j / n) / N); } };
  const thick = t => Math.max(0.75, 6.5 * ROD.butt / 0.02 * fat * lerp(1, ROD.tip / ROD.butt, t) * (BASE / at(t).z) ** 0.8);      // 竿子本身漸細 × 越遠越小
  const nx = t => { const a = at(Math.min(t, 0.96)), b = at(Math.min(1, t + 0.03)), d = Math.hypot(b.x - a.x, b.y - a.y) || 1; return { x: (b.y - a.y) / d * hd, y: -(b.x - a.x) / d * hd }; };
  const RINGS = g.rod.ring ? [0.22, 0.44, 0.63, 0.8, 0.93, 0.995] : [], over = g.rod.ring > 0;
  const eye = t => {                             // 導環掛在竿子的下方內側，越靠竿尖越朝線的方向；正對我們是圓的，斜著看就壓扁
    const P3 = rod[Math.round(t * N)], n0 = over ? mix({ x: 0.45 * (1 - t), y: 0.9 * (1 - t), z: 0 }, aim, -t) : mix({ x: -0.8 * (1 - t), y: -0.6 * (1 - t), z: 0 }, aim, t), n = unit(mix(n0, P3.t, -dot3(n0, P3.t))), r = Math.max(0.6, 3.2 * fat * lerp(1, 0.45, t) * (BASE / P3.z) ** 0.8), off = (thick(t) / 2 + r + 0.3) * P3.z / ROD.focal;
    const q = see(mix(P3, n, off)), f = see(mix(P3, P3.t, 0.02)), o = see(P3), view = unit(P3);
    return { x: back(q.x), y: q.y, r, t, turn: Math.atan2(f.y - o.y, (f.x - o.x) * hd), thin: clamp(Math.abs(dot3(view, P3.t)), 0.35, 1) };
  };
  c.fillStyle = pale(0.85); let last = g.rod.reel && grip(spot(outlet(g.rod.reel))); const out = last;
  const loose = g.rod.reel?.rotor && g.state === 'cast' ? g.t - g.swing : -1, coil = loose >= 0 && loose < 0.45;
  for (const t of RINGS) { const r = eye(t); if (!coil || last !== out) curve(last, { x: (last.x + r.x) / 2, y: (last.y + r.y) / 2 }, r, (x, y) => dot(x, y, 0.67)); last = r; }
  // 釣線：等的時候會垂，魚上鉤後拉成一直線；越遠越細越淡，遠處幾乎看不見
  const hooked = g.state === 'fight' || g.state === 'land' || g.state === 'bite';
  const ten = g.state === 'fight' ? g.fight.tension : g.state === 'cast' ? 0.6 : g.bob ? 0.1 + Math.min(0.6, g.bob.v * 0.05) : 0.1;
  if (g.state !== 'fail') {
    const thin = e.hang || e.land !== undefined || e.lift !== undefined ? 1 : e.fly !== undefined ? lerp(1, size(g.from.y), e.fly) : size(g.fish && g.state === 'fight' ? g.fish.y : g.bob.y);
    c.fillStyle = ten > 0.8 && g.state === 'fight' ? '#ffb3a0' : white('#f4f9fc');
    const wet = g.state === 'fight' && sink > 0.05, q = wet ? 1 - 0.13 * sink : 1, bend = wet ? below(g.fish.y, 0.11) : 0;      // 線在入水點微微折一下，水裡那段比較淡
    const ink = t => { const k = lerp(1, thin, t); c.globalAlpha = clamp((k - 0.2) * 1.3, 0.05, 0.9) * (t > q ? 0.55 : 1); return k > 0.6 ? 0.67 : 0.34; };
    const under = (x, y) => (g.state === 'fight' || e.land !== undefined) && y - deck > EDGE - 1 && Math.abs(x - 239) < y - deck - 119;      // 伸到棧道底下的那段看不到
    const dip = { x: lerp(tip.x, e.x, q), y: lerp(tip.y, e.y, q) + bend };
    curve(tip, { x: (tip.x + dip.x) / 2, y: (tip.y + dip.y) / 2 + (hooked || e.hang ? 0 : (1 - ten) * 26) }, dip, (x, y, t) => { const r = ink(t * q); if (!under(x, y)) dot(x, y, r); });
    if (wet) curve(dip, { x: (dip.x + e.x) / 2, y: (dip.y + e.y) / 2 }, e, (x, y, t) => { const r = ink(q + t * (1 - q) + 1e-6); if (!under(x, y)) dot(x, y, r); });
    c.globalAlpha = 1;
  }
  // 竿子畫在線的前面，線才不會蓋住竿子
  const [paint, shine, edge, end] = g.rod.paint.map(wood);
  along((x, y, t) => { c.fillStyle = edge; dot(x, y, thick(t) + clamp(thick(t) * 0.25, 0.34, 1.1)); });
  along((x, y, t) => { c.fillStyle = t > 0.985 ? end : paint; dot(x, y, thick(t)); });
  along((x, y, t) => { const n = nx(t), w = thick(t); c.fillStyle = shine; dot(x + n.x * w * 0.2, y + n.y * w * 0.2, Math.max(0.34, w * 0.22)); });
  for (const t of g.rod.nodes || []) for (const [i, col] of [[-0.0035, wood('#d4ad63')], [0, wood('#6f4e22')], [0.0025, edge]]) { const p = at(t + i), n = nx(t), w = thick(t) / 2 + lerp(0.7, 0.1, t); c.fillStyle = col; for (let j = -1; j <= 1; j += 0.1) dot(p.x + n.x * w * j, p.y + n.y * w * j, lerp(0.9, 0.5, t)); }      // 竹節
  const NECK = g.rod.reel ? 0.05 : 0, neck = t => lerp(9.6 * HS(), thick(t) + 1, (t / NECK) ** 2);                   // 接頭：竿子插進握把的黑色套管，跟竿子同一個方向
  along((x, y, t) => { if (t < NECK) { c.fillStyle = wood('#11191a'); dot(x, y, neck(t) + 1); } });
  along((x, y, t) => { if (t < NECK) { const n = nx(t), w = neck(t); c.fillStyle = wood('#2a3234'); dot(x, y, w - 0.6); c.fillStyle = wood('#6c7677'); dot(x + n.x * w * 0.2, y + n.y * w * 0.2, w * 0.2); } });
  for (const t of RINGS.slice(0, 5)) for (let i = -2; i <= 2; i++) { const p = at(t + i * 0.006); c.fillStyle = wood(Math.abs(i) === 2 ? over ? '#8a949c' : '#a98a4a' : '#161b1b'); dot(p.x, p.y, thick(t) + lerp(0.8, 0.3, t)); }
  for (const t of RINGS) { const r = eye(t); for (const [col, w] of [['#13211d', lerp(1.3, 0.5, t) * fat], [over ? '#c3ccd2' : '#8e9a9a', lerp(0.5, 0.34, t)]]) { c.fillStyle = wood(col); const k = Math.cos(r.turn), s = Math.sin(r.turn); for (let i = 0; i < 20; i++) { const u = Math.cos(i / 20 * 6.2832) * r.r * r.thin, v = Math.sin(i / 20 * 6.2832) * r.r; dot(r.x + u * k - v * s, r.y + u * s + v * k, w); } } }
  // 手和捲線器畫在最前面；收線時另一隻手帶著搖把轉
  const o = pose(), w = g.rod.reel?.rotor, hold = () => { c.save(); base();
  c.translate(o.x, o.y); c.rotate(o.a); c.scale(HS(), HS()); c.translate(-PALM.x, -PALM.y); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.lineCap = c.lineJoin = 'round'; };
  hold(); stretch(); if (w) rotor(w, false); c.drawImage(A[g.rod.hold.img], 0, 0, 170, 170); if (w) { spool(w); rotor(w, true); } c.restore();
  if (coil) coils(eye(RINGS[0]), loose);
  else if (w && Math.sin(spin(w)) > 0) { const r = eye(RINGS[0]); c.fillStyle = pale(0.85); curve(out, { x: (out.x + r.x) / 2, y: (out.y + r.y) / 2 }, r, (x, y, t) => { if (t < 0.45) dot(x, y, 0.67); }); }      // 滾輪在前面時，線從線杯前面經過
  if (g.rod.reel) { hold(); reelCrank(); c.restore(); }
  if (season.drift && oy + H > 0) {             // 花瓣、落葉、雪
    const [n, , , cols, big] = season.drift; for (const p of petals.slice(0, n)) { c.fillStyle = wood(cols[p.p % cols.length]); const x = Math.round(p.x), y = Math.round(p.y), f = Math.sin(T * 3 + p.p) > 0; if (big === 1) c.fillRect(x, y, p.p % 3 ? 1 : 2, p.p % 3 ? 1 : 2); else c.fillRect(x, y, f ? big : big - 1, f ? big - 2 : big - 1); }
  }
  // 咬鉤驚嘆號
  if (g.state === 'bite') { const x = Math.round(g.bob.x), y = Math.round(g.bob.y - 27 - 8 * size(g.bob.y)); c.fillStyle = '#2a1712'; c.fillRect(x - 4, y - 2, 8, 24); c.fillStyle = g.t < P.perfect ? '#ffe14d' : '#fff'; c.fillRect(x - 2, y, 4, 13); c.fillRect(x - 2, y + 16, 4, 4); }
}

// 主迴圈 ---------------------------------------------------
function step(dt) {
  T += dt; melt = Math.max(0, melt - dt / 1.6);                 // 換時段時舊畫面 1.6 秒淡掉
  if (keys.ArrowLeft) g.aim(-130 * dt); if (keys.ArrowRight) g.aim(130 * dt);
  g.step(dt); for (const e of g.events.splice(0)) handle(e);
  if (act && ((act.t += dt) > (act.leap ? LEAP : THRASH) || g.state !== 'fight')) {
    if (g.state === 'fight') { burst(g.fish.x, g.fish.y, act.leap ? 1 : 0.5); spray(g.fish.x, g.fish.y, act.leap ? 22 : 8, 1.1); sfx.plop(); } act = null;
  }
  look(dt); moveRod(dt); if (g.state === 'cast' && !rel && g.t >= g.swing) { const e = trail(); rel = { x: e.x, y: e.y }; }
  camera(dt);
  for (const r of rings) r.t += dt * 0.55; rings = rings.filter(r => r.t < 1);
  sunk += dt; if (!leapt && g.state === 'land' && g.t >= loadTime(g.caught)) { leapt = true; sfx.land(); const w = heavy(g.caught); burst(g.caught.x, g.caught.y, 1.25 + w * 0.3); spray(g.caught.x, g.caught.y, 34 + w * 20, 1.35); }
  if (g.state === 'land') {
    const f = g.caught, w = heavy(f), t = g.t - loadTime(f), h = lineEnd(), wet = t < lerp(0.1, 1.5, w);
    if (w > 0.3 && wet && (thrash -= dt) < 0) { thrash = 0.38; sfx.run(); burst(f.x + (Math.random() - 0.5) * 24, f.y, 0.55 + w * 0.4); spray(f.x, f.y, 12 + w * 10, 1.15); }      // 大魚在水面翻騰
    if (t > 0.15 && t < 2.4 + w * 2 && Math.random() < 0.35) { const x = h.x + (Math.random() - 0.5) * long(f) * 0.35; drops.push({ x, y: h.y + long(f) * (0.4 + Math.random() * 0.6), y0: f.y + 2, vx: (Math.random() - 0.5) * 50, vy: 0, r: 1 }); }   // 身上的水滴下來
  }
  const e = lineEnd(); if (e.fly !== undefined && e.fly < 1) { wake.push({ x: e.x, y: e.y + 4, k: lerp(1, size(g.from.y), e.fly) }); if (wake.length > 7) wake.shift(); } else if (wake.length) wake.shift();
  for (const d of drops) { d.vy += 420 * dt; d.x += d.vx * dt; d.y += d.vy * dt; } drops = drops.filter(d => d.y < d.y0);
  for (const s of flashes) s.t += dt; flashes = flashes.filter(s => s.t < 0.8);
  if (!calm && season.drift) { const [, fall, sway] = season.drift; for (const p of petals) { p.x -= (p.s + Math.sin(T + p.p) * sway) * dt; p.y += p.s * 0.7 * fall * dt; if (p.x < -5 || p.y > H + 40) { p.x = (p.x + 300 + p.p * 31) % W + 30; p.y = -V.oy - 10; } } }
  if (g.state === 'fight') {
    const k = g.fight, run = k.run && k.st > 0; tick -= dt;
    if (tick <= 0) { if (k.tension > 0.82) { sfx.strain(); tick = 0.5; } else if (run && !g.held && g.rod.reel) { sfx.drag(); tick = 0.11; } }
  }
}
let shown = '', since = -9, fading = 0;
function hud() {
  // 提示慢慢淡出再換，每句至少停 2.5 秒；提竿和線太緊、太鬆的提醒不能等
  const s = say(), now = performance.now() / 1000, el = $('say');
  if (fading) { if (now > fading) { fading = 0; shown = s; since = now; el.textContent = s; el.style.opacity = s ? 1 : 0; } }
  else if (s !== shown && (g.state === 'bite' || g.state === 'fail' || /^線/.test(s) || now - since > 2.5)) { el.style.opacity = 0; fading = now + (shown && g.state !== 'bite' ? 0.5 : 0.05); }
  el.classList.toggle('off', g.state === 'cast');   // 浮標在飛的時候別擋住
  const k = g.fight, on = g.state === 'fight';
  $('tools').classList.toggle('away', g.state === 'fight' || g.state === 'land');      // 拉魚時收起來，不蓋到張力和體力
  $('tools').classList.toggle('dim', g.state === 'charge' || g.state === 'cast');      // 竿子舉高時別擋住竿尖
  $('rod').disabled = g.state !== 'idle';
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
  draw(); if (melt > 0) { c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = melt * melt * (3 - 2 * melt); c.drawImage(old, 0, 0, cv.width, cv.height); c.globalAlpha = 1; }
  hud(); requestAnimationFrame(frame);
}
let kept = null; try { kept = localStorage.getItem('biwako.rod'); } catch {}
setTime(TIMES.find(t => t.id === keep('time')) || now); $('time').textContent = now.name; label();
side(); swapRod(RODS.find(r => r.id === kept) || RODS[0]);
requestAnimationFrame(frame);
globalThis.biwako = { g, step, V, tip, load, sink: () => sink, aim: () => aim, rod: () => rod, gaze, crank: () => crank };
