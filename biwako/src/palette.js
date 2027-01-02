// 時段調色：把中性日光的圖變成清晨、黃昏、深夜。只在換時段時算一次，平常畫圖不多花時間
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const HORIZON = 82;                              // 湖景圖裡水面從這一列下面開始
export const CAP = 240;                          // 直式畫面往上補的天空有幾列
function canvas(w, h) { const q = document.createElement('canvas'); q.width = w; q.height = h; return q; }
function at(stops, y) {                          // [列, 顏色] 之間的漸層
  let i = 1; while (i < stops.length - 1 && y > stops[i][0]) i++; const [a, p] = stops[i - 1], [b, q] = stops[i], t = clamp((y - a) / (b - a), 0, 1); return p.map((v, n) => v + (q[n] - v) * t);
}
const grain = (x, y) => (BAYER[(y & 3) * 4 + (x & 3)] / 15 - 0.5) * 4;           // 像素畫的網點，漸層才不會太滑

// 一張圖乘上顏色，透明的地方維持透明
export function tinted(img, rgb) {
  const q = canvas(img.width, img.height), x = q.getContext('2d'); x.drawImage(img, 0, 0);
  x.globalCompositeOperation = 'multiply'; x.fillStyle = `rgb(${rgb.map(v => Math.round(v * 255))})`; x.fillRect(0, 0, q.width, q.height);
  x.globalCompositeOperation = 'destination-in'; x.drawImage(img, 0, 0); for (const k of ['kx', 'ky']) if (img[k]) q[k] = img[k]; return q;
}
export function shade(col, rgb) {                // '#abc'、'#aabbcc' 乘上顏色
  const h = col.length === 4 ? [...col.slice(1)].map(c => c + c) : col.slice(1).match(/../g); return `rgb(${h.map((v, i) => Math.round(parseInt(v, 16) * rgb[i]))})`;
}

function vivid(x, W, N, k) {                     // 更鮮艷：顏色離灰色遠一點，明暗也稍微拉開；已經很鮮艷的地方少加一點，才不會變成一片死色
  const im = x.getImageData(0, 0, W, N), d = im.data;
  for (let i = 0; i < d.length; i += 4) {
    const hi = Math.max(d[i], d[i + 1], d[i + 2]), sat = hi ? 1 - Math.min(d[i], d[i + 1], d[i + 2]) / hi : 0, lum = 0.3 * d[i] + 0.59 * d[i + 1] + 0.11 * d[i + 2], s = 1 + (k - 1) * (1.15 - sat * 0.7), l = lum + (lum - 128) * 0.07;
    for (let n = 0; n < 3; n++) d[i + n] = l + (d[i + n] - lum) * s;
  }
  x.putImageData(im, 0, 0);
}

// 湖景：天空整片換掉，山和樹乘上顏色，水面亮的地方映出天光，越近岸越看得到湖底原本的顏色。回傳 [湖景, 往上補的天空]
export function grade(img, t) {
  const W = img.width, N = img.height, q = canvas(W, N), x = q.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0); if (!t.sky) { vivid(x, W, N, t.vivid); return [q, null]; }
  const im = x.getImageData(0, 0, W, N), d = im.data, src = d.slice(), up = canvas(W, CAP), ux = up.getContext('2d'), ui = ux.createImageData(W, CAP), o = t.orb;
  const glow = (px, y) => o.k * Math.max(0, 1 - Math.hypot(px - o.x, (y - o.y) * 1.25) / o.size) ** 2;
  const sky = (px, y) => {                       // 天空：漸層加上太陽或月亮
    const s = at(t.sky, y), g = glow(px, y), r = Math.hypot(px - o.x, y - o.y), on = o.r && r < o.r && !(o.moon && Math.hypot(px - o.x + 4, y - o.y + 2.5) < o.r * 0.92);
    return on ? o.disc : s.map((v, i) => v + (o.glow[i] - v) * g + grain(px, y));
  };
  const open = new Uint8Array(W * N);            // 天空：每一直行從上往下，顏色沒有突然變就還是天空
  for (let px = 0; px < W; px++) for (let y = 0; y < HORIZON; y++) { const i = (y * W + px) * 4, j = y ? i - W * 4 : i; if (Math.max(Math.abs(src[i] - src[j]), Math.abs(src[i + 1] - src[j + 1]), Math.abs(src[i + 2] - src[j + 2])) > 9 || src[i + 2] < 200) break; open[y * W + px] = 1; }
  for (let y = 0; y < N; y++) for (let px = 0; px < W; px++) {
    const n = y * W + px, i = n * 4; let c;
    if (open[n]) c = sky(px, y);
    else {
      const r = src[i], g = src[i + 1], b = src[i + 2], lum = 0.3 * r + 0.59 * g + 0.11 * b; c = [r * t.land[0], g * t.land[1], b * t.land[2]];
      if (y > HORIZON) {
        const s = clamp((lum - 120) / 55, 0, 1) * clamp((b - r) / 14, 0, 1) * clamp((215 - y) / 50, 0, 1) * t.mix, w = at(t.water, y), k = clamp(lum / 188, 0.72, 1.12); c = c.map((v, m) => v + (w[m] * k - v) * s);
      } else if (t.mist) { const m = clamp((y - 52) / 30, 0, 1) * 0.38 * clamp((lum - 60) / 90, 0.15, 1); c = c.map((v, k) => v + (t.mist[k] - v) * m); }      // 清晨：遠山腳下有一層薄霧
    }
    d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2];
  }
  for (let y = 0; y < CAP; y++) for (let px = 0; px < W; px++) { const c = sky(px, y - CAP), i = (y * W + px) * 4; ui.data[i] = c[0]; ui.data[i + 1] = c[1]; ui.data[i + 2] = c[2]; ui.data[i + 3] = 255; }
  for (let n = 0; n < (t.stars || 0); n++) {      // 星星：固定的位置，越靠近山越少
    const px = Math.floor(n * 0.754878 % 1 * W), y = Math.floor((n * 0.569841 % 1) ** 1.1 * (CAP + 62)) - CAP, a = [0.9, 0.45, 0.3, 0.6][n % 4], [p, j] = y < 0 ? [ui.data, ((y + CAP) * W + px) * 4] : [d, (y * W + px) * 4];
    if ((y >= 0 && !open[y * W + px]) || Math.hypot(px - o.x, y - o.y) < 16) continue; for (let m = 0; m < 3; m++) p[j + m] += ([235, 240, 255][m] - p[j + m]) * a;
  }
  x.putImageData(im, 0, 0); ux.putImageData(ui, 0, 0); return [q, up];
}
