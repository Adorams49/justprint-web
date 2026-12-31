/* Escenas: cada una se monta sobre un <div data-scene="…"> y ocupa exactamente su rectángulo.
   Contrato: factory(stage, data) -> { group, size:[ancho,alto] | null, layout(w,h)?, update(c) }
   size = medida de diseño (se escala para caber); null = la escena se arma en unidades reales (100 px = 1).
   c = { t, dt, night, vis (0..1 qué tan centrada está; en táctil, lo máximo que ha estado), now (lo mismo, siempre actual), p (recorrido en pantalla), mx, my } */
import * as THREE from 'three';
import { FontLoader } from 'three/addons/loaders/FontLoader.js';
import { TextGeometry } from 'three/addons/geometries/TextGeometry.js';
import { FONT, HONDURAS } from './shapes.js';
import { INK, IMG, mat, steel, alu, lacquer, plastic, art, paper, clear, mesh, box, cyl, plane, rod, group, put, canvasTex, drawLogo, logoShapes, halftone, waves, logo3D, printer, photo, cover, strip, ease, out, clamp, damp } from './kit.js';
import { product } from './products.js';
import { printArt, fbm, contours, FAMILIES } from './proc.js';

export const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const V = THREE.Vector3;

let rolled = 0; addEventListener('scroll', () => { rolled = performance.now(); }, { passive: true });
/* arrastre horizontal con inercia sobre un elemento */
function dragger(el, { onMove, onEnd, onTap }) {
  let s = null;
  el.addEventListener('pointerdown', e => {
    if (e.button || e.target.closest('a,button')) return;
    s = { x: e.clientX, y: e.clientY, lx: e.clientX, lt: e.timeStamp, v: 0, moved: false, sy: scrollY, busy: performance.now() - rolled < 120 };
  });
  addEventListener('pointermove', e => {
    if (!s) return;
    if (!s.moved && Math.abs(e.clientX - s.x) > 6 && Math.abs(e.clientX - s.x) > Math.abs(e.clientY - s.y)) {   // bajar la página en diagonal no es arrastrar
      s.moved = true; el.classList.add('is-grabbing');
      try { el.setPointerCapture(e.pointerId); } catch { /* sin captura también funciona */ }
    }
    if (!s.moved) return;
    const dx = e.clientX - s.lx, dt = Math.max(1, e.timeStamp - s.lt);
    s.v = s.v * .6 + (dx / dt) * .4; s.lx = e.clientX; s.lt = e.timeStamp;
    onMove(dx);
  });
  const end = e => {
    if (!s) return;
    const was = s; s = null; el.classList.remove('is-grabbing');
    if (was.moved) onEnd(e.timeStamp - was.lt > 80 ? 0 : clamp(was.v, -1.6, 1.6));
    else if (e.type === 'pointerup' && !was.busy && Math.hypot(e.clientX - was.x, e.clientY - was.y) < 10 && Math.abs(scrollY - was.sy) < 4) onTap?.(e);   // subir y bajar la página no es tocar
  };
  addEventListener('pointerup', end); addEventListener('pointercancel', end);
}

