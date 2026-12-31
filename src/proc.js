/* Generación procedural: todo lo que aquí sale se calcula con una semilla, no hay imágenes guardadas.
   - ruido y azar repetible   - arte impreso único   - texturas de materiales   - curvas de nivel */
import * as THREE from 'three';

/* ---------- azar repetible y ruido ---------- */
export function rng(seed) {
  let a = seed >>> 0;
  const r = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  r.in = (a, b) => a + (b - a) * r(); r.int = (a, b) => Math.floor(r.in(a, b + 1)); r.pick = l => l[Math.floor(r() * l.length)];
  r.shuffle = l => { const o = [...l]; for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o; };
  return r;
}
const hash = (x, y, s) => { let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(s, 1274126177); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
export function noise(x, y, s = 0) {
  const X = Math.floor(x), Y = Math.floor(y), u = x - X, v = y - Y, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v);
  const p = hash(X, Y, s), q = hash(X + 1, Y, s), r = hash(X, Y + 1, s), t = hash(X + 1, Y + 1, s);
  return p + (q - p) * a + (r - p) * b + (p - q - r + t) * a * b;
}
export const fbm = (x, y, s = 0, o = 4) => { let v = 0, a = .5; for (let i = 0; i < o; i++) { v += a * noise(x, y, s + i * 17); x *= 2.03; y *= 2.03; a *= .5; } return v; };

/* ---------- materiales: relieve calculado ---------- */
const memo = new Map();
const once = (k, f) => { if (!memo.has(k)) memo.set(k, f()); return memo.get(k); };
function field(n, m, f, { color, rep = [1, 1] } = {}) {
  const c = document.createElement('canvas'); c.width = n; c.height = m; const x = c.getContext('2d'), d = x.createImageData(n, m);
  for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const v = f(i, j), o = (j * n + i) * 4; if (color) { const q = color(v, i, j); d.data[o] = q[0]; d.data[o + 1] = q[1]; d.data[o + 2] = q[2]; } else d.data[o] = d.data[o + 1] = d.data[o + 2] = Math.max(0, Math.min(255, v * 255)); d.data[o + 3] = 255; }
  x.putImageData(d, 0, 0);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); t.anisotropy = 4;
  if (color) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
const tile = (f, n) => (i, j) => { const u = i / n, v = j / n, a = f(i, j), b = f(i - n, j), c = f(i, j - n), d = f(i - n, j - n); return (a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + d * u) * v; };
export const weave = (r = 14) => once('weave' + r, () => field(64, 64, (i, j) => { const a = Math.floor(i / 8), b = Math.floor(j / 8), h = (a + b) % 2, u = (i % 8) / 8, v = (j % 8) / 8; return .25 + .6 * Math.sin((h ? u : v) * Math.PI) * (.75 + .25 * Math.sin((h ? v : u) * Math.PI)) + noise(i * .7, j * .7) * .12; }, { rep: [r, r] }));
export const grain = (r = 4) => once('grain' + r, () => field(128, 128, tile((i, j) => fbm(i * .22, j * .22, 5) * .7 + noise(i, j, 8) * .3, 128), { rep: [r, r] }));
export const brushed = (r = 2) => once('brush' + r, () => field(256, 64, tile((i, j) => .35 + noise(i * .035, j * 1.7, 3) * .4 + noise(i * .12, j * 3.1, 9) * .25, 256), { rep: [r, r * 2] }));
export const woodMap = () => once('wood', () => {
  const f = (i, j) => { const x = i / 256, y = j / 256, w = fbm(x * 2.2, y * 9, 2) * 1.8, ring = Math.sin((y * 9 + w) * 6.283) * .5 + .5; return ring * .55 + noise(i * .05, j * 1.4, 4) * .3 + noise(i * .3, j * .9, 6) * .15; };
  return field(256, 256, tile(f, 256), { color: v => [214 - v * 62, 160 - v * 62, 104 - v * 52] });
});

