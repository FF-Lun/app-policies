// 全部用 Web Audio 合成，沒有音檔。水聲的做法：柔的濾波噪音當水花，加上很多小氣泡（頻率往上滑的短正弦音）
let ac = null, dry = null, wet = null, noise = null, timer = 0, next = {};
export const sound = { on: true };
try { sound.on = localStorage.getItem('biwako.sound') !== '0'; } catch {}
const R = (a, b) => a + Math.random() * (b - a);

export function build(ctx) {
  ac = ctx;
  const out = ac.createDynamicsCompressor(); out.threshold.value = -14; out.ratio.value = 4; const vol = ac.createGain(); vol.gain.value = 2.4; out.connect(vol).connect(ac.destination);
  dry = ac.createGain(); dry.gain.value = 0.8; dry.connect(out);
  const n = ac.sampleRate;
  noise = ac.createBuffer(1, n * 4, n); let d = noise.getChannelData(0), b = 0;   // 偏低頻的噪音，比白噪音接近風和水
  for (let i = 0; i < d.length; i++) { b = b * 0.97 + (Math.random() * 2 - 1) * 0.12; d[i] = b * 1.6 + (Math.random() * 2 - 1) * 0.08; }
  const fade = n / 10; for (let i = 0; i < fade; i++) { const k = i / fade; d[i] = d[i] * k + d[d.length - fade + i] * (1 - k); }
  const ir = ac.createBuffer(2, n * 2, n);       // 湖面空曠的回音
  for (let c = 0; c < 2; c++) { d = ir.getChannelData(c); let l = 0; for (let i = 0; i < d.length; i++) { l = l * 0.6 + (Math.random() * 2 - 1) * 0.4; d[i] = l * Math.exp(-i / n * 2.6); } }
  const rv = ac.createConvolver(); rv.buffer = ir; wet = ac.createGain(); wet.gain.value = 0.55; wet.connect(rv); rv.connect(out);
  bed(); next = { lap: ac.currentTime + 0.5, drip: ac.currentTime + 2, bird: ac.currentTime + 4 };
}
export function unlock() {
  if (!sound.on) return;
  if (!ac) { const C = globalThis.AudioContext || globalThis.webkitAudioContext; if (!C) return; build(new C()); timer = setInterval(() => ac.state === 'running' && nature(ac.currentTime + 1.5), 500); }
  if (ac.state !== 'running') ac.resume().catch(() => {});
}
export function toggle() {
  sound.on = !sound.on; try { localStorage.setItem('biwako.sound', sound.on ? '1' : '0'); } catch {}
  if (sound.on) unlock(); else if (ac) ac.suspend();
}
document.addEventListener('visibilitychange', () => { if (ac && sound.on) document.hidden ? ac.suspend() : ac.resume().catch(() => {}); });