/* ===== 1. Inicio: la impresora imprime el titular ===== */
export function hero(stage, { lines, onLayout, onFeed, zoom }) {
  const g = new THREE.Group(), N = 120, A = 30, curl = .85, pt = { y: 0, z: 0 }, uni = { map2: { value: null }, uMix: { value: 0 }, uCells: { value: new THREE.Vector2(90, 70) } };
  let pr, sh, L, slotY, sw, start = null, map = null, textH = 0, seed = (Math.random() * 1e6) | 0, mixAt = 0, box3 = null, amp = 0, lx = 0, ly = 0, headX = 0, lay = null, shown = -1;
  /* reimprimir: el diseño nuevo entra punto por punto, como en medio tono */
  const api = { reprint() { if (uni.uMix.value || !box3) return; const f = seed % FAMILIES.length; do seed = (Math.random() * 1e6) | 0; while (seed % FAMILIES.length === f); uni.map2.value = texture(...box3); uni.uMix.value = .001; } };

  const plan = (w, narrow) => {                                                    // tamaño del titular antes de dibujar
    const c = document.createElement('canvas').getContext('2d'); c.font = '900 100px "JP Wide"'; const pad = narrow ? .86 : .95;
    const size = Math.min(...lines.map(t => (w - (narrow ? .5 : .9)) / (c.measureText(t).width / 100)), 1.5); return { pad, size, textH: pad + size * lines.length };
  };
  let artY = 0;
  function texture(w, l, narrow) {
    const R = Math.min(2048, Math.round(w * 200)) / w;                          // px por unidad
    return canvasTex(Math.round(w * R), Math.round(l * R), (c, a, b) => {
      const { pad, size: S } = plan(w, narrow);
      c.fillStyle = '#fff'; c.fillRect(0, 0, a, b);
      const y0 = artY * R;
      printArt(c, a, b, y0, narrow ? .62 * R : R, seed);
      // barra de control de color y marca de registro, como en un pliego real
      ['#00a0dc', INK.magenta, INK.yellow, '#16181d', INK.green, INK.navy].forEach((k, i) => { c.fillStyle = k; c.fillRect((.22 + i * .2) * R, .26 * R, .2 * R, .13 * R); });
      c.strokeStyle = INK.navy; c.lineWidth = .012 * R;
      const x = a - .32 * R, y = .33 * R, q = .09 * R;
      c.beginPath(); c.arc(x, y, q, 0, 7); c.moveTo(x - q * 1.6, y); c.lineTo(x + q * 1.6, y); c.moveTo(x, y - q * 1.6); c.lineTo(x, y + q * 1.6); c.stroke();
      const font = s => `900 ${s}px "JP Wide"`, size = S * R;
      c.font = font(size); c.fillStyle = INK.navy; c.textBaseline = 'alphabetic';
      lines.forEach((t, i) => c.fillText(t, (narrow ? .25 : .45) * R, pad * R + size * (.78 + i)));
    });
  }
  /* perfil de la hoja: s = distancia desde la ranura, r = lo que falta hasta la punta */
  function point(s, r, o) {
    const bend = .55, q = Math.min(s, bend * 1.571);
    let y = slotY - bend * (1 - Math.cos(q / bend)), z = .2 + bend * Math.sin(q / bend);
    if (s > q) { y -= s - q; z += (s - q) * .02; }
    if (r < curl && s > q) { const R = .3, a = (curl - r) / R; y += (curl - r) - R * Math.sin(a); z += R * (1 - Math.cos(a)); }
    o.y = y; o.z = z;
  }
  return {
    group: g, size: null, api,
    layout(w, h) {
      g.clear();
      const narrow = w < 7, pw = Math.min(w * (narrow ? .98 : .88), 14), ph = narrow ? .95 : clamp(h * .16, 1.1, 1.6);
      pr = printer(pw, ph); pr.position.set(0, h / 2 - .78 - ph / 2, 0); g.add(pr);
      sw = (pw - Math.min(pw * .12, 1.25) * 2) * .96; slotY = pr.position.y - ph * .1;
      L = slotY + h / 2 + (narrow ? .2 : .55); textH = plan(sw, narrow).textH;
      const m = zoom(.78), x0 = sw / 2 - (narrow ? .25 : .45), y1 = slotY + .24 - textH;   // .24: lo que la curva le come al largo
      const copy = onLayout({ left: w / 2 - x0 * m, top: h / 2 - y1 * m, width: x0 * 2 * m }) / m; lay = { m, y1, slot: h / 2 - (slotY - .3) * m, top: h / 2 - y1 * m };
      const K = narrow ? .62 : 1; artY = Math.max(L * (narrow ? .74 : .66), textH + copy + 1.32 * K);
      map?.dispose(); uni.map2.value?.dispose(); uni.map2.value = null; uni.uMix.value = 0; box3 = [sw, L, narrow]; map = texture(sw, L, narrow); uni.uCells.value.set(sw * 11, L * 11);
      const pm = paper(map, { side: THREE.FrontSide, specularIntensity: .04 });
      pm.onBeforeCompile = s => {
        Object.assign(s.uniforms, uni);
        s.fragmentShader = 'uniform sampler2D map2; uniform float uMix; uniform vec2 uCells;\n' + s.fragmentShader.replace('#include <map_fragment>', `
          vec4 A = texture2D( map, vMapUv );
          if ( uMix > 0. ) { vec4 B = texture2D( map2, vMapUv ); vec2 q = mat2( .7071, -.7071, .7071, .7071 ) * ( vMapUv * uCells ); float k = clamp( uMix * 1.6 - ( 1. - vMapUv.y ) * .6, 0., 1. ); A = mix( A, B, smoothstep( 0., .05, k * .8 - length( fract( q ) - .5 ) ) ); }
          diffuseColor *= A;`);
      };
      sh = strip(sw, N, pm, A);
      const b = new THREE.Mesh(sh.geometry, mat(INK.navy, { side: THREE.BackSide, roughness: .6 })); b.frustumCulled = false;
      sh.add(b); g.add(sh);
    },
    update(c) {
      start ??= c.t;
      const T = still ? 1 : clamp((c.t - start - .15) / 2.2), passes = 7, k = T * passes;
      const fed = T >= 1 ? 1 : (Math.floor(k) + ease(clamp((k % 1) * 1.5 - .25))) / passes;
      const len = Math.max(.35, L * fed), hd = pr.userData;
      if (uni.uMix.value) {
        uni.uMix.value = Math.min(1, uni.uMix.value + c.dt / (still ? .01 : 2.1));
        if (uni.uMix.value >= 1) { map.dispose(); map = uni.map2.value; sh.material.map = map; uni.map2.value = null; uni.uMix.value = 0; }
      }
      headX = T < 1 ? k * Math.PI : Math.max(headX, passes * Math.PI) + c.dt * (still ? 0 : uni.uMix.value ? 7.5 : .8);
      hd.head.position.x = Math.cos(headX) * hd.range; hd.beam.material.opacity = T < 1 || uni.uMix.value ? .95 : .25;
      amp = damp(amp, clamp(Math.hypot(c.wx - lx, c.wy - ly) / Math.max(c.dt, .004) * .012, 0, .2), 3, c.dt); lx = damp(lx, c.wx, 9, c.dt); ly = damp(ly, c.wy, 9, c.dt);   // el cursor mueve el papel
      const p = sh.geometry.attributes.position, uv = sh.geometry.attributes.uv;
      for (let i = 0; i <= N; i++) {
        const s = len * i / N; point(s, len - s, pt);
        const sway = still ? 0 : Math.sin(c.t * 1.1 - s * .9) * .035 * clamp(s / 3);
        for (let j = 0; j <= A; j++) {
          const a = i * (A + 1) + j, u = j / A - .5, X = u * sw, q = Math.hypot(X - lx, pt.y - ly);
          p.setXYZ(a, X, pt.y, pt.z + sway + c.mx * .02 * s * u + (still || q > 3 ? 0 : amp * clamp(s / 1.5) * Math.exp(-q * q * .55) * Math.cos(q * 3.2 - c.t * 8))); uv.setXY(a, u + .5, (len - s) / L);
        }
      }
      p.needsUpdate = uv.needsUpdate = true; sh.geometry.computeVertexNormals();
      const gap = Math.max(0, L - len) * lay.m * 100, hide = Math.max(0, lay.slot * 100 - lay.top * 100 + gap);           // el texto sale de la ranura junto con el papel
      if (gap !== shown) { shown = gap; onFeed(gap, gap ? hide : 0, T >= 1); }
    }
  };
}

