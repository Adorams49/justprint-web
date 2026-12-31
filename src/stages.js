/* Tres escenas elaboradas: proceso (idea → pared), lona a la medida y tinta líquida. */
import * as THREE from 'three';
import { INK, IMG, mat, steel, alu, lacquer, plastic, paper, mesh, box, cyl, rod, group, put, canvasTex, drawLogo, logoShapes, halftone, logo3D, printer, cover, strip, ease, out, clamp, damp } from './kit.js';
import { rng } from './proc.js';

const V = THREE.Vector3, seg = (t, a, b) => clamp((t - a) / (b - a));
const back = t => { const c = 1.6; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };   // llega y se asienta

/* ===== De la idea a la pared =====
   El mismo rótulo hace todo el viaje: se dibuja, entra a la impresora, sale impreso y se instala letra por letra.
   Es un ciclo: al terminar, el rótulo se da vuelta y su reverso es la hoja en blanco del siguiente diseño.
   s avanza 0 → 1 → 2 → 3, y 3 es exactamente la misma imagen que 0. */
const HOLD = 3, REST = 8, TIME = [2.2, 2.2, 1.2];                                  // segundos: cada estado · tras elegir uno a mano · cada transición
export function* process(stage, { still, onStep }) {
  const g = new THREE.Group(), W = 4.5, H = 2.85, lw = 3.6, k = lw / 856, mod = v => ((v % 3) + 3) % 3; let s = 0, target = 0, clock = 0, wait = HOLD, dw = still ? .9 : 0;
  const move = (d, hold) => { target += d; clock = 0; wait = hold; onStep(mod(target)); }, api = { go(i) { move(i - mod(target), REST); }, step(d) { move(d, REST); } };

  // --- mesa de dibujo ---
  const desk = new THREE.Group(), deskRig = group(desk), piece = new THREE.Group(), pieceRig = group(piece); g.add(deskRig, pieceRig);
  const grid = canvasTex(1125, 712, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.strokeStyle = '#cfe3f2'; c.lineWidth = 2; for (let i = 0; i <= w; i += 37.5) { c.globalAlpha = Math.round(i / 37.5) % 5 ? .5 : 1; c.beginPath(); c.moveTo(i, 0); c.lineTo(i, h); c.moveTo(0, i); c.lineTo(w, i); c.stroke(); } });
  desk.add(box(W, H, .08, mat('#fff'), 0, 0, 0, .02), put(mesh(new THREE.PlaneGeometry(W - .04, H - .04), paper(grid)), 0, 0, .042));
  const shapes = logoShapes(), curves = [], lineM = new THREE.MeshBasicMaterial({ color: INK.navy }), inkOf = { white: INK.navy, magenta: INK.magenta, yellow: INK.yellow, green: INK.green, cyan: INK.blue }; let total = 0;
  for (const { shape } of shapes) for (const q of [shape, ...shape.holes]) {
    const c = new THREE.CatmullRomCurve3(q.getPoints().map(p => new V(p.x * k, p.y * k, .07)), true, 'catmullrom', .1), l = c.getLength(), m = new THREE.Mesh(new THREE.TubeGeometry(c, Math.min(200, Math.round(l * 40)), .013, 5, true), lineM);
    curves.push({ m, c, a: total, l, n: m.geometry.index.count }); total += l; desk.add(m);
  }
  yield; const fills = shapes.map(({ color, shape }) => {                                 // relleno plano que "crece" desde su centro
    const geo = new THREE.ShapeGeometry(shape, 6); geo.computeBoundingBox(); const c = geo.boundingBox.getCenter(new V()); geo.translate(-c.x, -c.y, 0);
    const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: inkOf[color], roughness: .7 })); m.position.set(c.x * k, c.y * k, .058); m.scale.setScalar(.001); m.receiveShadow = true; desk.add(m); return { m, x: c.x };
  }).sort((a, b) => a.x - b.x);
  const chips = [INK.navy, INK.magenta, INK.yellow, INK.green, INK.blue].map((c, i) => { const m = cyl(.17, .06, lacquer(c), W / 2 + .38, .9 - i * .45, .05); m.rotation.x = Math.PI / 2; desk.add(m); return m; });
  const pen = group(cyl(.085, 1.35, lacquer(INK.navy), 0, 1.0, 0), cyl(.087, .16, lacquer(INK.yellow), 0, .52, 0), cyl(.085, .3, alu(), 0, .3, 0, .03), cyl(.03, .16, steel(), 0, .08, 0, .004), cyl(.06, .1, steel(), 0, 1.72, 0)); pen.rotation.set(.7, 0, -.55); const penH = group(pen); desk.add(penH);

  // --- impresora y hoja impresa ---
  yield;
  const pr = printer(6.3, 1.2), hd = pr.userData; g.add(pr);
  const ink = canvasTex(1800, 1140, (c, w, h) => { c.fillStyle = INK.blue; c.fillRect(0, 0, w, h); halftone(c, 0, h * .3, w, h * .7, '#1c7fba', 30); drawLogo(c, w / 2, h / 2, w * lw / W); });
  yield; const N = 44, sheet = strip(W, N, paper(ink), 8), pts = sheet.geometry.attributes.position, uvs = sheet.geometry.attributes.uv; piece.add(sheet);
  const board = box(W, H, .08, mat('#fff'), 0, 0, -.045, .015); piece.add(board);

  // --- pared de ladrillo, tornillos, letras y lámparas ---
  yield; const u = rng(7), brick = (bump) => canvasTex(1024, 704, (c, w, h) => { c.fillStyle = bump ? '#333' : '#c9d3dc'; c.fillRect(0, 0, w, h); const bw = 102.4, bh = 44; for (let j = 0; j < 16; j++) for (let i = -1; i < 11; i++) { const v = u(); c.fillStyle = bump ? `hsl(0 0% ${62 + v * 28}%)` : `hsl(${205 + v * 14} ${18 + v * 16}% ${84 + v * 9}%)`; c.beginPath(); c.roundRect(i * bw + (j % 2 ? bw / 2 : 0) + 3, j * bh + 3, bw - 6, bh - 6, 5); c.fill(); } });
  const bm = brick(true); bm.colorSpace = THREE.NoColorSpace;
  const wall = group(box(6.7, 4.6, .3, plastic('#e4ebf1'), 0, 0, -.42, .04), mesh(new THREE.PlaneGeometry(6.6, 4.5), new THREE.MeshStandardMaterial({ map: brick(false), bumpMap: bm, bumpScale: 3, roughness: .85 }), 0, 0, -.265)); g.add(wall);
  yield; const l3 = logo3D(lw, { depth: 62, halo: '#fff0b8' }), letters = [...l3.userData.inner.children].map(m => { m.geometry.computeBoundingBox(); return { m, x: m.geometry.boundingBox.getCenter(new V()).x }; }).sort((a, b) => a.x - b.x); l3.position.z = .012; piece.add(l3);
  const bolts = []; for (const x of [-1, 1]) for (const y of [1, -1]) { const b = group(cyl(.075, .07, steel(), 0, 0, 0, .075, 24), cyl(.045, .03, mat('#5b6875'), 0, .035, 0, .045, 6)); b.rotation.x = Math.PI / 2; b.userData = { x: x * (W / 2 - .18), y: y * (H / 2 - .18) }; bolts.push(b); piece.add(b); }
  const beamT = canvasTex(128, 256, (c, w, h) => { const q = c.createLinearGradient(0, 0, 0, h); q.addColorStop(0, 'rgba(255,240,190,.85)'); q.addColorStop(1, 'rgba(255,240,190,0)'); c.fillStyle = q; c.beginPath(); c.moveTo(w * .4, 0); c.lineTo(w * .6, 0); c.lineTo(w, h); c.lineTo(0, h); c.fill(); });
  const lamps = [-1.35, 0, 1.35].map(x => {
    const arm = new THREE.CatmullRomCurve3([[0, 0, -.25], [0, .12, .1], [0, .2, .5], [0, .1, .78], [0, -.02, .82]].map(p => new V(...p))), hat = mesh(new THREE.LatheGeometry([[.045, .16], [.07, .12], [.1, .07], [.25, -.06], [.24, -.07], [.08, .05]].map(p => new THREE.Vector2(...p)), 32), lacquer(INK.yellow), 0, -.12, .82); hat.material = hat.material.clone(); hat.material.side = THREE.DoubleSide;
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(.07, 16, 12), new THREE.MeshBasicMaterial({ color: '#8d99a5' })); bulb.position.set(0, -.14, .82);
    const beam = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 2.5), new THREE.MeshBasicMaterial({ map: beamT, transparent: true, opacity: 0, depthWrite: false })); beam.position.set(0, -1.4, .5); beam.rotation.x = -.24;
    const a = group(mesh(new THREE.TubeGeometry(arm, 24, .026, 8), steel()), cyl(.1, .04, steel(), 0, 0, -.25).rotateX(Math.PI / 2), hat, bulb, beam); a.position.set(x, H / 2 + .3, 0); a.userData = { bulb, beam }; wall.add(a); return a;
  });
  const park = new V(W / 2 - .2, -H / 2 + .25, .1), dim = new THREE.Color('#8d99a5'), lit = new THREE.Color('#fff6d6');

  return {
    group: g, size: [7.2, 5.3], api,
    update(c) {
      if (!still && c.vis > .25 && (clock += c.dt) >= wait) move(1, HOLD);
      const d = target - s, sp = c.dt / TIME[Math.floor(mod(s + Math.sign(d) * 1e-6))] * Math.max(1, Math.abs(d)) * (d < 0 ? 1.8 : 1);
      if (still || Math.abs(d) <= sp) s = target = mod(target); else s += Math.sign(d) * sp;
      const m = mod(s), a = clamp(m), b = clamp(m - 1), w = clamp(m - 2), turned = ease(w), flip = ease(seg(w, .06, .9));
      // 1 · dibujo: trazo, relleno y muestras de color; empieza de cero cada vez que aparece la hoja en blanco
      dw = still ? .9 : w > 0 && w < .5 ? 0 : Math.min(.9, dw + c.dt * .41);
      const cyc = dw, draw = ease(seg(cyc, 0, .55)), leave = ease(seg(a, 0, .3)) * (1 - turned), lift = w > 0 ? 1 - ease(seg(w, .6, 1)) : leave; let tip = null;
      for (const q of curves) { const f = clamp((draw * total - q.a) / q.l); q.m.visible = f > 0; q.m.geometry.setDrawRange(0, Math.floor(q.n * f / 30) * 30); if (f > 0 && f < 1) tip = q.c.getPointAt(f); }
      fills.forEach((f, i) => { const q = back(seg(cyc, .52 + i * .018, .62 + i * .018)); f.m.visible = q > 0; f.m.scale.setScalar(Math.max(1e-5, q * k)); });
      chips.forEach((m, i) => { const q = back(seg(cyc, .5 + i * .05, .6 + i * .05)); m.visible = q > 0; m.scale.setScalar(Math.max(.001, q)); });
      penH.position.lerp(tip || park, still ? 1 : 1 - Math.exp(-c.dt * (tip ? 40 : 5))); penH.position.z = .08 + (tip ? 0 : .12) + lift * 3; penH.visible = lift < .9;
      desk.visible = a < .34 || w > 0; deskRig.position.set(0, w > 0 ? 0 : leave * 3.1, w > 0 ? 0 : -leave); deskRig.rotation.set(-.4 * (1 - leave), -.38 * (1 - leave), .05 * (1 - leave)); desk.rotation.y = w > 0 ? (flip - 1) * Math.PI : 0; const nx = Math.sin(flip * Math.PI) * .13, nz = Math.cos(flip * Math.PI) * .13; if (w > 0) desk.position.set(nx * (flip - 1), 0, nz * (flip - 1)); else desk.position.set(0, 0, 0);   // espalda con espalda, sin tocarse
      if (w > 0) pieceRig.rotation.copy(deskRig.rotation); else pieceRig.rotation.set(0, 0, 0);
      const thin = seg(flip, .5, 1); piece.rotation.y = flip * Math.PI; piece.position.set(nx * flip, 0, nz * flip); piece.scale.set(1 - thin * .03, 1 - thin * .03, 1 - thin * .97);   // al quedar detrás se aplana: nadie lo ve desaparecer
      // 2 · impresión: baja la impresora, traga el arte y lo saca impreso
      const come = out(seg(a, .04, .3)), go = ease(seg(b, 0, .26)), feed = seg(a, .32, 1), np = 9, fk = feed * np, fed = feed >= 1 ? 1 : (Math.floor(fk) + ease(clamp((fk % 1) * 1.5 - .25))) / np, slot = 1.62, len = Math.max(.02, (H + .12) * fed);
      pr.visible = come > .001 && go < 1; pr.position.set(0, 1.78 + (1 - come) * 4.6 + go * 5, .1); hd.head.position.x = Math.cos(feed < 1 ? fk * Math.PI : np * Math.PI + c.t * .7) * hd.range; hd.beam.material.opacity = feed > 0 && feed < 1 ? .95 : .2;
      const flat = ease(seg(b, .08, .34)); sheet.visible = fed > .02;
      for (let i = 0; i <= N; i++) {
        const q = len * i / N, r = len - q, hang = Math.min(q, .5) / .5, sway = still ? 0 : Math.sin(c.t * 1.3 - q) * .03 * q, curl = Math.max(0, .45 - r) ** 2 * .55, y0 = slot - q, z0 = .32 + Math.sin(hang * 1.57) * .3 + sway + curl, y1 = H / 2 - H * i / N, vv = Math.min(1, r / H);
        for (let j = 0; j < 9; j++) { const n = i * 9 + j; pts.setXYZ(n, (j / 8 - .5) * W, y0 + (y1 - y0) * flat, z0 + (.004 - z0) * flat); uvs.setXY(n, j / 8, vv + ((1 - i / N) - vv) * flat); }
      }
      pts.needsUpdate = uvs.needsUpdate = true; sheet.geometry.computeVertexNormals(); board.visible = flat > .6; board.scale.z = Math.max(.01, seg(flat, .6, 1));
      // 3 · instalación: sube la pared, entran tornillos, caen las letras y se encienden las lámparas
      const up = out(seg(b, .02, .32)); const away = ease(seg(w, 0, .5)); wall.visible = b > .001 && away < 1; wall.position.set(0, away * .3 - (1 - up) * 5.6, -away * 4); wall.scale.setScalar(Math.max(.001, 1 - away));
      bolts.forEach((o, i) => { const q = seg(b, .34 + i * .035, .46 + i * .035); o.visible = q > 0; o.position.set(o.userData.x, o.userData.y, .03 + (1 - out(q)) * 1.8); o.rotation.y = out(q) * 14; });
      l3.visible = b > .44; letters.forEach((o, i) => { const q = seg(b, .45 + i * .022, .6 + i * .022), e = back(q); o.m.visible = q > 0; o.m.position.z = (1 - e) * 900; o.m.position.y = (1 - out(q)) * 160; o.m.rotation.x = (1 - out(q)) * -.7; });
      const on = seg(b, .84, 1), fl = on <= 0 ? 0 : on >= 1 ? 1 : [.9, .1, .7, .15, 1, .5, 1][Math.floor(on * 6.9)] * (1 - seg(w, 0, .15)); l3.userData.glow(fl * (.55 + c.night * .4));
      lamps.forEach(l => { l.userData.beam.material.opacity = fl * (.3 + c.night * .3); l.userData.bulb.material.color.copy(dim).lerp(lit, fl); });
      const turn = ease(clamp(b * 1.4)) * (1 - turned); g.rotation.set(-c.my * .06, -.2 * leave + turn * -.02 + c.mx * .1, 0); g.position.y = .05;
    }
  };
}