/* ---------- superficies PBR: de un mismo relieve salen color, normales y rugosidad (G) + metal (B) ---------- */
function noiseT(x, y, p, s) {                                                     // ruido que se repite cada p celdas, para que el mosaico no tenga costura
  const X = Math.floor(x), Y = Math.floor(y), u = x - X, v = y - Y, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v), m = q => ((q % p) + p) % p;
  const A = hash(m(X), m(Y), s), B = hash(m(X + 1), m(Y), s), C = hash(m(X), m(Y + 1), s), D = hash(m(X + 1), m(Y + 1), s); return A + (B - A) * a + (C - A) * b + (A - B - C + D) * a * b;
}
const fbmT = (u, v, p, s, o = 4) => { let r = 0, a = .5; for (let i = 0; i < o; i++) { r += a * noiseT(u * p, v * p, p, s + i * 17); p *= 2; a *= .5; } return r; };
const bytes = (n, f, srgb) => {
  const d = new Uint8Array(n * n * 4); for (let i = 0; i < n * n; i++) { const c = f(i % n, i / n | 0, i); d[i * 4] = c[0]; d[i * 4 + 1] = c[1]; d[i * 4 + 2] = c[2]; d[i * 4 + 3] = 255; }
  const t = new THREE.DataTexture(d, n, n); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t;
};
export function normals(n, H, k) {
  return bytes(n, (i, j) => { const l = H[j * n + (i + n - 1) % n], r = H[j * n + (i + 1) % n], d = H[(j + n - 1) % n * n + i], u = H[(j + 1) % n * n + i], x = (l - r) * k, y = (d - u) * k, q = 127.5 / Math.hypot(x, y, 1); return [127.5 + x * q, 127.5 + y * q, 127.5 + q]; });
}
export const packed = (n, f) => bytes(n, f);
function pbr(n, height, color, rough, k) {
  const H = new Float32Array(n * n), hue = new Float32Array(n * n); for (let i = 0; i < n * n; i++) { const q = height((i % n) / n, (i / n | 0) / n); H[i] = q[0]; hue[i] = q[1]; }
  const map = bytes(n, (i, j, o) => { const c = Math.max(0, Math.min(255, color(H[o], hue[o]) * 255)); return [c, c, c]; }, true), rm = bytes(n, (i, j, o) => [0, Math.max(0, Math.min(255, rough(H[o], hue[o]) * 255)), 0]);
  return { map, normalMap: normals(n, H, k), roughnessMap: rm };
}
export const asphalt = () => once('asphalt', () => pbr(256, (u, v) => { const g = fbmT(u, v, 48, 3, 2), m = fbmT(u, v, 4, 9, 3), c = Math.abs(fbmT(u, v, 3, 21, 4) - .47); return [g * .8 - (c < .006 ? .35 : 0), m]; }, (h, m) => .7 + h * .3 + (m - .45) * .28, (h, m) => .95 - m * .3, 2.2));
export const paving = () => once('paving', () => pbr(256, (u, v) => { const a = u * 4, b = v * 4, x = a % 1, y = b % 1, e = Math.min(x, y, 1 - x, 1 - y), id = hash(a | 0, b | 0, 5); return [Math.min(1, e * 26) * .9 + fbmT(u, v, 32, 4, 2) * .16 + id * .05, id * .5 + fbmT(u, v, 5, 8, 3) * .6]; }, (h, m) => .62 + Math.min(1, h) * .26 + (m - .5) * .14, (h, m) => .82 - m * .2, 2.4));
export const plaster = () => once('plaster', () => pbr(128, (u, v) => [fbmT(u, v, 24, 6, 3), fbmT(u, v, 3, 2, 3)], (h, m) => .88 + h * .08 + (m - .45) * .16, (h, m) => .72 + h * .24, 1.1));
export const turf = () => once('turf', () => pbr(256, (u, v) => [fbmT(u, v, 40, 12, 3), fbmT(u, v, 4, 14, 4)], (h, m) => .5 + h * .5 + (m - .45) * .5, () => .95, 2.6));