const ready = () => ac && sound.on;
function env(vol, t, rise, len) {
  const g = ac.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + rise); g.gain.exponentialRampToValueAtTime(0.0001, t + rise + len); return g;
}
function water(t, { vol, from, to, rise = 0.02, len, far = 0.3, thin = 0 }) {   // 一段水的沙沙聲；thin 是去掉多少赫茲以下的低音
  const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = env(vol, t, rise, len), w = ac.createGain();
  s.buffer = noise; s.loop = true; f.type = 'lowpass'; f.Q.value = 0.4;
  f.frequency.setValueAtTime(from, t); f.frequency.exponentialRampToValueAtTime(to, t + rise + len); w.gain.value = far;
  let src = s; if (thin) { src = ac.createBiquadFilter(); src.type = 'highpass'; src.frequency.value = thin; src.Q.value = 0.5; s.connect(src); }
  src.connect(f).connect(g); g.connect(dry); g.connect(w).connect(wet); s.start(t, R(0, 3)); s.stop(t + rise + len + 0.05);
}
function bubble(t, f, vol, len = 0.07, far = 0.5) {
  const o = ac.createOscillator(), g = env(vol, t, 0.004, len), w = ac.createGain(); w.gain.value = far;
  o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * R(1.5, 2.2), t + len);
  o.connect(g); g.connect(dry); g.connect(w).connect(wet); o.start(t); o.stop(t + len + 0.05);
}
const bubbles = (t, n, span, lo, hi, vol) => { for (let i = 0; i < n; i++) bubble(t + span * Math.random() ** 1.6, lo * (hi / lo) ** Math.random(), vol * R(0.3, 1), R(0.03, 0.09)); };
function note(t, f, vol, len, far = 0.8) {     // 像木琴的柔和撥音
  for (const [k, v, l] of [[1, 1, 1], [2, 0.25, 0.5], [3.9, 0.12, 0.2]]) {
    const o = ac.createOscillator(), g = env(vol * v, t, 0.006, len * l), w = ac.createGain(); w.gain.value = far; o.frequency.value = f * k;
    o.connect(g); g.connect(dry); g.connect(w).connect(wet); o.start(t); o.stop(t + len * l + 0.1);
  }
}
function click(t, f, vol) {
  const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = env(vol, t, 0.001, 0.018);
  s.buffer = noise; b.type = 'bandpass'; b.frequency.value = f; b.Q.value = 3; s.connect(b).connect(g).connect(dry); s.start(t, R(0, 3)); s.stop(t + 0.05);
}

// 野外的底：風和遠處的水，音量慢慢起伏 -------------------------
function bed() {
  for (const [type, f, vol, rate, depth] of [['lowpass', 260, 0.04, 0.07, 0.022], ['bandpass', 620, 0.02, 0.13, 0.011]]) {
    const s = ac.createBufferSource(), q = ac.createBiquadFilter(), g = ac.createGain(), o = ac.createOscillator(), m = ac.createGain();
    s.buffer = noise; s.loop = true; q.type = type; q.frequency.value = f; q.Q.value = 0.5; g.gain.value = vol; o.frequency.value = rate; m.gain.value = depth;
    o.connect(m).connect(g.gain); s.connect(q).connect(g).connect(dry); s.start(0, R(0, 2)); o.start();
  }
}
function whistle(t, pts, vol) {                 // 鳥叫：一條會滑動的哨音，只走回音聽起來比較遠
  const o = ac.createOscillator(), g = ac.createGain(), near = ac.createGain(), end = t + pts[pts.length - 1][0]; near.gain.value = 0.3;
  g.gain.setValueAtTime(0.0001, t);
  pts.forEach(([at, f, v], i) => { i ? o.frequency.exponentialRampToValueAtTime(f, t + at) : o.frequency.setValueAtTime(f, t); g.gain.linearRampToValueAtTime(Math.max(0.0001, v * vol), t + at + (i ? 0 : 0.01)); });
  o.connect(g); g.connect(wet); g.connect(near).connect(dry); o.start(t); o.stop(end + 0.05);
}
const birds = [
  t => whistle(t, [[0, 1500, 0], [0.35, 1510, 0.5], [0.95, 1520, 1], [1.02, 1520, 0], [1.1, 2300, 0], [1.16, 3300, 1], [1.24, 2500, 0.3], [1.34, 3000, 0.9], [1.5, 1900, 0.8], [1.62, 1750, 0]], 0.07),   // 黃鶯
  t => { for (let i = 0, n = 3 + Math.floor(R(0, 3)); i < n; i++) whistle(t + i * R(0.2, 0.26), [[0, 3900, 0], [0.03, 4700, 1], [0.1, 3500, 0]], 0.035); },   // 小鳥短叫
];
export function nature(until) {
  while (next.lap < until) {                     // 湖水輕拍棧道
    const t = next.lap; water(t, { vol: R(0.05, 0.1), from: R(500, 800), to: 220, rise: R(0.35, 0.7), len: R(0.9, 1.6), far: 0.2 });
    if (Math.random() < 0.7) bubbles(t + 0.4, 1 + Math.floor(R(0, 4)), 0.9, 260, 700, 0.035); next.lap += R(1.8, 4.2);
  }
  while (next.drip < until) { bubble(next.drip, R(500, 1100), R(0.01, 0.03), 0.06, 1); next.drip += R(3, 9); }
  while (next.bird < until) { birds[Math.random() < 0.45 ? 0 : 1](next.bird); next.bird += R(8, 20); }
}

