// 釣魚流程與搏魚規則。只有邏輯，不碰畫面和聲音，所以可以單獨測試。
// 狀態：idle → charge → cast → wait → bite → fight → land → card
// 等魚時按住可以收線，收到岸邊走 lift 回 idle。魚跑掉會回到 wait，只有斷線走 fail
// 距離標尺（Gemini 照 LAKE-SP 構圖量的）：棧道邊是 0 公尺，HORIZON 是無限遠。換底圖構圖時要重量
import { RODS } from '../data/rods.js';
export const HORIZON = 82.5, EDGE = 242, DEPTH = 14;
export const rowOf = d => HORIZON + (EDGE - HORIZON) * DEPTH / (d + DEPTH);   // 離岸幾公尺 → 畫面高度
export const depth = y => DEPTH * ((EDGE - HORIZON) / (y - HORIZON) - 1);            // 反過來
export const P = {
  nearY: 0, farY: 0, runY: 0, swing: null, flyTime: null, gear: 0, haul: 1,      // 跟著竿子換（data/rods.js），由 equip 填
  minX: 60, maxX: 420,                          // 左右可以拋到的水面
  footY: rowOf(3), landY: EDGE + 5,             // 收到離岸 3 公尺就離水；上鉤的魚一路拉到棧道邊緣底下（landY），從棧道後面提上來
  chargeTime: 2.0,                              // 蓄力從近到遠要幾秒（到頂會往回走）
  footX: 238, tapPull: 0.6,                     // 竿尖正下方的水面；點一下收幾秒的線
  biteWindow: 2.4, perfect: 0.8,                // 提竿時限；前 0.8 秒算提得正好
  waitNear: [4, 9], waitFar: [8, 14],           // 附近有魚、沒魚時要等幾秒才靠過來
  nibbleGap: [1.1, 2.3],                        // 每次試探隔幾秒
  reel: 0.068, runOut: 0.045,                     // 收線與被拉走的速度（全長／秒）
  dragSpeed: 18,                                // 等魚時左右帶的速度（近處；越遠看起來越慢）
  grip: 0.1, turns: 0,                          // 搖把轉一圈畫的圓有多寬（公尺）；平常每秒轉幾圈，跟著竿子換
  slackTime: 3.5, breakTime: 1.0,               // 太鬆、滿格各能撐幾秒
};
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
export const persp = y => clamp((y - HORIZON) / (rowOf(5) - HORIZON), 0.1, 1.15);   // 越遠越小，5 公尺處是 1
export const long = f => Math.max(6, f.cm * 1.7 * persp(f.y));                 // 魚影在畫面上的長度

// 線長模型：畫面高度換算成離岸幾公尺（照距離標尺），收線一圈＝兩個握把的間距 × 3.14 × 齒輪比
export let TURN = 0;                            // 一圈收回幾公尺
export const wide = d => 894 / (d + DEPTH);      // 離岸 d 公尺的地方，橫向 1 公尺是幾個像素
export function metres(x, y) { const z = depth(y); return Math.hypot(z, (x - P.footX) / wide(z), 1.6); }   // 竿尖到 (x, y) 的線長，竿尖高 1.6 公尺

// 上鉤的魚離岸多遠（dist 0～1）→ 畫面高度。入門竿照畫面高度平均分；遠的竿子照公尺分，不然在遠處收一下就是好幾十公尺
let rod = RODS[0];
export const lineRow = k => { k = clamp(k, 0, 1); return rod.water ? rowOf(3 + (rod.room - 3) * k ** 1.5) : lerp(P.footY, P.runY, k); };
const lineDist = y => clamp(rod.water ? (Math.max(0, depth(y) - 3) / (rod.room - 3)) ** (2 / 3) : (P.footY - y) / (P.footY - P.runY), 0, 1);

export const heavy = f => { const k = clamp((f.cm - 22) / 28, 0, 1); return k * k * (3 - 2 * k); };  // 多重：0 一下就拔出水面，1 要慢慢拖上來
export const loadTime = f => 0.26 + heavy(f) * 1.1;                                // 竿子被壓彎、魚還在水面的時間

