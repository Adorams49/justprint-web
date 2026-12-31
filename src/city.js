/* Ciudad procedural: manzanas, edificios, vallas, lonas, palmeras y tráfico salen de una semilla.
   Todo se junta en pocas mallas (una por material) para que sea ligera. */
import * as THREE from 'three';
import { INK, mat, box, mesh, canvasTex, art, logo3D, clamp } from './kit.js';
import { rng, fbm, noise } from './proc.js';

/* acumula caras y arma una sola geometría */
class Bucket {
  constructor() { this.p = []; this.n = []; this.u = []; this.c = []; this.i = []; }
  quad(o, a, b, uv = [0, 0, 1, 1], col = null) {                                  // o = esquina, a y b = lados
    const k = this.p.length / 3, n = new THREE.Vector3().crossVectors(new THREE.Vector3(...a), new THREE.Vector3(...b)).normalize();
    for (const [s, t] of [[0, 0], [1, 0], [1, 1], [0, 1]]) { this.p.push(o[0] + a[0] * s + b[0] * t, o[1] + a[1] * s + b[1] * t, o[2] + a[2] * s + b[2] * t); this.n.push(n.x, n.y, n.z); this.u.push(uv[0] + (uv[2] - uv[0]) * s, uv[1] + (uv[3] - uv[1]) * t); if (col) this.c.push(col.r, col.g, col.b); }
    this.i.push(k, k + 1, k + 2, k, k + 2, k + 3);
  }
  box(x, y, z, w, h, d, col, { sides = true, top = true, uv = null } = {}) {       // x,z = centro; y = base
    const X = x - w / 2, Z = z - d / 2, U = (l, m) => uv ? [0, 0, l * uv, m * uv] : undefined;
    if (sides) { this.quad([X, y, Z + d], [w, 0, 0], [0, h, 0], U(w, h), col); this.quad([X + w, y, Z + d], [0, 0, -d], [0, h, 0], U(d, h), col); this.quad([X + w, y, Z], [-w, 0, 0], [0, h, 0], U(w, h), col); this.quad([X, y, Z], [0, 0, d], [0, h, 0], U(d, h), col); }
    if (top) this.quad([X, y + h, Z + d], [w, 0, 0], [0, 0, -d], undefined, col);
  }
  mesh(m) {
    const g = new THREE.BufferGeometry(); const f = (k, v, n) => g.setAttribute(k, new THREE.Float32BufferAttribute(v, n));
    f('position', this.p, 3); f('normal', this.n, 3); f('uv', this.u, 2); if (this.c.length) f('color', this.c, 3); g.setIndex(this.i); return mesh(g, m);
  }
}

/* fachadas: ventanas dibujadas + mapa de luces encendidas al azar */
function facade(style, u) {
  const n = 8, s = 32, W = n * s, lit = [...Array(n * n)].map(() => u() < .46 ? .4 + u() * .6 : 0);
  const cell = (c, f) => { for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) f(c, i * s, j * s, j * n + i); };
  const win = (c, x, y) => style === 0 ? c.fillRect(x + 7, y + 6, 18, 20) : style === 1 ? c.fillRect(x + 1, y + 8, 30, 15) : style === 2 ? c.fillRect(x + 5, y + 3, 9, 26) || c.fillRect(x + 18, y + 3, 9, 26) : c.fillRect(x + 1.5, y + 1.5, 29, 29);
  const map = canvasTex(W, W, c => {
    c.fillStyle = '#fff'; c.fillRect(0, 0, W, W);
    cell(c, (c, x, y, k) => { const g = c.createLinearGradient(0, y, 0, y + s), b = 40 + (k * 37 % 30); g.addColorStop(0, `rgb(${b + 40},${b + 84},${b + 122})`); g.addColorStop(1, `rgb(${b},${b + 34},${b + 66})`); c.fillStyle = g; win(c, x, y); c.fillStyle = 'rgba(6,47,94,.18)'; c.fillRect(x, y + s - 1.5, s, 1.5); });
  });
  const em = canvasTex(W, W, c => { c.fillStyle = '#000'; c.fillRect(0, 0, W, W); cell(c, (c, x, y, k) => { if (!lit[k]) return; c.fillStyle = `rgba(255,${200 + k % 5 * 10},${120 + k % 7 * 12},${lit[k]})`; win(c, x, y); }); });
  map.wrapS = map.wrapT = em.wrapS = em.wrapT = THREE.RepeatWrapping;
  return new THREE.MeshStandardMaterial({ map, emissiveMap: em, emissive: '#fff', emissiveIntensity: 0, vertexColors: true, roughness: .55 });
}