const at = fn => (...x) => { if (ready()) fn(ac.currentTime + 0.01, ...x); };
// 低音要小（190、330 Hz 的氣泡和 thin），大了會像打鼓、像大石頭落水
const splash = (t, k) => { water(t, { vol: 0.5 * k, from: 2600, to: 420, rise: 0.015, len: 0.35 + 0.35 * k, thin: 480 }); water(t + 0.12, { vol: 0.2 * k, from: 1300, to: 300, rise: 0.15, len: 0.9 }); bubble(t + 0.03, 190, 0.07 * k, 0.14); bubbles(t + 0.04, Math.round(8 + 16 * k), 0.35 + 0.5 * k, 320, 1500, 0.09 * k); };
export const sfx = {
  cast: at((t, fly, swing) => { t += swing - 0.14; water(t, { vol: 0.34, from: 900, to: 5200, rise: 0.13, len: 0.12, far: 0.15 }); water(t + 0.2, { vol: 0.1, from: 6500, to: 1800, rise: 0.03, len: fly * 0.75, far: 0.1 }); }),   // 竿子劃破空氣，接著線嘶嘶放出去
  plop: at(t => { water(t, { vol: 0.42, from: 2400, to: 350, rise: 0.006, len: 0.32, thin: 480 }); bubble(t + 0.01, 330, 0.08, 0.11); bubbles(t + 0.08, 6, 0.35, 450, 1300, 0.06); }),
  wake: at(t => water(t, { vol: 0.07, from: 800, to: 350, rise: 0.25, len: 0.5, far: 0.2 })),   // 浮標劃過水面
  lift: at(t => { water(t, { vol: 0.1, from: 1100, to: 400, len: 0.3 }); for (let i = 0; i < 5; i++) bubble(t + 0.35 + i * R(0.18, 0.3), R(600, 1100), 0.07 * (1 - i / 7), 0.05); }),   // 離水後滴幾滴
  nibble: at(t => bubble(t, R(480, 620), 0.22, 0.07)),
  bite: at(t => { bubble(t, 240, 0.34, 0.16); bubbles(t + 0.1, 5, 0.4, 300, 800, 0.08); note(t + 0.12, 1568, 0.05, 1.2); note(t + 0.34, 1568, 0.035, 1.2); }),   // 咕咚一聲，加遠遠的竿鈴
  hook: at(t => splash(t, 0.45)),
  run: at(t => splash(t, 0.5)),
  reel: at(t => click(t, R(1900, 2300), 0.3)),
  drag: at(t => click(t, R(1100, 1300), 0.25)),
  strain: at(t => { for (const f of [146, 149]) { const o = ac.createOscillator(), g = env(0.045, t, 0.15, 0.4); o.type = 'triangle'; o.frequency.value = f * R(0.99, 1.03); o.connect(g).connect(dry); o.start(t); o.stop(t + 0.7); } }),
  land: at(t => { splash(t, 1.1); for (let i = 0; i < 9; i++) bubble(t + 0.9 + i * R(0.16, 0.26), R(600, 1200), 0.05 * (1 - i / 11), 0.05); }),
  card: at(t => [392, 440, 587, 784].forEach((f, i) => note(t + i * 0.24, f, 0.13, 1.4))),
  snap: at(t => { click(t, 2600, 0.5); note(t, 196, 0.16, 0.5, 0.4); splash(t + 0.15, 0.3); }),
  miss: at(t => { bubbles(t, 5, 0.5, 250, 600, 0.09); note(t + 0.3, 294, 0.09, 1.2); note(t + 0.62, 262, 0.08, 1.4); }),
};
