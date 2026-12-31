/* "La toma": una sola toma continua por la ciudad que enseña las 12 categorías.
   Es una escena aparte, con su cámara, sol, cielo y niebla, dibujada dentro del rectángulo de la sección. */
import * as THREE from 'three';
import { INK, mat, plastic, steel, wood, box, mesh, group, fuse, logo3D, clamp, damp } from './kit.js';
import { product } from './products.js';
import { fbm, turf, shadowLayer } from './proc.js';
import { buildCity } from './city.js';
import { cinema, reflective, reflects } from './post.js';

/* Guion: [segundo, cámara xyz, mirada xyz, radio de sombra, noche 0..1, lente] */
const SCRIPT = [
  [0, -9, 5.0, 11, 0, .3, 0, 9, 0, 36],
  [4.6, -5.6, 1.75, 6.6, -4.24, .95, 2.12, 2.6, 0, 36],
  [8, -4.0, .8, 4.75, -4.2, .88, 2.12, 2.0, 0, 34],
  [11.4, -2.45, .4, 2.12, -2.62, .2, 1.2, 1.0, 0, 36],
  [14.8, -.42, .24, 1.98, -.66, .19, 1.2, .9, 0, 36],
  [17.6, .02, .4, 2.35, 0, .5, .73, 1.2, 0, 34],
  [20, 0, .36, 1.62, 0, .5, .7, 1.0, 0, 36],
  [22.4, .1, .27, 1.08, -.4, .24, .34, .8, 0, 42],
  [24.8, .02, .25, .92, -.43, .23, .34, .7, 0, 42],
  [27.2, .08, .27, .12, -.62, .27, -.14, .8, 0, 42],
  [29.4, .0, .25, -.02, -.64, .26, -.14, .8, 0, 42],
  [31.8, -.1, .27, .16, -.12, .2, -.52, .7, 0, 40],
  [34, -.02, .22, .04, -.1, .19, -.52, .7, 0, 40],
  [36.4, .2, .25, .04, .43, .18, -.46, .7, 0, 40],
  [38.6, .27, .2, -.04, .44, .16, -.46, .7, 0, 40],
  [41, .17, .28, -.12, .54, .21, -.17, .6, 0, 38],
  [43.4, .19, .26, .06, .54, .2, .06, .6, 0, 38],
  [45.8, .19, .26, .29, .54, .2, .29, .6, 0, 38],
  [48.4, .17, .26, .52, .54, .2, .52, .6, 0, 38],
  [50.6, .1, .3, .56, .5, .22, .5, .7, .05, 38],
  // sale por arriba: sube dentro de la tienda (sin tocar el rótulo del frente), pasa sobre la pared del fondo y baja ya del otro lado
  [52.8, .04, .84, .22, .04, .4, -.8, 1.4, .2, 38],
  [55, .12, 1.14, -.08, 0, .66, -2.12, 1.5, .4, 38],
  [57.2, .22, 1.0, -.62, 0, .62, -2.12, 1.4, .55, 42],
  [59.4, -.25, .86, -.84, 0, .6, -2.12, 1.4, .68, 46]
];
/* qué categoría se ve en cada tramo */
export const CUES = [['lona', 3.6], ['viniles', 9.6], ['letras', 16], ['display', 21.4], ['canvas', 26], ['muebleria', 30.6], ['gran-formato', 35.2], ['acrilicos', 39.8], ['offset', 42.3], ['copiado', 44.7], ['promocionales', 47.2], ['estructuras', 54.6]];
const LAST = 61.5, SPEED = 2.5;                                                    // SPEED: ritmo de la toma