/* ===== Lona a la medida: bastidor de tubo, tensores y cinta métrica ===== */
export function measure(stage, { onSize, still }) {
  const g = new THREE.Group(), U = 1.25, NX = 36, NY = 20, M = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = new THREE.Vector3(), P = new THREE.Vector3(), Z = new THREE.Vector3(0, 0, 1);
  let W = 9, H = 6, m = 1, F = .3, w = 3, h = 1.8, tw = 3, th = 1.8, kick = 0, last = 0, touched = false, on = false, hot = 0, pic = false;
  const tex = new THREE.TextureLoader().load(IMG + 'story-printer.webp', () => { pic = true; last = 0; }); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const geo = new THREE.PlaneGeometry(1, 1, NX, NY), base = geo.attributes.position.array.slice(), cloth = mesh(geo, paper(tex)); cloth.frustumCulled = false; g.add(cloth);
  const inst = (geo, mt, n) => { const o = new THREE.InstancedMesh(geo, mt, n); o.castShadow = o.receiveShadow = true; o.frustumCulled = false; g.add(o); return o; };
  const eye = inst(new THREE.TorusGeometry(.055, .02, 10, 22), steel(), 70), cord = inst(new THREE.CylinderGeometry(.014, .014, 1, 8), mat('#1a2532', { roughness: .7 }), 70), ball = inst(new THREE.SphereGeometry(.05, 16, 12), lacquer(INK.yellow), 70);
  const tubes = [0, 1, 2, 3].map(() => { const o = mesh(new THREE.CylinderGeometry(.075, .075, 1, 24), alu()); g.add(o); return o; });
  // esquinas: escuadra atornillada con perilla de arrastre
  const icon = canvasTex(256, 256, (c, a) => { c.fillStyle = INK.yellow; c.fillRect(0, 0, a, a); c.strokeStyle = c.fillStyle = INK.navy; c.lineWidth = 22; c.lineCap = c.lineJoin = 'round'; c.beginPath(); c.moveTo(82, 174); c.lineTo(174, 82); c.moveTo(116, 78); c.lineTo(178, 78); c.lineTo(178, 140); c.moveTo(78, 116); c.lineTo(78, 178); c.lineTo(140, 178); c.stroke(); });
  const L = new THREE.Shape(); L.moveTo(.15, .15); L.lineTo(-.62, .15); L.absarc(-.62, 0, .15, Math.PI / 2, Math.PI * 1.5, false); L.lineTo(-.3, -.15); L.quadraticCurveTo(-.15, -.15, -.15, -.3); L.lineTo(-.15, -.62); L.absarc(0, -.62, .15, Math.PI, Math.PI * 2, false); L.closePath();
  const plate = new THREE.ExtrudeGeometry(L, { depth: .05, bevelSize: .012, bevelThickness: .012, bevelSegments: 2, curveSegments: 14 });
  const corners = [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([x, y]) => {
    const p = mesh(plate, lacquer(INK.navy), 0, 0, .075), o = group(p); p.rotation.z = Math.atan2(y, x) - Math.PI / 4;
    for (const a of [[-.6, 0], [0, -.6]]) { const b = put(cyl(.055, .05, steel(), 0, 0, 0, .055, 6), a[0], a[1], .065, Math.PI / 2); p.add(b); }
    const ring = mesh(new THREE.TorusGeometry(.2, .04, 12, 40), steel()), face = new THREE.Mesh(new THREE.CircleGeometry(.185, 40), new THREE.MeshPhysicalMaterial({ map: icon, roughness: .35, clearcoat: 1 })); face.rotation.z = x * y > 0 ? 0 : Math.PI / 2; face.position.z = .045;
    const knob = group(put(cyl(.2, .12, steel(), 0, 0, 0, .2, 40), 0, 0, -.02, Math.PI / 2), ring, face); knob.position.z = .22; o.add(knob); g.add(o); return { o, knob, x, y };
  });
  // cinta métrica: el cuerpo en la esquina y dos hojas que salen a medir ancho y alto
  const bladeT = v => { const t = canvasTex(1000, 100, (c, a, b) => { c.fillStyle = '#ffd400'; c.fillRect(0, 0, a, b); c.fillStyle = '#10233c'; for (let i = 0; i < 100; i++) c.fillRect(i * 10, 0, i % 10 ? 1.6 : 3, i % 10 === 0 ? 62 : i % 5 === 0 ? 40 : 24); c.font = '700 40px "JP Display"'; for (let i = 1; i < 10; i++) c.fillText(i * 10, i * 100 + 8, 90); c.fillStyle = INK.magenta; c.fillRect(0, 0, 6, b); c.fillRect(6, 58, 44, 36); c.fillStyle = '#fff'; c.fillText('m', 12, 90); }); t.wrapS = THREE.RepeatWrapping; return t; };
  const blades = [0, 1].map(() => { const t = bladeT(), o = mesh(new THREE.PlaneGeometry(1, .24), new THREE.MeshPhysicalMaterial({ map: t, roughness: .35, clearcoat: .6, side: THREE.DoubleSide, shadowSide: THREE.DoubleSide })), hook = box(.035, .3, .1, steel(), 0, 0, 0, .008); g.add(o, hook); return { t, o, hook }; });
  const badge = canvasTex(256, 256, (c, a) => { c.fillStyle = INK.navy; c.beginPath(); c.arc(a / 2, a / 2, a / 2, 0, 7); c.fill(); drawLogo(c, a / 2, a / 2, a * .72); });
  const kase = group(box(.74, .74, .34, plastic(INK.yellow), 0, 0, 0, .12), box(.8, .16, .37, mat('#1a2532', { roughness: .85 }), 0, -.3, 0, .06), box(.16, .8, .37, mat('#1a2532', { roughness: .85 }), -.3, 0, 0, .06), put(new THREE.Mesh(new THREE.CircleGeometry(.24, 48), new THREE.MeshPhysicalMaterial({ map: badge, transparent: true, roughness: .4, clearcoat: 1 })), .05, .06, .175), box(.16, .1, .2, lacquer(INK.magenta), .24, .4, 0, .03)); g.add(kase);
  const lim = () => [Math.max(.9, (W - 2.5 * m) / U), Math.max(.7, (H - 2.1 * m) / U)];
  const set = (a, b) => { const [mw, mh] = lim(); tw = clamp(a, .8, mw); th = clamp(b, .6, mh); };
  const hit = e => { const r = stage.getBoundingClientRect(); return [Math.abs(e.clientX - r.left - r.width / 2 - .22 * m * 100) / 100, Math.abs(e.clientY - r.top - r.height / 2 - .22 * m * 100) / 100]; };
  const near = ([x, y]) => Math.hypot(x - w * U / 2 - F, y - h * U / 2 - F) < .55;
  stage.addEventListener('pointerdown', e => { if (!near(hit(e))) return; on = touched = true; stage.setPointerCapture(e.pointerId); stage.classList.add('is-grabbing'); e.preventDefault(); });
  stage.addEventListener('touchstart', e => { if (on) e.preventDefault(); }, { passive: false });
  stage.addEventListener('pointermove', e => { const q = hit(e); hot = near(q) ? 1 : 0; if (on) set((q[0] - F) * 2 / U, (q[1] - F) * 2 / U); else stage.classList.toggle('is-handle', Boolean(hot)); });
  const up = () => { on = false; stage.classList.remove('is-grabbing'); }; stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up); stage.addEventListener('pointerleave', () => { hot = 0; });
  const api = { nudge(dx, dy) { touched = true; set(tw + dx, th + dy); } }; let grow = 0;
  return {
    group: g, size: null, api,
    layout(a, b) { W = a; H = b; m = clamp(a / 8, .5, 1); F = .34 * m; if (touched) set(tw, th); },
    update(c) {
      if (!touched) { const [mw, mh] = lim(), q = still ? 1 : ease(clamp(c.vis * 1.4 - .2)); tw = mw * (.45 + .55 * q); th = Math.min(mh * (.55 + .45 * q), tw * .62); }
      const pw = w, ph = h; w = still ? tw : damp(w, tw, 10, c.dt); h = still ? th : damp(h, th, 10, c.dt); kick = damp(kick, clamp((Math.abs(w - pw) + Math.abs(h - ph)) * 12), 3, c.dt); grow = damp(grow, on ? 1 : hot * .6, 10, c.dt);
      const X = w * U, Y = h * U, p = geo.attributes.position, ox = X / 2 + F, oy = Y / 2 + F;
      g.position.set(.22 * m, -.22 * m, 0);
      for (let i = 0; i < p.count; i++) { const x = base[i * 3], y = base[i * 3 + 1], e = (1 - 4 * x * x) * (1 - 4 * y * y); p.setXYZ(i, x * X, y * Y, .06 + e * (.08 + (still ? 0 : Math.sin(x * 9 + c.t * 2.2) * .025 + Math.sin(y * 8 - c.t * 3 + x * 6) * (.015 + kick * .2)))); }
      p.needsUpdate = true; geo.computeVertexNormals(); if (pic && Math.abs(X / Y - last) > .002) { last = X / Y; cover(tex, last); }
      // tubos, ojales y tensores
      [[0, oy, ox * 2, 1], [0, -oy, ox * 2, 1], [-ox, 0, oy * 2, 0], [ox, 0, oy * 2, 0]].forEach(([x, y, l, hz], i) => { tubes[i].position.set(x, y, 0); tubes[i].scale.set(m, l, m); tubes[i].rotation.z = hz ? Math.PI / 2 : 0; });
      let n = 0; const nx = Math.max(2, Math.round(X / (.8 * m))), ny = Math.max(1, Math.round(Y / (.8 * m))), e = .12 * m;
      const tie = (x, y, dx, dy) => {
        if (n >= 70) return; const l = F + e; eye.setMatrixAt(n, M.compose(P.set(x, y, .085), Q.identity(), S.setScalar(m))); const z = Math.sin(c.t * 18 + n) * kick * .03;
        cord.setMatrixAt(n, M.compose(P.set(x + dx * l / 2, y + dy * l / 2 + z, .09), Q.setFromAxisAngle(Z, dx ? Math.PI / 2 : 0), S.set(m, l, m))); ball.setMatrixAt(n, M.compose(P.set(x + dx * l, y + dy * l, .09 + .05 * m), Q.identity(), S.setScalar(m))); n++;
      };
      for (const s of [-1, 1]) { for (let i = 0; i <= nx; i++) { const x = (i / nx - .5) * (X - e * 2 - .5 * m); tie(x, s * (Y / 2 - e), 0, s); } for (let i = 0; i <= ny; i++) tie(s * (X / 2 - e), (i / ny - .5) * (Y - e * 2 - .5 * m), s, 0); }
      for (const o of [eye, cord, ball]) { o.count = n; o.instanceMatrix.needsUpdate = true; }
      corners.forEach(q => { q.o.position.set(q.x * ox, q.y * oy, 0); q.o.scale.setScalar(m); q.knob.scale.setScalar(1 + grow * .22); q.knob.position.z = .22 + grow * .05; });
      // cinta: la hoja crece con la lona y sus números corren
      const by = oy + .42 * m, bx = -ox - .42 * m; kase.position.set(bx - .05 * m, by + .05 * m, .06); kase.scale.setScalar(m * .95); kase.rotation.z = kick * .12;
      const A = blades[0], B = blades[1], la = X / 2 - bx, lb = by + Y / 2;
      A.o.position.set(bx + la / 2, by, .02); A.o.scale.set(la, m, 1); A.t.repeat.x = la / U; A.t.offset.x = -(la - X) / U; A.hook.position.set(X / 2, by - .02, .03); A.hook.scale.setScalar(m); A.hook.rotation.z = 0;
      B.o.position.set(bx, by - lb / 2, .01); B.o.scale.set(lb, m, 1); B.o.rotation.z = -Math.PI / 2; B.t.repeat.x = lb / U; B.t.offset.x = -(lb - Y) / U; B.hook.position.set(bx, -Y / 2, .03); B.hook.scale.setScalar(m); B.hook.rotation.z = Math.PI / 2;
      onSize(w, h, .22 * m, by - .22 * m + .2 * m, bx + .22 * m - .2 * m, -.22 * m);
    }
  };
}