/* ---------- arte impreso: cinco familias de diseño, infinitas variantes ---------- */
const C = { navy: '#062f5e', blue: '#35a2db', yellow: '#ffe100', magenta: '#de087c', green: '#96be2a', orange: '#f58220', white: '#ffffff' };
const PALS = [
  [C.yellow, C.magenta, C.green, C.blue, C.navy], [C.blue, C.yellow, C.orange, C.magenta, C.navy], [C.green, C.yellow, C.blue, C.magenta, C.navy],
  [C.magenta, C.orange, C.yellow, C.blue, C.navy], [C.orange, C.yellow, C.magenta, C.blue, C.navy]
];
function dots(c, x, y, w, h, color, step) {
  c.fillStyle = color;
  for (let j = 0, r = 0; j <= h; j += step * .5, r++) for (let i = (r % 2) * step / 2; i < w + step; i += step) { const q = step * .5 * (j / h); if (q > .5) { c.beginPath(); c.arc(x + i, y + j, q, 0, 7); c.fill(); } }
}
const ART = {
  olas(c, w, h, y0, R, p, u) {
    const ph = r => r.in(0, 6.28), f = u.in(4.5, 7.5), a = R * u.in(.3, .5), z = ph(u), dir = u() < .5 ? -1 : 1;
    dots(c, 0, y0 - R * 1.4, w, R * 1.9, p[3], R * .15);
    const band = (h - y0) / 5.4;
    p.forEach((k, i) => { c.fillStyle = k; c.beginPath(); c.moveTo(0, h); for (let q = 0; q <= 90; q++) { const s = q / 90; c.lineTo(s * w, y0 + i * band * (1 + .25 * Math.sin(s * 5 + i)) + Math.sin(dir * s * f + z + i * .25) * a + Math.sin(s * f * 1.8 + z * 2 + i * .45) * a * .25); } c.lineTo(w, h); c.fill(); });
  },
  mosaico(c, w, h, y0, R, p, u) {
    const n = Math.max(5, Math.round(w / R / .92)), s = w / n, top = y0 - s * .9, rows = Math.ceil((h - top) / s), cols = [...p, C.white];
    for (let i = 0; i < n; i++) for (let j = 0; j < rows; j++) {
      if (j < 2 && noise(i * .9, j * 2, u.seed) > (j ? .72 : .42)) continue;
      const x = i * s, y = top + j * s, [a, b, d] = u.shuffle(cols), t = u.int(0, 7), rot = u.int(0, 3);
      c.save(); c.beginPath(); c.rect(x - .5, y - .5, s + 1, s + 1); c.clip(); c.translate(x + s / 2, y + s / 2); c.rotate(rot * Math.PI / 2); c.translate(-s / 2, -s / 2);
      c.fillStyle = a; c.fillRect(-1, -1, s + 2, s + 2); c.fillStyle = b;
      const arc = (X, Y, r) => { c.beginPath(); c.arc(X, Y, r, 0, 7); c.fill(); };
      if (t === 0) arc(0, 0, s); else if (t === 1) { arc(s / 2, s / 2, s * .4); c.fillStyle = d; arc(s / 2, s / 2, s * .18); }
      else if (t === 2) { for (const [r, k] of [[1, b], [.75, a], [.5, d], [.25, a]]) { c.fillStyle = k; arc(0, 0, s * r); } }
      else if (t === 3) { c.beginPath(); c.moveTo(0, 0); c.lineTo(s, 0); c.lineTo(0, s); c.fill(); }
      else if (t === 4) { for (let k = 0; k < 4; k++) for (let m = 0; m < 4; m++) if ((k + m) % 2) c.fillRect(k * s / 4, m * s / 4, s / 4 + .5, s / 4 + .5); }
      else if (t === 5) { for (let k = 0; k < 4; k++) c.fillRect(0, k * s / 4, s, s / 8); }
      else if (t === 6) { arc(s / 2, 0, s / 2); c.fillStyle = d; arc(s / 2, s, s / 2); }
      else dots(c, 0, 0, s, s, b, s / 5);
      c.restore();
    }
  },
  relieve(c, w, h, y0, R, p, u) {
    dots(c, 0, y0 - R * 1.1, w, R * 1.6, p[0], R * .15);
    c.save(); c.beginPath(); c.moveTo(0, h); const z = u.in(0, 6); for (let q = 0; q <= 80; q++) c.lineTo(q / 80 * w, y0 + Math.sin(q / 80 * 5 + z) * R * .3); c.lineTo(w, h); c.clip();
    c.fillStyle = p[4]; c.fillRect(0, 0, w, h);
    const cols = [p[3], C.white, p[1], p[0], p[2], p[4], p[3], p[0]];
    for (let b = 0; b < 4; b++) {
      const x = w * (b + u.in(.1, .9)) / 4, y = u.in(y0 + R * .3, h), s = u.int(0, 9999), m = R * u.in(1.5, 2.4);
      for (let l = 0; l < 9; l++) { const r = m * (1 - l / 9); c.fillStyle = cols[(l + b) % cols.length]; c.beginPath(); for (let q = 0; q <= 100; q++) { const a = q / 100 * 6.2832, k = r * (.72 + .6 * noise(Math.cos(a) * 1.3 + 5 + l * .05, Math.sin(a) * 1.3 + 5, s)); c.lineTo(x + Math.cos(a) * k * 1.35, y + Math.sin(a) * k); } c.fill(); }
    }
    c.restore();
  },
  corrientes(c, w, h, y0, R, p, u) {
    const s = u.int(0, 9999), n = Math.round(w / R * 15); c.lineCap = 'round';
    for (let i = 0; i < n * 2; i++) {
      let x = u.in(-.1, 1.05) * w, y = y0 + Math.pow(u(), .8) * (h - y0 + R * .4); const k = Math.floor(noise(x / w * 3.2, y / h * 4, s + 3) * 6.4);
      c.strokeStyle = [...p, C.magenta, C.yellow][k % 7]; c.lineWidth = R * u.in(.035, .12); c.beginPath(); c.moveTo(x, y);
      for (let q = 0; q < 46; q++) { const a = (noise(x / R * .32, y / R * .42, s) - .5) * 3.4; x += Math.cos(a) * R * .06; y += Math.sin(a) * R * .06; if (y < y0 - R * .75) break; c.lineTo(x, y); }
      c.stroke();
    }
  },
  tropico(c, w, h, y0, R, p, u) {
    const g = c.createLinearGradient(0, y0 - R * .2, 0, h), sky = u.pick([[C.yellow, C.orange, C.magenta], [C.blue, '#8fd3f5', C.yellow], [C.magenta, '#ff7a3c', C.yellow]]);
    sky.forEach((k, i) => g.addColorStop(i / 2, k)); dots(c, 0, y0 - R * 1.2, w, R * 1.25, sky[0], R * .15); c.fillStyle = g; c.fillRect(0, y0 - 1, w, h);
    const sx = u.in(.3, .75) * w, sr = R * u.in(.75, 1.05), sy = y0 + (h - y0) * .42; c.fillStyle = C.white; c.beginPath(); c.arc(sx, sy, sr, 0, 7); c.fill();
    const s = u.int(0, 9999); [C.blue, C.green, '#0e5aa0', C.navy].forEach((k, i) => { c.fillStyle = k; c.beginPath(); c.moveTo(0, h); for (let q = 0; q <= 120; q++) { const t = q / 120; c.lineTo(t * w, y0 + (h - y0) * (.42 + i * .16) - (fbm(t * (3 + i), i * 7, s) - .4) * R * 1.8); } c.lineTo(w, h); c.fill(); });
    const palm = (x, y, z, col) => {
      c.strokeStyle = c.fillStyle = col; c.lineWidth = z * .07; c.lineCap = 'round'; const b = u.in(-.25, .25) * z; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + b * .2, y - z * .5, x + b, y - z); c.stroke();
      for (let i = 0; i < 11; i++) { const a = -Math.PI * (i / 10) + u.in(-.1, .1), l = z * u.in(.5, .68), ex = x + b + Math.cos(a) * l, ey = y - z + Math.sin(a) * l * .62 + l * .42; c.beginPath(); c.moveTo(x + b, y - z); c.quadraticCurveTo(x + b + Math.cos(a) * l * .55, y - z + Math.sin(a) * l * .9 - z * .05, ex, ey); c.quadraticCurveTo(x + b + Math.cos(a) * l * .45, y - z + Math.sin(a) * l * .78 + z * .015, x + b, y - z); c.fill(); }
    };
    for (let i = 0; i < 7; i++) palm(w * (i + u.in(.15, .85)) / 7, h + R * .1, R * u.in(1.1, 1.9), i % 2 ? '#04224a' : C.navy);
  }
};
export const FAMILIES = Object.keys(ART);
/* dibuja un diseño nuevo desde y0 hasta el borde inferior; R = px por unidad */
export function printArt(c, w, h, y0, R, seed) {
  const u = rng(seed); u.seed = seed % 997; const f = FAMILIES[seed % FAMILIES.length];
  c.save(); ART[f](c, w, h, y0, R, u.pick(PALS), u); c.restore();
}

