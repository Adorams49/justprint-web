/* Herramientas de modelado: materiales, texturas impresas y piezas básicas. */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { toCreasedNormals, mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { LOGO } from './shapes.js';
import { printArt, weave, grain, brushed, woodMap } from './proc.js';

export const INK = { navy: '#062f5e', blue: '#35a2db', yellow: '#ffe100', magenta: '#de087c', green: '#96be2a', white: '#ffffff' };
const LOGO_W = 856, LOGO_H = 471;
export const BASE = document.documentElement.dataset.base || '';                    // '' en el inicio, '../' en servicios/, '/' en 404
export const IMG = BASE + 'assets/img/';

/* ---------- materiales ---------- */
const cache = new Map();
export function mat(color, o = {}) {
  const key = color + JSON.stringify(o);
  if (!cache.has(key)) cache.set(key, new THREE.MeshStandardMaterial({ color, roughness: .55, metalness: 0, ...o }));
  return cache.get(key);
}
const special = {}, keep = (k, f) => (special[k] ||= f());
export const steel = () => keep('steel', () => new THREE.MeshStandardMaterial({ color: '#c3ccd4', metalness: 1, roughness: .34, roughnessMap: brushed(), bumpMap: brushed(), bumpScale: .25 }));
export const alu = () => keep('alu', () => new THREE.MeshStandardMaterial({ color: '#e6ebef', metalness: .9, roughness: .42, bumpMap: brushed(3), bumpScale: .3 }));
export const wood = () => keep('wood', () => new THREE.MeshPhysicalMaterial({ map: woodMap(), roughness: .6, bumpMap: woodMap(), bumpScale: .6, clearcoat: .25, clearcoatRoughness: .5 }));
export const plastic = c => keep('p' + c, () => new THREE.MeshPhysicalMaterial({ color: c, roughness: .42, clearcoat: .7, clearcoatRoughness: .22, bumpMap: grain(6), bumpScale: .12 }));
export const lacquer = c => keep('l' + c, () => new THREE.MeshPhysicalMaterial({ color: c, roughness: .28, clearcoat: 1, clearcoatRoughness: .06 }));
export const canvasCloth = map => new THREE.MeshPhysicalMaterial({ map, roughness: .9, specularIntensity: .2, bumpMap: weave(16), bumpScale: .9 });
/* tinta sobre papel o lona: casi sin reflejo, para que el color impreso se vea fiel */
export const paper = (map, o = {}) => new THREE.MeshPhysicalMaterial({ map, roughness: .8, specularIntensity: .12, side: THREE.DoubleSide, shadowSide: THREE.DoubleSide, ...o });
export const clear = (color = '#dff3ff', opacity = .3) => new THREE.MeshPhysicalMaterial({ color, transparent: true, opacity, roughness: .04, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false, forceSinglePass: true });      // en dos pasadas three compila a medio dibujo y se traba

/* ---------- piezas ---------- */
export function mesh(geo, m, x = 0, y = 0, z = 0) {
  const o = new THREE.Mesh(geo, m);
  o.position.set(x, y, z); o.castShadow = o.receiveShadow = true;
  return o;
}
export const box = (w, h, d, m, x, y, z, r = Math.min(w, h, d) * .12) => mesh(new RoundedBoxGeometry(w, h, d, 3, r), m, x, y, z);
export const cyl = (r, h, m, x, y, z, r2 = r, seg = 32) => mesh(new THREE.CylinderGeometry(r, r2, h, seg), m, x, y, z);
export const plane = (w, h, m, x, y, z, sx = 1, sy = 1) => mesh(new THREE.PlaneGeometry(w, h, sx, sy), m, x, y, z);
export function rod(a, b, r, m, seg = 8) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A);
  const o = mesh(new THREE.CylinderGeometry(r, r, d.length(), seg), m);
  o.position.copy(A).addScaledVector(d, .5);
  o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  return o;
}
/* junta las piezas quietas que comparten material en una sola malla: la tienda pasa de cientos de dibujos a unas decenas.
   moving = piezas que se animan y deben seguir sueltas */
