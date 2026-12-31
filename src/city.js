/* Ciudad procedural: manzanas, edificios, vallas, lonas, palmeras y tráfico salen de una semilla.
   Lo fijo se junta en pocas mallas (una por material) y lo que se repite (vegetación, mobiliario, carros) son copias por GPU. */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { INK, mat, box, mesh, fuse, canvasTex, art, logo3D, clamp } from './kit.js';
import { rng, noise, normals, packed, asphalt, paving, plaster, turf } from './proc.js';
import { reflective, reflects, unseen } from './post.js';

/* acumula caras y arma una sola geometría */
class Bucket {
  constructor() { this.p = []; this.n = []; this.u = []; this.c = []; this.i = []; }
  quad(o, a, b, uv = [0, 0, 1, 1], col = null, low = col) {                       // o = esquina, a y b = lados, low = color de la orilla de abajo
    const k = this.p.length / 3, n = new THREE.Vector3().crossVectors(new THREE.Vector3(...a), new THREE.Vector3(...b)).normalize();
    for (const [s, t] of [[0, 0], [1, 0], [1, 1], [0, 1]]) { this.p.push(o[0] + a[0] * s + b[0] * t, o[1] + a[1] * s + b[1] * t, o[2] + a[2] * s + b[2] * t); this.n.push(n.x, n.y, n.z); this.u.push(uv[0] + (uv[2] - uv[0]) * s, uv[1] + (uv[3] - uv[1]) * t); const q = t ? col : low; if (col) this.c.push(q.r, q.g, q.b); }
    this.i.push(k, k + 1, k + 2, k, k + 2, k + 3);
  }
  box(x, y, z, w, h, d, col, { sides = true, top = true, uv = null, ao = 1 } = {}) {   // x,z = centro; y = base; ao = sombra de contacto al pie
    const X = x - w / 2, Z = z - d / 2, U = (l, m) => uv ? [0, 0, l * uv, m * uv] : undefined, low = ao < 1 ? col.clone().multiplyScalar(ao) : col;
    if (sides) { this.quad([X, y, Z + d], [w, 0, 0], [0, h, 0], U(w, h), col, low); this.quad([X + w, y, Z + d], [0, 0, -d], [0, h, 0], U(d, h), col, low); this.quad([X + w, y, Z], [-w, 0, 0], [0, h, 0], U(w, h), col, low); this.quad([X, y, Z], [0, 0, d], [0, h, 0], U(d, h), col, low); }
    if (top) this.quad([X, y + h, Z + d], [w, 0, 0], [0, 0, -d], U(w, d), col);
  }
  mesh(m) {
    const g = new THREE.BufferGeometry(); const f = (k, v, n) => g.setAttribute(k, new THREE.Float32BufferAttribute(v, n));
    f('position', this.p, 3); f('normal', this.n, 3); f('uv', this.u, 2); if (this.c.length) f('color', this.c, 3); g.setIndex(this.i); return mesh(g, m);
  }
}