/* ---------- curvas de nivel (marching squares) → formas para extruir ---------- */
export function contours(val, nx, ny, level, map) {
  const segs = new Map(), key = (x, y) => Math.round(x * 512) + '_' + Math.round(y * 512), at = (i, j) => i < 0 || j < 0 || i >= nx || j >= ny ? -1 : val[j * nx + i];
  const add = (a, b) => { const k = key(...a); if (!segs.has(k)) segs.set(k, []); segs.get(k).push([a, b]); };
  for (let j = -1; j < ny; j++) for (let i = -1; i < nx; i++) {
    const a = at(i, j), b = at(i + 1, j), d = at(i + 1, j + 1), e = at(i, j + 1), m = (a > level) | (b > level) << 1 | (d > level) << 2 | (e > level) << 3; if (!m || m === 15) continue;
    const L = (p, q) => (level - p) / (q - p), S = [i + L(a, b), j], E = [i + 1, j + L(b, d)], N = [i + L(e, d), j + 1], O = [i, j + L(a, e)];
    ({ 1: [[S, O]], 2: [[E, S]], 3: [[E, O]], 4: [[N, E]], 5: [[S, O], [N, E]], 6: [[N, S]], 7: [[N, O]], 8: [[O, N]], 9: [[S, N]], 10: [[E, S], [O, N]], 11: [[E, N]], 12: [[O, E]], 13: [[S, E]], 14: [[O, S]] })[m].forEach(q => add(...q));
  }
  const loops = [];
  while (segs.size) {
    const [k0, l0] = segs.entries().next().value, path = []; let cur = l0[0][0], k = k0;
    for (let n = 0; n < 2e4; n++) { const l = segs.get(k); if (!l) break; const s = l.pop(); if (!l.length) segs.delete(k); path.push(cur); cur = s[1]; k = key(...cur); if (k === k0) break; }
    if (path.length > 7) loops.push(path);
  }
  const smooth = p => p.map((q, i) => { const a = p[(i + p.length - 1) % p.length], b = p[(i + 1) % p.length]; return new THREE.Vector2(...map((a[0] + q[0] * 2 + b[0]) / 4, (a[1] + q[1] * 2 + b[1]) / 4)); });
  const pts = loops.map(smooth).map(p => ({ p, a: THREE.ShapeUtils.area(p) })), big = pts.reduce((m, q) => Math.abs(q.a) > Math.abs(m) ? q.a : m, 0), sign = Math.sign(big);
  const outs = pts.filter(q => q.a * sign > .012).map(q => ({ shape: new THREE.Shape(q.p), p: q.p }));
  const inside = (v, poly) => { let r = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) if ((poly[i].y > v.y) !== (poly[j].y > v.y) && v.x < (poly[j].x - poly[i].x) * (v.y - poly[i].y) / (poly[j].y - poly[i].y) + poly[i].x) r = !r; return r; };
  pts.filter(q => q.a * sign < -.012).forEach(q => { const o = outs.find(s => inside(q.p[0], s.p)); if (o) o.shape.holes.push(new THREE.Path(q.p)); });
  return outs.map(o => o.shape);
}

