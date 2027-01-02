// 蟲、鳥、蛙和晚鐘，全部用 Web Audio 合成。每一聲都落在左右某個位置、隔著湖面，所以大多走回音
const R = (a, b) => a + Math.random() * (b - a), TAU = Math.PI * 2;
// k：{ ac, noise, dry, wet }，dry、wet 是這個場景自己的音軌，換季時整條淡掉
function place(k, t, vol, far, pan = R(-0.8, 0.8)) {     // far 0 就在旁邊，1 在湖對岸
  const g = k.ac.createGain(), a = k.ac.createGain(), b = k.ac.createGain(); g.gain.value = vol; a.gain.value = 1 - far * 0.85; b.gain.value = 0.25 + far * 0.75; let o = g;
  if (k.ac.createStereoPanner) { o = k.ac.createStereoPanner(); o.pan.value = pan; g.connect(o); } o.connect(a).connect(k.dry); o.connect(b).connect(k.wet); return g;
}
function osc(k, t, end, f, type = 'sine') { const o = k.ac.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); o.start(t); o.stop(end); return o; }
const amp = k => { const g = k.ac.createGain(); g.gain.value = 0; return g; };
function pulse(p, t, len, v, soft = 0.25) { p.setValueAtTime(0, t); p.linearRampToValueAtTime(v, t + len * soft); p.linearRampToValueAtTime(v * 0.7, t + len * (1 - soft)); p.linearRampToValueAtTime(0, t + len); }
function band(k, f, q) { const b = k.ac.createBiquadFilter(); b.type = 'bandpass'; b.frequency.value = f; b.Q.value = q; return b; }
function shake(k, t, end, rate, depth, out) {       // 一秒抖 rate 次：蟲聲的沙沙感
  const g = k.ac.createGain(), m = k.ac.createGain(), o = osc(k, t, end, rate); g.gain.value = 1 - depth / 2; m.gain.value = depth / 2; o.connect(m).connect(g.gain); g.connect(out); return g;
}
function song(k, out, t, pts) {                    // 會滑動的哨音：[第幾秒, 頻率, 大小]
  const g = amp(k), end = t + pts[pts.length - 1][0], o = osc(k, t, end + 0.05, pts[0][1]); g.gain.setValueAtTime(0, t);
  for (const [at, f, v] of pts.slice(1)) { o.frequency.exponentialRampToValueAtTime(f, t + at); g.gain.linearRampToValueAtTime(v, t + at); } o.connect(g).connect(out);
}