export function fuse(root, moving = []) {
  root.updateWorldMatrix(true, true); const inv = root.matrixWorld.clone().invert(), sets = new Map(), gone = new Set(), M = new THREE.Matrix4();
  (function walk(o) {
    if (moving.includes(o)) return; o.children.forEach(walk);
    if (!o.isMesh || o.isInstancedMesh || [o.material].flat().some(m => m.transparent)) return; gone.add(o); const gs = o.geometry.groups;
    (Array.isArray(o.material) ? gs.map(q => [o.material[q.materialIndex], q]) : [[o.material, null]]).forEach(([m, q]) => { const k = [m.uuid, o.castShadow, o.receiveShadow].join(); if (!sets.has(k)) sets.set(k, { m, l: [] }); sets.get(k).l.push([o, q]); });
  })(root);
  for (const { m, l } of sets.values()) {
    const names = ['position', 'normal', 'uv', ...(m.vertexColors ? ['color'] : [])];
    const g = mergeGeometries(l.map(([o, q]) => {
      const s = o.geometry, n = s.attributes.position.count, c = new THREE.BufferGeometry(); for (const a of names) c.setAttribute(a, s.attributes[a] ? s.attributes[a].clone() : new THREE.BufferAttribute(new Float32Array(n * 2), 2));
      const all = s.index ? Array.from(s.index.array) : [...Array(n).keys()]; c.setIndex(q ? all.slice(q.start, q.start + q.count) : all); return c.applyMatrix4(M.multiplyMatrices(inv, o.matrixWorld));
    }));
    const o = mesh(g, m); o.castShadow = l[0][0].castShadow; o.receiveShadow = l[0][0].receiveShadow; root.add(o);
  }
  for (const o of gone) for (const c of [...o.children]) if (!gone.has(c)) root.attach(c);                                  // lo que no se junta no se pierde con su pieza
  gone.forEach(o => o.removeFromParent());
  return root;
}
export function group(...c) { const g = new THREE.Group(); g.add(...c.flat()); return g; }
export const put = (o, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { o.position.set(x, y, z); o.rotation.set(rx, ry, rz); return o; };

/* ---------- texturas ---------- */
let aniso = 8;
export const setAniso = n => { aniso = n; };
export function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso;
  return t;
}
const loader = new THREE.ImageBitmapLoader().setOptions({ imageOrientation: 'flipY', premultiplyAlpha: 'none' }), imgs = new Map();
let ready = () => {};
export const onPhoto = f => { ready = f; };
/* foto del sitio; aspect recorta como "cover" */
export function photo(name, aspect) {
  const key = name + (aspect || '');
  if (imgs.has(key)) return imgs.get(key);
  const t = new THREE.Texture(); t.flipY = false; loader.load(IMG + name, bmp => { t.image = bmp; if (aspect) cover(t, aspect); t.needsUpdate = true; ready(t); });   // se decodifica fuera del hilo principal: subirla no traba
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso;
  imgs.set(key, t);
  return t;
}
export function cover(t, aspect) {
  if (!t.image) return;
  const a = t.image.width / t.image.height;
  t.repeat.set(Math.min(1, aspect / a), Math.min(1, a / aspect));
  t.offset.set((1 - t.repeat.x) / 2, (1 - t.repeat.y) / 2);
}