/* ===== 2. Cinta impresa con los servicios ===== */
export function ribbon(stage, { words }) {
  const g = new THREE.Group(), N = 260, w = 1.25, dots = [INK.magenta, INK.blue, INK.navy, INK.green]; let o, W;
  const tex = canvasTex(4096, 160, (c, a, b) => {
    c.fillStyle = INK.yellow; c.fillRect(0, 0, a, b);
    const gap = 74, wide = () => words.reduce((n, t) => n + c.measureText(t).width, 0); c.font = '900 92px "JP Wide"';
    const s = Math.min(92, Math.floor(92 * (a - gap * words.length) / wide())); c.font = `900 ${s}px "JP Wide"`; const total = wide() + gap * words.length;
    const extra = (a - total) / words.length; let x = gap / 2; c.textBaseline = 'middle';
    words.forEach((t, i) => {
      c.fillStyle = INK.navy; c.fillText(t, x, b / 2 + s * .04); x += c.measureText(t).width;
      c.fillStyle = dots[i % 4]; c.beginPath(); c.arc(x + (gap + extra) / 2, b / 2, 13, 0, 7); c.fill(); x += gap + extra;
    });
    c.fillStyle = INK.navy; c.fillRect(0, 0, a, 5); c.fillRect(0, b - 5, a, 5);
  });
  const backT = canvasTex(1024, 64, (c, a, b) => { c.fillStyle = INK.magenta; c.fillRect(0, 0, a, b); halftone(c, 0, 0, a, b, INK.yellow, 14); });
  tex.wrapS = backT.wrapS = THREE.RepeatWrapping; backT.repeat.x = 3;
  return {
    group: g, size: null,
    layout(width) {
      W = width + 3; g.clear();
      o = strip(1, N, paper(tex, { side: THREE.FrontSide }), 4);
      const b = new THREE.Mesh(o.geometry, paper(backT, { side: THREE.BackSide })); b.frustumCulled = false; o.add(b); g.add(o);
      const idx = o.geometry.index.array; for (let i = 0; i < idx.length; i += 3) { const t = idx[i]; idx[i] = idx[i + 1]; idx[i + 1] = t; }
    },
    update(c) {
      const p = o.geometry.attributes.position, uv = o.geometry.attributes.uv, t = still ? 0 : c.t, k = Math.min(1, W / 11), per = 25.6 * 1.25 * k, hw = w * k / 2;
      const at = (clamp(c.p * 1.25 - .1) * 2 - 1) * W * .62;                     // el giro completo recorre la cinta con el scroll
      for (let i = 0; i <= N; i++) {
        const x = (i / N - .5) * W, u = (x - at) / (1.5 * k + .5);
        const ang = (still ? 0 : (Math.tanh(u) + 1) * Math.PI) + Math.sin(x * .55 + t * .7) * .28;
        const y = Math.sin(x * .5 + t * .5) * .42 * k, z = Math.sin(x * .8 + t * .4) * .4 + Math.exp(-u * u) * .5;
        for (let j = 0; j < 5; j++) {
          const v = 1 - j / 2, a = i * 5 + j;
          p.setXYZ(a, x, y + Math.cos(ang) * v * hw, z + Math.sin(ang) * v * hw); uv.setXY(a, x / per + t * .012 + c.p * .28, 1 - j / 4);
        }
      }
      p.needsUpdate = uv.needsUpdate = true; o.geometry.computeVertexNormals();
    }
  };
}

/* base torneada con aro de luz */
const plinthGeo = () => new THREE.LatheGeometry([[0, 0], [2.24, 0], [2.31, -.015], [2.35, -.06], [2.35, -.12], [2.31, -.165], [2.24, -.18], [2.12, -.18], [2.12, -.27], [2.2, -.3], [2.2, -.36], [0, -.36]].map(p => new THREE.Vector2(...p)).reverse(), 96);
let pGeo; const ledM = new THREE.MeshBasicMaterial({ color: '#ffffff' });
const plinth = () => { const r = new THREE.Mesh(new THREE.TorusGeometry(2.135, .035, 8, 96), ledM); r.rotation.x = Math.PI / 2; r.position.y = -.225; return group(mesh(pGeo ||= plinthGeo(), plastic('#f6f8fa')), r); };

