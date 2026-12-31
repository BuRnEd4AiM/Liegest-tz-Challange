// Zählt Liegestütze aus Körperpunkten. pts: 17 x [y, x, score], normiert auf 0..1 (MoveNet-Reihenfolge).
// Idee: In der oberen Position merken, wo Kopf und Schultern sind. Runter = beide sinken im Bild und werden größer.
class RepCounter {
  constructor(min = 0.1) { this.min = min; this.reps = 0; this.reset(); }
  reset() { this.state = 'search'; this.hist = []; this.base = null; this.d = 0; this.peak = 0; this.peaks = this.peaks || []; this.seen = 0; this.highSince = 0; this.rest = []; }
  features(p) {
    const ok = i => p[i][2] > 0.3, f = {};
    const head = ok(0) ? [0] : [1, 2].filter(ok).length ? [1, 2].filter(ok) : [3, 4].filter(ok);
    if (head.length) f.head = head.reduce((s, i) => s + p[i][0], 0) / head.length;
    const sh = [5, 6].filter(ok);
    if (sh.length) f.sho = sh.reduce((s, i) => s + p[i][0], 0) / sh.length;
    const dist = (a, b) => Math.hypot(p[a][0] - p[b][0], p[a][1] - p[b][1]);
    if (sh.length === 2 && dist(5, 6) > 0.05) f.sw = dist(5, 6);
    if (ok(1) && ok(2) && dist(1, 2) > 0.015) f.ew = dist(1, 2);
    return f.head === undefined && f.sho === undefined ? null : f;
  }
  depth(f) {
    const b = this.base, dy = ['head', 'sho'].filter(k => k in f && k in b).map(k => f[k] - b[k]);
    if (!dy.length) return null;
    const g = ['sw', 'ew'].filter(k => k in f && k in b).map(k => Math.log(f[k] / b[k]));
    const grow = g.length ? Math.min(1.2, Math.max(0, g.reduce((a, c) => a + c) / g.length)) : 0;
    return Math.min(...dy) + 0.3 * grow; // min: nur nicken zählt nicht
  }
  need() {
    const s = [...this.peaks].sort((a, b) => a - b);
    const far = this.base && this.base.sw ? Math.min(1, Math.max(0.5, this.base.sw / 0.25)) : 1; // Weitwinkel: kleiner im Bild
    return Math.max(this.min * far, s.length ? 0.55 * s[s.length >> 1] : 0);
  }
  // Hält jemand still, ist das die neue Ausgangsposition: nach oben schnell, nach unten erst nach 2,5 s.
  // So zählt weder Hinknien noch In-Position-Gehen als Liegestütze.
  settle(f, t) {
    this.rest.push({ t, y: f.head ?? f.sho, f });
    this.rest = this.rest.filter(h => t - h.t < 2600);
    const calm = ms => {
      const l = this.rest.filter(h => t - h.t <= ms), y = l.map(h => h.y);
      return l.length >= 4 && t - l[0].t > ms * 0.85 && Math.max(...y) - Math.min(...y) < 0.03;
    };
    if (!(this.d < -0.6 * this.need() ? calm(700) : this.d > 0.4 * this.need() && calm(2500))) return false;
    this.base = { ...f }; this.d = 0; this.peak = 0; this.state = 'up'; this.highSince = 0; this.rest = [];
    return true;
  }
  // Rückgabe: 'ready' | 'rep' | 'shallow' | 'lost' | null
  update(p, t) {
    const f = this.features(p);
    if (f) this.seen = t;
    if (this.state === 'search') {
      if (!f) { if (t - this.seen > 600) this.hist = []; return null; }
      this.hist.push({ t, ...f });
      this.hist = this.hist.filter((h, i, l) => t - h.t < 1300 || i >= l.length - 5);
      if (this.hist.length < 5 || t - this.hist[0].t < 1000) return null;
      const base = {};
      for (const k of ['head', 'sho', 'sw', 'ew']) {
        const v = this.hist.map(h => h[k]).filter(x => x !== undefined).sort((a, b) => a - b);
        if (v.length < this.hist.length * 0.7) continue;
        if ((k === 'head' || k === 'sho') && v[v.length - 1] - v[0] > 0.05) return null;
        base[k] = v[v.length >> 1];
      }
      if (!('head' in base) && !('sho' in base)) return null;
      this.base = base; this.state = 'up'; this.d = 0; this.lastT = t; this.highSince = 0;
      return 'ready';
    }
    if (!f) {
      if (t - this.seen > (this.state === 'down' ? 6000 : 3000)) { this.reset(); return 'lost'; }
      return null;
    }
    const raw = this.depth(f);
    if (raw === null) return null;
    const a = 1 - Math.exp(-(t - this.lastT) / 70);
    this.lastT = t;
    this.d += a * (raw - this.d);
    if (this.settle(f, t)) return null;
    const need = this.need();
    if (this.state === 'up') {
      if (this.d > need * 0.6) { this.state = 'down'; this.downAt = t; this.peak = this.d; return null; }
      if (this.d < -0.15) { this.highSince = this.highSince || t; if (t - this.highSince > 2500) { this.reset(); return 'lost'; } }
      else this.highSince = 0;
      if (Math.abs(this.d) < need * 0.3) for (const k in this.base) if (k in f) this.base[k] += 0.01 * (f[k] - this.base[k]);
      return null;
    }
    this.peak = Math.max(this.peak, this.d);
    if (t - this.downAt > 12000) { this.reset(); return 'lost'; }
    if (this.d < this.peak * 0.4) {
      this.state = 'up';
      if (this.peak < need) return 'shallow';
      if (t - this.downAt < 250) return null;
      this.peaks = [...this.peaks, this.peak].slice(-5);
      this.reps++;
      return 'rep';
    }
    return null;
  }
}
if (typeof module !== 'undefined') module.exports = RepCounter;