/* fachadas PBR: el mismo dibujo de ventanas da el color, el relieve (vidrio hundido, repisa), qué refleja y las luces encendidas */
function* facade(style, u) {
  const n = 8, s = 64, W = n * s, lit = [...Array(n * n)].map(() => u() < .46 ? .4 + u() * .6 : 0);
  const cell = (c, f) => { for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) f(c, i * s, j * s, j * n + i); };
  const PANES = [[[14, 12, 36, 40]], [[2, 16, 60, 30]], [[10, 6, 18, 52], [36, 6, 18, 52]], [[3, 3, 58, 58]]][style];
  const win = (c, x, y, g = 0) => PANES.forEach(([a, b, w, h]) => c.fillRect(x + a - g, y + b - g, w + g * 2, h + g * 2));
  const map = canvasTex(W, W, c => {
    c.fillStyle = '#fff'; c.fillRect(0, 0, W, W);
    cell(c, (c, x, y, k) => {
      const g = c.createLinearGradient(0, y, 0, y + s), b = 40 + (k * 37 % 30); g.addColorStop(0, `rgb(${b + 40},${b + 84},${b + 122})`); g.addColorStop(1, `rgb(${b},${b + 34},${b + 66})`);
      c.fillStyle = 'rgba(6,47,94,.2)'; win(c, x, y, 2); c.fillStyle = g; win(c, x, y);
      c.fillStyle = 'rgba(235,242,248,.5)'; for (const [a, d, w, h] of PANES) { if (k % 3 === 0) c.fillRect(x + a, y + d, w, h * (.2 + k % 5 * .09)); if (style !== 2) c.fillRect(x + a + w / 2 - 1, y + d, 2, h); }   // persianas y parteluz
      c.fillStyle = 'rgba(6,47,94,.18)'; c.fillRect(x, y + s - 3, s, 3);
    });
  }); yield;
  const em = canvasTex(W, W, c => { c.fillStyle = '#000'; c.fillRect(0, 0, W, W); cell(c, (c, x, y, k) => { if (!lit[k]) return; const g = c.createLinearGradient(0, y, 0, y + s), q = `255,${196 + k % 5 * 10},${112 + k % 7 * 12}`; g.addColorStop(0, `rgba(${q},${lit[k]})`); g.addColorStop(1, `rgba(${q},${lit[k] * .5})`); c.fillStyle = g; win(c, x, y); }); }); yield;
  const cv = document.createElement('canvas'); cv.width = cv.height = W; const c = cv.getContext('2d', { willReadFrequently: true });
  c.fillStyle = '#b4b4b4'; c.fillRect(0, 0, W, W); cell(c, (c, x, y) => { c.fillStyle = '#7c7c7c'; c.fillRect(x, y + s - 3, s, 3); c.fillStyle = '#fff'; for (const [a, b, w, h] of PANES) c.fillRect(x + a - 3, y + b + h, w + 6, 4); c.fillStyle = '#000'; win(c, x, y); });
  const px = c.getImageData(0, 0, W, W).data, H = new Float32Array(W * W); for (let j = 0; j < W; j++) for (let i = 0; i < W; i++) H[(W - 1 - j) * W + i] = px[(j * W + i) * 4] / 255; yield;
  const normalMap = normals(W, H, 1.5); yield;
  const orm = packed(W, (i, j, o) => H[o] < .05 ? [0, 34, 150] : [0, 200 + (noise(i * .12, j * .12, style) - .5) * 60, 0]);
  map.wrapS = map.wrapT = em.wrapS = em.wrapT = THREE.RepeatWrapping;
  return new THREE.MeshStandardMaterial({ map, emissiveMap: em, emissive: '#fff', emissiveIntensity: 0, vertexColors: true, roughness: 1, metalness: 1, roughnessMap: orm, metalnessMap: orm, normalMap });
}

/* luz volumétrica de faroles, focos y reflectores: un cono que solo suma luz, más denso cerca del foco y sin bordes */
const beamMat = color => new THREE.ShaderMaterial({ uniforms: { c: { value: new THREE.Color(color) }, k: { value: 0 } }, transparent: true, depthWrite: false, fog: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
  vertexShader: `varying vec3 vN, vE; varying float h; void main(){ vec4 p = vec4( position, 1. ); vec3 n = normal;
    #ifdef USE_INSTANCING
      p = instanceMatrix * p; n = mat3( instanceMatrix ) * n;
    #endif
    p = modelViewMatrix * p; vN = normalMatrix * n; vE = - p.xyz; h = uv.y; gl_Position = projectionMatrix * p; }`,
  fragmentShader: 'uniform vec3 c; uniform float k; varying vec3 vN, vE; varying float h; void main(){ float L = length( vE ), f = pow( abs( dot( normalize( vN ), vE / L ) ), 2.5 ) * pow( max( h, 0. ), 2.2 ) * smoothstep( .05, .5, L ) * exp( - L * .05 ); gl_FragColor = vec4( c * f * k, 0. ); }' });