function sky() {
  const u = { n: { value: 0 }, t: { value: 0 } };
  const m = new THREE.Mesh(new THREE.SphereGeometry(48, 32, 20), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false, uniforms: u,
    vertexShader: 'varying vec3 d; void main(){ d = normalize( position ); gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1. ); }',
    fragmentShader: `varying vec3 d; uniform float n, t;
      float h( vec2 v ){ return fract( sin( dot( v, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
      float no( vec2 v ){ vec2 i = floor( v ), f = fract( v ); f = f * f * ( 3. - 2. * f ); return mix( mix( h( i ), h( i + vec2( 1, 0 ) ), f.x ), mix( h( i + vec2( 0, 1 ) ), h( i + 1. ), f.x ), f.y ); }
      float f( vec2 v ){ return no( v ) * .5 + no( v * 2.1 ) * .27 + no( v * 4.3 ) * .15 + no( v * 8.7 ) * .08; }
      vec3 mix3( vec3 a, vec3 b, vec3 c, float k ){ return k < .5 ? mix( a, b, k * 2. ) : mix( b, c, k * 2. - 1. ); }
      void main(){ vec3 e = normalize( d ); float y = max( e.y, 0. );
        vec3 low = mix3( vec3( .85, .95, 1. ), vec3( 1., .66, .4 ), vec3( .27, .38, .7 ), n ), top = mix3( vec3( .16, .56, .86 ), vec3( .3, .3, .68 ), vec3( .04, .09, .26 ), n ); float vi = max( 0., 1. - abs( n - .74 ) * 4. ); low += vec3( .1, - .05, .2 ) * vi; top += vec3( .06, - .03, .12 ) * vi;   // violeta entre el naranja y la noche
        vec3 c = mix( low, top, pow( clamp( y * 1.5, 0., 1. ), .55 ) );
        vec2 q = e.xz / ( e.y + .16 ); float cl = smoothstep( .47, .78, f( q * 1.1 + t * .02 ) ) * smoothstep( .02, .2, e.y );
        c = mix( c, mix3( vec3( 1. ), vec3( 1., .75, .66 ), vec3( .16, .2, .36 ), n ), cl * .85 );
        float s = pow( max( dot( e, normalize( vec3( -.75, .22, -.62 ) ) ), 0. ), 60. ); c += vec3( 1., .75, .4 ) * s * ( 1. - abs( n - .45 ) * 1.6 ) * .7;
        c += step( .9975, h( floor( e.xz / ( e.y + .4 ) * 150. ) ) ) * smoothstep( .7, 1., n ) * y;
        gl_FragColor = vec4( pow( max( c, 0. ), vec3( 2.2 ) ) * ( 1. + s * .8 ), 1. ); }`          // la salida es lineal: el color final lo da la gradación
  }));
  m.renderOrder = -5; m.userData.u = u; return m;
}
/* sierra del Merendón: anillo de cerros calculado con ruido, con lomas, quebradas y manchas de bosque */
function* hills(seed) {
  const N = 220, M = 9, R = [15.5, 19, 24], g = new THREE.Group(), tone = new THREE.Color(), wood = new THREE.Color('#5f8f3c');
  for (let k = 0; k < 3; k++) {
    const r = R[k], p = [], c = [], ix = []; for (let i = 0; i <= N; i++) {
      const a = i / N * Math.PI * 2, back = .55 + .45 * Math.max(0, -Math.sin(a)), h = (1.0 + k * .9 + fbm(Math.cos(a) * 3 + 9, Math.sin(a) * 3 + k * 7, seed, 5) * (3 + k * 1.5)) * back;
      for (let j = 0; j <= M; j++) {
        const f = j / M, q = r - 3 * (1 - f), x = Math.cos(a) * q, z = Math.sin(a) * q, w = Math.sin(f * Math.PI), n = fbm(x * .9 + 40, z * .9 + 40, seed + 5, 4); p.push(x, -.3 + (h + .3) * f * (.72 + .28 * f) + (n - .47) * .55 * w * back, z);
        tone.set('#ffffff').lerp(wood, Math.min(1, Math.max(0, (n - .45) * 2.2))); c.push(tone.r, tone.g, tone.b);
        if (i < N && j < M) { const b = i * (M + 1) + j; ix.push(b, b + 1, b + M + 1, b + 1, b + M + 2, b + M + 1); }
      }
    }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); geo.setIndex(ix); geo.computeVertexNormals();
    g.add(new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ color: ['#8dbd43', '#5a9f4e', '#458c78'][k], vertexColors: true, side: THREE.DoubleSide }))); yield;
  }
  return g;
}