/* ===== 3. Servicios: los 12 productos sobre bases giratorias ===== */
/* auto: avanza solo mientras está a la vista, hasta que la persona toca algo */
export function ring(stage, { services, onChange, onOpen, auto }) {
  const g = new THREE.Group(), n = services.length;
  let pos = 0, target = 0, drag = false, cur = -1, W = 10, H = 6, S = 1, open = 0, hover = 0, idle = 0;
  const wrap = d => ((d % n) + n * 1.5) % n - n / 2;
  const api = {
    detail: 0,
    go(i) { auto = false; target = Math.round(target + wrap(i - target)); drag = false; },
    step(d) { auto = false; target = Math.round(target) + d; },
    get index() { return cur; }
  };
  const items = services.map(s => {
    const h = new THREE.Group(), turn = new THREE.Group(); h.add(turn); h.visible = false; g.add(h);
    return { h, turn, ready: null, load() { if (this.ready) return; this.ready = product(s.id); turn.add(plinth(), this.ready); this.tick = this.ready.userData.tick; } };
  });
  dragger(stage, {
    onMove(dx) { drag = true; auto = false; pos -= dx / (W * 100) * 2.6; target = pos; },
    onEnd(v) { drag = false; target = Math.round(pos - v * .9); },
    onTap(e) {
      if (!stage.contains(e.target)) return;
      const r = stage.getBoundingClientRect(), x = (e.clientX - r.left) / r.width;
      if (x < .27) api.step(-1); else if (x > .73) api.step(1); else onOpen(cur);
    }
  });
  stage.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') hover = (e.clientX - stage.getBoundingClientRect().left) / stage.clientWidth - .5; });
  stage.addEventListener('pointerleave', () => { hover = 0; });
  return {
    group: g, size: null, api,
    layout(w, h) { W = w; H = h; S = Math.min(h / 5.3, w / 4.9); items[0].load(); },
    parts: [0, 1, n - 1, 2, n - 2, ...[...Array(n - 5).keys()].map(i => i + 3)].map(i => () => { items[i].load(); return items[i].h; }), need: 5,
    update(c) {
      if (auto) { idle = c.now > .6 ? idle + c.dt : 0; if (idle > 3.4) { idle = 0; target = Math.round(target) + 1; } }
      if (!drag) pos = still ? target : damp(pos, target, 6, c.dt);
      const near = ((Math.round(pos) % n) + n) % n;
      if (near !== cur) { cur = near; onChange(cur, auto); }
      open = still ? api.detail : damp(open, api.detail, 6, c.dt);
      const wide = W > 8;
      items.forEach((it, i) => {
        const d = wrap(i - pos), a = Math.abs(d);
        it.h.visible = a < 2.45; if (!it.h.visible) return;
        it.load();
        const th = d * .62, R = Math.max(W * .46, 5.2), f = clamp(1 - a);
        const k = S * (.42 + .58 * ease(f)) * clamp((2.45 - a) * 2) * (1 - open * clamp(a * 1.6)) * (1 - open * (wide ? .04 : .28));
        it.h.position.set(Math.sin(th) * R - open * (wide ? W * .24 : 0), -H * .27 + (1 - f) * .25 * S + open * (wide ? 0 : H * .4), (Math.cos(th) - 1) * R * .5 + f * .6);
        it.h.scale.setScalar(Math.max(.001, k)); it.h.rotation.x = .17;
        it.turn.rotation.y = -.32 - d * .7 + f * (hover * 1.5 + (still ? 0 : Math.sin(c.t * .5) * .16));
        it.tick?.(c.t, c.night);
      });
    }
  };
}

/* ===== 5. Honduras en relieve: láminas recortadas por curvas de nivel ===== */
export function* honduras() {
  const g = new THREE.Group(), inner = new THREE.Group(), base = .3; g.add(inner); let k = still ? 1.25 : 0;
  const P = (lon, lat) => [(lon + 86.25) * 1.03, (lat - 14.85) * 1.06], tints = [INK.magenta, INK.blue, '#f58220'];
  const m = [plastic('#ffffff'), mat(INK.navy)];
  for (const l of HONDURAS) {
    const pts = []; for (let i = 0; i < l.length; i += 2) pts.push(new THREE.Vector2(...P(l[i], l[i + 1])));
    inner.add(mesh(new THREE.ExtrudeGeometry(new THREE.Shape(pts), { depth: base - .04, bevelEnabled: true, bevelSize: .02, bevelThickness: .02, bevelSegments: 2 }), m));
  }
  // relieve procedural: sierra al centro y occidente, planicie en la Mosquitia
  const main = HONDURAS[0], nx = 190, ny = 104, x0 = -89.45, x1 = -83.05, y0 = 12.9, y1 = 16.1, val = new Float32Array(nx * ny), n = main.length / 2;
  const elev = (lon, lat) => {
    let ins = false, d = 81; for (let a = 0, b = n - 1; a < n; b = a++) { const ax = main[a * 2], ay = main[a * 2 + 1], bx = main[b * 2], by = main[b * 2 + 1]; if ((ay > lat) !== (by > lat) && lon < (bx - ax) * (lat - ay) / (by - ay) + ax) ins = !ins; const vx = bx - ax, vy = by - ay, q = clamp(((lon - ax) * vx + (lat - ay) * vy) / (vx * vx + vy * vy || 1)); const ex = lon - ax - vx * q, ey = lat - ay - vy * q; d = Math.min(d, ex * ex + ey * ey); }
    if (!ins) return 0; d = Math.sqrt(d); const r = 1 - Math.abs(2 * fbm(lon * 1.5 + 60, lat * 1.9 + 20, 11, 4) - .95) * 1.5, east = clamp((-84.1 - lon) / 1.7), sula = 1 - .85 * Math.exp(-((lon + 87.9) ** 2 * 14 + (lat - 15.45) ** 2 * 5));
    return clamp((d - .035) / .24) * (.25 + .75 * r) * (.12 + .88 * east) * sula;
  };
  for (let j = 0; j < ny; j++) { yield; for (let i = 0; i < nx; i++) val[j * nx + i] = elev(x0 + (x1 - x0) * i / (nx - 1), y0 + (y1 - y0) * j / (ny - 1)); }
  const levels = [.2, .34, .48, .6, .71, .81], cols = ['#e4f1c3', '#c6e07f', '#a3cb3e', '#7fae1f', '#5b8d1c', '#2f6b2b'], dz = .075, layers = [];
  for (const [i, L] of levels.entries()) {
    yield; const sh = contours(val, nx, ny, L, (x, y) => P(x0 + (x1 - x0) * x / (nx - 1), y0 + (y1 - y0) * y / (ny - 1))); if (!sh.length) continue;
    const o = mesh(new THREE.ExtrudeGeometry(sh, { depth: dz, bevelEnabled: false, curveSegments: 1 }), mat(cols[i], { roughness: .75 })); o.userData.z = base + i * dz; layers.push(o); inner.add(o);
  }
  yield;
  const top = (lon, lat) => base + levels.filter(L => elev(lon, lat) > L).length * dz + .01;
  const [hx, hy] = P(-88.025, 15.525), hz = top(-88.025, 15.525);                // San Pedro Sula, donde está el taller
  const arcs = [[-87.2, 14.1], [-86.8, 15.75], [-87.2, 13.3], [-88.6, 14.6], [-86.2, 14.8], [-85.9, 15.9], [-84.4, 15.4], [-85.6, 14.2], [-86.5, 16.33]].map(([a, b], i) => {
    const [x, y] = P(a, b), z = top(a, b), d = Math.hypot(x - hx, y - hy), c = new THREE.QuadraticBezierCurve3(new V(hx, hy, hz), new V((x + hx) / 2, (y + hy) / 2, Math.max(z, hz) + .7 + d * .5), new V(x, y, z));
    const t = mesh(new THREE.TubeGeometry(c, 48, .032, 10), lacquer(tints[i % 3])), dot = cyl(.12, .1, lacquer(tints[i % 3]), x, y, z + .03), go = mesh(new THREE.SphereGeometry(.07, 16, 12), mat('#fff')); dot.rotation.x = Math.PI / 2; inner.add(t, dot, go);
    return { t, dot, go, c, n: t.geometry.index.count, o: i * .37 };
  });
  const red = lacquer(INK.magenta), tip = mesh(new THREE.ConeGeometry(.3, .85, 40), red, 0, 0, .48); tip.rotation.x = -Math.PI / 2;
  const pin = group(mesh(new THREE.SphereGeometry(.36, 40, 28), red, 0, 0, 1.05), mesh(new THREE.SphereGeometry(.15, 24, 16), mat('#fff'), 0, -.1, 1.33), tip); inner.add(pin);
  return {
    group: g, size: [7.2, 4.8],
    update(c) {
      if (!still && c.vis > .35) k = damp(k, 1.25, 1.1, c.dt);
      layers.forEach((o, i) => { const q = out(clamp(k * 2.4 - i * .16)); o.position.z = o.userData.z + (1 - q) * (1.2 + i * .5); o.visible = q > .01; });
      arcs.forEach((a, i) => {
        const q = ease(clamp(k * 2 - 1.0 - i * .08)); a.t.geometry.setDrawRange(0, Math.floor(a.n * q / 60) * 60); a.dot.scale.setScalar(Math.max(.001, out(clamp(q * 3 - 2))));
        const f = (c.t * .32 + a.o) % 1.6; a.go.visible = !still && q > .98 && f < 1; if (a.go.visible) a.c.getPoint(f, a.go.position);   // pedidos en camino
      });
      pin.position.set(hx, hy, hz - .05 + (1 - out(clamp(k * 2.2 - .5))) * 4 + (still ? 0 : Math.abs(Math.sin(c.t * 1.8)) * .06));
      inner.rotation.set(-.78 - c.my * .1, 0, c.mx * .12 + (c.p - .5) * -.3);
    }
  };
}