export class Fishing {
  constructor(fishes, rnd = Math.random) {
    this.fishes = fishes; this.rnd = rnd; this.events = []; this.school = []; this.equip(RODS[0]);
    this.state = 'idle'; this.t = 0; this.held = false;
    this.aimX = 190; this.power = 0; this.target = { x: 190, y: P.nearY };
    this.bob = null; this.hint = '';
    for (let i = 0; i < 6; i++) this.spawn(true);
  }
  // 換竿：只有還沒拋的時候可以換。遠的竿子在它拋得到的地方另外有一群魚，岸邊的魚還在
  equip(r) {
    if (this.state && this.state !== 'idle') return false;
    rod = this.rod = r; Object.assign(P, { nearY: rowOf(r.reach[0]), farY: rowOf(r.reach[1]), runY: rowOf(r.room), swing: r.swing, flyTime: r.flyTime, gear: r.gear, turns: r.turns, haul: r.haul });
    TURN = Math.PI * P.grip * P.gear; this.school = this.school.filter(f => !f.off); this.target = { x: this.aimX, y: P.nearY }; if (this.state) this.stock(true);
    return true;
  }
  stock(anywhere) { if (rod.water) while (this.school.filter(f => f.off).length < 5) this.spawn(anywhere, true); }

  range([a, b]) { return lerp(a, b, this.rnd()); }
  emit(name, data) { this.events.push({ name, ...data }); }
  go(state) { this.state = state; this.t = 0; }

  spawn(anywhere, off = false) {
    const any = () => this.fishes[Math.floor(this.rnd() * this.fishes.length)];
    let kind = anywhere && this.school.length < this.fishes.length ? this.fishes[this.school.length] : any();
    if (!anywhere && kind.rare && this.rnd() > kind.rare * this.fishes.length) kind = this.fishes[0];
    const bell = (this.rnd() + this.rnd() + this.rnd()) / 3, dir = this.rnd() < 0.5 ? 1 : -1;
    const y = off ? rowOf(this.range(rod.water)) : this.range(kind.y);
    this.school.push({ off, top: off ? rowOf(rod.water[1] + 4) : 150, face: dir, kind, cm: Math.round(lerp(...kind.cm, bell) * 10) / 10, dir, speed: this.range([2.5, 6]),
      x: anywhere ? this.range([70, 410]) : dir > 0 ? -25 : 505, y, ph: this.rnd() * 9, fear: 0 });
  }