/* la tienda: abierta al frente y sin techo, para que la cámara entre y salga sin cortes */
function* store() {
  const g = new THREE.Group(), white = plastic('#f7f9fb'), navy = plastic(INK.navy), w = 1.46, h = .6;
  const floor = reflects(box(w, .03, w, reflective(wood().clone(), { base: .1, gain: .55, blur: 1.6 }), 0, .06, 0, .006)); g.add(floor, box(w, h, .04, white, 0, .06 + h / 2, -w / 2 + .02, .008), box(.04, h, w, white, -w / 2 + .02, .06 + h / 2, 0, .008), box(.04, h, w, white, w / 2 - .02, .06 + h / 2, 0, .008));
  g.add(box(w + .06, .23, .07, navy, 0, .57, w / 2, .012), box(w + .02, .018, .1, mat(INK.yellow), 0, .452, w / 2 + .01, .004));
  for (const x of [-.71, .71]) g.add(box(.05, .42, .05, navy, x, .26, w / 2, .008));
  const l = logo3D(.34, { depth: 70, halo: '#fff0b8' }); l.position.set(0, .575, w / 2 + .037); g.add(l); yield;
  const at = (id, s, x, y, z, ry) => { const p = product(id); p.scale.setScalar(s); p.position.set(x, y, z); p.rotation.y = ry; g.add(p); return p; }, F = .077;
  const items = []; for (const a of [['display', .1, -.43, F, .34, .55], ['canvas', .125, -.62, F, -.14, Math.PI / 2], ['muebleria', .115, -.12, F, -.55, 0], ['gran-formato', .1, .44, F, -.48, -.45]]) { items.push(at(...a)); yield; }
  for (const [id, z] of [['acrilicos', -.17], ['offset', .06], ['copiado', .29], ['promocionales', .52]]) { g.add(box(.206, .08, .2, white, .575, F + .04, z, .006), box(.212, .008, .207, mat(INK.yellow), .575, F + .086, z, .003)); items.push(at(id, .046, .575, F + .092, z, -Math.PI / 2 + .18)); yield; }
  fuse(g, items.flatMap(o => o.userData.moving || [])); return { g, items, logo: l };
}

