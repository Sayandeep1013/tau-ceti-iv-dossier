/* Shell figure renderer.
   Draws a Runner shell from flat geometric parts at low resolution, fakes
   volume from a blurred silhouette, quantises with ordered dither, then
   destroys it: cracks, burns, breaches that expose the printed lattice
   underneath, misregistered print plates, slashes and data corruption. */

import { makeNoise, hexToRgb, ditherIndex } from './dither.js';

export const M = { suit: 1, plate: 2, accent: 3, dark: 4, visor: 5, alt: 6, glow: 7, cloth: 8 };

/* ---------------- geometry helpers (figure units: y 0..1 crown→sole) ---------------- */
function mk(c) {
  const fill = (id) => { c.fillStyle = `rgb(${id * 24},0,0)`; };
  return {
    limb(a, b, w1, w2, id, cap = true) {
      const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1e-6;
      const nx = -dy / L, ny = dx / L;
      fill(id); c.beginPath();
      c.moveTo(a[0] + nx * w1 / 2, a[1] + ny * w1 / 2);
      c.lineTo(b[0] + nx * w2 / 2, b[1] + ny * w2 / 2);
      c.lineTo(b[0] - nx * w2 / 2, b[1] - ny * w2 / 2);
      c.lineTo(a[0] - nx * w1 / 2, a[1] - ny * w1 / 2);
      c.closePath(); c.fill();
      if (cap) { c.beginPath(); c.arc(a[0], a[1], w1 / 2, 0, 7); c.fill(); c.beginPath(); c.arc(b[0], b[1], w2 / 2, 0, 7); c.fill(); }
    },
    poly(pts, id) { fill(id); c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); c.fill(); },
    ell(x, y, rx, ry, id, rot = 0) { fill(id); c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, 7); c.fill(); },
    rect(x, y, w, h, id) { fill(id); c.fillRect(x, y, w, h); },
    line(a, b, w, id) { c.strokeStyle = `rgb(${id * 24},0,0)`; c.lineWidth = w; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); },
  };
}
const at = (p, len, ang) => [p[0] + Math.sin(ang) * len, p[1] + Math.cos(ang) * len];
const mid = (a, b, t = .5) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