  // 玩家輸入 ------------------------------------------------
  press() {
    this.held = true;
    if (this.state === 'idle' || this.state === 'lift') { if (this.state === 'lift') { this.bob = null; this.fish = null; } this.power = 0; this.go('charge'); }
    else if (this.state === 'wait') {
      const near = !!this.fish && this.nibbles !== null;   // 魚在試探：點是提竿；平常：點是收一小段線
      this.tap = { t: 0, far: 0, near }; if (!near) this.pull = P.tapPull;
    }
    else if (this.state === 'bite') {
      const perfect = this.t <= P.perfect;
      this.startFight(perfect);
    }
  }
  release() {
    this.held = false;
    const tap = this.tap && this.tap.t < 0.35 && this.tap.far < 4, near = this.tap?.near; this.tap = null;
    if (tap && this.state === 'bite') return this.startFight(this.t <= P.perfect);
    if (tap && this.state === 'wait') {
      if (near && this.fish && this.nibbles !== null) return this.lose('early');
    }
    if (this.state === 'charge') {
      this.from = { ...this.target }; this.go('cast'); this.emit('cast');
    }
  }
  aim(dx, keep = 0.25) {
    if (this.state === 'charge') this.aimX = clamp(this.aimX + dx, P.minX, P.maxX);
    else if (this.state === 'wait') {              // 竿子往旁邊帶，浮標慢慢跟
      if (this.tap) this.tap.far += Math.abs(dx);
      const b = this.bob, l = this.lead || b;
      this.lead = { x: clamp(l.x + dx, b.x - 34, b.x + 34), keep };
    }
  }
  drag(dt) {
    const b = this.bob; if (this.tap) this.tap.t += dt; b.v = 0;
    if (this.lead && ((this.lead.keep -= dt) < 0 || Math.abs(this.lead.x - b.x) < 1)) this.lead = null;
    const far = 0.25 + 0.75 * persp(b.y), x0 = b.x, y0 = b.y;
    this.pull = this.lead ? 0 : Math.max(0, this.pull - dt);                      // 左右帶的時候先不收
    this.reeling = !this.lead && (this.pull > 0 || (this.held && !!this.tap && (!this.tap.near || this.tap.t > 0.35)));
    this.rush = this.reeling && this.held ? Math.min(2, (this.rush || 1) + dt * 0.9) : 1;                // 一直按著會越收越快，方便接著再拋
    this.spin += ((this.reeling ? 1 : 0) - this.spin) * Math.min(1, 7 * dt);
    if (this.lead) { const dx = this.lead.x - b.x; b.x = clamp(b.x + Math.sign(dx) * Math.min(P.dragSpeed * far, Math.abs(dx) * 1.5) * dt, P.minX, P.maxX); }
    else if (this.spin > 0.05) {
      const dx = P.footX - b.x, dy = P.footY - b.y, d = Math.hypot(dx, dy), ux = dx / (d || 1), uy = dy / (d || 1);
      const v = P.turns * TURN * this.spin * this.rush / Math.max(0.01, metres(b.x, b.y) - metres(b.x + ux, b.y + uy));   // 每秒收回的公尺數，換成畫面上的像素
      if (d < 3) { this.reeling = false; this.fish = null; this.go('lift'); this.emit('lift', { x: b.x, y: b.y }); return; }
      b.x += ux * v * dt; b.y += uy * v * dt;
    }
    b.v = Math.hypot(b.x - x0, b.y - y0) / dt;
    if (b.v > 2 && (this.wake = (this.wake || 0) - dt) < 0) { this.wake = 0.7; this.emit('wake', { x: b.x, y: b.y }); }
  }
  next() { if (this.state === 'card') this.reset(); }
  reset() { this.go('idle'); this.bob = null; this.fish = null; this.held = false; while (this.school.filter(f => !f.off).length < 6) this.spawn(false); }

  // 魚跑了但浮標還在水上，接著等
  lose(why, at) {
    if (this.fish) { this.fish.fear = 3; if (!this.school.includes(this.fish)) this.school.push(this.fish); }
    if (at) this.bob = { x: at.x, y: at.y, dip: 0, v: 0 }; this.pull = 0; this.spin = 0;
    this.why = why; this.fish = null; this.pick = null; this.nibbles = null; this.lead = null; this.tap = null;
    this.waitFor = this.range(P.waitFar); this.go('wait'); this.emit('lose', { why });
  }
  fail(why) {
    if (this.fish) { this.fish.fear = 3; if (!this.school.includes(this.fish)) this.school.push(this.fish); }
    this.why = why; this.fish = null; this.bob = null; this.go('fail'); this.emit('fail', { why });
  }

  startFight(perfect) {
    const f = this.fish; this.school.splice(this.school.indexOf(f), 1);
    const size = (f.cm - f.kind.cm[0]) / (f.kind.cm[1] - f.kind.cm[0]);
    this.why = null; this.fight = { str: f.kind.power * lerp(0.9, 1.2, size), max: f.kind.stamina * lerp(0.85, 1.25, size), st: perfect ? 0.75 : 1,
      tension: 0.35, dist: Math.max(0.2, lineDist(this.bob.y)) * 0.85 + 0.15,
      run: false, left: 1.8, slack: 0, over: 0, vx: this.rnd() < 0.5 ? -1 : 1 };
    this.go('fight'); this.emit('hook', { perfect });
  }

  // 每 1/60 秒一步 ------------------------------------------
  step(dt) {
    this.t += dt;
    this.swim(dt);
    const s = this['do_' + this.state]; if (s) s.call(this, dt);
  }

  // 轉身：dir 是想朝的方向，face 是現在朝哪（-1～1，0 是正面），要一點時間才轉過來。魚只往臉朝的方向游，不會倒著退
  turn(f, dir, rate, dt) { if (dir) f.dir = dir; const to = dir; f.face = clamp(f.face + clamp(to - f.face, -rate * dt, rate * dt), -1, 1); }