/* el cielo de esta ciudad como mapa de reflejos para vidrios y pintura; usa el domo ya compilado de la propia escena */
function skyEnv(renderer, scene, dome) {
  const pm = new THREE.PMREMGenerator(renderer), g = new THREE.Mesh(new THREE.CircleGeometry(40, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#7d8c99', fog: false })), sun = new THREE.Mesh(new THREE.SphereGeometry(2.4, 16, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(14, 12.6, 10), fog: false }));
  g.position.y = -1.5; sun.position.set(-24, 26, 22); const kids = scene.children.map(o => [o, o.visible]); for (const [o] of kids) o.visible = o === dome || Boolean(o.isLight); scene.add(g, sun);
  const t = pm.fromScene(scene, .01).texture; pm.dispose(); scene.remove(g, sun); for (const [o, v] of kids) o.visible = v; return t;
}

export function* film(stage, data) {
  const { onCue, still, env } = data;
  const small = innerWidth < 720, scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(36, 2, .02, 110), seed = (Math.random() * 1e9) | 0;
  const R = { '4,3': 'empty', '4,2': 'plaza', '2,4': 'plaza', '3,4': 'empty', '4,4': 'empty', '2,5': 'plaza', '1,5': 'park', '3,5': 'park' };
  const c = yield* buildCity(seed, small, { NX: 9, NZ: 7, reserve: R, slab: false, skip: { x: [4], z: [4, 5] } }); scene.add(c.group);
  scene.environment = env; scene.fog = new THREE.Fog('#d5edf9', 9, 27);
  const land = mesh(new THREE.CircleGeometry(40, 48), new THREE.MeshStandardMaterial({ color: '#9cc64a', roughness: .95 }), 0, -.03, 0); land.rotation.x = -Math.PI / 2; land.castShadow = false;
  const tuft = turf(); for (const k of ['map', 'normalMap', 'roughnessMap']) { land.material[k] = tuft[k].clone(); land.material[k].repeat.set(60, 60); }
  yield; const post = cinema(small); if (post.supported(data.renderer)) { post.choose(data.renderer); post.warm(data.renderer); } yield;
  const dome = sky(), sun = new THREE.DirectionalLight('#fff3df', 2.1), hemi = new THREE.HemisphereLight('#ffffff', '#cfd6dd', .55), ring = yield* hills(seed % 999), hc = ring.children.map(m => m.material.color.clone()), hn = new THREE.Color('#1d3f6e');
  scene.add(land, dome, ring, hemi);
  yield; const shop = yield* store(); scene.add(shop.g);
  const lona = product('lona'); lona.scale.setScalar(.45); lona.position.set(-4.24, .05, 2.12); fuse(lona); scene.add(lona); yield;
  const truss = product('estructuras'); truss.scale.setScalar(.33); truss.position.set(0, .05, -2.12); fuse(truss, truss.userData.moving); scene.add(truss); yield;
  const van = product('viniles'); van.scale.setScalar(.115); fuse(van, van.userData.wheels); van.userData.wheels.forEach(w => fuse(w)); scene.add(van); yield;

  /* Un solo sol, quieto, con tres mapas de sombra: la ciudad y la tienda se calculan una vez; el tercero sigue a la cámara y solo lleva lo que se mueve. */
  const dir = new THREE.Vector3(-.62, .72, .58).normalize(), K1 = small ? .5 : 1, live = 2.2, casters = [], layers = [new Set(), new Set(), new Set()];
  const side = new THREE.Vector3(0, 1, 0).cross(dir).normalize(), upv = dir.clone().cross(side), store2 = new THREE.DirectionalLight('#fff', 0), moves = new THREE.DirectionalLight('#fff', 0);
  shadowLayer(sun, 4096 * K1, 3072 * K1); shadowLayer(store2, 2048 * K1, 2048 * K1); shadowLayer(moves, post.tier ? 1024 : 2048, post.tier ? 1024 : 2048);
  const aim = (l, x, y, z, w, h, d) => { const c = l.shadow.camera; l.target.position.set(x, y, z); l.position.copy(l.target.position).addScaledVector(dir, d); Object.assign(c, { left: -w, right: w, top: h, bottom: -h, near: .1, far: d * 2 }); c.updateProjectionMatrix(); l.updateMatrixWorld(); l.target.updateMatrixWorld(); };
  { const hx = c.size.x / 2, hz = c.size.y / 2, w = Math.abs(side.x) * hx + Math.abs(side.z) * hz + .3, h = Math.abs(upv.x) * hx + Math.abs(upv.z) * hz + Math.abs(upv.y) * 2.6 + .3; aim(sun, 0, 2, 0, w, h, 16); }
  aim(store2, 0, .3, .1, 1.35, 1.35, 4); aim(moves, 0, 0, 0, live, live, 8);
  sun.shadow.bias = -.0006; sun.shadow.normalBias = .012; store2.shadow.bias = -.0006; store2.shadow.normalBias = .003; moves.shadow.bias = -.0005; moves.shadow.normalBias = .004;
  scene.add(sun, sun.target, store2, store2.target, moves, moves.target);
  const part = (root, k, but) => root.traverse(o => { if (o.isMesh && o.castShadow && !(but && but.includes(o))) { casters.push(o); layers[k].add(o); } });
  part(c.group, 0, c.fleet); part(lona, 0); part(shop.g, 1); for (const o of [van, truss, ...c.fleet]) part(o, 2);
  function bake(renderer) {                                                       // dibuja una vez los mapas fijos; desde ahí cada cuadro solo repite el de lo que se mueve
    const rt = new THREE.WebGLRenderTarget(4, 4), eye = new THREE.PerspectiveCamera(20, 1, .1, .2); eye.position.y = 90; eye.lookAt(0, 200, 0); eye.updateMatrixWorld();
    const was = casters.map(o => o.visible); casters.forEach(o => { o.visible = true; });
    [sun, store2, moves].forEach((l, k) => { casters.forEach(o => { o.castShadow = layers[k].has(o); }); l.shadow.needsUpdate = true; renderer.setRenderTarget(rt); renderer.render(scene, eye); });
    casters.forEach((o, i) => { o.visible = was[i]; }); const sk = skyEnv(renderer, scene, dome); for (const m of c.glassy) m.envMap = sk; renderer.setRenderTarget(null); rt.dispose(); moves.shadow.autoUpdate = true;
  }
  const soft = (a, b, x) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); }; yield;

  // el final se arma según el edificio más alto de esta ciudad
  const T = c.tallest, sx = T.x > 0 ? -1 : 1, K = [...SCRIPT, [62, T.x * .5 + sx * .8, T.t + 1.5, T.z * .5 + 3.2, T.x, T.t - .1, T.z, 4, .85, 38], [66, T.x + sx * 2.4, T.t + 2.3, T.z + 5.2, T.x, T.t - .25, T.z, 5.5, 1, 38], [70, T.x + sx * .9, T.t + 1.7, T.z + 4.5, T.x, T.t - .05, T.z, 5, 1, 34], [78, -9, 5.0, 11, 0, .3, 0, 9, 0, 36]], END = K[K.length - 1][0];
  const v = new Array(9), pull = i => i === SCRIPT.length - 1 ? .12 : .8;        // en la estructura casi se detiene: con el tirón del salto al edificio, la curva se pasaba de largo antes de subir
  function sample(t) {                                                            // curva suave entre tomas (Hermite)
    let i = 0; while (i < K.length - 2 && t >= K[i + 1][0]) i++;
    const a = K[i], b = K[i + 1], p = K[i - 1] || K[K.length - 2], q = K[i + 2] || K[1], h = b[0] - a[0], hp = i ? a[0] - p[0] : h, hq = K[i + 2] ? q[0] - b[0] : h, s = clamp((t - a[0]) / h), s2 = s * s, s3 = s2 * s;
    for (let k = 1; k < 10; k++) { const ma = (b[k] - p[k]) / (h + hp) * h * pull(i), mb = (q[k] - a[k]) / (h + hq) * h * pull(i + 1); v[k - 1] = (2 * s3 - 3 * s2 + 1) * a[k] + (s3 - 2 * s2 + s) * ma + (-2 * s3 + 3 * s2) * b[k] + (s3 - s2) * mb; }
    return v;
  }
  let t = 0, cue = -2, play = !still, to = null, W = 1, H = 1; const tgt = new THREE.Vector3(), day = new THREE.Color('#d5edf9'), dusk = new THREE.Color('#f2a08f'), mauve = new THREE.Color('#a0628a'), dark = new THREE.Color('#2f4f8c'), sunD = new THREE.Color('#fff3df'), sunK = new THREE.Color('#ff9d5c'), moon = new THREE.Color('#86a8f0'), violet = new THREE.Color('#8a5fa8'),
    X = new THREE.Vector3();
  const look = { y: 0, wet: 0, n: 0, sun, rays: 0, reach: 1, fall: 1, mirror: 1, hold: false, get busy() { return data.busy; } };
  const api = { get playing() { return play; }, toggle() { play = !play; return play; }, at(s) { t = s; cut = true; }, seek(i) { t = Math.max(0, CUES[i][1] + 1.2); cue = -2; cut = true; } };
  /* el camión sigue el guion y no frena: los carros le ceden el paso en cada cruce de su calle (z = 1.06) */
  let cut = false; const mine = z => Math.abs(z - 1.06) < .1, PAD = .7;
  const yields = (x, z, secs) => { if (!mine(z)) return false; const at = 6 + (x + 6.4) / .655; return at < 31 && ((at + PAD - t) % END + END) % END < secs * SPEED + PAD * 2; };
  if (still) t = 6.5; let owed = 0;
  return {
    group: new THREE.Group(), size: null, api, film: true, scene, cam, target: post.supported(data.renderer) ? post.target : null, post,
    bake,
    layout(w, h) { W = w; H = h; cam.aspect = w / h; },
    update(q) {
      look.hold = Boolean(q.hold) && !cut; if (look.hold) { owed = q.dt; return; } q = { ...q, dt: Math.min(.05, q.dt + owed) }; owed = 0;
      if (play && q.vis > .18) t = (t + q.dt * SPEED) % END;
      let k = -1; if (t < LAST) CUES.forEach(([, s], i) => { if (t >= s) k = i; }); if (k !== cue) { cue = k; onCue(k); }
      const s = sample(t), n = clamp(Math.max(s[7], q.night)), tall = clamp((1.5 - cam.aspect) * .9);     // en celular (cuadro alto) se aleja un poco
      cam.position.set(s[0], s[1], s[2]); tgt.set(s[3], s[4], s[5]); cam.position.sub(tgt).multiplyScalar(1 + tall * .28).add(tgt); cam.position.y = Math.max(.12, cam.position.y);
      cam.position.x += q.mx * .03 * s[6]; cam.position.y += q.my * .02 * s[6];
      cam.fov = s[8] + tall * 16; cam.lookAt(tgt); if (cam.aspect > 1.3) cam.setViewOffset(W, H, -W * .1, -H * .01, W, H); else cam.setViewOffset(W, H, 0, H * .1, W, H);   // deja libre la esquina del rótulo
      const vx = -6.4 + (t - 6) * .655, edge = clamp((9.6 - Math.abs(vx)) * 4); van.visible = edge > .01; van.scale.setScalar(.115 * Math.max(.01, edge));   // entra y sale por la orilla de la ciudad; todo lo demás está siempre, para que nada aparezca de golpe
      van.position.set(vx, .005, 1.2); for (const w of van.userData.wheels) w.rotation.z = -w.userData.side * vx / (.445 * .115) * .5;   // ruedan con el avance; a la mitad del giro real, que a esta velocidad parpadea o parece ir al revés
      // sol, cielo y niebla
      // el mapa de lo que se mueve avanza de texel en texel: sin eso los bordes de las sombras hormiguean
      const tx = 2 * live / moves.shadow.mapSize.x, a = Math.round(tgt.dot(side) / tx) * tx, b = Math.round(tgt.dot(upv) / tx) * tx; X.copy(side).multiplyScalar(a).addScaledVector(upv, b).addScaledVector(dir, tgt.dot(dir)); aim(moves, X.x, X.y, X.z, live, live, 8);
      const lerp3 = (o, a, b, c) => n < .5 ? o.copy(a).lerp(b, n * 2) : o.copy(b).lerp(c, n * 2 - 1);
      lerp3(sun.color, sunD, sunK, moon); lerp3(scene.fog.color, day, dusk, dark); scene.fog.color.lerp(violet, Math.max(0, .55 - Math.abs(n - .74) * 2.2)); sun.intensity = 3 - 1.9 * n; hemi.intensity = .24 - .02 * n; land.material.color.set('#9cc64a').lerp(hn, n * .8); scene.environmentIntensity = .4 - .2 * n; for (const m of c.glassy) if (m.envMap) m.envMapIntensity = 1.35 - 1.15 * n; ring.children.forEach((m, i) => m.material.color.copy(hc[i]).lerp(mauve, Math.max(0, .7 - Math.abs(n - .42) * 1.6)).lerp(hn, Math.max(0, n - .3) * 1.1)); dome.userData.u.n.value = n; dome.userData.u.t.value = q.t;
      const near = tgt.distanceTo(cam.position); scene.fog.near = 7 + near; scene.fog.far = 24 + near + 12 * n;
      if (cut) { cut = false; for (let i = 0; i < 80; i++) c.drive(.05, (x, z) => mine(z)); }                 // al saltar de tramo, primero se vacían los cruces del camión
      c.tick(q.t, still || !play ? 0 : q.dt, clamp((n - .25) * 1.5), yields); shop.logo.userData.glow(.55 + n * .45, 1 + n * 1.4);
      const shopping = t > 15.6 && t < 52.4, ev = Math.min(Math.abs(t - 15.6), Math.abs(t - 52.4)), fade = soft(0, 1.6, ev);   // al pasar de la calle al piso de la tienda el reflejo se apaga y vuelve: nunca salta
      look.y = shopping ? .075 : .001; look.mirror = fade; look.wet = .3 + .7 * Math.min(1, n * 1.6); look.n = n; look.sun = shopping ? store2 : sun; look.tone = sun.color; look.reach = shopping ? 2.6 : 12; look.fall = shopping ? 1.2 : .5; look.rays = fade * (shopping ? .12 : .05 + .08 * (1 - Math.abs(n - .5) * 2));
      for (const o of [...shop.items, lona, truss]) o.userData.tick?.(q.t, n);
    },
    render(renderer, rect, vw, vh) {                                              // se dibuja solo dentro de su recuadro
      const y = vh - rect.bottom, depth = renderer.state.buffers.depth;
      if (this.target) post.render(renderer, scene, cam, rect.left, y, rect.width, rect.height, look);
      else { renderer.setScissorTest(true); renderer.setScissor(rect.left, y, rect.width, rect.height); renderer.setViewport(rect.left, y, rect.width, rect.height); renderer.render(scene, cam); }
      depth.setMask(true); depth.setClear(0); renderer.clearDepth(); depth.setClear(1);                  // tapa el recuadro: la pared y sus sombras no se calculan debajo del video
      renderer.setScissorTest(false); renderer.setViewport(0, 0, vw, vh);
    }
  };
}