/* logo dibujado con sus trazos; letters = color de las letras */
export function drawLogo(ctx, cx, cy, w, letters = INK.white, only) {
  const s = w / LOGO_W;
  ctx.save(); ctx.translate(cx, cy); ctx.scale(s, -s);
  for (const l of LOGO) {
    ctx.beginPath();
    for (const p of [l.p, ...l.h]) { for (let i = 0; i < p.length; i += 2) ctx[i ? 'lineTo' : 'moveTo'](p[i], p[i + 1]); ctx.closePath(); }
    ctx.fillStyle = only || (l.c === 'white' ? letters : { magenta: INK.magenta, yellow: INK.yellow, green: INK.green, cyan: INK.blue }[l.c]);
    ctx.fill('evenodd');
  }
  ctx.restore();
}
export function logoShapes() {
  return LOGO.map(l => {
    const v = p => { const o = []; for (let i = 0; i < p.length; i += 2) o.push(new THREE.Vector2(p[i], p[i + 1])); return o; };
    const s = new THREE.Shape(v(l.p)); s.holes = l.h.map(h => new THREE.Path(v(h)));
    return { color: l.c, shape: s };
  });
}

/* Muestras de impresión: olas, cuadros y medios tonos en los colores de la marca */
export function halftone(ctx, x, y, w, h, color, step, dir = 1) {
  ctx.fillStyle = color;
  for (let j = 0, r = 0; j < h + step; j += step * .5, r++) for (let i = (r % 2) * step / 2; i < w + step; i += step) {
    const k = dir > 0 ? j / h : 1 - j / h, q = step * .52 * Math.max(0, Math.min(1, k));
    if (q > .4) { ctx.beginPath(); ctx.arc(x + i, y + j, q, 0, 7); ctx.fill(); }
  }
}
export function waves(ctx, w, h, y0, colors, band, amp, phase = 0) {
  colors.forEach((c, i) => {
    ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(0, h);
    for (let q = 0; q <= 60; q++) {
      const u = q / 60, x = u * w;
      ctx.lineTo(x, y0 + i * band * (1 + .25 * Math.sin(u * 5 + i)) + Math.sin(u * 6.3 + phase + i * .22) * amp + Math.sin(u * 11 + phase * 2 + i * .4) * amp * .25);
    }
    ctx.lineTo(w, h); ctx.fill();
  });
}
const SETS = [
  ['#ffffff', [INK.yellow, INK.magenta, INK.navy, INK.blue]],
  [INK.yellow, [INK.magenta, '#ffffff', INK.blue, INK.navy]],
  [INK.magenta, [INK.yellow, INK.green, '#ffffff', INK.navy]],
  [INK.navy, [INK.blue, '#ffffff', INK.yellow, INK.magenta]],
  [INK.green, [INK.navy, INK.yellow, '#ffffff', INK.magenta]],
  [INK.blue, ['#ffffff', INK.navy, INK.yellow, INK.magenta]]
];
const arts = new Map();
export function art(aspect = 1, variant = 0, logo = null) {
  const key = [aspect, variant, logo].join();
  if (arts.has(key)) return arts.get(key);
  const W = aspect >= 1 ? 1024 : Math.round(1024 * aspect), H = Math.round(W / aspect);
  const t = canvasTex(W, H, (c, w, h) => {
    const [bg, cols] = SETS[variant % SETS.length], m = Math.min(w, h);
    c.fillStyle = bg; c.fillRect(0, 0, w, h);
    halftone(c, 0, 0, w, h * .4, cols[0], m / 22, -1);
    printArt(c, w, h, h * .34, m / 3.1, [240, 101, 502, 13, 84, 60][variant % 6] + Math.round(aspect * 100) * 5);   // diseño procedural fijo por pieza
    if (logo) {
      const lw = Math.min(w * .78, h * 1.1), lh = lw * LOGO_H / LOGO_W;
      c.fillStyle = INK.navy; c.beginPath(); c.roundRect(w / 2 - lw * .56, h * logo - lh * .66, lw * 1.12, lh * 1.32, lw * .06); c.fill();
      drawLogo(c, w / 2, h * logo, lw);
    }
  });
  arts.set(key, t); return t;
}

/* ---------- logo en volumen (letras encajueladas) ----------
   width en unidades; .userData.glow(0..1, k) enciende la luz; k > 1 la vuelve HDR para que resplandezca */