/* ===== 6. "12" hecho de doce láminas, una por línea ===== */
export function twelve(stage, { colors }) {
  const g = new THREE.Group(), font = new FontLoader().parse(FONT); let k = 0, hov = 0;
  const geo = new TextGeometry(String(colors.length), { font, size: 3.1, depth: .1, curveSegments: 12, bevelEnabled: false }); geo.center();
  const layers = colors.map(c => { const m = mesh(geo, mat(c, { roughness: .4 })); g.add(m); return m; });
  stage.addEventListener('pointerenter', () => { hov = 1; }); stage.addEventListener('pointerleave', () => { hov = 0; });
  return {
    group: g, size: [5.8, 4.4],
    update(c) {
      k = still ? .5 : damp(k, .35 + c.vis * .35 + hov * .6, 3, c.dt);
      layers.forEach((m, i) => { const z = i - (layers.length - 1) / 2; m.position.set(z * .088 * k, z * -.064 * k, z * .24 * k); });
      g.rotation.set(.16 - c.my * .15, -.5 + c.mx * .25, 0);
    }
  };
}

/* ===== 8. Trabajos: lonas colgadas de un cable ===== */
export function gallery(stage, { items, onChange }) {
  const g = new THREE.Group(), n = items.length, NX = 22, NY = 12; let pos = 0, target = 0, v = 0, cur = -1, W = 14, w = 6, drag = false;
  const api = { step(d) { target = clamp(Math.round(target) + d, 0, n - 1); } };
  const base = new THREE.PlaneGeometry(1, 1, NX, NY).attributes.position.array;
  const wire = rod([-30, 0, 0], [30, 0, 0], .03, steel()); g.add(wire);
  const set = items.map(it => {
    const h = new THREE.Group(), geo = new THREE.PlaneGeometry(1, 1, NX, NY), c = mesh(geo, paper(photo(it.img, 1.975))); c.frustumCulled = false;
    const clips = [-1, 1].map(() => box(.16, .34, .16, mat(INK.yellow), 0, .02, .02, .03));
    h.add(c, ...clips); g.add(h);
    return { h, geo, clips };
  });
  dragger(stage, {
    onMove(dx) { drag = true; pos = clamp(pos - dx / (w * 112), -.4, n - .6); target = pos; },
    onEnd(q) { drag = false; target = clamp(Math.round(pos - q * 1.1), 0, n - 1); },
    onTap(e) { if (!stage.contains(e.target)) return; const r = stage.getBoundingClientRect(), d = Math.round((e.clientX - r.left - r.width / 2) / 100 / (w * 1.1)); if (d) api.step(d); }
  });
  return {
    group: g, size: null, api,
    layout(a, b) { W = a; w = Math.min(a * .84, (b - 1.5) * 1.98, 9.4); },
    update(c) {
      const was = pos; if (!drag) pos = still ? target : damp(pos, target, 5, c.dt);
      v = damp(v, clamp((pos - was) / Math.max(c.dt, .004), -5, 5), 7, c.dt);
      const k = clamp(Math.round(pos), 0, n - 1); if (k !== cur) { cur = k; onChange(k); }
      const hh = w / 1.975, y0 = hh / 2 + .12, t = still ? 0 : c.t; wire.position.y = y0;
      set.forEach((s, i) => {
        const d = i - pos, a = Math.abs(d); s.h.visible = a < W / w / 2 + 1.1; if (!s.h.visible) return;
        const z = clamp(1 - a) * .5, p = s.geo.attributes.position; s.h.position.set(d * w * 1.1, y0, 0);
        s.clips.forEach((b, j) => { b.position.x = (j ? .4 : -.4) * w; });
        for (let q = 0; q < p.count; q++) {                                       // cuelga de arriba: abajo se mueve más
          const x = base[q * 3], y = base[q * 3 + 1], down = .5 - y, fr = down * down;
          p.setXYZ(q, x * w + v * fr * .22, -down * hh, fr * (z + Math.abs(v) * .28) + down * (Math.sin(x * 7 + t * 1.3 + i) * .07 + Math.sin(x * 12 + t * 3 + i + v) * .05 * Math.min(2, Math.abs(v))) + Math.abs(Math.sin((x + .1) * Math.PI * 2.5)) * .03);
        }
        p.needsUpdate = true; s.geo.computeVertexNormals();
      });
    }
  };
}