  swim(dt) {
    for (const f of this.school) {
      if (f === this.fish) continue;
      f.fear = Math.max(0, f.fear - dt); f.ph += dt;
      this.turn(f, f.dir, f.fear > 0 ? 8 : 2, dt);
      f.x += f.face * f.speed * (0.3 + persp(f.y)) * (f.fear > 0 ? 8 : 1) * dt;
      f.y = clamp(f.y + Math.sin(f.ph * 0.6) * 3 * persp(f.y) * dt, f.top, 216);
      if (f.x < -30 || f.x > 510) { f.gone = true; }
      else if (f.fear === 0 && ((f.x < 50 && f.dir < 0) || (f.x > 430 && f.dir > 0))) f.dir *= -1;
    }
    this.school = this.school.filter(f => !f.gone);
    while (this.school.filter(f => !f.off).length < 5) this.spawn(false); this.stock(false);
  }

  do_charge(dt) {
    const c = (this.t / P.chargeTime) % 2; this.power = c < 1 ? c : 2 - c;
    this.target = { x: this.aimX, y: lerp(P.nearY, P.farY, this.power) };
  }

  get far() { return clamp((P.nearY - this.target.y) / (P.nearY - P.farY), 0, 1); }   // 目標多遠：0 最近，1 最遠
  get fly() { return lerp(...P.flyTime, this.far); }                                  // 越遠飛越久
  get swing() { return lerp(...P.swing, this.far); }                                  // 越遠甩得越大
  do_cast() {
    if (this.t < this.swing + this.fly) return;
    this.bob = { ...this.target, dip: 0, v: 0 }; this.lead = null; this.pull = 0; this.spin = 0; this.go('wait'); this.emit('splash', { ...this.bob, big: false });
    let best = null, bd = 95;
    for (const f of this.school) {
      const d = Math.hypot(f.x - this.bob.x, (f.y - this.bob.y) * 3);
      if (d < 4 + 10 * persp(f.y)) { f.fear = 1.5; f.dir = f.x < this.bob.x ? -1 : 1; }   // 正中頭上會嚇跑
      else if (f.fear === 0 && d < bd) { bd = d; best = f; }
    }
    this.pick = best; this.fish = null; this.nibbles = null;
    this.waitFor = this.range(best ? P.waitNear : P.waitFar);
  }

  do_wait(dt) {
    const b = this.bob; b.dip = Math.max(0, b.dip - dt * 1.6); this.drag(dt);
    if (this.state !== 'wait') return;
    if (!this.fish) {
      this.waitFor -= dt * (b.v > 2 ? 1.8 : 1); if (b.v > 2) this.pick = null;   // 換成離浮標現在位置最近的魚
      if (this.waitFor > 0) return;
      if (!this.pick || !this.school.includes(this.pick) || this.pick.fear > 0) {
        this.pick = [...this.school].filter(f => f.fear === 0).sort((m, n) => Math.hypot(m.x - b.x, m.y - b.y) - Math.hypot(n.x - b.x, n.y - b.y))[0];
      }
      if (this.pick) this.fish = this.pick; return;
    }
    // 是嘴巴去碰餌，所以魚身停在半個身長外
    const f = this.fish; if (!f.side || Math.abs(b.x - f.x) > long(f) * 0.6) f.side = Math.sign(b.x - f.x) || f.dir;      // 從哪一邊去咬
    const dx = b.x - f.side * long(f) * 0.48 - f.x, dy = b.y + 5 * persp(b.y) - f.y, d = Math.hypot(dx, dy), m = Math.sign(dx);
    // 游過頭了要先回頭游開，再轉回來對著餌
    if (m && m !== f.side && Math.abs(dx) > (this.nibbles === null ? 2.5 : 9)) f.back = true; else if (m === f.side || Math.abs(dx) < 1) f.back = false;
    this.turn(f, f.back ? m : f.side, 4, dt); f.ph += dt;
    const go = v => { f.x += dx / (d || 1) * v * (m * f.face > 0 ? Math.abs(f.face) : 0); f.y += dy / (d || 1) * v; }, ready = !f.back && f.face * f.side > 0.9;
    if (this.nibbles === null) {
      go(Math.min(d, Math.max(d > 25 ? 20 : 7, b.v * 1.25) * dt));
      if (d < 3 && ready) { this.nibbles = Math.floor(this.rnd() * (f.kind.bites + 1)); this.gap = this.range(P.nibbleGap); }
      return;
    }
    if (d > 1) go(Math.min(d, 17 * dt));       // 一邊跟一邊試探
    if (!ready) return;
    this.gap -= dt;
    if (this.gap > 0) return;
    if (this.nibbles-- > 0) { b.dip = 0.5; this.gap = this.range(P.nibbleGap); this.emit('nibble', { x: b.x, y: b.y }); }
    else { this.nibbles = 0; b.dip = 1; this.go('bite'); this.emit('bite', { x: b.x, y: b.y }); }
  }