/* ===== Tinta líquida: gotas de un solo color cada una, trazadas por rayos en la GPU =====
   Las del mismo color se funden; las de colores distintos se empujan sin mezclarse. */
export function ink(stage, { still }) {
  const G = 6, n = G * 2, cs = ['#00a3e0', '#e6007e', '#ffd800', '#7ab800', '#ff6a13', '#5b2d8e'].map(c => new THREE.Vector3(...new THREE.Color(c).convertLinearToSRGB().toArray()));
  const balls = [...Array(n)].map(() => new THREE.Vector4()), W = 5, H = 4.6, small = innerWidth < 720;
  const uni = { b: { value: balls }, col: { value: cs }, t: { value: 0 }, night: { value: 0 }, px: { value: .01 } };
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(W + 1.6, H + 1.6), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: uni, vertexShader: 'varying vec2 p; void main(){ p = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1. ); }',
    fragmentShader: `varying vec2 p; uniform vec4 b[${n}]; uniform vec3 col[${G}]; uniform float t, night, px;
      float smin( float a, float c, float k ){ float h = max( k - abs( a - c ), 0. ) / k; return min( a, c ) - h * h * k * .25; }
      float wob( vec3 q, float i ){ return sin( q.x * 2.6 + t * 1.5 + i ) * sin( q.y * 2.9 - t * 1.2 + i * 2. ) * .05 + sin( q.x * 6.1 - q.y * 4.7 + t * 2.3 + i * 3. ) * .011 + sin( q.z * 5. + q.y * 5.3 + t * 1.9 ) * .01; }
      vec2 map( vec3 q ){ vec2 r = vec2( 9., 0. ); for ( int i = 0; i < ${G}; i ++ ) { vec4 u = b[ i * 2 ], v = b[ i * 2 + 1 ]; float d = smin( length( q - u.xyz ) - u.w, length( q - v.xyz ) - v.w, .42 ) + wob( q, float( i ) ); if ( d < r.x ) r = vec2( d, float( i ) ); } return r; }
      float bx( vec2 v, vec2 c, vec2 s, float e ){ vec2 d = abs( v - c ) - s; return smoothstep( e, -e, max( d.x, d.y ) ); }
      vec3 env( vec3 r ){                                                          // estudio: caja de luz, tira lateral y piso claro
        vec3 c = mix( vec3( 1.05, 1.08, 1.12 ), vec3( .16, .2, .28 ), smoothstep( -.16, .02, r.y ) ); c += vec3( .5, .55, .62 ) * smoothstep( .25, 1., r.y ); vec2 v = r.xy / ( abs( r.z ) + .35 );
        float fr = step( -.35, r.z ); c += vec3( 15. ) * bx( v, vec2( -.6, .74 ), vec2( .3, .23 ), .03 ) * ( 1. - .85 * bx( v, vec2( -.6, .74 ), vec2( .012, .4 ), .01 ) ) * fr; c += vec3( 7., 7.4, 8. ) * bx( v, vec2( 1.0, .12 ), vec2( .07, .75 ), .025 ) * fr; c += vec3( 4. ) * bx( v, vec2( -.1, -1.1 ), vec2( .62, .06 ), .04 ) * fr; return c * ( 1. - night * .35 ); }
      void main(){
        float near = 9.; vec3 sh = vec3( 0. ); float sa = 0., near2 = .0001; vec3 L = normalize( vec3( -.42, .62, .85 ) );
        for ( int i = 0; i < ${n}; i ++ ) { vec4 u = b[ i ]; near = min( near, length( p - u.xy ) - u.w ); if ( u.w < .02 ) continue;
          vec2 c = u.xy - L.xy / L.z * ( u.z + 1.5 ); float d = length( p - c ) / u.w, a = smoothstep( 1.5, .45, d ); if ( a > sa ) sa = a; vec3 k = col[ i / 2 ]; sh += k * a; near2 += a; }
        vec4 o = vec4( mix( vec3( .012, .08, .17 ), sh / near2, .42 ), sa * .34 );
        if ( near < .22 ) {
          vec3 q = vec3( p, 2.2 ), D = vec3( 0., 0., -1. ); float d = 1., m = 9.; vec2 h; vec3 best = q;
          for ( int i = 0; i < 44; i ++ ) { h = map( q ); d = h.x; if ( d < m ) { m = d; best = q; } if ( d < .002 || q.z < -1.6 ) break; q += D * d * .92; }
          float a = 1. - smoothstep( 0., px * 1.5, m );
          if ( a > .003 ) {
            q = best; vec2 e = vec2( .006, -.006 ); vec3 N = normalize( e.xyy * map( q + e.xyy ).x + e.yyx * map( q + e.yyx ).x + e.yxy * map( q + e.yxy ).x + e.xxx * map( q + e.xxx ).x );
            vec3 c = col[ int( map( q ).y + .5 ) ]; float nv = clamp( N.z, 0., 1. ), F = .055 + .945 * pow( 1. - nv, 4.2 ), nl = dot( N, L );
            float ao = clamp( .35 + 2.2 * map( q + N * .28 ).x, 0., 1. );
            vec3 deep = c * c * ( .38 + .22 * c ), body = mix( deep, c, smoothstep( -.4, .8, nl ) ) * mix( .5, 1., smoothstep( 0., .7, nv ) );                       // pigmento denso
            body += c * pow( clamp( dot( N, normalize( vec3( .5, -.72, .35 ) ) ), 0., 1. ), 2.4 ) * .85;                       // luz que atraviesa la gota
            vec3 r = reflect( D, N ), f = body * mix( .62, 1.05, ao ) * ( 1. - night * .25 ) + env( r ) * F;
            vec3 hv = normalize( L + vec3( 0., 0., 1. ) ); f += vec3( 1.7 ) * smoothstep( .9965, .9985, dot( N, hv ) ) + vec3( .35 ) * pow( max( dot( N, hv ), 0. ), 90. );
            o = mix( o, vec4( f, 1. ), a );
          }
        }
        if ( o.a < .004 ) discard; gl_FragColor = o; }`
  })); quad.frustumCulled = false; const g = group(quad);
  // física sencilla: cada gota busca el centro, empuja a las demás y huye un poco del cursor
  const d = cs.map((_, i) => { const a = i / G * 6.28; return { x: Math.cos(a) * 1.3, y: Math.sin(a) * 1.1, z: 0, vx: 0, vy: 0, vz: 0, r: [.66, .58, .62, .44, .5, .4][i] }; });
  return { group: g, size: [W, H], update(c) {
    const k = g.parent.scale.x || 1, mx = c.wx / k, my = c.wy / k, near = Math.abs(mx) < 2.8 && Math.abs(my) < 2.6, steps = still ? 0 : 2, dt = c.dt / 2, t = c.t; uni.t.value = still ? 1 : t; uni.night.value = c.night; uni.px.value = .01 / k * (small ? 1 : .8);
    for (let s = 0; s < steps; s++) for (let i = 0; i < G; i++) {
      const a = d[i]; let ax = -a.x * 1.1 + Math.cos(t * .5 + i * 1.9) * .85 - a.y * .28, ay = -a.y * 1.25 + Math.sin(t * .43 + i * 2.3) * .85 + a.x * .28, az = -a.z * 2.5;
      for (let j = 0; j < G; j++) if (j !== i) { const o = d[j], dx = a.x - o.x, dy = a.y - o.y, dz = a.z - o.z + (i - j) * .001, l = Math.hypot(dx, dy, dz) || .01, w = a.r + o.r + .1 - l; if (w > 0) { ax += dx / l * w * 34; ay += dy / l * w * 34; az += dz / l * w * 12; } }
      if (near) { const dx = a.x - mx, dy = a.y - my, l = Math.hypot(dx, dy) || .01, w = 1.15 - l; if (w > 0) { ax += dx / l * w * 16; ay += dy / l * w * 16; } }
      a.vx = (a.vx + ax * dt) * (1 - 1.6 * dt); a.vy = (a.vy + ay * dt) * (1 - 1.6 * dt); a.vz = (a.vz + az * dt) * (1 - 2.5 * dt); a.x = clamp(a.x + a.vx * dt, -2.1, 2.1); a.y = clamp(a.y + a.vy * dt, -1.9, 1.9); a.z = clamp(a.z + a.vz * dt, -.5, .5);
    }
    d.forEach((a, i) => { const q = t * (.7 + i * .07) + i * 2, sp = .8 + .62 * Math.sin(t * .6 + i * 1.7); balls[i * 2].set(a.x, a.y, a.z, a.r); balls[i * 2 + 1].set(a.x + Math.cos(q) * a.r * sp * 1.15, a.y + Math.sin(q) * a.r * sp * 1.15, a.z + Math.sin(q * .7) * .15, a.r * .46); });   // satélite que se funde y se separa
  } };
}