/* ===== 9. Nosotros: piezas montadas en acrílico ===== */
export function frames(stage, { images }) {
  const g = new THREE.Group(), n = images.length, X = [.1, .95, -.95, .55, -.4], R = [0, .05, -.06, .035, -.03], Y = d => -1.15 + d * .62, Z = d => 1.5 - d * .55, mix = THREE.MathUtils.lerp;
  let front = 0, spread = 0, q = 1, queue = 0;
  const all = images.map(im => {
    const h = group(box(4.3, 2.35, .1, mat('#fff'), 0, 0, 0, .03), plane(4.1, 2.15, paper(photo(im, 4.1 / 2.15)), 0, 0, .056), mesh(new THREE.BoxGeometry(4.5, 2.55, .05), clear('#eaf7ff', .05), 0, 0, .16)); h.children[2].castShadow = false;   // el acrílico es transparente: no oscurece su propia foto
    for (const x of [-1, 1]) for (const y of [-1, 1]) { const b = cyl(.085, .34, steel(), x * 2.1, y * 1.12, .08); b.rotation.x = Math.PI / 2; h.add(b); }
    g.add(h); return h;
  });
  stage.addEventListener('click', () => { queue = Math.min(queue + 1, 2); });
  return {
    group: g, size: [6.9, 5.4],
    update(c) {
      spread = still ? 1 : damp(spread, clamp(c.vis * 1.6), 3, c.dt);
      q = Math.min(1, q + c.dt / (queue ? .65 : 1.05)); if (q >= 1 && queue) { queue--; front = (front + 1) % n; q = still ? 1 : 0; }
      all.forEach((h, i) => {
        const d = ((i - front) % n + n) % n; let x, y, z, r;
        if (d === n - 1) {                                                        // cambia de profundidad solo cuando ya no toca a las demás
          const go = ease(clamp(q / .46)), come = ease(clamp((q - .54) / .46)); x = q < .5 ? mix(X[0], -6.1, go) : mix(-6.1, X[d], come); y = mix(Y(0), Y(d), ease(q)); r = mix(R[0], R[d], q) + Math.sin(q * Math.PI) * .07;
          z = mix(Z(0) + .35 * out(clamp(q / .2)), Z(d), clamp((q - .46) / .08));
        } else { const e = ease(clamp((q - .04 - d * .04) / .42)); x = mix(X[d + 1], X[d], e); y = mix(Y(d + 1), Y(d), e); z = mix(Z(d + 1), Z(d), e); r = mix(R[d + 1], R[d], e); }
        h.position.set(x * spread, y * spread, z); h.rotation.z = r * spread;
      });
      g.rotation.set(-c.my * .08 + .06, c.mx * .14 - .26, 0);
    }
  };
}