/* ---------------- the body ---------------- */
function drawBody(g, o) {
  const b = Object.assign({ shoulder: 1, hip: 1, limb: 1, head: 1, bulk: 1 }, o.build);
  const p = Object.assign({ aL: .18, eL: .1, aR: .18, eR: .1, lL: .04, lR: .04, kL: 0, kR: 0, lean: 0, tilt: 0 }, o.pose);
  const cx = .5 + p.lean * .02;
  const head = [cx + p.tilt * .02, .1], neck = [cx, .17];
  const sw = .118 * b.shoulder, hw = .058 * b.hip;
  const shL = [cx - sw, .215], shR = [cx + sw, .215];
  const hipL = [cx - hw, .505], hipR = [cx + hw, .505];
  const ua = .165, fa = .155, th = .235, sh = .235;
  const elL = at(shL, ua, -p.aL), elR = at(shR, ua, p.aR);
  const wrL = at(elL, fa, -p.aL - p.eL), wrR = at(elR, fa, p.aR + p.eR);
  const knL = at(hipL, th, -p.lL), knR = at(hipR, th, p.lR);
  const anL = at(knL, sh, -p.lL + p.kL), anR = at(knR, sh, p.lR - p.kR);
  const J = { head, neck, shL, shR, hipL, hipR, elL, elR, wrL, wrR, knL, knR, anL, anR, cx };
  const gear = new Set(o.gear || []);
  const L = b.limb, K = b.bulk;

  // things behind the body
  if (gear.has('cape')) g.poly([[shL[0] - .01, shL[1]], [shR[0] + .01, shR[1]], [cx + .2, .9], [cx + .05, .82], [cx - .06, .95], [cx - .22, .86]], M.cloth);
  if (gear.has('thrusters')) {
    g.limb([cx - .1, .23], [cx - .16, .45], .07, .06, M.dark); g.limb([cx + .1, .23], [cx + .16, .45], .07, .06, M.dark);
    g.ell(cx - .165, .47, .035, .02, M.glow); g.ell(cx + .165, .47, .035, .02, M.glow);
    g.poly([[cx - .19, .48], [cx - .14, .48], [cx - .165, .62]], M.glow); g.poly([[cx + .14, .48], [cx + .19, .48], [cx + .165, .62]], M.glow);
  }
  if (gear.has('pack')) { g.rect(cx - .15, .22, .3, .22, M.dark); g.rect(cx - .17, .25, .04, .16, M.accent); g.rect(cx + .13, .25, .04, .16, M.accent); }
  if (gear.has('poncho')) g.poly([[shL[0] - .05, .2], [shR[0] + .05, .2], [cx + .2, .5], [cx + .06, .47], [cx - .03, .54], [cx - .19, .49]], M.cloth);

  // legs
  const legMat = gear.has('mismatch') ? [M.alt, M.suit] : [M.suit, M.suit];
  g.limb(hipL, knL, .085 * L * K, .062 * L, legMat[0]); g.limb(knL, anL, .062 * L, .045 * L, legMat[0]);
  g.limb(hipR, knR, .085 * L * K, .062 * L, legMat[1]); g.limb(knR, anR, .062 * L, .045 * L, legMat[1]);
  g.poly([[anL[0] - .035, anL[1] - .005], [anL[0] + .02, anL[1] - .005], [anL[0] + .03, anL[1] + .035], [anL[0] - .05, anL[1] + .035]], M.dark);
  g.poly([[anR[0] - .02, anR[1] - .005], [anR[0] + .035, anR[1] - .005], [anR[0] + .05, anR[1] + .035], [anR[0] - .03, anR[1] + .035]], M.dark);
  // knee plates
  g.ell(knL[0], knL[1], .033 * K, .03, M.plate); g.ell(knR[0], knR[1], .033 * K, .03, M.plate);
  // thigh panels
  g.limb(mid(hipL, knL, .2), mid(hipL, knL, .75), .03, .025, M.accent, false);

  // torso
  g.poly([[shL[0] - .012, shL[1] - .01], [shR[0] + .012, shR[1] - .01], [cx + .072 * K, .42], [hipR[0] + .03, .53], [hipL[0] - .03, .53], [cx - .072 * K, .42]], M.suit);
  // chest plate
  g.poly([[cx - .095 * K, .225], [cx + .095 * K, .225], [cx + .085 * K, .33], [cx + .02, .36], [cx - .02, .36], [cx - .085 * K, .33]], M.plate);
  g.poly([[cx - .02, .24], [cx + .02, .24], [cx + .012, .345], [cx - .012, .345]], M.accent);
  // belt + abdomen
  g.rect(cx - .075, .44, .15, .028, M.dark);
  g.rect(cx - .05, .375, .1, .014, M.alt); g.rect(cx - .045, .398, .09, .014, M.alt); g.rect(cx - .04, .421, .08, .012, M.alt);

  // arms
  const armMat = gear.has('mismatch') ? M.alt : M.suit;
  g.limb(shL, elL, .07 * L * K, .052 * L, M.suit); g.limb(elL, wrL, .052 * L, .04 * L, M.suit);
  g.limb(shR, elR, .07 * L * K, .052 * L, armMat); g.limb(elR, wrR, .052 * L, .04 * L, armMat);
  g.ell(wrL[0], wrL[1] + .012, .026, .03, M.dark); g.ell(wrR[0], wrR[1] + .012, .026, .03, M.dark);
  g.limb(mid(elL, wrL, .15), mid(elL, wrL, .7), .056 * L, .046 * L, M.plate, false);
  if (gear.has('pauldrons')) {
    g.ell(shL[0] - .012, shL[1] + .005, .07, .05, M.plate, -.3); g.ell(shR[0] + .012, shR[1] + .005, .07, .05, M.plate, .3);
    g.rect(shL[0] - .06, shL[1] + .02, .1, .012, M.accent); g.rect(shR[0] - .04, shR[1] + .02, .1, .012, M.accent);
  } else {
    g.ell(shL[0], shL[1], .045, .035, M.plate); g.ell(shR[0], shR[1], .045, .035, M.plate);
  }
  if (gear.has('blade')) g.limb([wrR[0], wrR[1] + .01], [wrR[0] + .09, wrR[1] + .3], .014, .004, M.glow, false);
  if (gear.has('armband')) g.limb(mid(shL, elL, .45), mid(shL, elL, .7), .074, .068, M.accent, false);
  if (gear.has('patches')) { g.rect(cx - .06, .26, .05, .04, M.alt); g.rect(knR[0] - .02, knR[1] + .04, .04, .05, M.accent); g.rect(elL[0] - .03, elL[1] - .05, .04, .035, M.accent); }

  // neck + head
  g.limb(neck, [cx, .2], .05, .06, M.dark);
  if (gear.has('hood')) { g.ell(head[0], head[1] - .005, .09, .098, M.cloth); g.poly([[head[0] - .08, head[1] + .02], [head[0] + .08, head[1] + .02], [head[0] + .13, .25], [head[0] - .13, .25]], M.cloth); }
  const hr = .064 * b.head;
  g.ell(head[0], head[1], hr * .92, hr * 1.12, M.plate);
  g.poly([[head[0] - hr * .95, head[1] - .006], [head[0] + hr * .95, head[1] - .006], [head[0] + hr * .7, head[1] + .03], [head[0] - hr * .7, head[1] + .03]], M.visor);
  g.rect(head[0] - hr * .9, head[1] + .045, hr * 1.8, .012, M.dark);
  if (gear.has('lenses')) { g.ell(head[0] - .022, head[1] + .01, .012, .012, M.glow); g.ell(head[0] + .006, head[1] + .01, .016, .016, M.glow); g.ell(head[0] + .032, head[1] + .012, .008, .008, M.glow); }
  if (gear.has('antenna')) { g.line([head[0] + .04, head[1] - .04], [head[0] + .08, head[1] - .14], .01, M.dark); g.ell(head[0] + .08, head[1] - .145, .012, .012, M.glow); }
  if (gear.has('crest')) g.poly([[head[0] - .008, head[1] - hr * 1.1], [head[0] + .008, head[1] - hr * 1.1], [head[0] + .004, head[1] - hr * 1.6], [head[0] - .004, head[1] - hr * 1.6]], M.accent);

  // companions
  if (gear.has('drone')) {
    const d = [cx + .25, .16];
    g.poly([[d[0], d[1] - .04], [d[0] + .035, d[1]], [d[0], d[1] + .04], [d[0] - .035, d[1]]], M.plate);
    g.ell(d[0], d[1], .012, .012, M.glow); g.line([d[0] - .06, d[1]], [d[0] + .06, d[1]], .006, M.dark);
  }
  if (gear.has('meddrone')) {
    const d = [cx - .25, .2];
    g.ell(d[0], d[1], .045, .045, M.plate); g.ell(d[0], d[1], .03, .03, M.dark);
    g.rect(d[0] - .007, d[1] - .022, .014, .044, M.glow); g.rect(d[0] - .022, d[1] - .007, .044, .014, M.glow);
  }
  if (gear.has('monolith')) g.poly([[cx + .2, .05], [cx + .32, .08], [cx + .32, .78], [cx + .2, .82]], M.plate);
  return J;
}