export const voices = {
  warbler(k, t, v) {                                // 黃鶯：呵——呵給喬
    const u = R(0.94, 1.07), out = place(k, t, 0.07 * v, 0.9 - v * 0.25);
    song(k, out, t, [[0, 1500, 0], [0.35, 1510, 0.5], [0.95, 1520, 1], [1.02, 1520, 0], [1.1, 2300, 0], [1.16, 3300, 1], [1.24, 2500, 0.3], [1.34, 3000, 0.9], [1.5, 1900, 0.8], [1.62, 1750, 0]].map(([a, f, x]) => [a, f * u, x]));
  },
  chirp(k, t, v) { const out = place(k, t, 0.035 * v, 0.6), u = R(0.9, 1.15); for (let i = 0, n = 3 + Math.floor(R(0, 3)); i < n; i++) song(k, out, t + i * R(0.2, 0.26), [[0, 3900 * u, 0], [0.03, 4700 * u, 1], [0.1, 3500 * u, 0]]); },
  grebe(k, t, v) {                                  // 鸊鷉：一長串顫音，先升再降
    const out = place(k, t, 0.045 * v, 0.85), g = amp(k), n = 22, d = 0.068, o = osc(k, t, t + n * d + 0.1, 2300); o.connect(g).connect(out);
    for (let i = 0; i < n; i++) { const a = t + i * d, u = i / n, f = 2350 + 650 * Math.sin(u * Math.PI); o.frequency.setValueAtTime(f, a); o.frequency.linearRampToValueAtTime(f * 1.14, a + d * 0.45); pulse(g.gain, a, d * 0.85, Math.sin((0.06 + u * 0.9) * Math.PI)); }
  },
  higurashi(k, t, v) {                              // 暮蟬：kana-kana-kana，一開始密而亮，慢慢鬆開、往下沉
    const out = place(k, t, 0.04 * v, 0.95 - v * 0.25), g = amp(k), n = 30 + Math.floor(R(0, 12)), base = R(3500, 3900); let a = t; const o = osc(k, t, t + 9, base), h = osc(k, t, t + 9, base * 1.004), s = shake(k, t, t + 9, 95, 0.35, g); o.connect(s); h.connect(s); g.connect(out);
    for (let i = 0; i < n; i++) { const u = i / n, d = 0.115 + 0.075 * u * u, f = base * (1 - 0.1 * u), e = Math.min(1, 0.25 + u * 5) * (1 - u) ** 0.7; for (const x of [o, h]) { x.frequency.setValueAtTime(f * 1.03, a); x.frequency.linearRampToValueAtTime(f * 0.95, a + d * 0.8); } pulse(g.gain, a, d * 0.82, e * 0.6, 0.18); a += d; }
  },
  minmin(k, t, v) {                                 // 蛁蟟蟬：mi——n、min、min、min、mi——
    const out = place(k, t, 0.04 * v, 0.9 - v * 0.2), n = 6 + Math.floor(R(0, 5)), base = R(3900, 4300), long = 1.1, each = 0.52, end = t + long + n * each + 1.6, g = amp(k), s = shake(k, t, end, 185, 0.85, g), o = osc(k, t, end, base * 0.97), q = osc(k, t, end, base * 1.43), w = k.ac.createGain(); w.gain.value = 0.25; o.connect(s); q.connect(w).connect(s); g.connect(out);
    pulse(g.gain, t, long, 0.6, 0.4); for (let i = 0; i < n; i++) { const a = t + long + i * each; o.frequency.setValueAtTime(base * 0.98, a); o.frequency.linearRampToValueAtTime(base * 1.03, a + 0.2); o.frequency.linearRampToValueAtTime(base * 0.97, a + each); g.gain.linearRampToValueAtTime(0.12, a + 0.02); g.gain.linearRampToValueAtTime(0.9, a + 0.17); g.gain.linearRampToValueAtTime(0.5, a + 0.38); g.gain.linearRampToValueAtTime(0.12, a + each - 0.01); }
    const a = t + long + n * each; o.frequency.setValueAtTime(base, a); o.frequency.linearRampToValueAtTime(base * 0.86, a + 1.4); g.gain.linearRampToValueAtTime(0.7, a + 0.25); g.gain.linearRampToValueAtTime(0, a + 1.5);
  },
  abura(k, t, v) {                                  // 油蟬：像油鍋滋滋響，當底，慢慢大聲又慢慢小聲
    const len = R(13, 19), end = t + len, out = place(k, t, 0.22 * v, 0.9), g = amp(k), s = k.ac.createBufferSource(), m = shake(k, t, end, 52, 0.5, g); s.buffer = k.noise; s.loop = true;
    s.connect(band(k, 4300, 2.2)).connect(band(k, 4800, 1.4)).connect(m); g.connect(out); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + len * 0.4); g.gain.linearRampToValueAtTime(0.75, t + len * 0.7); g.gain.linearRampToValueAtTime(0, end); s.start(t, R(0, 3)); s.stop(end);
  },
  frog(k, t, v) {                                   // 雨蛙：ge ge ge ge，每隻高低快慢不同
    const n = 5 + Math.floor(R(0, 10)), d = R(0.24, 0.34), tone = R(0.88, 1.15), out = place(k, t, 0.3 * v, 0.95 - v * 0.4), end = t + n * d + 0.1, g = amp(k), o = osc(k, t, end, 92 * tone, 'sawtooth');
    for (const [f, q, a] of [[1150, 5, 0.8], [2250, 7, 1]]) { const w = k.ac.createGain(); w.gain.value = a; o.connect(band(k, f * tone, q)).connect(w).connect(g); } g.connect(out);
    for (let i = 0; i < n; i++) { const a = t + i * d, u = i / n; o.frequency.setValueAtTime(82 * tone, a); o.frequency.linearRampToValueAtTime(104 * tone, a + d * 0.5); pulse(g.gain, a, d * 0.58, Math.min(1, 0.4 + u * 3) * (u > 0.8 ? 0.7 : 1), 0.3); }
  },
  bellcricket(k, t, v) {                            // 鈴蟲：ri——n、ri——n，每一聲由小到大，帶著細細的抖動
    const out = place(k, t, 0.028 * v, 0.9 - v * 0.35), n = 3 + Math.floor(R(0, 3)), d = R(0.82, 1), f = R(3900, 4300), end = t + n * d + 0.5, g = amp(k), s = shake(k, t, end, 27, 0.8, g); osc(k, t, end, f).connect(s); osc(k, t, end, f * 1.006).connect(s); g.connect(out); g.gain.setValueAtTime(0, t);
    for (let i = 0; i < n; i++) { const a = t + i * d, e = 0.55 * (i === n - 1 ? 0.7 : 1); g.gain.linearRampToValueAtTime(e * 0.35, a + 0.1); g.gain.linearRampToValueAtTime(e, a + d * 0.6); g.gain.linearRampToValueAtTime(e * 0.08, a + d * 0.97); } g.gain.linearRampToValueAtTime(0, end - 0.1);
  },
  cricket(k, t, v) {                                // 蟋蟀：koro koro koro ri——
    const out = place(k, t, 0.028 * v, 0.9 - v * 0.3), f = R(3600, 4000), n = 3 + Math.floor(R(0, 3)), end = t + n * 0.34 + 0.7, g = amp(k); const o = osc(k, t, end, f); o.connect(g).connect(out);
    for (let i = 0; i < n; i++) for (let j = 0; j < 4; j++) { const a = t + i * 0.34 + j * 0.055; o.frequency.setValueAtTime(f * (1 - j * 0.012), a); pulse(g.gain, a, 0.046, 0.5 + 0.5 * (i + 1) / n); } for (let j = 0; j < 9; j++) pulse(g.gain, t + n * 0.34 + j * 0.05, 0.043, 0.9 * (1 - j / 10));
  },
  shrike(k, t, v) {                                 // 伯勞：ki ki ki ki，尖而乾，離得遠
    const out = place(k, t, 0.048 * v, 0.9), n = 8 + Math.floor(R(0, 7)), g = amp(k), o = osc(k, t, t + n * 0.125 + 0.2, 3000, 'triangle'); o.connect(g).connect(out);
    for (let i = 0; i < n; i++) { const a = t + i * 0.125, f = R(2900, 3200); o.frequency.setValueAtTime(f, a); o.frequency.linearRampToValueAtTime(f * 1.35, a + 0.03); o.frequency.linearRampToValueAtTime(f * 0.85, a + 0.08); pulse(g.gain, a, 0.085, Math.min(1, 0.35 + i * 0.2) * (1 - 0.4 * i / n)); }
  },
  swan(k, t, v) {                                   // 小天鵝：ko、kohoo，像遠遠的小號，兩三隻互相應
    for (let i = 0, a = t, n = 3 + Math.floor(R(0, 4)); i < n; i++) {
      const out = place(k, a, 0.085 * v, 0.95), f = R(0.93, 1.1) * 560, two = Math.random() < 0.6, len = two ? 0.42 : 0.24, g = amp(k), lp = k.ac.createBiquadFilter(), o = osc(k, a, a + len + 0.05, f * 0.9, 'sawtooth'); lp.type = 'lowpass'; lp.frequency.value = 1500; o.connect(lp).connect(g).connect(out);
      o.frequency.linearRampToValueAtTime(f, a + 0.05); if (two) { o.frequency.setValueAtTime(f, a + 0.14); o.frequency.linearRampToValueAtTime(f * 1.2, a + 0.2); } o.frequency.linearRampToValueAtTime(f * (two ? 1.12 : 0.95), a + len); pulse(g.gain, a, len, 0.6, 0.2); a += len + R(0.15, 0.9);
    }
  },
  duck(k, t, v) {                                   // 鴨子：gua、gua、gua，越來越小
    const out = place(k, t, 0.21 * v, 0.85), n = 3 + Math.floor(R(0, 4)), g = amp(k), o = osc(k, t, t + n * 0.3 + 0.2, 250, 'sawtooth'); for (const [f, q] of [[1000, 3], [1900, 5]]) o.connect(band(k, f, q)).connect(g); g.connect(out);
    for (let i = 0; i < n; i++) { const a = t + i * 0.28; o.frequency.setValueAtTime(265, a); o.frequency.linearRampToValueAtTime(205, a + 0.17); pulse(g.gain, a, 0.18, 1 - 0.6 * i / n, 0.2); }
  },
  owl(k, t, v) {                                    // 長尾林鴞：ho——ho，停一下，go-ro-suke-ho——ho
    const out = place(k, t, 0.1 * v, 1); for (const [a, len, f] of [[0, 0.32, 372], [0.42, 0.38, 360], [3, 0.13, 380], [3.2, 0.13, 395], [3.42, 0.16, 385], [3.68, 0.3, 375], [4.06, 0.62, 352]]) { song(k, out, t + a, [[0, f * 0.94, 0], [0.05, f, 0.9], [len * 0.7, f, 0.7], [len, f * 0.9, 0]]); song(k, out, t + a, [[0, f * 1.88, 0], [0.05, f * 2, 0.14], [len, f * 1.8, 0]]); }
  },
  gust(k, t, v) {                                   // 冬天的風：一陣過去，帶一點嗚嗚聲
    const len = R(4, 7.5), out = place(k, t, 0.24 * v, 0.5), s = k.ac.createBufferSource(), b = band(k, 420, 1.3), g = amp(k); s.buffer = k.noise; s.loop = true; s.connect(b).connect(g).connect(out); b.frequency.setValueAtTime(R(320, 420), t); b.frequency.linearRampToValueAtTime(R(620, 860), t + len * 0.45); b.frequency.linearRampToValueAtTime(330, t + len);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + len * 0.45); g.gain.linearRampToValueAtTime(0, t + len); s.start(t, R(0, 3)); s.stop(t + len);
  },
  bell(k, t, v) {                                   // 三井寺的晚鐘：隔著湖傳來一聲，兩個很近的音疊在一起慢慢起伏
    const out = place(k, t, 0.062 * v, 1, -0.35); for (const [f, a, len] of [[131, 0.5, 11], [131.7, 0.4, 11], [268, 0.9, 8], [269.1, 0.6, 8], [392, 0.5, 5], [545, 0.3, 3], [742, 0.14, 1.6]]) { const g = amp(k); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(a, t + 0.035); g.gain.setTargetAtTime(0, t + 0.035, len / 4.5); osc(k, t, t + len + 1, f).connect(g).connect(out); }
  },
};