/* reserve: manzanas apartadas ('empty', 'plaza' o 'park') · skip: calles sin tráfico */
export function* buildCity(seed, small, { NX = 7, NZ = 5, reserve = {}, slab: withSlab = true, skip = { x: [], z: [] } } = {}) {
  const u = rng(seed), g = new THREE.Group(), B = 1.5, S = .62, P = B + S, W = NX * P + S, D = NZ * P + S;
  const fac = []; for (let i = 0; i < 4; i++) { fac.push(yield* facade(i, u)); yield; }
  const walls = fac.map(() => new Bucket()), plain = new Bucket(), pave = new Bucket(), lawn = new Bucket(), water = new Bucket(), dark = new Bucket(), signs = [...Array(6)].map(() => new Bucket());
  const col = h => new THREE.Color(h), WHITE = col('#ffffff'), tint = ['#ffffff', '#ffffff', '#eaf4fb', '#fdf3d8', '#fbe3ee', '#e9f3d3', '#d5ebf8'].map(col), acc = [INK.magenta, INK.yellow, INK.blue, INK.green, '#f58220', INK.navy].map(col), grey = col('#b9c7d4'), walk = col('#dfe8ef'), grass = col('#a9cf4a');
  const X = i => -W / 2 + S + B / 2 + i * P, Z = j => -D / 2 + S + B / 2 + j * P;
  // base: una maqueta sobre tablero
  const slab = box(W + .3, .34, D + .3, mat('#ffffff', { roughness: .5 }), 0, -.19, 0, .08), tar = asphalt(), road = mesh(new THREE.PlaneGeometry(W, D), reflective(new THREE.MeshStandardMaterial({ color: '#3a4f67', ...tar, normalScale: new THREE.Vector2(.7, .7) }), { base: .03, gain: .5, puddle: 1, blur: 2.6, bend: .025 }), 0, .001, 0); reflects(road); for (let i = 0, q = road.geometry.attributes.uv; i < q.count; i++) q.setXY(i, q.getX(i) * W / .9, q.getY(i) * D / .9); road.rotation.x = -Math.PI / 2; road.castShadow = false; g.add(road); if (withSlab) g.add(slab);
  const line = col('#f4f7fa');
  for (let i = 0; i <= NX; i++) for (let k = -D / 2 + .15; k < D / 2; k += .42) plain.quad([-W / 2 + S / 2 + i * P - .015, .004, k + .2], [.03, 0, 0], [0, 0, -.2], undefined, line);
  for (let j = 0; j <= NZ; j++) for (let k = -W / 2 + .15; k < W / 2; k += .42) plain.quad([k, .004, -D / 2 + S / 2 + j * P + .015], [.2, 0, 0], [0, 0, -.03], undefined, line);

  for (let i = 1; i < NX; i++) for (let j = 1; j < NZ; j++) for (let k = -2.5; k < 3; k++) for (const e of [-1, 1]) {                        // pasos de cebra
    const cx = -W / 2 + S / 2 + i * P, cz = -D / 2 + S / 2 + j * P, o = e * (S / 2 + .08);
    plain.quad([cx + k * .095 - .025, .0045, cz + o + .055], [.05, 0, 0], [0, 0, -.11], undefined, line); plain.quad([cx + o - .055, .0045, cz + k * .095 + .025], [.11, 0, 0], [0, 0, -.05], undefined, line);
  }

  const palms = [], trees = [], lamps = [], spots = [], bushes = [], benches = [], grassy = [], acs = [], masts = [];
  const roofs = []; let tallest = { h: 0 };
  const sign = (o, a, b) => { const k = u.int(0, 5); signs[k].quad(o, a, b); };
  function building(x, z, w, d, h) {
    const s = u.int(0, 3), c = u.pick(tint), base = .3, y0 = .05;
    plain.box(x, y0, z, w, base, d, u.pick(acc), { top: false, uv: 2.2, ao: .55 });                                    // locales del primer piso
    for (const [ox, oz, ax, az, l] of [[x - w / 2 + .05, z + d / 2 + .004, 1, 0, w - .1], [x + w / 2 + .004, z + d / 2 - .05, 0, -1, d - .1]]) {
      dark.quad([ox, y0 + .03, oz], [ax * l, 0, az * l], [0, .17, 0]);
      const A = u.pick(acc); plain.quad([ox, y0 + .2, oz + (ax ? .13 : 0)].map((v, i) => i === 0 && !ax ? v + .13 : v), [ax * l, 0, az * l], [ax ? 0 : -.13, .07, ax ? -.13 : 0], undefined, A);   // toldo
    }
    walls[s].box(x, y0 + base, z, w, h, d, c, { top: false, uv: s === 3 ? .55 : .7, ao: .74 });
    const t = y0 + base + h; plain.box(x, t, z, w + .04, .05, d + .04, c, { uv: 2.2 });
    for (const e of [-1, 1]) { plain.box(x, t + .05, z + e * (d / 2 + .004), w + .04, .045, .032, c); plain.box(x + e * (w / 2 + .004), t + .05, z, .032, .045, d - .024, c); }   // pretil de la azotea
    for (let k = 0; k < Math.min(6, h * 3); k++) if (u() < .6) acs.push([x - w / 2 - .028, y0 + base + .12 + u.int(0, Math.max(0, Math.floor((h - .3) / .178))) * .178, z + u.in(-.38, .38) * d]);   // aires acondicionados
    if (h > tallest.h) tallest = { h, x, z, w, d, t: t + .05 };
    const r = u();
    if (h > .7 && r < .5) {                                                                          // lona gigante en la fachada
      const lw = w * .74, lh = Math.min(h * .62, lw * 1.3), front = u() < .55, y = t - .1 - lh;
      if (front) sign([x - lw / 2, y, z + d / 2 + .02], [lw, 0, 0], [0, lh, 0]); else { const q = d * .74; sign([x + w / 2 + .02, y, z + q / 2], [0, 0, -q], [0, lh, 0]); }
    }
    roofs.push([x, z, w, d, t]);
  }
  /* los techos se arman al final, cuando ya se sabe cuál edificio lleva el rótulo grande: nada puede atravesarlo ni taparlo */
  function roofTop(x, z, w, d, t) {
    if (x === tallest.x && z === tallest.z) return;
    const near = Math.abs(x - tallest.x) < 1.6 && z - tallest.z > -.8 && z - tallest.z < 1.9 && t + 1 > tallest.t;
    const roof = u();
    if (roof < .34 && !near) {                                                                          // valla en la azotea
      const q = u() < .6, L = Math.min(1.25, (q ? w : d) * 1.1), H = L * .5, y = t + .24;
      for (const s of [-.36, .36]) plain.box(x + (q ? s * L : 0), t, z + (q ? 0 : s * L), .035, .26, .035, grey);
      if (q) { sign([x - L / 2, y, z + .03], [L, 0, 0], [0, H, 0]); plain.box(x, y - .02, z, L + .05, H + .04, .05, col(INK.navy)); }
      else { sign([x + .03, y, z + L / 2], [0, 0, -L], [0, H, 0]); plain.box(x, y - .02, z, .05, H + .04, L + .05, col(INK.navy)); }
    } else {
      if (roof < .8) { plain.box(x + w * u.in(-.2, .2), t + .05, z + d * u.in(-.2, .1), .24, .13, .2, grey); plain.box(x + w * .22, t + .05, z - d * .22, .16, .1, .16, WHITE); }
      if (!near && t > 1.5) masts.push([x + w * .3, t + .05, z + d * .25, u.in(.8, 1.3)]);
      if (u() < .5) spots.push([x - w * .25, t + .05, z - d * .2]);                                   // tinaco
    }
  }
  for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) {
    yield;
    const x = X(i), z = Z(j), dx = (i - (NX - 1) / 2) / NX, dz = (j - (NZ - 1) / 2) / NZ, core = Math.exp(-(dx * dx * 9 + (dz + .12) * (dz + .12) * 9)), dense = noise(i * 1.3, j * 1.3, seed % 991);
    const kind = reserve[i + ',' + j], park = kind ? kind === 'park' : dense < .2 && core < .8;
    (park ? lawn : pave).box(x, 0, z, B, .05, B, park ? grass : walk, { uv: 1 / .75, ao: .6 });
    lamps.push([x + B / 2 - .06, z + B / 2 - .06]);
    if (kind === 'empty' || kind === 'plaza') { if (kind === 'plaza') { for (const a of [-.66, .66]) palms.push([x + a, z - .66, .7]); for (let k = -4; k < 5; k++) bushes.push([x + k * .12, z - .67, u.in(.5, .62)]); } continue; }
    if (park) { for (let k = 0; k < 6; k++) (u() < .55 ? palms : trees).push([x + u.in(-.6, .6), z + u.in(-.6, .6), u.in(.75, 1.25)]); pave.box(x, .05, z, .6, .022, .6, WHITE, { uv: 1 / .75 }); water.box(x, .072, z, .5, .003, .5, WHITE, { sides: false, uv: 2 });
      for (let k = 0; k < 7; k++) { const a = u.in(0, 6.283), r = u.in(.5, .68); bushes.push([x + Math.cos(a) * r, z + Math.sin(a) * r, u.in(.45, .9)]); } for (let k = 0; k < 4; k++) benches.push([x + [.4, 0, -.4, 0][k], z + [0, .4, 0, -.4][k], k * Math.PI / 2 + Math.PI / 2]);
      for (let k = 0; k < (small ? 60 : 160); k++) { const a = u.in(-.72, .72), b = u.in(-.72, .72); if (Math.max(Math.abs(a), Math.abs(b)) > .34) grassy.push([x + a, z + b, u.in(.6, 1.3)]); } continue; }
    const H = f => Math.max(.35, (.35 + core * 2.9 * u.in(.55, 1.1)) * f) * (1 - (j / NZ) * .42), q = u();
    if (q < .38) building(x, z, 1.24, 1.2, H(1)); else if (q < .7) { building(x - .33, z, .6, 1.22, H(1.1)); building(x + .33, z, .6, 1.22, H(.72)); }
    else { building(x - .32, z - .32, .6, .6, H(1.2)); building(x + .33, z - .32, .58, .6, H(.8)); building(x, z + .34, 1.24, .54, H(.5)); }
    if (u() < .6) palms.push([x - B / 2 + .07, z + B / 2 - .07, u.in(.6, .85)]);
  }
  for (const r of roofs) roofTop(...r);
  walls.forEach((b, i) => b.i.length && g.add(b.mesh(fac[i])));
  const pl = plaster(); g.add(plain.mesh(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .9, roughnessMap: pl.roughnessMap, normalMap: pl.normalMap, normalScale: new THREE.Vector2(.3, .3), side: THREE.DoubleSide, shadowSide: THREE.DoubleSide }))); yield;
  g.add(reflects(pave.mesh(reflective(new THREE.MeshStandardMaterial({ vertexColors: true, ...paving() }), { base: .015, gain: .3, puddle: .3, blur: 3 })))); yield;
  if (lawn.i.length) g.add(lawn.mesh(new THREE.MeshStandardMaterial({ vertexColors: true, ...turf() })));
  const wet = new THREE.MeshStandardMaterial({ color: '#4fb4dd', roughness: .12, normalMap: pl.normalMap, normalScale: new THREE.Vector2(.25, .25) }); if (water.i.length) { const o = reflects(water.mesh(reflective(wet, { base: .3, gain: .7, blur: .6, bend: .12 }))); o.castShadow = false; g.add(o); }
  const inside = canvasTex(512, 96, (c, w, h) => {                                  // vitrinas: luz cálida desde el techo, productos en silueta y marcos
    const G = c.createLinearGradient(0, 0, 0, h); G.addColorStop(0, '#fff0c8'); G.addColorStop(.35, '#e8b765'); G.addColorStop(1, '#7a4c22'); c.fillStyle = G; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 26; i++) { const a = 14 + (i * 97) % 38; c.fillStyle = ['#5a3216', '#8a4a1c', '#3a2230', '#b06a2a', '#24324a'][i % 5]; c.globalAlpha = .8; c.fillRect(i * 20 + 3, h - a, 9 + i * 7 % 8, a); } c.globalAlpha = 1; c.fillStyle = '#0a1420'; for (let i = 0; i <= 8; i++) c.fillRect(i * 64 - 2, 0, 4, h); c.fillRect(0, 0, w, 4);
  }), shop = new THREE.MeshStandardMaterial({ color: '#12263c', roughness: .12, metalness: .3, emissive: '#fff', emissiveMap: inside, emissiveIntensity: 0 }); g.add(dark.mesh(shop));
  const signM = []; for (const [i, b] of signs.entries()) { yield; const t = art(1.7, i, i % 2 ? .42 : null), m = new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: '#fff', emissiveIntensity: 0, roughness: .6 }); if (b.i.length) g.add(b.mesh(m)); signM.push(m); }
  yield;

  // vegetación, faroles y tinacos: una copia por GPU
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), tone = new THREE.Color(), inst = (geo, m, list, f, vary = 0) => { if (!list.length) return null; const o = new THREE.InstancedMesh(geo, m, list.length); list.forEach((v, i) => { f(v, i); o.setMatrixAt(i, M); if (vary) o.setColorAt(i, tone.setHSL(0, 0, 1 - vary * noise(i * 7.3, 1, 4))); }); o.castShadow = o.receiveShadow = true; o.frustumCulled = false; g.add(o); return o; };
  const T = (x, y, z, s, ry = 0) => M.compose(new THREE.Vector3(x, y, z), Q.setFromEuler(E.set(0, ry, 0)), new THREE.Vector3(s, s, s));
  const trunk = new THREE.CylinderGeometry(.018, .032, .62, 6); trunk.translate(0, .31, 0); inst(trunk, mat('#9a7350', { roughness: .9 }), palms, (p, i) => T(p[0], .05, p[1], p[2], i));
  const fr = new Bucket(); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283, cx = Math.cos(a), cz = Math.sin(a); let r = 0, y = .62; for (let k = 0; k < 4; k++) { const w = [.05, .1, .085, .045, 0][k], nr = r + .1, ny = y + [.05, .005, -.05, -.1][k]; fr.quad([cx * r - cz * w / 2, y, cz * r + cx * w / 2], [cz * w, 0, -cx * w], [cx * .1, ny - y, cz * .1]); r = nr; y = ny; } }
  const frond = fr.mesh(mat('#fff')).geometry; inst(frond, mat('#5c9a1e', { roughness: .7, side: THREE.DoubleSide }), palms, (p, i) => T(p[0], .05, p[1], p[2], i * 1.7), .35);
  const blob = (r, y, k) => { const o = new THREE.IcosahedronGeometry(r, 2), q = o.attributes.position, n = new THREE.Vector3(); for (let i = 0; i < q.count; i++) { n.fromBufferAttribute(q, i).normalize(); n.multiplyScalar(r * (1 - k + k * 2 * noise(n.x * 3 + 7, n.y * 3 + n.z * 4 + 7, 3))); q.setXYZ(i, n.x, n.y + y, n.z); } o.computeVertexNormals(); return o; }, leaf = turf(), foliage = c => new THREE.MeshStandardMaterial({ color: c, ...leaf });
  inst(blob(.19, .31, .15), foliage('#86bd2e'), trees, (p, i) => T(p[0], .05, p[1], p[2], i), .4); inst(blob(.1, .06, .16), foliage('#6fa829'), bushes, (p, i) => T(p[0], .05, p[1], p[2], i * 2.1), .4);
  const at = (m) => { m.updateMatrix(); const g = m.geometry.clone().applyMatrix4(m.matrix); return g.index ? g.toNonIndexed() : g; }, join = l => mergeGeometries(l.map(at)), slabOf = (w, h, d, x, y, z) => mesh(new THREE.BoxGeometry(w, h, d), null, x, y, z);   // caja simple: lo pequeño no necesita cantos redondos
  const cone = (r, h, x, z, a) => { const m = mesh(new THREE.ConeGeometry(r, h, 3), null, x, h / 2, z); m.rotation.z = a; return m; }; inst(join([cone(.006, .05, 0, 0, .1), cone(.006, .04, .012, .008, -.35), cone(.005, .045, -.01, .01, .4), cone(.005, .035, .002, -.012, -.1)]), mat('#8fc23a', { roughness: .9 }), grassy, (p, i) => T(p[0], .05, p[1], p[2], i * 1.3), .45); if (grassy.length) { const o = unseen(g.children[g.children.length - 1]); o.castShadow = false; }
  inst(join([slabOf(.19, .012, .06, 0, .05, 0), slabOf(.19, .05, .01, 0, .085, -.032), slabOf(.012, .05, .055, -.075, .025, 0), slabOf(.012, .05, .055, .075, .025, 0)]), mat('#a8794c', { roughness: .7 }), benches, p => T(p[0], .072, p[1], 1, p[2])); yield;
  inst(join([slabOf(.055, .07, .1, 0, 0, 0)]), mat('#e6ebef', { roughness: .5 }), acs, p => T(p[0], p[1], p[2], 1), .25); inst(new THREE.CylinderGeometry(.024, .024, .004, 14).rotateZ(Math.PI / 2).translate(-.029, 0, .014), mat('#26323f', { roughness: .8 }), acs, p => T(p[0], p[1], p[2], 1));
  inst(new THREE.CylinderGeometry(.004, .009, .5, 6).translate(0, .25, 0), mat('#8b98a6', { roughness: .4, metalness: .7 }), masts, p => T(p[0], p[1], p[2], p[3])); const beacon = new THREE.MeshBasicMaterial({ color: '#d3122b' }); inst(new THREE.SphereGeometry(.018, 10, 8).translate(0, .51, 0), beacon, masts, p => T(p[0], p[1], p[2], p[3]));
  const tt = new THREE.CylinderGeometry(.02, .025, .2, 6); tt.translate(0, .1, 0); inst(tt, mat('#9a7350'), trees, p => T(p[0], .05, p[1], p[2]));
  const tank = new THREE.CylinderGeometry(.07, .075, .16, 14); tank.translate(0, .08, 0); inst(tank, mat('#1d2a38', { roughness: .4 }), spots, p => T(p[0], p[1], p[2], 1));
  const pole = new THREE.CylinderGeometry(.01, .012, .5, 6); pole.translate(0, .25, 0); inst(pole, mat('#5b6d80'), lamps, p => T(p[0], .05, p[1], 1));
  const bulb = new THREE.MeshBasicMaterial({ color: '#dfe6ec' }); inst(new THREE.SphereGeometry(.032, 10, 8).translate(0, .57, 0), bulb, lamps, p => T(p[0], .05, p[1], 1));
  const pool = new THREE.MeshBasicMaterial({ color: '#ffd98a', transparent: true, opacity: 0, depthWrite: false, map: canvasTex(64, 64, c => { const r = c.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,.75)'); r.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = r; c.fillRect(0, 0, 64, 64); }) });
  const pools = inst(new THREE.PlaneGeometry(1.1, 1.1).rotateX(-Math.PI / 2), pool, lamps, p => T(p[0], .062, p[1], 1)); pools.castShadow = pools.receiveShadow = false;
  const beam = beamMat('#ffcf86'), rays = inst(new THREE.CylinderGeometry(.03, .34, .56, 20, 1, true).translate(0, .29, 0), beam, lamps, p => T(p[0], .05, p[1], 1)); rays.castShadow = rays.receiveShadow = false;

  // el rótulo en el edificio más alto
  yield;
  const logo = logo3D(1.35, { depth: 60, halo: '#fff0b8' }), rack = group2(Math.min(1.3, (tallest.w / 2 - .05) / .4), tallest); logo.position.set(tallest.x, tallest.t + .55, tallest.z + .05); g.add(fuse(logo), fuse(rack));
  const sky = beamMat('#a9cfff'), spotsUp = [-1, 1].map(e => { const o = new THREE.Mesh(new THREE.CylinderGeometry(.75, .035, 7, 28, 1, true).translate(0, 3.5, 0), sky); for (let i = 0, q = o.geometry.attributes.uv; i < q.count; i++) q.setY(i, 1 - q.getY(i)); o.position.set(tallest.x + e * tallest.w * .42, tallest.t + .02, tallest.z - tallest.d * .3); g.add(o); return o; });   // reflectores que barren el cielo detrás del rótulo
  function group2(w, t) { const o = new THREE.Group(); for (const s of [-.4, 0, .4]) o.add(box(.03, .7, .03, mat('#5b6d80'), t.x + s * w, t.t + .3, t.z, .005)); return o; }

  // tráfico: camionetas rotuladas y carros siguen las calles
  const cars = [], used = new Set(), paints = ['#ffffff', INK.yellow, INK.magenta, INK.blue, INK.green, '#f58220', '#ffffff'], glass = mat('#0c1a2c', { roughness: .08, metalness: .4 }), lampsM = new THREE.MeshBasicMaterial({ color: '#fff7d6' }), tailM = new THREE.MeshBasicMaterial({ color: '#c0152b' });
  for (let i = 0; i < (small ? 12 : 26); i++) {
    const van = i % 3 === 0, l = van ? .42 : .34, alongX = i % 2 === 0, L = alongX ? W : D, n = alongX ? NX : NZ, free = [...Array((alongX ? NZ : NX) + 1).keys()].filter(l => !(alongX ? skip.x : skip.z).includes(l));
    let lane, dir, slot, id; do { lane = u.pick(free); dir = u() < .5 ? 1 : -1; slot = u.int(0, n - 1); id = [alongX, lane, dir, slot].join(); } while (used.has(id)); used.add(id);   // cada carro arranca a media cuadra, en su propio lugar
    cars.push({ m: new THREE.Matrix4(), kind: van ? 'van' + i % 2 : 'car', paint: paints[i % 7], alongX, dir, L, n, half: l / 2 + .03, s: -L / 2 + S / 2 + (slot + .5) * P, v: u.in(.5, .75), sp: .5, c: (alongX ? -D : -W) / 2 + S / 2 + lane * P });
  }
  /* cada parte (carrocería, vidrio, llantas, luces) es una sola malla con una copia por carro */
  const fleet = [], coat = new THREE.MeshPhysicalMaterial({ color: '#fff', roughness: .35, clearcoat: 1, clearcoatRoughness: .08 }), tire = mat('#15181c', { roughness: .85 }), hub = mat('#cfd6dc', { roughness: .3, metalness: .8 }), headM = beamMat('#ffe9bd');
  const blur = new THREE.MeshBasicMaterial({ color: '#050d18', transparent: true, opacity: .5, depthWrite: false, map: pool.map });
  const part = (kind, list, m, { paint = false, cast = true } = {}) => { const who = cars.filter(c => c.kind.startsWith(kind)); if (!who.length) return; const o = new THREE.InstancedMesh(join(list), m, who.length); o.castShadow = o.receiveShadow = cast; o.frustumCulled = false; if (paint) who.forEach((c, i) => o.setColorAt(i, tone.set(c.paint))); g.add(o); fleet.push([o, who]); if (!paint && m !== lampsM && m !== tailM) unseen(o); };
  const wheel = (x, z, r, w) => { const m = mesh(new THREE.CylinderGeometry(r, r, w, 18), null, x, .042, z); m.rotation.x = Math.PI / 2; return m; }, disk = (w, h, x, y, z, ry) => { const m = mesh(new THREE.PlaneGeometry(w, h), null, x, y, z); m.rotation.y = ry; return m; }, ball = (x, y, z) => mesh(new THREE.SphereGeometry(.014, 8, 6), null, x, y, z);
  const flat = (w, h) => mesh(new THREE.PlaneGeometry(w, h).rotateX(-Math.PI / 2), null, 0, .004, 0), light = x => mesh(new THREE.CylinderGeometry(.13, .018, .8, 16, 1, true).translate(0, .4, 0).rotateZ(-Math.PI / 2 - .07), null, x, .1, 0);
  for (const [kind, l, bodies, cabin] of [['van', .42, [box(.302, .2, .188, null, -.05, .15, 0, .014), box(.126, .144, .18, null, .143, .122, 0, .025)], [box(.05, .07, .165, null, .181, .155, 0, .01)]], ['car', .34, [box(.34, .1, .17, null, 0, .09, 0, .035), box(.15, .012, .13, null, -.02, .204, 0, .005)], [box(.177, .075, .15, null, -.02, .165, 0, .03)]]]) {
    part(kind, bodies, coat, { paint: true }); part(kind, cabin, glass); const X = [-.3 * l, .3 * l], Z = [-.082, .082]; part(kind, X.flatMap(x => Z.map(z => wheel(x, z, .04, .034))), tire); part(kind, X.flatMap(x => Z.map(z => wheel(x, z * 1.03, .022, .034))), hub); yield;
    part(kind, [-.055, .055].map(z => ball(l / 2 + (kind === 'van' ? -.002 : -.004), .1, z)), lampsM, { cast: false }); part(kind, [-.06, .06].map(z => slabOf(.008, .022, .03, -l / 2 + (kind === 'van' ? .008 : .002), .1, z)), tailM, { cast: false });
    part(kind, [flat(l * 1.45, .34)], blur, { cast: false }); const w = light(l / 2); w.geometry.attributes.uv.array.forEach((q, i, a) => { if (i % 2) a[i] = 1 - q; }); part(kind, [w], headM, { cast: false });
  }
  for (const k of [0, 1]) part('van' + k, [disk(.29, .185, -.05, .15, .0955, 0), disk(.29, .185, -.05, .15, -.0955, Math.PI)], new THREE.MeshPhysicalMaterial({ map: art(1.9, k * 3, .4), roughness: .4, clearcoat: .6 })); yield;
  /* Tráfico sin choques. s = avance del carro en su calle. Las calles en x y en z se turnan el verde, y un carro solo entra a un
     cruce si le alcanza el tiempo para salir, si hay lugar del otro lado y si blocked(x, z, segundos) no dice que alguien más va a pasar. */
  const GREEN = 5.5, ACC = 2.2; let clock = 0;
  const lanes = cars.map(a => cars.filter(b => b !== a && b.alongX === a.alongX && b.dir === a.dir && b.c === a.c));
  function drive(dt, blocked) {
    clock += dt; const ph = clock % (GREEN * 2), xGreen = ph < GREEN, left = GREEN - ph % GREEN;
    cars.forEach((c, i) => {
      let ahead = Infinity, room = Infinity; for (const b of lanes[i]) { const d = (b.s - c.s + c.L) % c.L - b.half; if (d < ahead) ahead = d; } room = Math.max(0, ahead - c.half - .1);
      for (let k = 1; k <= c.n; k++) {                                              // el cruce 0 y el último son la misma orilla del mapa: se pasan juntos
        const r = -c.L / 2 + S / 2 + k * P, stop = r - S / 2 - c.half - .03; if (stop < c.s - 1e-6) continue;
        const out = r + S / 2 + c.half + (k === c.n ? S : 0), secs = (out - c.s) / c.v + .5, at = r * c.dir;
        if (c.alongX !== xGreen || left < secs || ahead < out - c.s + c.half + .1 || blocked?.(c.alongX ? at : c.c, c.alongX ? c.c : at, secs)) room = Math.min(room, Math.max(0, stop - c.s));
        break;
      }
      c.sp = Math.min(c.v, c.sp + ACC * dt, Math.sqrt(2 * ACC * room)); c.s += Math.min(c.sp * dt, room); if (c.s >= c.L / 2) c.s -= c.L;
    });
  }
  const size = new THREE.Vector2(W, D);
  return {
    group: g, size, tallest,
    drive, fleet: fleet.map(f => f[0]), glassy: [...fac, glass, coat, shop],                                    // reflejan el cielo en vez del estudio
    tick(t, dt, night, blocked) {
      drive(dt, blocked);
      for (const c of cars) {
        const q = c.s * c.dir, side = c.dir * .14, e = clamp((c.L / 2 - Math.abs(q)) * 5);
        c.m.copy(T(c.alongX ? q : c.c - side, .005, c.alongX ? c.c + side : q, Math.max(.001, e), c.alongX ? (c.dir > 0 ? 0 : Math.PI) : (c.dir > 0 ? -Math.PI / 2 : Math.PI / 2)));
      }
      for (const [o, who] of fleet) { who.forEach((c, i) => o.setMatrixAt(i, c.m)); o.instanceMatrix.needsUpdate = true; if (o.material === headM) o.visible = night > .02; }
      rays.visible = night > .02; for (const o of spotsUp) o.visible = night > .3; spotsUp.forEach((o, i) => { const e = i ? 1 : -1; o.rotation.set(-.22 + Math.sin(t * .31 + i * 2) * .12, 0, -e * (.3 + Math.sin(t * .23 + i) * .22)); });
      beam.uniforms.k.value = night * 1.3; headM.uniforms.k.value = night; sky.uniforms.k.value = Math.max(0, night - .3) * .6; lampsM.color.set('#fff7d6').multiplyScalar(1 + night * 5); tailM.color.set('#c0152b').multiplyScalar(1 + night * 4); beacon.color.set('#d3122b').multiplyScalar(1 + night * 7 * Math.pow(.5 + .5 * Math.sin(t * 2.6), 3));
      fac.forEach(m => { m.emissiveIntensity = night * 2.6; }); signM.forEach(m => { m.emissiveIntensity = night * .8; }); shop.emissiveIntensity = .1 + night * 1.3;
      pool.opacity = night * .55; bulb.color.set('#dfe6ec').lerp(new THREE.Color('#ffe9b0'), night).multiplyScalar(1 + night * 4); logo.userData.glow(.35 + night * .65, 1 + night * 1.6);
    }
  };
}