/* ---------------- background painters (per pixel, low res) ---------------- */
function bgPainter(o, N, W, H) {
  const bg = o.bg || { type: 'flat', c: ['#000'] };
  const C = bg.c.map(hexToRgb);
  switch (bg.type) {
    case 'stripes': return (x, y) => (Math.floor((x + y) / (bg.size || 10)) % 2 ? C[0] : C[1]);
    case 'grid': return (x, y) => ((x % (bg.size || 12) === 0 || y % (bg.size || 12) === 0) ? C[1] : C[0]);
    case 'grad': return (x, y) => C[ditherIndex(y / H * (bg.k || 1), x, y, C.length)];
    case 'radial': return (x, y) => { const d = Math.hypot(x - W * .5, y - H * .45) / (H * .6); return C[ditherIndex(1 - d, x, y, C.length)]; };
    case 'noise': return (x, y) => C[ditherIndex(N.fbm3(x * .04, y * .04, 3, 3) * 1.4 - .2, x, y, C.length)];
    case 'halftone': return (x, y) => { const s = bg.size || 6, cx = (Math.floor(x / s) + .5) * s, cy = (Math.floor(y / s) + .5) * s, r = (1 - y / H) * s * .55 + .5; return Math.hypot(x - cx, y - cy) < r ? C[1] : C[0]; };
    case 'xerox': return (x, y) => { const v = N.n3(x * .3, y * .3, 9) + (Math.min(x, W - x, y, H - y) < 6 ? -.4 : 0) + N.fbm3(x * .02, y * .02, 4, 2) * .3; return v < .28 ? C[1] : C[0]; };
    default: return () => C[0];
  }
}

