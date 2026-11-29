/* Ordered-dither render engine.
   Everything visual on the site is drawn here at low resolution and scaled up
   with nearest-neighbour sampling, so the Bayer pattern reads as material. */

const BAYER8 = (() => {
  const m = [
    0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26,
    12, 44, 4, 36, 14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22,
    3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25,
    15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23, 61, 29, 53, 21,
  ];
  return Float32Array.from(m, (v) => (v + 0.5) / 64);
})();

export function hexToRgb(hex) {
  let h = hex.replace('#', '');
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  const n = parseInt(h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/* ---------- noise ---------- */
function mulberry(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function makeNoise(seed = 1) {
  const rnd = mulberry(seed);
  const perm = new Uint8Array(512);
  const p = Array.from({ length: 256 }, (_, i) => i);
  for (let i = 255; i > 0; i--) { const j = (rnd() * (i + 1)) | 0; [p[i], p[j]] = [p[j], p[i]]; }
  for (let i = 0; i < 512; i++) perm[i] = p[i & 255];
  const vals = Float32Array.from({ length: 256 }, () => rnd());
  const fade = (t) => t * t * (3 - 2 * t);
  const lerp = (a, b, t) => a + (b - a) * t;
  const h3 = (x, y, z) => vals[perm[perm[perm[x & 255] + (y & 255)] + (z & 255)]];

  function n3(x, y, z) {
    const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
    const xf = x - xi, yf = y - yi, zf = z - zi;
    const u = fade(xf), v = fade(yf), w = fade(zf);
    return lerp(
      lerp(lerp(h3(xi, yi, zi), h3(xi + 1, yi, zi), u), lerp(h3(xi, yi + 1, zi), h3(xi + 1, yi + 1, zi), u), v),
      lerp(lerp(h3(xi, yi, zi + 1), h3(xi + 1, yi, zi + 1), u), lerp(h3(xi, yi + 1, zi + 1), h3(xi + 1, yi + 1, zi + 1), u), v),
      w);
  }
  function fbm3(x, y, z, oct = 4) {
    let s = 0, a = 0.5, f = 1, norm = 0;
    for (let i = 0; i < oct; i++) { s += a * n3(x * f, y * f, z * f); norm += a; a *= 0.5; f *= 2.03; }
    return s / norm;
  }
  return { n3, fbm3, rnd };
}

/* quantise value 0..1 into palette index with ordered dither */
export function ditherIndex(v, x, y, levels) {
  const t = BAYER8[((y & 7) << 3) | (x & 7)];
  const s = Math.max(0, Math.min(0.9999, v)) * (levels - 1);
  const b = Math.floor(s);
  return (s - b) > t ? b + 1 : b;
}

/* ---------- rotating dithered body (planet / moon) ---------- */
export class DitherBody {
  constructor(canvas, opts) {
    this.c = canvas;
    this.o = Object.assign({
      size: 200, palette: ['#000000', '#9A9E97', '#E4E6DF'], seed: 7,
      speed: 0.04, squash: 1, light: [-0.6, -0.45, 0.66], kind: 'planet',
      bg: null, ring: false,
    }, opts);
    const S = this.o.size;
    canvas.width = S; canvas.height = S;
    this.ctx = canvas.getContext('2d');
    this.img = this.ctx.createImageData(S, S);
    this.pal = this.o.palette.map(hexToRgb);
    this.bg = this.o.bg ? hexToRgb(this.o.bg) : null;
    this.noise = makeNoise(this.o.seed);
    this.bakeTexture();
    this.t = 0; this.running = false; this.last = 0;
    this.render(0);
  }

  bakeTexture() {
    // equirectangular height map, sampled each frame by lon/lat
    const W = 512, H = 256; this.tw = W; this.th = H;
    const tex = new Float32Array(W * H);
    const { fbm3, n3 } = this.noise;
    for (let j = 0; j < H; j++) {
      const lat = (j / (H - 1) - 0.5) * Math.PI;
      for (let i = 0; i < W; i++) {
        const lon = (i / W) * Math.PI * 2;
        const x = Math.cos(lat) * Math.cos(lon), y = Math.sin(lat), z = Math.cos(lat) * Math.sin(lon);
        let h;
        if (this.o.kind === 'moon') {
          h = fbm3(x * 2.2 + 9, y * 2.2, z * 2.2, 5);
          // craters: sharp pits from thresholded cell noise
          const c = n3(x * 7 + 3, y * 7, z * 7);
          if (c > 0.72) h -= (c - 0.72) * 2.4;
          if (c > 0.68 && c < 0.72) h += 0.12;
        } else {
          h = fbm3(x * 1.6 + 2, y * 1.6, z * 1.6, 5);
          const band = Math.sin(lat * 9 + fbm3(x * 3, y * 3, z * 3, 2) * 6) * 0.04;
          h += band;
        }
        tex[j * W + i] = h;
      }
    }
    this.tex = tex;
  }

  start() {
    if (this.running) return;
    this.running = true;
    const loop = (ts) => {
      if (!this.running) return;
      if (ts - this.last > 40) { // ~25fps is enough for a dithered body and saves cpu
        this.t += (ts - (this.last || ts)) / 1000;
        this.last = ts;
        this.render(this.t);
      }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }
  stop() { this.running = false; this.last = 0; }

  render(t) {
    const { size: S, squash, light, kind, speed } = this.o;
    const d = this.img.data, pal = this.pal, L = this.pal.length;
    const R = S * 0.46, cx = S / 2, cy = S / 2;
    const ll = Math.hypot(...light), lx = light[0] / ll, ly = light[1] / ll, lz = light[2] / ll;
    const rot = t * speed * Math.PI * 2;
    const tw = this.tw, th = this.th, tex = this.tex;
    for (let y = 0; y < S; y++) {
      for (let x = 0; x < S; x++) {
        const k = (y * S + x) * 4;
        const px = (x - cx) / R, py = (y - cy) / (R * squash);
        const r2 = px * px + py * py;
        if (r2 > 1) {
          if (this.bg) { d[k] = this.bg[0]; d[k + 1] = this.bg[1]; d[k + 2] = this.bg[2]; d[k + 3] = 255; }
          else d[k + 3] = 0;
          continue;
        }
        const pz = Math.sqrt(1 - r2);
        // rotate around Y
        const cr = Math.cos(rot), sr = Math.sin(rot);
        const wx = px * cr + pz * sr, wz = -px * sr + pz * cr, wy = py;
        let lon = Math.atan2(wz, wx); if (lon < 0) lon += Math.PI * 2;
        const lat = Math.asin(Math.max(-1, Math.min(1, wy)));
        const ti = ((lon / (Math.PI * 2)) * tw) | 0, tj = (((lat / Math.PI) + 0.5) * (th - 1)) | 0;
        const h = tex[tj * tw + (ti % tw)];
        let diff = px * lx + py * ly + pz * lz;
        diff = Math.max(0, diff);
        let v;
        if (kind === 'moon') {
          v = diff * (0.55 + h * 0.9);
        } else {
          const land = h > 0.52 ? 1 : 0;
          v = diff * (land ? 0.65 + (h - 0.52) * 2.2 : 0.38 + h * 0.25);
          // limb haze
          v += Math.pow(1 - pz, 3) * 0.35;
        }
        const idx = ditherIndex(v, x, y, L);
        const c = pal[idx];
        d[k] = c[0]; d[k + 1] = c[1]; d[k + 2] = c[2]; d[k + 3] = 255;
      }
    }
    this.ctx.putImageData(this.img, 0, 0);
  }
}

/* ---------- terrain tile with contour lines (static) ---------- */
export function renderTerrain(canvas, opts) {
  const o = Object.assign({ w: 240, h: 150, seed: 3, palette: ['#000', '#9A9E97', '#E4E6DF'], contour: '#000', scale: 3, levels: 11, mode: 'plain' }, opts);
  canvas.width = o.w; canvas.height = o.h;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(o.w, o.h);
  const d = img.data;
  const { fbm3, n3 } = makeNoise(o.seed);
  const pal = o.palette.map(hexToRgb), cc = hexToRgb(o.contour);
  const H = new Float32Array(o.w * o.h);
  for (let y = 0; y < o.h; y++) for (let x = 0; x < o.w; x++) {
    const u = x / o.w * o.scale, v = y / o.w * o.scale;
    let h = fbm3(u, v, 0.5, 5);
    if (o.mode === 'marsh') h = h * 0.6 + Math.abs(n3(u * 3, v * 3, 2) - 0.5) * 0.5;
    if (o.mode === 'outpost') {
      // terraced, man-made plateaus
      h = Math.round(h * 6) / 6 * 0.7 + h * 0.3;
    }
    H[y * o.w + x] = h;
  }
  for (let y = 0; y < o.h; y++) for (let x = 0; x < o.w; x++) {
    const i = y * o.w + x, k = i * 4, h = H[i];
    const band = Math.floor(h * o.levels);
    const right = x < o.w - 1 ? Math.floor(H[i + 1] * o.levels) : band;
    const down = y < o.h - 1 ? Math.floor(H[i + o.w] * o.levels) : band;
    let c;
    if (band !== right || band !== down) c = cc;
    else c = pal[ditherIndex((h - 0.25) * 1.8, x, y, pal.length)];
    d[k] = c[0]; d[k + 1] = c[1]; d[k + 2] = c[2]; d[k + 3] = 255;
  }
  if (o.mode === 'outpost') {
    // the Pinwheel: a radial structure drawn into the terrain
    const cx = o.w * 0.58, cy = o.h * 0.5;
    for (let a = 0; a < 4; a++) {
      const ang = a * Math.PI / 2 + 0.3;
      for (let r = 6; r < o.h * 0.42; r += 0.5) {
        const sw = r * 0.18;
        for (let s = -sw; s < 0; s += 0.5) {
          const px = Math.round(cx + Math.cos(ang) * r - Math.sin(ang) * s);
          const py = Math.round(cy + Math.sin(ang) * r + Math.cos(ang) * s);
          if (px < 0 || py < 0 || px >= o.w || py >= o.h) continue;
          const k = (py * o.w + px) * 4; const c = pal[0];
          d[k] = c[0]; d[k + 1] = c[1]; d[k + 2] = c[2];
        }
      }
    }
  }
  if (o.mode === 'hull') {
    // orbital hull plating: rigid panel seams over the terrain
    for (let y = 0; y < o.h; y++) for (let x = 0; x < o.w; x++) {
      if (x % 24 === 0 || y % 16 === 0 || ((x + y * 2) % 61 === 0)) {
        const k = (y * o.w + x) * 4; d[k] = cc[0]; d[k + 1] = cc[1]; d[k + 2] = cc[2];
      }
    }
  }
  ctx.putImageData(img, 0, 0);
}

/* ---------- signal static (animated) ---------- */
export class DitherStatic {
  constructor(canvas, opts) {
    this.o = Object.assign({ w: 200, h: 120, palette: ['#000', '#E4E6DF'] }, opts);
    canvas.width = this.o.w; canvas.height = this.o.h;
    this.ctx = canvas.getContext('2d');
    this.img = this.ctx.createImageData(this.o.w, this.o.h);
    this.pal = this.o.palette.map(hexToRgb);
    this.noise = makeNoise(11);
    this.t = 0; this.running = false; this.signal = 0; this.last = 0;
    this.render();
  }
  start() {
    if (this.running) return; this.running = true;
    const loop = (ts) => {
      if (!this.running) return;
      if (ts - this.last > 60) { this.last = ts; this.t += 0.06; this.render(); }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }
  stop() { this.running = false; }
  render() {
    const { w, h } = this.o, d = this.img.data, pal = this.pal, n = this.noise, t = this.t;
    const scan = (t * 22) % (h + 40) - 20;
    for (let y = 0; y < h; y++) {
      const tear = Math.sin(y * 0.3 + t * 7) > 0.97 ? (Math.random() * 14) | 0 : 0;
      for (let x = 0; x < w; x++) {
        const k = (y * w + x) * 4;
        let v = n.n3((x + tear) * 0.09, y * 0.09, t) * 0.55 + Math.random() * 0.45;
        const ds = Math.abs(y - scan);
        if (ds < 6) v += (6 - ds) / 10;
        // a faint carrier wave hidden in the noise (the distress call)
        const wave = h / 2 + Math.sin(x * 0.11 + t * 3) * h * 0.18 * this.signal * Math.sin(x * 0.013 + t);
        if (Math.abs(y - wave) < 1.2 && this.signal > 0.05) v = 1;
        const c = pal[ditherIndex(v * 0.85 - 0.1, x, y, pal.length)];
        d[k] = c[0]; d[k + 1] = c[1]; d[k + 2] = c[2]; d[k + 3] = 255;
      }
    }
    this.ctx.putImageData(this.img, 0, 0);
  }
}