let geoCache = null; const halos = new Map();
function logoGeos(depth) {
  if (!geoCache) geoCache = new Map();
  if (!geoCache.has(depth)) geoCache.set(depth, logoShapes().map(({ color, shape }) => ({
    color, geo: toCreasedNormals(new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: 4, bevelSize: 3, bevelOffset: -3, bevelSegments: 2, curveSegments: 1 }), .6)
  })));
  return geoCache.get(depth);
}
export function logo3D(width, { depth = 46, side = '#dfe6ec', halo = '#bfe6ff', metal = .6 } = {}) {
  const g = new THREE.Group(), inner = new THREE.Group(), k = width / LOGO_W;
  const faces = {}, sideM = new THREE.MeshStandardMaterial({ color: side, metalness: metal, roughness: .35 });
  for (const { color, geo } of logoGeos(depth)) {
    const c = { white: '#ffffff', magenta: INK.magenta, yellow: INK.yellow, green: INK.green, cyan: INK.blue }[color];
    faces[color] ||= new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0, roughness: .35 });
    inner.add(mesh(geo, [faces[color], sideM]));
  }
  inner.scale.setScalar(k); g.add(inner);
  const hw = width * 1.5, hh = hw * .75;
  if (!halos.has(halo)) halos.set(halo, canvasTex(384, 288, (c, w, h) => {
    const lw = w / 1.5; c.shadowColor = halo;
    for (const b of [45, 25, 12]) { c.shadowBlur = b; c.globalAlpha = .75; drawLogo(c, w / 2, h / 2, lw, halo, halo); }
  }));
  const hm = new THREE.MeshBasicMaterial({ map: halos.get(halo), transparent: true, opacity: 0, depthWrite: false, toneMapped: false });
  const hal = new THREE.Mesh(new THREE.PlaneGeometry(hw, hh), hm); hal.position.z = -.03; g.add(hal);
  g.userData = { inner, k, halo: hal, glow(v, k = 1) { hm.opacity = v / Math.sqrt(k); hal.visible = v > .01; for (const n in faces) faces[n].emissiveIntensity = v * k * (n === 'white' ? .9 : .3); } };
  g.userData.glow(0);
  return g;
}

