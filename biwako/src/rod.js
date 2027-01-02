// 釣竿的 3D 模型（規格由 Gemini 整理）：一支長度固定的竿子，在空間裡被線拉彎，再用針孔透視投影到畫面。
// 座標以眼睛為原點，單位公尺：x 往握竿手的外側、y 往上、z 往湖面深處。只有數學，不碰畫面
export const ROD = { len: 2.4, n: 32, soft: 2.0, focal: 238, butt: 0.02, tip: 0.0024 };   // soft 越大，後半段越挺、彎曲越集中在竿尾；butt、tip 是直徑
export const dot3 = (a, b) => a.x * b.x + a.y * b.y + a.z * b.z;
export const mix = (a, b, k) => ({ x: a.x + b.x * k, y: a.y + b.y * k, z: a.z + b.z * k });
export const unit = a => { const d = Math.sqrt(dot3(a, a)) || 1; return { x: a.x / d, y: a.y / d, z: a.z / d }; };
export const heading = (up, side) => ({ x: Math.sin(side), y: Math.cos(side) * Math.sin(up), z: Math.cos(side) * Math.cos(up) });   // 仰角、側傾 → 方向
export function slerp(a, b, t) {               // 兩個方向之間照角度轉過去，轉的途中長度不變，所以不會經過「沒有彎」
  const w = Math.acos(Math.max(-1, Math.min(1, dot3(a, b)))), s = Math.sin(w); if (s < 1e-3) return a;
  const k = Math.sin((1 - t) * w) / s, q = Math.sin(t * w) / s; return { x: a.x * k + b.x * q, y: a.y * k + b.y * q, z: a.z * k + b.z * q };
}
export const flat = p => ({ x: ROD.focal * p.x / p.z, y: -ROD.focal * p.y / p.z, z: p.z });             // 3D → 離畫面中心、地平線多少像素
export const deep = (x, y, z) => ({ x: x * z / ROD.focal, y: -y * z / ROD.focal, z });                  // 反過來，要給深度
// base 竿根、u 沒受力時的方向、aim 線拉的方向、load 受力 0～1（1 是竿尖完全順著線）、side／up 甩竿慣性造成的額外彎
export function bendRod(base, u, aim, load, side = 0, up = 0) {
  const ds = ROD.len / ROD.n, lift = unit({ x: 0, y: u.z, z: -u.y }), o = [{ ...base, t: u }]; let p = base;
  for (let i = 0; i < ROD.n; i++) {
    const s = ((i + 0.5) / ROD.n) ** ROD.soft; let t = slerp(u, aim, Math.min(0.96, load * (0.1 + 0.9 * s)));
    t = unit({ x: t.x + side * s, y: t.y + lift.y * up * s, z: t.z + lift.z * up * s });
    p = mix(p, t, ds); p.z = Math.max(0.25, p.z); o.push({ ...p, t });
  }
  return o;
}
