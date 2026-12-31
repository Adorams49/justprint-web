/* planta de interior: hojas con tallo y nervio que nacen de la tierra y se arquean hacia afuera */
function plant() {
  const N = 17, S = 16, p = [], c = [], ix = [], deep = new THREE.Color('#2f6b1f'), lit = new THREE.Color('#79b23a'), rib = new THREE.Color('#b9d97a'), k = new THREE.Color();
  for (let i = 0; i < N; i++) {
    const f = i / (N - 1), a = i * 2.39996 + .5, ca = Math.cos(a), sa = Math.sin(a), len = .98 - f * .42 + (i % 3) * .05, lean = .1 + f * .62, bend = .35 + f * .95, W = .085 + (i % 4) * .008, o = p.length / 3;
    let r = .02 + f * .07, y = .33;                                                 // f: 0 = hoja central y alta, 1 = de afuera y caída
    for (let j = 0; j <= S; j++) {
      const s = j / S, th = lean + bend * s * s, b = Math.max(0, (s - .26) / .74), w = .009 * (1 - s) + W * Math.pow(Math.sin(Math.PI * Math.pow(b, .8)), .8);
      if (j) { r += Math.sin(th) * len / S; y += Math.cos(th) * len / S; }
      for (let q = -2; q <= 2; q++) {                                               // cinco puntos a lo ancho, en V suave
        const e = q / 2, up = Math.abs(e) * w * .38, R = r - Math.cos(th) * up, Y = y + Math.sin(th) * up;
        p.push(ca * R - sa * e * w, Y, sa * R + ca * e * w); k.copy(deep).lerp(lit, .15 + s * .5 + (i % 3) * .14); if (!q) k.lerp(rib, .55); c.push(k.r, k.g, k.b);
        if (j < S && q < 2) { const n = o + j * 5 + q + 2; ix.push(n, n + 5, n + 1, n + 1, n + 5, n + 6); }
      }
    }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setIndex(ix); g.computeVertexNormals();
  const pot = mesh(new THREE.LatheGeometry([[0, 0], [.145, 0], [.16, .015], [.205, .34], [.222, .345], [.226, .385], [.2, .39], [.192, .33]].map(v => new THREE.Vector2(...v)), 40), mat('#ffffff', { roughness: .4, side: THREE.DoubleSide }));
  return group(pot, cyl(.196, .02, mat('#4a3423', { roughness: 1 }), 0, .335, 0), mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .5, side: THREE.DoubleSide, shadowSide: THREE.DoubleSide })));
}

/* Los 12 servicios modelados. Cada pieza se apoya en y = 0 y mide ~4 de ancho × ~3.4 de alto.
   Cada función devuelve un Group; userData.tick(t, night) anima lo que haga falta. */
import * as THREE from 'three';
import { INK, mat, steel, alu, wood, plastic, lacquer, canvasCloth, paper, clear, mesh, box, cyl, plane, rod, group, put, canvasTex, drawLogo, art, logo3D, printer, photo } from './kit.js';

const tube = (pts, r, m, closed = false) => mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)), closed), 40, r, 8, closed), m);

/* hoja que sigue un perfil [y,z] */
function sheet(w, pts, m) {
  const curve = new THREE.CatmullRomCurve3(pts.map(([y, z]) => new THREE.Vector3(0, y, z))), n = 50;
  const g = new THREE.PlaneGeometry(w, 1, 1, n), p = g.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i <= n; i++) { curve.getPointAt(i / n, v); for (let j = 0; j < 2; j++) p.setXYZ(i * 2 + j, j ? w / 2 : -w / 2, v.y, v.z); }
  g.computeVertexNormals();
  return mesh(g, m);
}