/* ---------------- main render ---------------- */
export function renderFigure(canvas, o) {
  const W = o.w || 180, H = o.h || 270;
  canvas.width = W; canvas.height = H;
  const N = makeNoise(o.seed || 1), R = N.rnd;
  const off = document.createElement('canvas'); off.width = W; off.height = H;
  const c = off.getContext('2d', { willReadFrequently: true });
  const v = Object.assign({ cx: .5, cy: .5, zoom: 1 }, o.view);
  const S = H * .9 * v.zoom;
  c.setTransform(S, 0, 0, S, W / 2 - v.cx * S, H / 2 - v.cy * S);
  drawBody(mk(c), o);
  const src = c.getImageData(0, 0, W, H).data;

  // material id per pixel
  const id = new Uint8Array(W * H), A = new Float32Array(W * H);
  for (let i = 0; i < W * H; i++) {
    if (src[i * 4 + 3] > 110) { id[i] = Math.max(1, Math.round(src[i * 4] / 24)); A[i] = 1; }
  }
  // blurred silhouette → fake normals
  const blur = (a, r) => {
    const t = new Float32Array(W * H), out = new Float32Array(W * H);
    for (let y = 0; y < H; y++) { let s = 0; for (let x = -r; x < W + r; x++) { const xi = x + r; if (xi < W) s += a[y * W + xi]; if (x - r - 1 >= 0) s -= a[y * W + x - r - 1]; if (x >= 0 && x < W) t[y * W + x] = s / (2 * r + 1); } }
    for (let x = 0; x < W; x++) { let s = 0; for (let y = -r; y < H + r; y++) { const yi = y + r; if (yi < H) s += t[yi * W + x]; if (y - r - 1 >= 0) s -= t[(y - r - 1) * W + x]; if (y >= 0 && y < H) out[y * W + x] = s / (2 * r + 1); } }
    return out;
  };
  const B = blur(blur(A, Math.max(2, (W / 45) | 0)), 2);
  const lt = o.light || [-.6, -.5, .62], ll = Math.hypot(...lt), lx = lt[0] / ll, ly = lt[1] / ll, lz = lt[2] / ll;

  const mats = {}; for (const k in o.mat) mats[k] = o.mat[k].map(hexToRgb);
  const ink = hexToRgb(o.outline || '#000000');
  const thermal = o.thermal ? o.thermal.map(hexToRgb) : null;
  const bgf = bgPainter(o, N, W, H);
  const out = new Uint8ClampedArray(W * H * 4);
  const put = (i, c3) => { out[i * 4] = c3[0]; out[i * 4 + 1] = c3[1]; out[i * 4 + 2] = c3[2]; out[i * 4 + 3] = 255; };

  // background
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x;
    if (thermal) put(i, thermal[ditherIndex(.08 + N.fbm3(x * .03, y * .03, 1, 3) * .25, x, y, thermal.length)]);
    else put(i, bgf(x, y));
  }
  // misregistered print plate under the figure
  if (o.misreg) {
    const [dx, dy] = o.misreg.d, mc = hexToRgb(o.misreg.c);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const sx = x - dx, sy = y - dy;
      if (sx >= 0 && sy >= 0 && sx < W && sy < H && A[sy * W + sx] && !A[y * W + x]) put(y * W + x, mc);
    }
  }
  // breach mask: holes torn through the shell exposing the print lattice
  const breach = o.damage?.breach || 0;
  const seedZ = (o.seed || 1) * .37;
  const isBreach = (x, y) => breach && N.fbm3(x * .045, y * .045, seedZ, 3) > 1 - breach * .55;

  for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
    const i = y * W + x; if (!A[i]) continue;
    const m = id[i];
    // outline where materials meet or at silhouette edge
    if (id[i + 1] !== m || id[i + W] !== m || id[i - 1] !== m || id[i - W] !== m) {
      if (!o.noOutline || !A[i + 1] || !A[i - 1] || !A[i + W] || !A[i - W]) { put(i, ink); continue; }
    }
    let nx = -(B[i + 1] - B[i - 1]) * 6, ny = -(B[i + W] - B[i - W]) * 6, nz = .35;
    const nl = Math.hypot(nx, ny, nz); nx /= nl; ny /= nl; nz /= nl;
    let sh = Math.max(0, nx * lx + ny * ly + nz * lz);
    sh = .12 + sh * .95 + (m === M.glow ? .5 : 0);
    if (isBreach(x, y)) {
      const edge = !isBreach(x + 2, y) || !isBreach(x - 2, y) || !isBreach(x, y + 2) || !isBreach(x, y - 2);
      const lat = ((x + y) % 6 === 0) || ((x - y + 600) % 6 === 0);
      put(i, edge ? hexToRgb(o.damage.burn || '#FF5A00') : lat ? hexToRgb(o.damage.lattice || '#CFFF04') : hexToRgb(o.damage.cavity || '#000000'));
      continue;
    }
    if (thermal) { put(i, thermal[ditherIndex(.35 + sh * .55 + B[i] * .2, x, y, thermal.length)]); continue; }
    const pal = mats[m] || mats[1];
    put(i, pal[ditherIndex(sh, x, y, pal.length)]);
  }

  const dmg = o.damage || {};
  // scorch: burnt regions dither toward black and ember
  if (dmg.scorch) {
    const e = hexToRgb(dmg.burn || '#FF5A00');
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = y * W + x; const n = N.fbm3(x * .03 + 5, y * .03, seedZ + 2, 3);
      const k = (n - (1 - dmg.scorch * .6)) * 3;
      if (k <= 0) continue;
      const t = ditherIndex(Math.min(1, k), x, y, 3);
      if (t === 2) put(i, [0, 0, 0]); else if (t === 1 && A[i]) put(i, e);
    }
  }
  // cracks: branching random walks
  for (let k = 0; k < (dmg.cracks || 0); k++) {
    let x = R() * W, y = H * (.15 + R() * .6), a = R() * 6.28;
    const len = 20 + R() * 60, hi = hexToRgb(dmg.crackHi || '#E4E6DF');
    for (let s = 0; s < len; s++) {
      a += (R() - .5) * .9; x += Math.cos(a); y += Math.sin(a);
      const xi = x | 0, yi = y | 0; if (xi < 1 || yi < 1 || xi >= W - 1 || yi >= H - 1) break;
      put(yi * W + xi, [0, 0, 0]); if (R() < .5) put(yi * W + xi + 1, hi);
      if (R() < .05) { const b = a + (R() - .5) * 2; let bx = x, by = y; for (let t = 0; t < 12; t++) { bx += Math.cos(b); by += Math.sin(b); const bi = (by | 0) * W + (bx | 0); if (bi > 0 && bi < W * H) put(bi, [0, 0, 0]); } }
    }
  }
  // bullet holes
  for (let k = 0; k < (dmg.holes || 0); k++) {
    const hx = W * (.25 + R() * .5), hy = H * (.15 + R() * .6), r = 1 + R() * 2.5, hi = hexToRgb(dmg.crackHi || '#E4E6DF');
    for (let y = -5; y <= 5; y++) for (let x = -5; x <= 5; x++) {
      const d = Math.hypot(x, y), i = ((hy + y) | 0) * W + ((hx + x) | 0); if (i < 0 || i >= W * H) continue;
      if (d < r) put(i, [0, 0, 0]); else if (d < r + 1.3 && R() < .7) put(i, hi);
    }
  }
  // paint drips
  if (dmg.drips) {
    const dc = hexToRgb(dmg.dripC || '#FF2BD6');
    for (let k = 0; k < dmg.drips; k++) {
      const x = (W * (.15 + R() * .7)) | 0, y0 = (H * (.1 + R() * .5)) | 0, len = 10 + R() * H * .4;
      for (let y = y0; y < Math.min(H, y0 + len); y++) { put(y * W + x, dc); if (y - y0 < 4 || R() < .3) put(y * W + x + 1, dc); }
      for (let y = -2; y <= 2; y++) for (let x2 = -2; x2 <= 2; x2++) if (Math.hypot(x2, y) < 2.2) { const i = (y0 + y) * W + x + x2; if (i >= 0 && i < W * H) put(i, dc); }
    }
  }
  // razor slash: content on one side of a line slides along it
  if (dmg.slash) {
    const copy = out.slice();
    const ang = dmg.slash.a ?? -.6, off2 = dmg.slash.off ?? 4, py = H * (dmg.slash.y ?? .45);
    const ca = Math.cos(ang), sa = Math.sin(ang);
    const gap = hexToRgb(dmg.slash.c || '#FF003C');
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const side = (x - W / 2) * sa - (y - py) * ca;
      const i = y * W + x;
      if (Math.abs(side) < 1) { out.set(gap, i * 4); out[i * 4 + 3] = 255; continue; }
      if (side > 0) {
        const sx = Math.round(x - ca * off2), sy = Math.round(y - sa * off2);
        if (sx >= 0 && sy >= 0 && sx < W && sy < H) { const j = (sy * W + sx) * 4; out[i * 4] = copy[j]; out[i * 4 + 1] = copy[j + 1]; out[i * 4 + 2] = copy[j + 2]; }
      }
    }
  }
  // corruption: row slips, missing blocks, channel swaps
  if (dmg.corrupt) {
    const copy = out.slice(), miss = hexToRgb(dmg.missC || '#FF00A8');
    for (let y = 0; y < H; y++) {
      const slip = R() < dmg.corrupt * .12 ? ((R() - .5) * W * .3) | 0 : 0;
      if (!slip) continue;
      const band = 1 + (R() * 6) | 0;
      for (let yy = y; yy < Math.min(H, y + band); yy++) for (let x = 0; x < W; x++) {
        const sx = (x - slip + W) % W, j = (yy * W + sx) * 4, i = (yy * W + x) * 4;
        out[i] = copy[j + 2]; out[i + 1] = copy[j + 1]; out[i + 2] = copy[j];
      }
      y += band;
    }
    for (let k = 0; k < dmg.corrupt * 14; k++) {
      const bw = 4 + R() * 24, bh = 2 + R() * 10, bx = R() * W, by = R() * H;
      for (let y = by | 0; y < Math.min(H, by + bh); y++) for (let x = bx | 0; x < Math.min(W, bx + bw); x++) put(y * W + x, R() < .85 ? miss : [255, 255, 255]);
    }
  }
  canvas.getContext('2d').putImageData(new ImageData(out, W, H), 0, 0);
}

/* Destroy a supplied image the same way (for drop-in art): dither it into the
   theme palette and run the same damage passes. */
export function treatImage(canvas, img, o) {
  const W = o.w || 240, H = o.h || Math.round(W * img.naturalHeight / img.naturalWidth);
  canvas.width = W; canvas.height = H;
  const c = canvas.getContext('2d', { willReadFrequently: true });
  c.drawImage(img, 0, 0, W, H);
  const d = c.getImageData(0, 0, W, H), p = o.palette.map(hexToRgb), N = makeNoise(o.seed || 3);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = (y * W + x) * 4, l = (d.data[i] * .3 + d.data[i + 1] * .59 + d.data[i + 2] * .11) / 255;
    let v = Math.pow(l, o.gamma || 1);
    if (o.damage?.scorch && N.fbm3(x * .03, y * .03, 2, 3) > 1 - o.damage.scorch * .5) v *= .3;
    const q = p[ditherIndex(v, x, y, p.length)];
    d.data[i] = q[0]; d.data[i + 1] = q[1]; d.data[i + 2] = q[2]; d.data[i + 3] = 255;
  }
  c.putImageData(d, 0, 0);
}