/* reserve: manzanas apartadas ('empty', 'plaza' o 'park') · skip: calles sin tráfico */
export function* buildCity(seed, small, { NX = 7, NZ = 5, reserve = {}, slab: withSlab = true, skip = { x: [], z: [] } } = {}) {
  const u = rng(seed), g = new THREE.Group(), B = 1.5, S = .62, P = B + S, W = NX * P + S, D = NZ * P + S;
  const fac = []; for (let i = 0; i < 4; i++) { fac.push(facade(i, u)); yield; }
  const walls = fac.map(() => new Bucket()), plain = new Bucket(), dark = new Bucket(), signs = [...Array(6)].map(() => new Bucket()), glow = new Bucket();
  const col = h => new THREE.Color(h), WHITE = col('#ffffff'), tint = ['#ffffff', '#ffffff', '#eaf4fb', '#fdf3d8', '#fbe3ee', '#e9f3d3', '#d5ebf8'].map(col), acc = [INK.magenta, INK.yellow, INK.blue, INK.green, '#f58220', INK.navy].map(col), grey = col('#b9c7d4'), walk = col('#dfe8ef'), grass = col('#a9cf4a');
  const X = i => -W / 2 + S + B / 2 + i * P, Z = j => -D / 2 + S + B / 2 + j * P;
  // base: una maqueta sobre tablero
  const slab = box(W + .3, .34, D + .3, mat('#ffffff', { roughness: .5 }), 0, -.19, 0, .08), road = mesh(new THREE.PlaneGeometry(W, D), mat('#33475e', { roughness: .85 }), 0, .001, 0); road.rotation.x = -Math.PI / 2; road.castShadow = false; g.add(road); if (withSlab) g.add(slab);
  const line = col('#f4f7fa');
  for (let i = 0; i <= NX; i++) for (let k = -D / 2 + .15; k < D / 2; k += .42) plain.quad([-W / 2 + S / 2 + i * P - .015, .004, k + .2], [.03, 0, 0], [0, 0, -.2], undefined, line);
  for (let j = 0; j <= NZ; j++) for (let k = -W / 2 + .15; k < W / 2; k += .42) plain.quad([k, .004, -D / 2 + S / 2 + j * P + .015], [.2, 0, 0], [0, 0, -.03], undefined, line);

  const palms = [], trees = [], lamps = [], spots = [];
  const roofs = []; let tallest = { h: 0 };
  const sign = (o, a, b) => { const k = u.int(0, 5); signs[k].quad(o, a, b); };
  function building(x, z, w, d, h) {
    const s = u.int(0, 3), c = u.pick(tint), base = .3, y0 = .05;
    plain.box(x, y0, z, w, base, d, u.pick(acc), { top: false });                                    // locales del primer piso
    for (const [ox, oz, ax, az, l] of [[x - w / 2 + .05, z + d / 2 + .004, 1, 0, w - .1], [x + w / 2 + .004, z + d / 2 - .05, 0, -1, d - .1]]) {
      dark.quad([ox, y0 + .03, oz], [ax * l, 0, az * l], [0, .17, 0]);
      const A = u.pick(acc); plain.quad([ox, y0 + .2, oz + (ax ? .13 : 0)].map((v, i) => i === 0 && !ax ? v + .13 : v), [ax * l, 0, az * l], [ax ? 0 : -.13, .07, ax ? -.13 : 0], undefined, A);   // toldo
    }
    walls[s].box(x, y0 + base, z, w, h, d, c, { top: false, uv: s === 3 ? .55 : .7 });
    const t = y0 + base + h; plain.box(x, t, z, w + .04, .05, d + .04, c);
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
      if (u() < .5) spots.push([x - w * .25, t + .05, z - d * .2]);                                   // tinaco
    }
  }
  for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) {
    yield;
    const x = X(i), z = Z(j), dx = (i - (NX - 1) / 2) / NX, dz = (j - (NZ - 1) / 2) / NZ, core = Math.exp(-(dx * dx * 9 + (dz + .12) * (dz + .12) * 9)), dense = noise(i * 1.3, j * 1.3, seed % 991);
    const kind = reserve[i + ',' + j], park = kind ? kind === 'park' : dense < .2 && core < .8;
    plain.box(x, 0, z, B, .05, B, park ? grass : walk);
    lamps.push([x + B / 2 - .06, z + B / 2 - .06]);
    if (kind === 'empty' || kind === 'plaza') { if (kind === 'plaza') for (const [a, b] of [[-.66, -.66], [.66, -.66]]) palms.push([x + a, z + b, .7]); continue; }
    if (park) { for (let k = 0; k < 6; k++) (u() < .55 ? palms : trees).push([x + u.in(-.6, .6), z + u.in(-.6, .6), u.in(.75, 1.25)]); plain.box(x, .05, z, .5, .03, .5, col('#8fd0f0')); continue; }
    const H = f => Math.max(.35, (.35 + core * 2.9 * u.in(.55, 1.1)) * f) * (1 - (j / NZ) * .42), q = u();
    if (q < .38) building(x, z, 1.24, 1.2, H(1)); else if (q < .7) { building(x - .33, z, .6, 1.22, H(1.1)); building(x + .33, z, .6, 1.22, H(.72)); }
    else { building(x - .32, z - .32, .6, .6, H(1.2)); building(x + .33, z - .32, .58, .6, H(.8)); building(x, z + .34, 1.24, .54, H(.5)); }
    if (u() < .6) palms.push([x - B / 2 + .07, z + B / 2 - .07, u.in(.6, .85)]);
  }
  for (const r of roofs) roofTop(...r);
  walls.forEach((b, i) => b.i.length && g.add(b.mesh(fac[i])));
  g.add(plain.mesh(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .6, side: THREE.DoubleSide, shadowSide: THREE.DoubleSide })));
  const shop = new THREE.MeshStandardMaterial({ color: '#12263c', roughness: .15, metalness: .3, emissive: '#ffd58a', emissiveIntensity: 0 }); g.add(dark.mesh(shop));
  const signM = []; for (const [i, b] of signs.entries()) { yield; const t = art(1.7, i, i % 2 ? .42 : null), m = new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: '#fff', emissiveIntensity: 0, roughness: .6 }); if (b.i.length) g.add(b.mesh(m)); signM.push(m); }
  yield;

  // vegetación, faroles y tinacos: una copia por GPU
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), inst = (geo, m, list, f) => { if (!list.length) return null; const o = new THREE.InstancedMesh(geo, m, list.length); list.forEach((v, i) => { f(v, i); o.setMatrixAt(i, M); }); o.castShadow = o.receiveShadow = true; o.frustumCulled = false; g.add(o); return o; };
  const T = (x, y, z, s, ry = 0) => M.compose(new THREE.Vector3(x, y, z), Q.setFromEuler(E.set(0, ry, 0)), new THREE.Vector3(s, s, s));
  const trunk = new THREE.CylinderGeometry(.018, .032, .62, 6); trunk.translate(0, .31, 0); inst(trunk, mat('#9a7350', { roughness: .9 }), palms, (p, i) => T(p[0], .05, p[1], p[2], i));
  const fr = new Bucket(); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283, cx = Math.cos(a), cz = Math.sin(a); let r = 0, y = .62; for (let k = 0; k < 4; k++) { const w = [.05, .1, .085, .045, 0][k], nr = r + .1, ny = y + [.05, .005, -.05, -.1][k]; fr.quad([cx * r - cz * w / 2, y, cz * r + cx * w / 2], [cz * w, 0, -cx * w], [cx * .1, ny - y, cz * .1]); r = nr; y = ny; } }
  const frond = fr.mesh(mat('#fff')).geometry; inst(frond, mat('#5c9a1e', { roughness: .7, side: THREE.DoubleSide }), palms, (p, i) => T(p[0], .05, p[1], p[2], i * 1.7));
  const crown = new THREE.IcosahedronGeometry(.17, 1); crown.translate(0, .3, 0); inst(crown, mat('#7fb52a', { roughness: .85, flatShading: true }), trees, (p, i) => T(p[0], .05, p[1], p[2], i)); const tt = new THREE.CylinderGeometry(.02, .025, .2, 6); tt.translate(0, .1, 0); inst(tt, mat('#9a7350'), trees, p => T(p[0], .05, p[1], p[2]));
  const tank = new THREE.CylinderGeometry(.07, .075, .16, 14); tank.translate(0, .08, 0); inst(tank, mat('#1d2a38', { roughness: .4 }), spots, p => T(p[0], p[1], p[2], 1));
  const pole = new THREE.CylinderGeometry(.01, .012, .5, 6); pole.translate(0, .25, 0); inst(pole, mat('#5b6d80'), lamps, p => T(p[0], .05, p[1], 1));
  const bulb = new THREE.MeshBasicMaterial({ color: '#dfe6ec' }); inst(new THREE.SphereGeometry(.032, 10, 8).translate(0, .57, 0), bulb, lamps, p => T(p[0], .05, p[1], 1));
  const pool = new THREE.MeshBasicMaterial({ color: '#ffd98a', transparent: true, opacity: 0, depthWrite: false, map: canvasTex(64, 64, c => { const r = c.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,.75)'); r.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = r; c.fillRect(0, 0, 64, 64); }) });
  const pools = inst(new THREE.PlaneGeometry(1.1, 1.1).rotateX(-Math.PI / 2), pool, lamps, p => T(p[0], .062, p[1], 1)); pools.castShadow = pools.receiveShadow = false;

  // el rótulo en el edificio más alto
  yield;
  const logo = logo3D(1.35, { depth: 60, halo: '#fff0b8' }), rack = group2(Math.min(1.3, (tallest.w / 2 - .05) / .4), tallest); logo.position.set(tallest.x, tallest.t + .55, tallest.z + .05); g.add(logo, rack);
  function group2(w, t) { const o = new THREE.Group(); for (const s of [-.4, 0, .4]) o.add(box(.03, .7, .03, mat('#5b6d80'), t.x + s * w, t.t + .3, t.z, .005)); return o; }

  // tráfico: camionetas rotuladas y carros siguen las calles
  const cars = [], used = new Set(), paints = ['#ffffff', INK.yellow, INK.magenta, INK.blue, INK.green, '#f58220', '#ffffff'], tire = mat('#15181c'), glass = mat('#0c1a2c', { roughness: .1 }), lampsM = new THREE.MeshBasicMaterial({ color: '#fff7d6' });
  for (let i = 0; i < (small ? 10 : 18); i++) {
    yield; const van = i % 3 === 0, o = new THREE.Group(), l = van ? .42 : .34, h = van ? .2 : .1, p = mat(paints[i % 7], { roughness: .3 });
    if (van) { const a = new THREE.MeshStandardMaterial({ map: art(1.9, i % 6, .4), roughness: .4 }); o.add(mesh(new THREE.BoxGeometry(l * .72, h, .19), [p, p, p, p, a, a], -.05, .15, 0), box(l * .3, h * .72, .18, p, l * .34, .122, 0, .025), box(.05, .07, .165, glass, l * .43, .155, 0, .01)); }
    else o.add(box(l, h, .17, p, 0, .09, 0, .035), box(l * .52, .075, .15, glass, -.02, .165, 0, .03));
    for (const x of [-.3, .3]) { const w = box(.075, .075, .2, tire, x * l, .042, 0, .03); w.castShadow = false; o.add(w); }
    for (const z of [-.055, .055]) o.add(mesh(new THREE.SphereGeometry(.014, 8, 6), lampsM, l / 2 + (van ? .015 : 0), .1, z));
    const alongX = i % 2 === 0, L = alongX ? W : D, n = alongX ? NX : NZ, free = [...Array((alongX ? NZ : NX) + 1).keys()].filter(l => !(alongX ? skip.x : skip.z).includes(l));
    let lane, dir, slot, id; do { lane = u.pick(free); dir = u() < .5 ? 1 : -1; slot = u.int(0, n - 1); id = [alongX, lane, dir, slot].join(); } while (used.has(id)); used.add(id);   // cada carro arranca a media cuadra, en su propio lugar
    g.add(o); cars.push({ o, alongX, dir, L, n, half: l / 2 + .03, s: -L / 2 + S / 2 + (slot + .5) * P, v: u.in(.5, .75), sp: .5, c: (alongX ? -D : -W) / 2 + S / 2 + lane * P });
  }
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
    drive,
    tick(t, dt, night, blocked) {
      drive(dt, blocked);
      for (const c of cars) {
        const q = c.s * c.dir, side = c.dir * .14, e = clamp((c.L / 2 - Math.abs(q)) * 5);
        c.o.position.set(c.alongX ? q : c.c - side, .005, c.alongX ? c.c + side : q); c.o.rotation.y = c.alongX ? (c.dir > 0 ? 0 : Math.PI) : (c.dir > 0 ? -Math.PI / 2 : Math.PI / 2); c.o.scale.setScalar(Math.max(.001, e));
      }
      fac.forEach(m => { m.emissiveIntensity = night * 1.7; }); signM.forEach(m => { m.emissiveIntensity = night * .62; }); shop.emissiveIntensity = night * .8;
      pool.opacity = night * .55; bulb.color.set('#dfe6ec').lerp(new THREE.Color('#ffe9b0'), night); logo.userData.glow(.35 + night * .65);
    }
  };
}

