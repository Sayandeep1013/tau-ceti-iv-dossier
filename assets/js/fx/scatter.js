/* E21 the 404: the dead file's block breaks into square fragments (rotation locked, C10).
   Seeded (mulberry32, 404) so QA is reproducible. Reduced motion: one static draw. */
export function init() {
  const host = document.querySelector('.err'); if (!host) return;
  const RM = document.documentElement.classList.contains('rm');
  const cv = document.createElement('canvas'); cv.setAttribute('aria-hidden', 'true'); host.prepend(cv);
  const ctx = cv.getContext('2d'); const DPR = Math.min(devicePixelRatio || 1, 1.5);
  let W, H, Q = 12, bodies = [], raf = 0, calm = 0;
  let a = 404; const rnd = () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  function size() { W = host.clientWidth; H = host.clientHeight; cv.width = W * DPR; cv.height = H * DPR; ctx.setTransform(DPR, 0, 0, DPR, 0, 0); }
  size();
  const bx = W / 2 - 120, by = H * .18;
  for (let gy = 0; gy < 20; gy++) for (let gx = 0; gx < 20; gx++) {
    const x = bx + gx * Q, y = by + gy * Q;
    bodies.push({ x, y, px: x - (rnd() - .5) * 9, py: y - rnd() * 6 });
  }
  const draw = () => { ctx.clearRect(0, 0, W, H); ctx.fillStyle = '#F24723'; for (const b of bodies) ctx.fillRect(Math.round(b.x), Math.round(b.y), Q, Q); };
  function settleStatic() { // reduced motion: integrate silently, draw once
    for (let i = 0; i < 600; i++) step(); draw();
  }
  function step() {
    let ke = 0;
    for (const b of bodies) {
      const vx = (b.x - b.px) * .985, vy = (b.y - b.py) * .985 + .35;
      b.px = b.x; b.py = b.y; b.x += vx; b.y += vy; ke += vx * vx + vy * vy;
      if (b.y > H - Q) { b.y = H - Q; b.py = b.y + vy * .3; b.px = b.x - vx * .6; }
      if (b.x < 0) { b.x = 0; b.px = b.x + vx * .5; } if (b.x > W - Q) { b.x = W - Q; b.px = b.x + vx * .5; }
    }
    // square separation on a uniform grid (no rotation)
    const grid = new Map();
    for (const b of bodies) { const k = ((b.x / Q) | 0) + ',' + ((b.y / Q) | 0); (grid.get(k) || grid.set(k, []).get(k)).push(b); }
    for (const b of bodies) {
      const cx = (b.x / Q) | 0, cy = (b.y / Q) | 0;
      for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) {
        const l = grid.get((cx + dx) + ',' + (cy + dy)); if (!l) continue;
        for (const o of l) { if (o === b) continue;
          const ox = Q - Math.abs(b.x - o.x), oy = Q - Math.abs(b.y - o.y);
          if (ox > 0 && oy > 0) { if (ox < oy) { const s = (b.x < o.x ? -1 : 1) * ox / 2; b.x += s; o.x -= s; } else { const s = (b.y < o.y ? -1 : 1) * oy / 2; b.y += s; o.y -= s; } } }
      }
    }
    return ke;
  }
  function loop() { const ke = step(); draw(); calm = ke < .5 ? calm + 1 : 0; raf = calm > 30 ? 0 : requestAnimationFrame(loop); }
  if (RM) { settleStatic(); return; }
  raf = requestAnimationFrame(loop);
  const kick = e => { const r = cv.getBoundingClientRect(), mx = e.clientX - r.left, my = e.clientY - r.top;
    for (const b of bodies) { const dx = b.x + Q / 2 - mx, dy = b.y + Q / 2 - my, d = Math.hypot(dx, dy); if (d < 48) { b.px -= dx / d * 6; b.py -= dy / d * 6 + 4; } }
    calm = 0; if (!raf) raf = requestAnimationFrame(loop); };
  host.addEventListener('pointerdown', kick);
  host.addEventListener('pointermove', e => { if (e.buttons) kick(e); });
  addEventListener('resize', () => { size(); calm = 0; if (!raf) raf = requestAnimationFrame(loop); });
}