  do_bite() { if (this.t > P.biteWindow) this.lose('late'); }

  do_fight(dt) {
    const k = this.fight, f = this.fish, run = k.run && k.st > 0;
    k.left -= dt;
    if (k.left <= 0) {
      k.run = !k.run; k.left = this.range(k.run ? f.kind.run : f.kind.rest) * (k.run ? lerp(0.55, 1, k.st) : 1);
      if (k.run && k.st > 0) { k.vx = f.x < 130 ? 1 : f.x > 350 ? -1 : this.rnd() < 0.5 ? -1 : 1; this.emit('run', { x: f.x, y: f.y }); }
    }
    // 張力：衝刺時按住會一路往上，喘息時按住停在中間；放開會往下掉
    if (this.held) k.tension += (run ? 0.36 * k.str : (0.45 - k.tension) * 1.1) * dt;
    else k.tension += (run ? (0.2 - k.tension) * 1.2 : -0.16) * dt;
    k.tension = clamp(k.tension, 0, 1);
    // 距離：喘息時收得快；魚用力時按住只能僵持，一點線都收不回來，放開會被拉走
    k.dist += (this.held ? run ? 0 
      : -P.reel * P.haul * lerp(1.35, 1, k.st) * lerp(1.35, 0.55, clamp(k.dist, 0, 1)) * (1.2 - 0.4 * k.tension) : run ? P.runOut * k.str : 0) * dt;
    k.dist = clamp(k.dist, 0, 1.15);
    k.st = Math.max(0, k.st - (0.02 + 0.085 * k.tension) / k.max * dt);
    k.slack = k.tension < 0.04 ? k.slack + dt : 0;
    k.over = k.tension >= 1 ? k.over + dt : 0;
    // 位置
    f.ph += dt * (run ? 4 : 1);
    const room = 8 + 170 * Math.min(1, k.dist), off = f.x - P.footX, out = Math.sign(off);      // 越近越往竿尖正下方靠
    if (run && Math.abs(off) > room && k.vx * off > 0) k.vx = -k.vx;                       // 衝到底了就回頭
    this.turn(f, run ? Math.sign(k.vx) : 0, run ? 7 : 5, dt); if (!run) f.dir = f.x < 240 ? 1 : -1;      // 沒力時正面朝著我們被拉過來
    f.x = clamp(f.x + (run ? f.face * Math.abs(k.vx) * 30 * k.str : k.vx * 4) * (0.3 + 0.7 * persp(f.y)) * dt + (this.held && !run ? (225 - f.x) * 0.25 * dt : 0), 90, 400);
    f.y += (lineRow(k.dist) + (P.landY - P.footY) * clamp(1 - k.dist / 0.35, 0, 1) ** 2 - f.y) * Math.min(1, 2.5 * dt);
    if (Math.abs(f.x - 90) < 1 || Math.abs(f.x - 400) < 1) k.vx *= -1;
    if (Math.abs(off) > room && (!run || f.face * out < 0)) f.x -= out * Math.min(Math.abs(off) - room, 60 * dt);
    if (k.over > P.breakTime) return this.fail('break');
    if (k.slack > P.slackTime) return this.lose('slack', f);
    if (k.dist <= 0 && Math.abs(f.x - P.footX) < 14 && f.y > P.landY - 4) { this.caught = f; this.bob = null; this.go('land'); this.emit('land', { x: f.x, y: f.y }); }
  }

  do_land() { if (this.t > 3.2 + heavy(this.caught) * 3) { this.go('card'); this.emit('card'); } }
  do_lift() { if (this.t > 0.8) this.reset(); }
  do_fail() { if (this.t > 3.4) this.reset(); }
}