/* ---------- luz de estudio: cajas de luz en vez de un cuarto genérico ---------- */
export function studio() {
  const s = new THREE.Scene(), b = (w, h, d, x, y, z, v, col = '#fff') => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(v) })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); return m; };
  s.add(new THREE.Mesh(new THREE.SphereGeometry(30, 32, 16), new THREE.MeshBasicMaterial({ color: new THREE.Color(.62, .65, .7), side: THREE.BackSide })));
  b(11, 7, .2, -9, 13, 9, 7); b(2.2, 14, .2, 15, 2, 6, 5, '#e8f3ff'); b(2, 12, .2, -16, 0, 4, 3.2, '#fff4e2'); b(9, 2, .2, 5, 15, -6, 4); b(16, 16, .2, 0, -14, 4, .75, '#dfeaf5');
  return s;
}

/* ---------- sombras con penumbra real (PCSS): nítidas al contacto, suaves al alejarse ----------
   Se reemplaza el filtro básico de three. shadowRadius = píxeles del mapa por unidad de profundidad. */
export function softShadows(taps) {
  const k = 'shadowmap_pars_fragment', src = THREE.ShaderChunk[k], tag = 'float getShadow( sampler2D shadowMap', i = src.lastIndexOf(tag);
  if (i < 0) return false;
  const open = src.indexOf('{', i); let d = 1, e = open + 1; while (d && e < src.length) { if (src[e] === '{') d++; if (src[e] === '}') d--; e++; }
  const body = `{
    shadowCoord.xyz /= shadowCoord.w; shadowCoord.z += shadowBias;
    if ( shadowCoord.x < 0. || shadowCoord.x > 1. || shadowCoord.y < 0. || shadowCoord.y > 1. || shadowCoord.z > 1. ) return 1.;
    vec2 px = 1. / shadowMapSize; const int TB = JP_B, TS = JP_S; float bias = .15 / shadowRadius; float phi = 6.2832 * fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( .06711056, .00583715 ) ) ) );
    float sum = 0., n = 0., search = shadowRadius * .055;
    for ( int i = 0; i < TB; i ++ ) { float f = float( i ), r = sqrt( ( f + .5 ) / float( TB ) ), a = f * 2.39996 + phi; float z = textureLod( shadowMap, shadowCoord.xy + vec2( cos( a ), sin( a ) ) * r * search * px, 0. ).r; if ( z < shadowCoord.z - r * search * bias ) { sum += z; n += 1.; } }
    if ( n < .5 ) return 1.;
    float pen = clamp( ( shadowCoord.z - sum / n ) * shadowRadius, 1.3, search ), lit = 0.;
    for ( int i = 0; i < TS; i ++ ) { float f = float( i ), r = sqrt( ( f + .5 ) / float( TS ) ), a = f * 2.39996 + phi; lit += step( shadowCoord.z - r * pen * bias, textureLod( shadowMap, shadowCoord.xy + vec2( cos( a ), sin( a ) ) * r * pen * px, 0. ).r ); }
    return mix( 1., lit / float( TS ), shadowIntensity );
  }`;
  THREE.ShaderChunk[k] = `#ifndef JP_S\n#define JP_S ${taps}\n#define JP_B 10\n#endif\n` + src.slice(0, open) + body + src.slice(e);
  layered(k); return true;
}
/* ---------- sombras por capas para el recorrido (tres luces = tres mapas de UN mismo sol) ----------
   0 = ciudad fija, 1 = tienda fija, 2 = lo que se mueve. Las fijas se calculan una vez: no se arrastran ni tiemblan con la cámara.
   Filtro de tienda 5x5 con comparación de la GPU (9 lecturas): suave y sin grano. */