/* ===== 10. Catálogo: libro que se hojea ===== */
export function book(stage, { onTurn }) {
  const g = new THREE.Group(), bk = new THREE.Group(), pw = 2.75, ph = 3.82, A = pw / ph, NS = 24; g.add(bk);
  const faces = [['cat-1', 'cat-2'], ['m-granformato', 'm-letras'], ['m-viniles', 'm-muebleria'], ['m-acrilicos', 'm-promo'], ['m-canvas', 'cat-3']], n = faces.length;
  let target = 0, opened = false, cx = -pw / 2;
  const api = { go(i) { opened = true; target = clamp(i, 0, n); onTurn?.(target, n); }, step(d) { api.go(target + d); } };
  const sheets = faces.map(([a, b], i) => {
    const geo = new THREE.PlaneGeometry(1, ph, NS, 1), hard = i === 0 || i === n - 1, uv = geo.attributes.uv;
    const back = geo.clone(); for (let q = 0; q < uv.count; q++) back.attributes.uv.setX(q, 1 - uv.getX(q));   // reverso sin espejo
    back.setAttribute('position', geo.attributes.position);
    const f = mesh(geo, paper(photo(a + '.webp', A), { side: THREE.FrontSide, roughness: .5 }));
    const k = mesh(back, paper(photo(b + '.webp', A), { side: THREE.BackSide, roughness: .5 }));
    f.frustumCulled = k.frustumCulled = false; bk.add(f, k);
    return { geo, back, a: 0, hard };
  });
  const block = box(pw - .08, ph - .1, .1, mat('#f4f7fa'), pw / 2, 0, -.1, .01), block2 = box(pw - .08, ph - .1, .1, mat('#f4f7fa'), -pw / 2, 0, -.1, .01); bk.add(block, block2);
  dragger(stage, {
    onMove() {}, onEnd(v) { if (Math.abs(v) > .05) api.step(v < 0 ? 1 : -1); },
    onTap(e) { if (!stage.contains(e.target)) return; const r = stage.getBoundingClientRect(); api.step(e.clientX > r.left + r.width / 2 ? 1 : -1); }
  });
  return {
    group: g, size: [6.7, 4.9], api,
    update(c) {
      if (!opened && c.vis > .75) api.go(1);
      sheets.forEach((s, i) => {
        const to = i < target ? 1 : 0; s.a = still ? to : damp(s.a, to, 3.2 + i * .15, c.dt); if (Math.abs(s.a - to) < .0008) s.a = to;
        const th = s.a * Math.PI, bend = Math.sin(th) * (s.hard ? .35 : 1.15) * (to ? 1 : -1), p = s.geo.attributes.position, dr = pw / NS;
        let x = 0, z = THREE.MathUtils.lerp((n - i) * .022, i * .022, s.a);
        for (let q = 0; q <= NS; q++) {
          p.setXYZ(q, x, ph / 2, z); p.setXYZ(q + NS + 1, x, -ph / 2, z);
          const u = q / NS, a = th - bend * (u - .35) + .16 * Math.cos(th) * (1 - u) * (1 - u); x += Math.cos(a) * dr; z += Math.sin(a) * dr;
        }
        p.needsUpdate = true; s.geo.computeVertexNormals(); s.back.setAttribute('normal', s.geo.attributes.normal);
      });
      block.visible = target < n; block2.visible = target > 0 && sheets[0].a > .9;
      cx = damp(cx, target === 0 ? -pw / 2 : target === n ? pw / 2 : 0, still ? 1e3 : 3, c.dt); bk.position.x = cx;
      g.rotation.set(-.42 - c.my * .08, c.mx * .1 + .1, .04);
    }
  };
}

/* ===== 11. Pie: el rótulo se enciende ===== */
export function sign() {
  const l = logo3D(5.4, { depth: 70, halo: '#8fd3ff' }), g = group(l); let t0 = 0;
  for (const x of [-1.5, 1.5]) g.add(rod([x, -.2, -1.2], [x, -.2, -.02], .05, steel()));
  return {
    group: g, size: [6.4, 4],
    update(c) {
      if (!t0 && c.vis > .45) t0 = c.t; if (t0 && c.vis < .05) t0 = 0;
      const e = t0 ? c.t - t0 : 0;                                               // arranque de neón, una sola vez por visita
      l.userData.glow(still ? 1 : !t0 ? 0 : e < .9 ? [0, .7, .1, 0, .9, .2, 1][Math.floor(e * 7.7)] ?? 1 : 1);
      g.rotation.set(-c.my * .1, -.22 + c.mx * .22, 0);
    }
  };
}

