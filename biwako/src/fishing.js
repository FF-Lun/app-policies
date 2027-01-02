// 釣魚流程與搏魚規則。只有邏輯，不碰畫面和聲音，所以可以單獨測試。
// 狀態：idle → charge → cast → wait → bite → fight → land → card，失敗走 fail 再回 idle
export const P = {
  nearY: 208, farY: 108, minX: 60, maxX: 420,   // 可以拋到的水面
  chargeTime: 1.1,                              // 蓄力從近到遠要幾秒（到頂會往回走）
  flyTime: 0.75,
  biteWindow: 1.1, perfect: 0.4,                // 揚竿時限；前 0.4 秒算完美
  reel: 0.17, runOut: 0.11,                     // 收線與被拉走的速度（全長／秒）
  slackTime: 1.4, breakTime: 0.3,               // 太鬆、滿格各能撐幾秒
};
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;

export class Fishing {
  constructor(fishes, rnd = Math.random) {
    this.fishes = fishes; this.rnd = rnd; this.events = [];
    this.state = 'idle'; this.t = 0; this.held = false;
    this.aimX = 190; this.power = 0; this.target = { x: 190, y: P.nearY };
    this.bob = null; this.school = []; this.hint = '';
    for (let i = 0; i < 6; i++) this.spawn(true);
  }
  range([a, b]) { return lerp(a, b, this.rnd()); }
  emit(name, data) { this.events.push({ name, ...data }); }
  go(state) { this.state = state; this.t = 0; }

  spawn(anywhere) {
    const kind = this.fishes[this.school.length < this.fishes.length ? this.school.length : Math.floor(this.rnd() * this.fishes.length)];
    const bell = (this.rnd() + this.rnd() + this.rnd()) / 3, dir = this.rnd() < 0.5 ? 1 : -1;
    this.school.push({ kind, cm: Math.round(lerp(...kind.cm, bell) * 10) / 10, dir, speed: this.range([5, 11]),
      x: anywhere ? this.range([70, 410]) : dir > 0 ? -25 : 505, y: this.range(kind.y), ph: this.rnd() * 9, fear: 0 });
  }

  // 玩家輸入 ------------------------------------------------
  press() {
    this.held = true;
    if (this.state === 'idle') { this.power = 0; this.go('charge'); }
    else if (this.state === 'wait') {
      if (this.fish && this.nibbles !== null) return this.fail('early');
      this.emit('twitch'); if (this.waitFor > 0.8) this.waitFor -= 0.35;
    } else if (this.state === 'bite') {
      const perfect = this.t <= P.perfect;
      this.startFight(perfect);
    }
  }
  release() {
    this.held = false;
    if (this.state === 'charge') {
      this.from = { ...this.target }; this.go('cast'); this.emit('cast');
    }
  }
  aim(dx) { if (this.state === 'charge') this.aimX = clamp(this.aimX + dx, P.minX, P.maxX); }
  next() { if (this.state === 'card') this.reset(); }
  reset() { this.go('idle'); this.bob = null; this.fish = null; this.held = false; while (this.school.length < 6) this.spawn(false); }

  fail(why) {
    if (this.fish) { this.fish.fear = 3; if (!this.school.includes(this.fish)) this.school.push(this.fish); }
    this.why = why; this.fish = null; this.bob = null; this.go('fail'); this.emit('fail', { why });
  }

  startFight(perfect) {
    const f = this.fish; this.school.splice(this.school.indexOf(f), 1);
    const size = (f.cm - f.kind.cm[0]) / (f.kind.cm[1] - f.kind.cm[0]);
    this.fight = { str: f.kind.power * lerp(0.9, 1.2, size), max: f.kind.stamina * lerp(0.85, 1.25, size), st: perfect ? 0.75 : 1,
      tension: 0.35, dist: clamp((P.nearY - this.bob.y) / (P.nearY - P.farY), 0.12, 1) * 0.85 + 0.15,
      run: false, left: 0.9, slack: 0, over: 0, vx: this.rnd() < 0.5 ? -1 : 1 };
    this.go('fight'); this.emit('hook', { perfect });
  }

  // 每 1/60 秒一步 ------------------------------------------
  step(dt) {
    this.t += dt;
    this.swim(dt);
    const s = this['do_' + this.state]; if (s) s.call(this, dt);
  }

  swim(dt) {
    for (const f of this.school) {
      if (f === this.fish) continue;
      f.fear = Math.max(0, f.fear - dt); f.ph += dt;
      f.x += f.dir * f.speed * (f.fear > 0 ? 7 : 1) * dt;
      f.y = clamp(f.y + Math.sin(f.ph * 0.6) * 3 * dt, 104, 214);
      if (f.x < -30 || f.x > 510) { f.gone = true; }
      else if (f.fear === 0 && ((f.x < 50 && f.dir < 0) || (f.x > 430 && f.dir > 0))) f.dir *= -1;
    }
    this.school = this.school.filter(f => !f.gone);
    while (this.school.length < 5) this.spawn(false);
  }