/* ---------- impresora de gran formato ---------- */
export function printer(w, h = 1.5) {
  const g = new THREE.Group(), navy = plastic(INK.navy), white = plastic('#f4f7f9'), dark = mat('#0a1626', { roughness: .6 }), rub = mat('#1a2532', { roughness: .8 });
  const end = Math.min(w * .12, 1.25), mid = w - end * 2, k = h / 1.5;
  g.add(box(mid + .1, h * .46, 1.5, white, 0, h * .25, -.1, .12 * k), box(mid + .1, h * .3, 1.5, navy, 0, -h * .36, -.1, .12 * k), box(mid, h * .4, .9, dark, 0, -h * .08, -.45, .02));
  g.add(box(mid * .985, h * .012, 1.3, rub, 0, h * .485, -.1, .005), box(mid + .08, h * .02, .02, rub, 0, h * .09, .655, .005));        // junta de la tapa
  for (const y of [-.02, -.075]) g.add(rod([-mid / 2, h * y, .16], [mid / 2, h * y, .16], .022 * k + .008, steel(), 16));                 // doble riel
  const belt = box(mid, h * .045, .012, rub, 0, h * .045, .13, .004); g.add(belt);
  const nr = Math.max(4, Math.round(mid / (.55 * k)));
  for (let i = 0; i < nr; i++) { const r = cyl(.055 * k, .16 * k, rub, (i + .5 - nr / 2) * mid / nr, -h * .17, .22, .055 * k, 16); r.rotation.z = Math.PI / 2; g.add(r); }  // rodillos
  const led = new THREE.Mesh(new THREE.BoxGeometry(mid * .97, h * .014, .012), new THREE.MeshBasicMaterial({ color: '#bfeaff' })); led.position.set(0, h * .115, .652); g.add(led);
  for (const s of [-1, 1]) {
    const x = s * (w / 2 - end / 2); g.add(box(end, h, 1.75, s < 0 ? navy : white, x, 0, -.05, .17 * k), box(end * .9, h * .03, .02, s < 0 ? plastic(INK.blue) : navy, x, -h * .33, .83, .005));
    for (let i = 0; i < 5; i++) g.add(box(end * .5, h * .012, .015, rub, x, -h * (.385 + i * .022), .81 - i * .004, .003));                // rejilla
  }
  const inks = ['#00a0dc', INK.magenta, INK.yellow, '#16181d'], lev = [.8, .62, .9, .5];
  g.add(box(end * .76, h * .86, .06, dark, w / 2 - end / 2, h * .02, .81, .05 * k));
  inks.forEach((c, i) => {                                                                                                              // tanques de tinta traslúcidos
    const y = h * .33 - i * h * .19, x = w / 2 - end / 2, L = end * .64;
    g.add(mesh(new THREE.CapsuleGeometry(h * .062, L - h * .124, 6, 20).rotateZ(Math.PI / 2), clear('#f2fbff', .28), x, y, .86));
    g.add(mesh(new THREE.CapsuleGeometry(h * .05, Math.max(.01, (L - h * .124) * lev[i]), 6, 20).rotateZ(Math.PI / 2), lacquer(c), x - (L - h * .124) * (1 - lev[i]) / 2, y, .86));
  });
  const lw = Math.min(end * .78, h * .9), lg = new THREE.Mesh(new THREE.PlaneGeometry(lw, lw * LOGO_H / LOGO_W), new THREE.MeshBasicMaterial({ transparent: true, map: canvasTex(512, 282, (c, a, b) => drawLogo(c, a / 2, b / 2, a * .98)) }));
  lg.position.set(-w / 2 + end / 2, h * .24, .835); g.add(lg);
  const scr = canvasTex(256, 150, (c, a, b) => { c.fillStyle = '#0b2740'; c.fillRect(0, 0, a, b); inks.forEach((k, i) => { c.fillStyle = k === '#16181d' ? '#e9eef2' : k; c.fillRect(24, 26 + i * 27, 200 * lev[i], 15); }); });
  g.add(box(end * .62, end * .38, .05, rub, -w / 2 + end / 2, -h * .12, .82, .03 * k)); const sc = new THREE.Mesh(new THREE.PlaneGeometry(end * .54, end * .31), new THREE.MeshBasicMaterial({ map: scr })); sc.position.set(-w / 2 + end / 2, -h * .12, .85); g.add(sc);
  const head = group(box(h * .5, h * .42, .5, navy, 0, 0, 0, .06 * k), box(h * .5, h * .07, .52, lacquer(INK.yellow), 0, h * .1, 0, .02), box(h * .3, h * .05, .3, rub, 0, h * .22, -.05, .02));
  inks.forEach((c, i) => head.add(box(h * .075, h * .08, .03, lacquer(c === '#16181d' ? '#e9eef2' : c), (i - 1.5) * h * .105, -h * .06, .255, .01)));
  const beam = new THREE.Mesh(new THREE.PlaneGeometry(h * .46, h * .05), new THREE.MeshBasicMaterial({ color: '#a9e6ff', transparent: true, opacity: .8 })); beam.position.set(0, -h * .2, .256); head.add(beam);
  head.position.set(0, h * -.02, .34); g.add(head);
  g.userData = { head, beam, range: mid / 2 - h * .3, w, h };
  return g;
}

/* tira de material: pos(s, out) da el centro del perfil (y,z) a lo largo del largo */
export function strip(width, n, m, across = 10) {
  const geo = new THREE.PlaneGeometry(width, 1, across, n), o = mesh(geo, m);
  o.frustumCulled = false;
  return o;
}
export const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
export const out = t => 1 - Math.pow(1 - t, 4);
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