const P = {
  'gran-formato'() {
    const p = printer(4.1, .95); p.position.y = 2.35;
    const legs = [-1, 1].flatMap(s => [box(.16, 1.9, .16, mat(INK.navy), s * 1.6, .98, -.1), box(.2, .12, 1.3, mat(INK.navy), s * 1.6, .08, 0)]);
    const s = sheet(2.7, [[2.2, .2], [2.16, .55], [1.8, .74], [1.1, .76], [.45, .8], [.16, .98], [.08, 1.3], [.07, 1.75]], paper(art(2.7 / 3.2, 0)));
    const roll = cyl(.2, 3, mat('#fff'), 0, 1.2, -.5); roll.rotation.z = Math.PI / 2;
    const g = group(p, legs, s, roll);
    g.userData.moving = [p.userData.head]; g.userData.tick = t => { p.userData.head.position.x = Math.sin(t * 1.6) * p.userData.range; };
    return g;
  },
  lona() {
    const g = new THREE.Group();
    g.add(box(4.1, 2.05, .16, mat(INK.navy), 0, 2.3, 0, .04), plane(3.94, 1.9, paper(art(2.07, 1, .4)), 0, 2.3, .09));
    g.add(cyl(.11, 1.4, steel(), 0, .7, -.12), box(1, .1, .7, steel(), 0, .06, -.1), box(4.3, .07, .5, steel(), 0, 1.2, .2));
    for (const x of [-1.4, 0, 1.4]) g.add(rod([x, 1.22, .1], [x, 1.12, .75], .025, steel()), put(box(.3, .1, .16, mat('#1b2836')), x, 1.15, .8, -.7));
    for (const x of [-1.92, 1.92]) for (const y of [1.42, 3.18]) g.add(put(mesh(new THREE.TorusGeometry(.04, .016, 8, 16), steel()), x, y, .1));
    return g;
  },
  viniles() {
    const L = 3.9, sh = new THREE.Shape(), R = .52, dark = mat('#141b24', { roughness: .8 }), chrome = steel(), glass = new THREE.MeshPhysicalMaterial({ color: '#0d1c2e', roughness: .05, metalness: .2, clearcoat: 1 });
    sh.moveTo(-1.95, .42); sh.lineTo(-1.95, 1.8); sh.quadraticCurveTo(-1.93, 2.12, -1.62, 2.14); sh.lineTo(.5, 2.12); sh.quadraticCurveTo(.86, 2.1, 1.06, 1.82); sh.lineTo(1.4, 1.32); sh.quadraticCurveTo(1.9, 1.22, 1.95, .92); sh.lineTo(1.95, .42);
    sh.lineTo(1.22 + R, .42); sh.absarc(1.22, .42, R, 0, Math.PI, false); sh.lineTo(-1.2 + R, .42); sh.absarc(-1.2, .42, R, 0, Math.PI, false); sh.closePath();
    const t = canvasTex(2048, 1120, (c, w, h) => {
      c.drawImage(art(1.83, 1).image, 0, 0, w, h); const X = x => (x / L + .5) * w, Y = y => h - y / 2.13 * h;
      c.fillStyle = INK.navy; c.beginPath(); c.roundRect(X(-1.72), Y(1.93), w * .4, h * .42, 40); c.fill(); drawLogo(c, X(-.94), Y(1.48), w * .35);
      c.strokeStyle = 'rgba(4,20,42,.55)'; c.lineWidth = 5; for (const [a, b] of [[-.02, .98], [-.62, .02]]) c.strokeRect(X(a), Y(2.0), (b - a) / L * w, h * .7);   // puertas
    });
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / L, 1 / 2.13); t.offset.set(.5, 0);
    const wrapM = new THREE.MeshPhysicalMaterial({ map: t, roughness: .3, clearcoat: 1, clearcoatRoughness: .08 }), g = new THREE.Group();
    g.add(mesh(new THREE.ExtrudeGeometry(sh, { depth: 1.44, bevelSize: .07, bevelThickness: .11, bevelSegments: 6, curveSegments: 20 }), [wrapM, lacquer(INK.yellow)], 0, 0, -.72), box(3.7, .75, 1.3, dark, 0, .82, 0, .05));
    const win = new THREE.Shape(); win.moveTo(.08, 1.32); win.lineTo(.08, 1.9); win.lineTo(.6, 1.9); win.quadraticCurveTo(.78, 1.88, .88, 1.72); win.lineTo(1.13, 1.32); win.closePath();
    for (const z of [.84, -.86]) g.add(mesh(new THREE.ExtrudeGeometry(win, { depth: .02, bevelEnabled: true, bevelSize: .015, bevelThickness: .008, bevelSegments: 1 }), glass, 0, 0, z));
    const ws = box(.04, .7, 1.36, glass, 1.3, 1.62, 0, .02); ws.rotation.z = .6; g.add(ws, box(.02, .5, 1.1, glass, -2.02, 1.55, 0, .01));
    for (const x of [-1.2, 1.22]) for (const s of [-1, 1]) {
      const w = new THREE.Group(), tire = mesh(new THREE.TorusGeometry(.33, .115, 18, 44), mat('#15181c', { roughness: .92 })), rim = cyl(.25, .16, alu(), 0, 0, 0, .25, 40); tire.scale.z = 1.25; rim.rotation.x = Math.PI / 2; w.add(tire, rim, put(cyl(.2, .02, dark, 0, 0, 0), 0, 0, .085, Math.PI / 2));
      for (let i = 0; i < 5; i++) { const a = i * 1.2566; w.add(put(box(.065, .22, .03, chrome), Math.sin(a) * .11, Math.cos(a) * .11, .1, 0, 0, -a)); }
      w.add(put(cyl(.05, .04, chrome), 0, 0, .11, Math.PI / 2)); put(w, x, .43, s * .74, 0, s < 0 ? Math.PI : 0); w.userData.side = s; (g.userData.wheels ||= []).push(w); g.add(w);
    }
    const lamp = mat('#ffffff', { emissive: '#fff3cc', emissiveIntensity: .7, roughness: .1 }), red = mat('#d3122b', { emissive: '#d3122b', emissiveIntensity: .35, roughness: .2 });
    g.add(box(.18, .22, 1.62, dark, 1.98, .5, 0, .07), box(.05, .2, .8, dark, 2.03, .86, 0, .03), box(.16, .2, 1.6, dark, -2.0, .5, 0, .06), box(.02, .13, .42, mat('#fff'), 2.075, .52, 0, .01));
    for (let i = 0; i < 4; i++) g.add(box(.03, .012, .76, chrome, 2.055, .8 + i * .04, 0, .004));
    for (const s of [-1, 1]) g.add(box(.1, .17, .3, lamp, 1.98, .92, s * .57, .05), box(.05, .42, .12, red, -2.02, 1.12, s * .7, .02), box(.16, .2, .09, dark, 1.06, 1.42, s * .98, .04), rod([1.0, 1.36, s * .84], [1.05, 1.38, s * .95], .02, dark), box(.16, .035, .03, chrome, .16, 1.16, s * .84, .012), box(.16, .035, .03, chrome, -.14, 1.16, s * .84, .012), rod([-1.6, 2.24, s * .6], [.3, 2.24, s * .6], .025, chrome), rod([-1.4, 2.12, s * .6], [-1.4, 2.24, s * .6], .02, chrome), rod([.1, 2.12, s * .6], [.1, 2.24, s * .6], .02, chrome));
    for (const x of [-1.2, -.5, .1]) g.add(rod([x, 2.25, -.6], [x, 2.25, .6], .02, chrome));
    return g;
  },
  canvas() {
    const W = 1100, H = 700, tex = canvasTex(W * 2, H * 2, (c, w, h) => {
      const s = c.createLinearGradient(0, 0, 0, h * .7); s.addColorStop(0, '#2b2a78'); s.addColorStop(.45, '#e0417a'); s.addColorStop(.8, '#ff9d3c'); s.addColorStop(1, '#ffe08a');
      c.fillStyle = s; c.fillRect(0, 0, w, h); c.fillStyle = '#fff3c4'; c.beginPath(); c.arc(w * .53, h * .45, h * .13, 0, 7); c.fill();
      ['#8a2f86', '#54287f', '#2a2166', '#0f1d4a'].forEach((k, i) => { c.fillStyle = k; c.beginPath(); c.moveTo(0, h); for (let x = 0; x <= w; x += 12) c.lineTo(x, h * (.52 + i * .12) - Math.abs(Math.sin(x * .0025 * (1 + i * .35) + i * 2)) * h * (.2 - i * .035) - Math.sin(x * .013 + i) * 12); c.lineTo(w, h); c.fill(); });
    });
    const g = new THREE.Group(), wall = mat('#f3ead9', { roughness: .9 }), LW = 3.5, LH = 2.0, D = .15;
    g.add(box(4.1, 3.3, .14, wall, 0, 1.65, -.72, .03), box(4.1, .16, .06, mat('#fff'), 0, .1, -.62, .015), box(4.1, .05, 1.7, wood(), 0, .025, .1, .015));
    [[-1.2, .98, 1.55], [0, 1.18, 2.0], [1.2, .98, 1.55]].forEach(([x, w, h]) => {                      // la imagen da vuelta en los cantos, como un canvas real
      const part = (u0, u1, v0, v1) => { const m = tex.clone(); m.repeat.set(u1 - u0, v1 - v0); m.offset.set(u0, v0); m.needsUpdate = true; return canvasCloth(m); };
      const l = (x - w / 2 + LW / 2) / LW, r = (x + w / 2 + LW / 2) / LW, b = (LH - h) / 2 / LH, t = 1 - b, e = .02, c = mesh(new THREE.BoxGeometry(w, h, D), [part(r - e, r, b, t), part(l, l + e, b, t), part(l, r, t - e, t), part(l, r, b, b + e), part(l, r, b, t), mat('#fff')], x, 2.02, -.65 + D / 2 + .02);
      g.add(c);
    });
    g.add(rod([-1.7, 3.2, -.2], [1.7, 3.2, -.2], .025, mat('#1b2836'))); for (const x of [-1.2, 0, 1.2]) g.add(put(cyl(.07, .2, mat('#1b2836'), 0, 0, 0, .09), x, 3.12, -.22, .7), rod([x, 3.2, -.2], [x, 3.2, -.62], .018, mat('#1b2836')));
    // sofá bajo y planta
    const sofa = mat('#35a2db', { roughness: .95 }), leg = wood(); g.add(box(2.2, .26, .72, sofa, -.35, .3, .1, .1), box(2.2, .42, .2, sofa, -.35, .52, -.2, .09), box(.22, .42, .74, sofa, -1.42, .38, .1, .09), box(.22, .42, .74, sofa, .72, .38, .1, .09));
    for (const x of [-1.35, .65]) for (const z of [-.15, .38]) g.add(cyl(.03, .16, leg, x, .11, z, .02)); g.add(put(box(.42, .36, .14, mat(INK.yellow, { roughness: .9 }), 0, 0, 0, .06), -.95, .56, .06, -.25, .15, .1), put(box(.4, .34, .14, mat(INK.magenta, { roughness: .9 }), 0, 0, 0, .06), .3, .55, .06, -.25, -.2, -.12));
    g.add(put(plant(), 1.55, .05, .02));
    return g;
  },
  offset() {
    const g = new THREE.Group();
    for (let i = 0; i < 16; i++) g.add(put(box(1.7, .035, 1.25, mat(['#fff', '#fff', INK.blue, '#fff', INK.yellow, '#fff', INK.magenta, '#fff'][i % 8]), 0, 0, 0, .008), -1, .04 + i * .04, .35, 0, Math.sin(i * 2.1) * .06 + .25));
    g.add(put(plane(1.66, 1.2, paper(art(1.38, 5, .42))), -1, .68, .35, -Math.PI / 2, 0, .25));
    [[-.62, .5, 2], [0, -.5, 0], [.62, .5, 3]].forEach(([x, r, v], i) => g.add(put(mesh(new THREE.BoxGeometry(.72, 2.1, .02), paper(art(.34, v, i === 1 ? .4 : null))), -.55 + x, 1.72, -.75, 0, r)));
    g.add(box(2.3, .64, .7, mat('#fff'), -.55, .33, -.75));
    const cal = canvasTex(800, 620, (c, w, h) => {
      c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.drawImage(art(1.9, 2).image, 0, 0, w, h * .42);
      for (let r = 0; r < 5; r++) for (let d = 0; d < 7; d++) { c.fillStyle = d === 6 ? INK.magenta : INK.navy; c.beginPath(); c.roundRect(60 + d * 100, h * .5 + r * 56, 70, 34, 8); c.globalAlpha = d === 6 || (r * 7 + d) === 17 ? 1 : .45; c.fill(); }
      c.globalAlpha = 1;
    });
    const f = put(box(1.75, 1.4, .03, mat(INK.navy), 0, 0, 0, .01), 1.15, .7, .35, -.35), face = put(plane(1.7, 1.32, paper(cal)), 0, 0, .02); f.add(face);
    g.add(f, put(box(1.75, 1.4, .03, mat(INK.navy), 0, 0, 0, .01), 1.15, .7, -.14, .35));
    for (let i = 0; i < 12; i++) g.add(put(mesh(new THREE.TorusGeometry(.06, .012, 6, 14), steel()), .4 + i * .136, 1.37, .11, 0, Math.PI / 2));
    return g;
  },
  estructuras() {
    const g = new THREE.Group(), s = steel(), q = .16;
    const truss = (a, b, n, ax) => {          // celosía entre dos puntos
      const off = ax === 'y' ? [[-q, 0, -q], [q, 0, -q], [q, 0, q], [-q, 0, q]] : [[0, -q, -q], [0, q, -q], [0, q, q], [0, -q, q]];
      const at = (o, k) => [0, 1, 2].map(i => a[i] + (b[i] - a[i]) * k + o[i]);
      off.forEach((o, i) => { g.add(rod(at(o, 0), at(o, 1), .035, s)); const o2 = off[(i + 1) % 4]; for (let k = 0; k < n; k++) g.add(rod(at(k % 2 ? o : o2, k / n), at(k % 2 ? o2 : o, (k + 1) / n), .016, s, 5)); });
    };
    truss([-1.75, .1, 0], [-1.75, 3.1, 0], 9, 'y'); truss([1.75, .1, 0], [1.75, 3.1, 0], 9, 'y'); truss([-1.9, 3.1, 0], [1.9, 3.1, 0], 11, 'x');
    for (const x of [-1.75, 1.75]) g.add(box(.8, .08, .9, mat(INK.navy), x, .05, 0));
    const sign = group(box(2.5, 1.5, .18, mat('#fff'), 0, -.95, 0, .05), plane(2.36, 1.36, paper(art(1.73, 4, .42)), 0, -.95, .1), rod([-.9, 0, 0], [-.9, -.25, 0], .02, s), rod([.9, 0, 0], [.9, -.25, 0], .02, s));
    sign.position.y = 2.95; g.add(sign);
    g.userData.moving = [sign]; g.userData.tick = t => { sign.rotation.x = Math.sin(t * 1.3) * .05; };
    return g;
  },
  letras() {
    const g = new THREE.Group(), l = logo3D(3.7, { depth: 60, halo: '#fff0b8' });
    l.position.set(0, 1.85, .14);
    g.add(box(4.3, 2.75, .14, mat(INK.navy, { roughness: .4 }), 0, 1.85, 0, .05), l, box(.12, .6, .12, steel(), -1.5, .3, -.05), box(.12, .6, .12, steel(), 1.5, .3, -.05));
    g.userData.tick = (t, n) => l.userData.glow(.55 + n * .45);
    return g;
  },
  muebleria() {
    const g = new THREE.Group(), w = mat('#fbfcfd', { roughness: .3 }), wd = wood(), teal = mat('#17a2a2');
    g.add(box(3.4, 1.05, 1, w, 0, .6, .35, .05), box(3.55, .1, 1.15, wd, 0, 1.17, .35, .03), box(3.4, .1, 1, mat(INK.navy), 0, .06, .35));
    g.add(plane(3.2, .8, paper(art(4, 5)), 0, .6, .86));
    for (const x of [-1.65, 1.65]) g.add(box(.12, 3.1, .5, wd, x, 1.6, -.5));
    for (const y of [1.5, 2.1]) g.add(box(3.3, .07, .5, wd, 0, y, -.5, .02));
    const cs = [INK.magenta, INK.yellow, INK.green, INK.blue, '#f58220', '#fff'];
    for (let r = 0; r < 2; r++) for (let i = 0; i < 9; i++) { const h = .26 + ((i * 7 + r * 5) % 4) * .05; const x = -1.36 + i * .34, y = 1.54 + r * .6, c = cs[(i * 5 + r) % 6]; if (i % 3 === 1) g.add(cyl(.095, h * .72, lacquer(c), x, y + h * .36, -.45), cyl(.045, h * .18, lacquer(c), x, y + h * .8, -.45), cyl(.055, h * .12, mat('#fff'), x, y + h * .94, -.45), cyl(.097, h * .3, mat('#fff'), x, y + h * .36, -.45)); else { const f = new THREE.MeshPhysicalMaterial({ map: art(.8, (i + r * 2) % 6), roughness: .45, clearcoat: .5 }), p = mat(c); g.add(mesh(new THREE.BoxGeometry(.24, h, .2), [p, p, p, p, f, p], x, y + h / 2, -.45)); } }
    const head = canvasTex(1024, 190, (c, a, b) => { c.fillStyle = INK.navy; c.fillRect(0, 0, a, b); drawLogo(c, a / 2, b / 2, 270); });
    g.add(box(3.7, .74, .62, teal, 0, 3.05, -.45, .05), plane(3.5, .64, paper(head), 0, 3.05, -.13));
    g.add(mesh(new THREE.BoxGeometry(1.5, .5, .8), clear('#e8f7ff', .1), .8, 1.47, .35)); for (const x of [.05, 1.55]) for (const z of [-.05, .75]) g.add(rod([x, 1.22, z], [x, 1.72, z], .016, steel())); for (const z of [-.05, .75]) g.add(rod([.05, 1.72, z], [1.55, 1.72, z], .016, steel())); for (const x of [.05, 1.55]) g.add(rod([x, 1.72, -.05], [x, 1.72, .75], .016, steel()));
    for (let i = 0; i < 4; i++) g.add(cyl(.12, .13, lacquer(cs[i]), .32 + i * .32, 1.29, .38, .09), mesh(new THREE.SphereGeometry(.125, 20, 12, 0, 7, 0, 1.57), mat('#fff', { roughness: .6 }), .32 + i * .32, 1.35, .38), mesh(new THREE.SphereGeometry(.035, 12, 8), lacquer(INK.magenta), .32 + i * .32, 1.48, .38));
    return g;
  },
  acrilicos() {
    const g = new THREE.Group(), s = new THREE.Shape();
    s.moveTo(-.62, 0); s.lineTo(-.62, 1.25); s.absarc(0, 1.25, .62, Math.PI, 0, true); s.lineTo(.62, 0); s.closePath();
    const geo = new THREE.ExtrudeGeometry(s, { depth: .1, bevelSize: .015, bevelThickness: .015, bevelSegments: 2, curveSegments: 24 });
    [[-1.35, -.35, INK.blue, .78], [1.35, -.35, INK.green, .78], [0, .25, '#f58220', 1.05]].forEach(([x, z, c, k]) => {
      const edge = new THREE.CatmullRomCurve3(s.getPoints(24).slice(1).map(p => new THREE.Vector3(p.x, p.y, .1)), false, 'catmullrom', .05);
      const t = group(mesh(geo, clear('#e8f7ff', .16), 0, .62, 0), mesh(new THREE.TubeGeometry(edge, 90, .02, 6), mat('#ffffff', { emissive: c, emissiveIntensity: .35, roughness: .2 }), 0, .62, 0), box(1.45, .62, .5, wood(), 0, .31, .05, .05));
      const disc = cyl(.46, .05, mat(c, { roughness: .25 }), 0, 1.86, .05); disc.rotation.x = Math.PI / 2;
      const star = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 + Math.PI / 2, r = i % 2 ? .12 : .28; star[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); }
      t.add(disc, mesh(new THREE.ExtrudeGeometry(star, { depth: .03, bevelEnabled: false }), mat('#fff'), 0, 1.86, .08), box(.8, .16, .02, steel(), 0, .32, .31));
      put(t, x, 0, z, 0, -x * .22); t.scale.setScalar(k * 1.2); g.add(t);
    });
    return g;
  },
  copiado() {
    const g = new THREE.Group();
    for (let i = 0; i < 7; i++) g.add(put(mesh(new THREE.BoxGeometry(1.75, .025, 1), [...Array(2).fill(mat('#fff')), paper(i === 6 ? art(1.75, 2, .42) : art(1.75, 2)), ...Array(3).fill(mat('#fff'))]), -.95 + Math.sin(i * .16) * .4, .05 + i * .03, .55, 0, .75 - i * .13));
    const card = (v, x, y, z, r) => {
      const c = canvasTex(400, 620, (k, w, h) => { k.drawImage(art(.645, v).image, 0, 0, w, h); k.fillStyle = '#fff'; k.beginPath(); k.roundRect(40, 190, w - 80, 360, 24); k.fill(); k.fillStyle = INK.blue; k.beginPath(); k.arc(w / 2, 300, 72, 0, 7); k.fill(); k.fillStyle = '#fff'; k.beginPath(); k.arc(w / 2, 284, 26, 0, 7); k.fill(); k.beginPath(); k.arc(w / 2, 362, 46, Math.PI, 0); k.fill(); k.fillStyle = INK.navy; k.fillRect(100, 400, 200, 22); k.globalAlpha = .4; k.fillRect(130, 438, 140, 12); k.globalAlpha = 1; for (let i = 0; i < 24; i++) if (i % 3) k.fillRect(110 + i * 7.6, 480, 4, 44); drawLogo(k, w / 2, 98, 190, v === 1 ? INK.navy : '#fff'); });
      const b = put(box(1.25, 1.94, .05, mat('#fff'), 0, 0, 0, .02), x, y, z, -.12, r, r * -.3); b.add(put(plane(1.2, 1.88, paper(c)), 0, 0, .028), put(box(.32, .07, .06, steel()), 0, .9, .01)); return b;
    };
    g.add(card(3, .25, 1.35, -.35, .22), card(1, 1.35, 1.2, 0, -.18));
    g.add(tube([[1.25, 2.1, 0], [.9, 3, -.4], [.1, 3.3, -.7], [-.5, 2.9, -.6], [.05, 2.25, -.35]], .035, mat(INK.magenta)));
    g.add(put(box(1.5, 2, .16, mat(INK.navy), 0, 0, 0, .04), -1.15, 1.05, -.6, -.15, .25));
    for (let i = 0; i < 13; i++) g.add(put(mesh(new THREE.TorusGeometry(.1, .016, 6, 14), steel()), -1.85, .2 + i * .14, -.42, Math.PI / 2, 0, .2));
    return g;
  },
  display() {
    const roll = (v, logo) => { const s = plane(1.3, 3.05, paper(art(1.3 / 3.05, v, logo)), 0, 1.68, 0, 8, 1), p = s.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, -Math.pow(p.getX(i) * 1.1, 2) * .12); s.geometry.computeVertexNormals(); return group(box(1.45, .2, .42, alu(), 0, .12, 0, .07), s, box(1.36, .06, .07, alu(), 0, 3.22, 0), rod([0, .2, -.12], [0, 3.2, -.06], .02, alu()), box(.1, .04, .8, alu(), -.5, .02, 0), box(.1, .04, .8, alu(), .5, .02, 0)); };
    const x = group(plane(1.15, 2.6, paper(art(.44, 2)), 0, 1.5, .05), rod([-.56, .25, 0], [.56, 2.78, -.02], .022, mat('#222b36')), rod([.56, .25, 0], [-.56, 2.78, -.02], .022, mat('#222b36')), rod([0, 1.5, -.02], [0, .02, -.8], .022, mat('#222b36')));
    return group(put(roll(5, .3), -.85, 0, .35, 0, .18), put(roll(3, .3), .75, 0, -.15, 0, -.12), put(x, 1.75, 0, .5, 0, -.45));
  },
  promocionales() {
    const g = new THREE.Group(), white = mat('#fff', { roughness: .25 }), purple = mat('#5b2d8e');
    const um = new THREE.Group();                                            // sombrilla
    for (let i = 0; i < 8; i++) { const s = mesh(new THREE.SphereGeometry(1.55, 6, 10, i * Math.PI / 4, Math.PI / 4, 0, 1.15), mat([INK.magenta, INK.yellow, INK.blue, '#fff'][i % 4], { side: THREE.DoubleSide, roughness: .6 })); s.scale.y = .72; um.add(s); }
    um.add(cyl(.025, 2.6, steel(), 0, -.1, 0), cyl(.03, .25, steel(), 0, 1.2, 0), tube([[0, -1.3, 0], [0, -1.6, 0], [.14, -1.76, 0], [.28, -1.6, 0]], .05, purple));
    put(um, -.55, 2.05, -.5, -.3, 0, .28); g.add(um);
    const mt = canvasTex(1024, 420, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); waves(c, w, h); drawLogo(c, w * .25, h * .45, 330, INK.navy); drawLogo(c, w * .75, h * .45, 330, INK.navy); });
    function waves(c, w, h) { c.fillStyle = INK.magenta; c.fillRect(0, h * .86, w, h); c.fillStyle = INK.yellow; c.fillRect(0, h * .82, w, h * .05); }
    const mug = group(mesh(new THREE.CylinderGeometry(.5, .5, 1.1, 48, 1, true), new THREE.MeshStandardMaterial({ map: mt, roughness: .2, side: THREE.DoubleSide }), 0, .55, 0), cyl(.49, .04, white, 0, .03, 0), cyl(.46, .02, mat('#4a2511', { roughness: .15 }), 0, .92, 0), put(mesh(new THREE.TorusGeometry(.5, .025, 8, 48), white), 0, 1.1, 0, Math.PI / 2), put(mesh(new THREE.TorusGeometry(.3, .07, 10, 24, Math.PI), white), .48, .55, 0, 0, 0, -Math.PI / 2));
    put(mug, .95, 0, .75, 0, .25); mug.children[0].rotation.y = -1.6; g.add(mug);
    const nb = put(box(1.15, 1.6, .16, mat(INK.navy), 0, 0, 0, .04), 1.35, .82, -.4, -.18, -.3); nb.add(put(box(.09, 1.62, .18, mat(INK.magenta), 0, 0, 0, .02), .36), put(new THREE.Mesh(new THREE.PlaneGeometry(.66, .36), new THREE.MeshBasicMaterial({ transparent: true, map: canvasTex(400, 220, (c, w, h) => drawLogo(c, w / 2, h / 2, w * .96)) })), -.16, .2, .085)); g.add(nb);
    g.add(put(cap(), -1.15, .02, 1.0, 0, .35));
    [INK.magenta, INK.green, INK.blue].forEach((c, i) => g.add(put(group(cyl(.05, 1.1, mat(c), 0, 0, 0), cyl(.05, .14, steel(), 0, -.62, 0, .01), cyl(.03, .1, steel(), 0, .6, 0)), -.18 + i * .2, .07, 1.35 + i * .06, Math.PI / 2, 0, -.4 + i * .2)));
    return g;
  }
};
/* gorra bordada: se suma a los promocionales */
function cap() {
  const c = INK.magenta, m = mat(c, { roughness: .85 }), g = new THREE.Group(), dome = mesh(new THREE.SphereGeometry(.52, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), m); dome.scale.set(1, .88, 1.08);
  const s = new THREE.Shape(); s.absarc(0, 0, .5, Math.PI * 1.08, Math.PI * 1.92, false); s.bezierCurveTo(.5, -.75, .3, -.98, 0, -.98); s.bezierCurveTo(-.3, -.98, -.5, -.75, -.476, -.12);
  const brim = mesh(new THREE.ExtrudeGeometry(s, { depth: .03, bevelSize: .015, bevelThickness: .012, bevelSegments: 2, curveSegments: 24 }), mat(INK.navy, { roughness: .8 })); brim.rotation.x = -Math.PI / 2 + .12; brim.position.y = .03; brim.rotation.z = 0;
  const lg = new THREE.Mesh(new THREE.SphereGeometry(.53, 24, 12, Math.PI * .5 - .5, 1, .62, .62), new THREE.MeshBasicMaterial({ transparent: true, map: canvasTex(400, 260, (k, w, h) => drawLogo(k, w / 2, h / 2, w * .8)) })); lg.scale.set(1, .88, 1.08); lg.rotation.y = 0;
  g.add(dome, brim, lg, cyl(.05, .03, mat(INK.navy), 0, .47, 0)); return g;
}
export function product(id) { return (P[id] || P.lona)(); }