  do_charge(dt) {
    const c = (this.t / P.chargeTime) % 2; this.power = c < 1 ? c : 2 - c;
    this.target = { x: this.aimX, y: lerp(P.nearY, P.farY, this.power) };
  }

  do_cast() {
    if (this.t < P.flyTime) return;
    this.bob = { ...this.target, dip: 0 }; this.go('wait'); this.emit('splash', { ...this.bob, big: false });
    let best = null, bd = 95;
    for (const f of this.school) {
      const d = Math.hypot(f.x - this.bob.x, (f.y - this.bob.y) * 2);
      if (d < 13) { f.fear = 1.5; f.dir = f.x < this.bob.x ? -1 : 1; }   // 正中頭上會嚇跑
      else if (f.fear === 0 && d < bd) { bd = d; best = f; }
    }
    this.pick = best; this.fish = null; this.nibbles = null;
    this.waitFor = best ? 1 + this.rnd() * 1.6 : 4 + this.rnd() * 3;
  }

  do_wait(dt) {
    const b = this.bob; b.dip = Math.max(0, b.dip - dt * 5);
    if (!this.fish) {
      this.waitFor -= dt;
      if (this.waitFor > 0) return;
      if (!this.pick || !this.school.includes(this.pick) || this.pick.fear > 0) {
        this.pick = [...this.school].filter(f => f.fear === 0).sort((m, n) => Math.hypot(m.x - b.x, m.y - b.y) - Math.hypot(n.x - b.x, n.y - b.y))[0];
      }
      if (this.pick) this.fish = this.pick; return;
    }
    const f = this.fish, dx = b.x - f.x, dy = b.y + 5 - f.y, d = Math.hypot(dx, dy);
    f.ph += dt; if (Math.abs(dx) > 2) f.dir = Math.sign(dx);
    if (this.nibbles === null) {
      const v = Math.min(d, (d > 25 ? 42 : 16) * dt); f.x += dx / (d || 1) * v; f.y += dy / (d || 1) * v;
      if (d < 8) { this.nibbles = Math.floor(this.rnd() * (f.kind.bites + 1)); this.gap = 0.5 + this.rnd() * 0.7; }
      return;
    }
    this.gap -= dt;
    if (this.gap > 0) return;
    if (this.nibbles-- > 0) { b.dip = 0.5; this.gap = 0.55 + this.rnd() * 0.8; this.emit('nibble', { x: b.x, y: b.y }); }
    else { this.nibbles = 0; b.dip = 1; this.go('bite'); this.emit('bite', { x: b.x, y: b.y }); }
  }

  do_bite() { if (this.t > P.biteWindow) this.fail('late'); }

  do_fight(dt) {
    const k = this.fight, f = this.fish, run = k.run && k.st > 0;
    k.left -= dt;
    if (k.left <= 0) {
      k.run = !k.run; k.left = this.range(k.run ? f.kind.run : f.kind.rest) * (k.run ? lerp(0.55, 1, k.st) : 1);
      if (k.run && k.st > 0) { k.vx = f.x < 130 ? 1 : f.x > 350 ? -1 : this.rnd() < 0.5 ? -1 : 1; this.emit('run', { x: f.x, y: f.y }); }
    }
    // 張力：衝刺時按住會一路往上，喘息時按住停在中間；放開會往下掉
    if (this.held) k.tension += (run ? 0.8 * k.str : (0.48 - k.tension) * 2.2) * dt;
    else k.tension += (run ? (0.2 - k.tension) * 2.4 : -0.5) * dt;
    k.tension = clamp(k.tension, 0, 1);
    // 距離：喘息時收得快，衝刺時放開會被拉走
    k.dist += (this.held ? -P.reel * (run ? 0.15 : lerp(1.35, 1, k.st)) : run ? P.runOut * k.str : 0) * dt;
    k.dist = Math.min(k.dist, 1.15);
    k.st = Math.max(0, k.st - (0.03 + 0.17 * k.tension) / k.max * dt);
    k.slack = k.tension < 0.04 ? k.slack + dt : 0;
    k.over = k.tension >= 1 ? k.over + dt : 0;
    // 位置
    f.ph += dt * (run ? 4 : 1);
    f.x = clamp(f.x + k.vx * (run ? 46 * k.str : 7) * dt + (this.held && !run ? (225 - f.x) * 0.5 * dt : 0), 90, 400);
    f.y += (lerp(P.nearY + 4, P.farY, Math.min(1, k.dist)) - f.y) * Math.min(1, 5 * dt);
    if (Math.abs(f.x - 90) < 1 || Math.abs(f.x - 400) < 1) k.vx *= -1;
    f.dir = Math.sign(k.vx);
    if (k.over > P.breakTime) return this.fail('break');
    if (k.slack > P.slackTime) return this.fail('slack');
    if (k.dist <= 0) { this.caught = f; this.bob = null; this.go('land'); this.emit('land', { x: f.x, y: f.y }); }
  }

  do_land() { if (this.t > 0.95) { this.go('card'); this.emit('card'); } }
  do_fail() { if (this.t > 1.7) this.reset(); }
}
