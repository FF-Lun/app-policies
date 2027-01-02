// 全部用 Web Audio 合成，沒有音檔
let ac = null, out = null, noise = null;
export const sound = { on: true };
try { sound.on = localStorage.getItem('biwako.sound') !== '0'; } catch {}

export function unlock() {
  if (!sound.on) return;
  if (!ac) {
    const C = globalThis.AudioContext || globalThis.webkitAudioContext; if (!C) return;
    ac = new C(); out = ac.createGain(); out.gain.value = 0.5; out.connect(ac.destination);
    noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
    const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  if (ac.state !== 'running') ac.resume().catch(() => {});
}
export function toggle() {
  sound.on = !sound.on; try { localStorage.setItem('biwako.sound', sound.on ? '1' : '0'); } catch {}
  if (sound.on) unlock(); else if (ac) ac.suspend();
}
function tone(f0, f1, len, vol = 0.2, type = 'square', at = 0) {
  if (!ac || !sound.on) return;
  const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain();
  o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + len);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + len);
  o.connect(g).connect(out); o.start(t); o.stop(t + len);
}
function hiss(freq, len, vol, sweep = freq, at = 0) {
  if (!ac || !sound.on) return;
  const t = ac.currentTime + at, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
  s.buffer = noise; s.loop = true; f.type = 'bandpass'; f.Q.value = 1.2;
  f.frequency.setValueAtTime(freq, t); f.frequency.exponentialRampToValueAtTime(sweep, t + len);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + len);
  s.connect(f).connect(g).connect(out); s.start(t); s.stop(t + len);
}
export const sfx = {
  cast: () => hiss(500, 0.35, 0.5, 2600),
  splash: () => hiss(1400, 0.45, 0.6, 350),
  twitch: () => hiss(900, 0.12, 0.2, 500),
  nibble: () => tone(300, 180, 0.09, 0.14, 'triangle'),
  bite: () => { tone(880, 880, 0.09, 0.16); tone(1320, 1320, 0.16, 0.16, 'square', 0.1); },
  hook: () => { hiss(700, 0.25, 0.5, 2000); tone(440, 660, 0.12, 0.14); },
  perfect: () => [660, 880, 1320].forEach((f, i) => tone(f, f, 0.12, 0.14, 'square', i * 0.07)),
  run: () => hiss(700, 0.6, 0.4, 1500),
  reel: () => tone(1500, 900, 0.025, 0.05),
  drag: () => tone(2400, 2000, 0.02, 0.035),
  creak: () => tone(190, 230, 0.07, 0.09, 'sawtooth'),
  land: () => { hiss(1000, 0.7, 0.7, 300); },
  card: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, f, i === 3 ? 0.4 : 0.13, 0.15, 'square', i * 0.11)),
  snap: () => { hiss(3000, 0.12, 0.8, 600); tone(240, 70, 0.35, 0.2, 'sawtooth'); },
  miss: () => { tone(330, 260, 0.16, 0.13); tone(240, 170, 0.28, 0.13, 'square', 0.16); },
};