function layered(k) {
  const C = THREE.ShaderChunk, l = 'lights_fragment_begin', decl = 'uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];', a = C[l].indexOf('#pragma unroll_loop_start', C[l].indexOf('DirectionalLight directionalLight;')), z = C[l].indexOf('#pragma unroll_loop_end', a) + '#pragma unroll_loop_end'.length;
  C[k] = C[k].replace(decl, `
    #if NUM_DIR_LIGHT_SHADOWS == 3
      uniform sampler2DShadow directionalShadowMap[ 3 ];
      float layer( sampler2DShadow m, vec4 c, vec2 size, float bias ) {
        vec3 p = c.xyz / c.w; vec2 e = min( p.xy, 1. - p.xy ); float b = min( e.x, e.y ); p.z += bias; if ( b <= 0. || p.z >= 1. ) return 1.;
        vec2 uv = p.xy * size, base = floor( uv + .5 ), s = uv + .5 - base, px = 1. / size; base = ( base - .5 ) * px;
        vec3 wx = vec3( 4. - 3. * s.x, 7., 1. + 3. * s.x ), wy = vec3( 4. - 3. * s.y, 7., 1. + 3. * s.y ), ox = vec3( ( 3. - 2. * s.x ) / wx.x - 2., ( 3. + s.x ) / 7., s.x / wx.z + 2. ) * px.x, oy = vec3( ( 3. - 2. * s.y ) / wy.x - 2., ( 3. + s.y ) / 7., s.y / wy.z + 2. ) * px.y;
        #define JT( i, j ) wx[ i ] * wy[ j ] * textureLod( m, vec3( base + vec2( ox[ i ], oy[ j ] ), p.z ), 0. )
        float r = ( JT( 0, 0 ) + JT( 1, 0 ) + JT( 2, 0 ) + JT( 0, 1 ) + JT( 1, 1 ) + JT( 2, 1 ) + JT( 0, 2 ) + JT( 1, 2 ) + JT( 2, 2 ) ) / 144.;
        return mix( 1., r, smoothstep( 0., .06, b ) );
      }
    #else
      ${decl}
    #endif`);
  const one = i => `layer( directionalShadowMap[ ${i} ], vDirectionalShadowCoord[ ${i} ], directionalLightShadows[ ${i} ].shadowMapSize, directionalLightShadows[ ${i} ].shadowBias )`;
  C[l] = C[l].slice(0, a) + `
    #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS == 3
      directionalLight = directionalLights[ 0 ]; getDirectionalLightInfo( directionalLight, directLight );
      if ( receiveShadow && dot( geometryNormal, directLight.direction ) > 0. ) directLight.color *= ${one(0)} * ${one(1)} * ${one(2)};
      RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
    #else
    ` + C[l].slice(a, z) + '\n    #endif\n' + C[l].slice(z);
}
/* luz que solo aporta su mapa de sombras; box = [izq, der, abajo, arriba, cerca, lejos] visto desde el sol */
export function shadowLayer(light, w, h) {
  const s = light.shadow, m = s.map = new THREE.WebGLRenderTarget(w, h), d = m.depthTexture = new THREE.DepthTexture(w, h, THREE.UnsignedIntType);
  d.format = THREE.DepthFormat; d.compareFunction = THREE.LessEqualCompare; d.minFilter = d.magFilter = THREE.LinearFilter; s.mapSize.set(w, h); light.castShadow = true; s.autoUpdate = false; return light;
}