/* ===== Tres piezas pequeñas: lupa de imprenta, cronómetro y muestrario ===== */
export function loupe() {
  const g = new THREE.Group(), sheetT = art(1.5, 2), card = put(box(3.5, 2.35, .06, mat('#fff'), 0, 0, 0, .02), -.1, -.1, 0, 0, 0, -.06); card.add(plane(3.4, 2.25, paper(sheetT), 0, 0, .032));
  const big = canvasTex(512, 512, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.globalCompositeOperation = 'multiply'; [['#00a0dc', .26, 15], [INK.magenta, 1.31, 13], [INK.yellow, 0, 17], ['#30343c', .785, 7]].forEach(([k, a, r]) => { c.save(); c.translate(w / 2, h / 2); c.rotate(a); c.fillStyle = k; for (let i = -10; i < 11; i++) for (let j = -10; j < 11; j++) { c.beginPath(); c.arc(i * 44, j * 44, r * (1 + .35 * Math.sin(i * .5 + j * .3)), 0, 7); c.fill(); } c.restore(); }); });
  big.wrapS = big.wrapT = THREE.RepeatWrapping; const lens = new THREE.Mesh(new THREE.CircleGeometry(.86, 48), new THREE.MeshPhysicalMaterial({ map: big, roughness: .1, clearcoat: 1 }));
  const l = group(lens, mesh(new THREE.TorusGeometry(.9, .085, 16, 64), steel()), rod([.66, -.66, 0], [.95, -.95, 0], .07, steel(), 16), rod([.92, -.92, 0], [1.75, -1.75, 0], .125, lacquer(INK.navy), 20)); lens.rotation.z = .1; g.add(card, l);
  return { group: g, size: [4.6, 3.5], update(c) { const x = still ? .3 : Math.sin(c.t * .6) * .75 + c.mx * .3, y = still ? .2 : Math.cos(c.t * .43) * .35; l.position.set(x, y, .75); big.offset.set(x * .8, y * .8); g.rotation.set(-.3 - c.my * .1, -.25 + c.mx * .15, 0); } };
}
export function watch() {
  const g = new THREE.Group(), face = canvasTex(512, 512, (c, w) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, w); c.translate(w / 2, w / 2); c.fillStyle = INK.blue; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 205, -Math.PI / 2, -Math.PI / 2 + 1.35); c.fill(); for (let i = 0; i < 60; i++) { c.save(); c.rotate(i * Math.PI / 30); c.fillStyle = INK.navy; c.fillRect(i % 5 ? -2 : -5, -238, i % 5 ? 4 : 10, i % 5 ? 16 : 36); c.restore(); } });
  const body = mesh(new THREE.LatheGeometry([[0, -.2], [1.2, -.2], [1.36, -.1], [1.4, .05], [1.36, .18], [1.24, .24], [1.2, .2], [1.2, .15], [0, .15]].map(p => new THREE.Vector2(...p)), 72), lacquer(INK.magenta)); body.rotation.x = Math.PI / 2;
  const hand = group(box(.07, 1.05, .04, mat(INK.navy), 0, .42, .24, .015), put(cyl(.13, .08, steel()), 0, 0, .25, Math.PI / 2)); const f = new THREE.Mesh(new THREE.CircleGeometry(1.2, 64), paper(face, { side: THREE.FrontSide })); f.position.z = .155; f.receiveShadow = true;
  g.add(body, f, hand, box(.34, .34, .3, steel(), 0, 1.5, 0, .05), box(.56, .24, .42, lacquer(INK.navy), 0, 1.74, 0, .08), put(box(.24, .3, .26, lacquer(INK.navy), 0, 0, 0, .06), 1.05, 1.1, 0, 0, 0, -.76));
  return { group: g, size: [4.6, 3.8], update(c) { hand.rotation.z = still ? -.9 : -c.t * 1.05; g.position.y = -.25; g.rotation.set(-.18 - c.my * .12, -.38 + c.mx * .2 + (still ? 0 : Math.sin(c.t * .5) * .08), .08); } };
}
export function swatches() {
  const g = new THREE.Group(), cs = ['#de087c', '#e3262e', '#f58220', '#ffe100', '#96be2a', '#12703a', '#17a2a2', '#35a2db', '#0d4c9e', '#5b2d8e'], piv = new THREE.Group(); let k = 0;
  const all = cs.map((c, i) => { const t = canvasTex(150, 440, (x, w, h) => { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); for (let j = 0; j < 5; j++) { x.fillStyle = new THREE.Color(c).lerp(new THREE.Color('#ffffff'), j * .16).getStyle(); x.fillRect(8, 8 + j * 74, w - 16, 66); } x.fillStyle = '#c3d0db'; x.fillRect(14, 390, 80, 9); x.fillRect(14, 408, 52, 9); }); const b = box(.86, 2.6, .035, mat('#fff'), 0, 1.05, 0, .015); b.add(plane(.84, 2.56, paper(t), 0, 0, .0185)); const h = group(b); h.position.z = i * .042; piv.add(h); return h; });
  const s = cyl(.09, .55, steel(), 0, 0, .2); s.rotation.x = Math.PI / 2; piv.add(s); piv.position.set(0, -1.35, 0); g.add(piv);
  return { group: g, size: [4.8, 3.6], update(c) { k = still ? 1 : damp(k, clamp(c.vis * 1.8 - .2), 3, c.dt); all.forEach((h, i) => { h.rotation.z = -(i - (cs.length - 1) / 2) * (.225 + (still ? 0 : Math.sin(c.t * .8) * .012)) * k; }); g.rotation.set(-.25 - c.my * .1, -.2 + c.mx * .2, 0); } };
}

/* ===== Contacto: tarjeta de presentación con los datos reales ===== */
export function card(stage, { phone, email }) {
  const g = new THREE.Group(), w = 4.6, h = 2.7;
  const front = canvasTex(1380, 810, (c, a, b) => {
    c.fillStyle = '#fff'; c.fillRect(0, 0, a, b);
    waves(c, a, b, b * .8, [INK.yellow, INK.magenta, INK.green, INK.navy], 34, 34, .4);
    drawLogo(c, 300, 190, 430, INK.navy);
    c.fillStyle = INK.navy; c.font = '900 72px "JP Wide"'; c.fillText(phone, 88, 452); c.font = '700 47px "JP Display"'; c.fillText(email, 90, 530);
  });
  const back = canvasTex(1380, 810, (c, a, b) => { c.fillStyle = INK.navy; c.fillRect(0, 0, a, b); halftone(c, 0, b * .4, a, b * .6, INK.blue, 40); drawLogo(c, a / 2, b / 2 - 20, 760); });
  const one = face => group(box(w, h, .07, mat('#fff'), 0, 0, 0, .01), plane(w - .02, h - .02, paper(face), 0, 0, .037));
  const cards = [back, back, front].map(f => { const o = one(f); g.add(o); return o; }); let k = 0;
  return {
    group: g, size: [6.2, 5],
    update(c) {
      k = still ? 1 : damp(k, clamp(c.vis * 1.5), 2.5, c.dt);
      [[-.55, 1.0, -.7, .2], [.5, .35, -.25, -.07], [0, -.55, .5, .09]].forEach(([x, y, z, r], i) => { cards[i].position.set(x * k, y * k, z); cards[i].rotation.z = r * k; });
      g.rotation.set(-.2 - c.my * .16, -.28 + c.mx * .28, 0);
    }
  };
}

/* ===== Página de servicio: una sola pieza, se gira con el dedo ===== */
export function single(stage, { id }) {
  const o = product(id), turn = group(plinth(), o), g = group(turn); turn.position.y = -1.5; let r = -.4, tr = -.4;
  dragger(stage, { onMove(dx) { tr += dx * .009; }, onEnd(v) { tr += v * .6; } });
  return {
    group: g, size: [5, 4.5],
    update(c) { r = damp(r, tr, 9, c.dt); turn.rotation.y = r + (still ? 0 : Math.sin(c.t * .5) * .14); g.rotation.x = .17; o.userData.tick?.(c.t, c.night); }
  };
}
