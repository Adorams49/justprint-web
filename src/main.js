/* Just Print 3D — la página es una pared de color y todo lo que imprime Just Print cuelga de ella.
   Un solo renderer y una sola cámara: cada escena se coloca sobre el rectángulo de su <div data-scene>. */
import * as THREE from 'three';
import Lenis from 'lenis';
import * as S from './scenes.js';
import { process, measure, ink } from './stages.js';
import { film, CUES } from './film.js';
import { clamp, damp, setAniso, onPhoto, INK, BASE, IMG } from './kit.js';
import { studio, softShadows } from './proc.js';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const services = SERVICES, config = CONFIG, root = document.documentElement, still = S.still, home = document.body.dataset.page === 'home';
const svcUrl = id => `${BASE}servicios/${id}.html`;

/* ---------- color de pared con contraste garantizado (texto azul marino o blanco, mínimo 4.6:1) ---------- */
const lum = c => { const f = v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; return .2126 * f(c[0]) + .7152 * f(c[1]) + .0722 * f(c[2]); };
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
const ratio = (a, b) => (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
function wall(hex) {
  const navy = lum(rgb(INK.navy)); let c = rgb(hex);
  const white = ratio(1, lum(c)) >= ratio(lum(c), navy);
  for (let i = 0; i < 30 && ratio(white ? 1 : navy, lum(c)) < 4.6; i++) c = c.map(v => white ? v * .97 : v + (1 - v) * .05);
  return { bg: '#' + c.map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join(''), ink: white ? '#ffffff' : INK.navy };
}
function paint(el, hex) {
  const w = wall(hex); if (el.id === 'servicios') root.style.setProperty('--svc', w.bg);
  el.style.setProperty('--c', w.bg); el.style.setProperty('--day-ink', w.ink);
  el.style.setProperty('--day-inv', w.ink === '#ffffff' ? INK.navy : '#ffffff');
  let n = el.nextElementSibling || (el.parentElement.tagName === 'MAIN' && $('footer.foot')); if (n && n.matches?.('section,footer')) n.style.setProperty('--prev', w.bg);
}
/* clientes y testimonios: solo existen si hay datos en config.js */
if (home) for (const [data, title, item] of [[typeof TESTIMONIALS === 'undefined' ? [] : TESTIMONIALS, 'Lo que dicen nuestros clientes.', t => `<blockquote><p>“${esc(t.text)}”</p><footer>${esc(t.name)}${t.role ? ', ' + esc(t.role) : ''}</footer></blockquote>`], [typeof CLIENTS === 'undefined' ? [] : CLIENTS, 'Confían en nosotros', c => c.logo ? `<img src="${esc(c.logo)}" alt="${esc(c.name)}" loading="lazy">` : `<strong>${esc(c.name)}</strong>`]])
  if (data.length) $('#nosotros').insertAdjacentHTML('afterend', `<section class="extra" style="--c:#ffffff"><div class="wrap up"><h2>${title}</h2><div class="extra__g">${data.map(item).join('')}</div></div></section>`);
$$('section,footer.foot').forEach(s => { const c = s.style.getPropertyValue('--c'); if (c) paint(s, c.trim()); });

/* ---------- desplazamiento ---------- */
const lenis = still ? null : new Lenis({ lerp: .12, anchors: true, prevent: n => Boolean(n.closest?.('dialog')) });
const scrollTo = (el, opt = {}) => lenis ? lenis.scrollTo(el, opt) : el.scrollIntoView({ block: 'center' });

/* ---------- motor ---------- */
const PX = .01, FOV = 32, stages = [], apis = {}, mouse = { x: 0, y: 0, tx: 0, ty: 0 };
const DAY = new THREE.Color('#fffaf2'), NIGHT = new THREE.Color('#c4dcff');
/* En pantallas táctiles el sistema desplaza la página en otro hilo: un lienzo fijo se corrige un cuadro tarde y todo rebota.
   Ahí el lienzo vive dentro del documento y se desplaza pegado al texto; cada cuadro solo se vuelve a centrar.
   over = px de sobra arriba y abajo, para que un deslizamiento rápido no descubra el borde; dy = lo que falta del redondeo a STEP. */
const touch = matchMedia('(any-pointer: coarse)').matches, STEP = 4;               // 4 px × calidad = px enteros del lienzo: los bordes no vibran
let renderer, scene, camera, key, shade, night = root.dataset.theme === 'dark' ? 1 : 0, vw = 0, vh = 0, quality = 1.75, over = 0, dy = 0, layer = null, tall = null;
const place = el => { const r = el.getBoundingClientRect(); return { left: r.left, width: r.width, height: r.height, top: r.top + dy, bottom: r.bottom + dy }; };
function follow() { const y = -layer.getBoundingClientRect().top, base = Math.round(y / STEP) * STEP; dy = y - base; renderer.domElement.style.transform = `translate3d(0,${base - over}px,0)`; }

function boot() {
  try { renderer = new THREE.WebGLRenderer({ canvas: $('#gl'), alpha: true, antialias: true, powerPreference: 'high-performance' }); }
  catch { root.classList.add('no-gl'); return false; }
  if (touch) {
    layer = document.createElement('div'); layer.className = 'gl-layer'; layer.setAttribute('aria-hidden', 'true'); tall = document.createElement('i'); layer.append(tall);
    renderer.domElement.before(layer); layer.append(renderer.domElement);
  }
  softShadows(innerWidth < 720 ? 10 : 18);
  setAniso(Math.min(8, renderer.capabilities.getMaxAnisotropy()));
  renderer.setClearColor(0, 0); renderer.autoClear = false;  renderer.debug.checkShaderErrors = false;   // preguntar por errores obliga a esperar a la GPU
  onPhoto(async t => { await nap(); renderer.initTexture(t); });
  renderer.toneMapping = THREE.NoToneMapping;            // colores de tinta sin alterar
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.BasicShadowMap; // el filtro suave lo pone softShadows();
  scene = new THREE.Scene(); camera = new THREE.PerspectiveCamera(FOV, 1, 1, 120);
  key = new THREE.DirectionalLight(DAY, 2.2); key.position.set(-5, 8, 13); key.castShadow = true;
  key.shadow.bias = -.0011; key.shadow.normalBias = .035;
  // la "pared": solo se ven las sombras, el color lo pone cada sección en CSS
  shade = new THREE.Mesh(new THREE.PlaneGeometry(90, 60), new THREE.ShadowMaterial({ color: '#03152b', opacity: .3, depthWrite: false }));
  shade.material.defines = innerWidth < 720 ? { JP_S: 20, JP_B: 12 } : { JP_S: 40, JP_B: 18 };   // la pared pide sombras sin grano
  shade.position.z = -1.5; shade.receiveShadow = true; shade.renderOrder = -10;
  scene.add(key, key.target, shade);
  return true;
}
function lightUp() { const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(studio(), .03).texture; pm.dispose(); }
function resize() {
  const w = root.clientWidth, h = Math.max(innerHeight, tall?.offsetHeight || 0);     // la pantalla con las barras del navegador escondidas
  if (w === vw && vh && h - vh < 130 && matchMedia('(pointer: coarse)').matches) return;   // la barra del celular no cuenta
  vw = w; vh = h; over = touch ? Math.round(Math.min(240, vh * .24) / STEP) * STEP : 0;
  renderer.setPixelRatio(Math.min(devicePixelRatio, quality)); renderer.setSize(vw, vh + over * 2);
  camera.aspect = vw / vh; camera.position.z = vh * PX / 2 / Math.tan(FOV * Math.PI / 360); camera.far = camera.position.z + 40; if (over) camera.setViewOffset(vw, vh, 0, -over, vw, vh + over * 2); camera.updateProjectionMatrix();
  const sx = vw * PX / 2 + 2, sy = (vh / 2 + over) * PX + 3, c = key.shadow.camera;
  Object.assign(c, { left: -sx, right: sx, top: sy, bottom: -sy, near: 1, far: 34 }); c.updateProjectionMatrix();
  const px = (vw < 720 ? 1280 : 2048) / 2 / Math.max(sx, sy); key.shadow.mapSize.set(Math.round(sx * 2 * px), Math.round(sy * 2 * px)); key.shadow.radius = 33 * .15 * px; key.shadow.map?.dispose(); key.shadow.map = null;
}
function mount(el, factory, data = {}) {
  const s = { el, def: null, w: 0, h: 0, live: false, group: new THREE.Group() };
  s.build = async () => {
    let d = factory(el, data); if (d.next) { let q; while (!(q = d.next()).done) await slice(); d = q.value; }     // las escenas pesadas se arman por pasos
    s.group.add(d.group); s.group.visible = false; scene.add(s.group); s.def = d;
  };
  s.prep = () => (s.job ||= prepare(s));
  stages.push(s); return s;
}
/* ---------- preparación: compilar y subir a la GPU antes de que la escena se vea, por partes, para no congelar el scroll ---------- */
const nap = () => new Promise(r => window.requestIdleCallback ? requestIdleCallback(r, { timeout: 16 }) : setTimeout(r, 8)), draws = [], later = [];
let holding = false, busy = false, since = 0, hurry = false;
const rest = () => new Promise(r => setTimeout(r, 24));
const slice = async () => { if (performance.now() - since > (hurry ? 16 : onAir ? 4 : 7)) { await (onAir ? rest() : nap()); since = performance.now(); } };                   // trabaja unos ms y le devuelve el turno al scroll; más si ya la están esperando en pantalla
const shadowRT = new THREE.WebGLRenderTarget(4, 4);
async function toGPU(root, sc = scene, cam = camera, rt = null) {                     // rt: si la escena se dibuja en una textura, sus materiales se compilan para esa salida
  const seen = new Set(), jobs = [], all = []; root.traverse(o => { if (o.isMesh) all.push(o); });
  // un mismo material necesita otro programa según la pieza que lo usa (copias, colores, atributos): cada variante se compila antes de verse
  const kind = o => [o.isInstancedMesh, Boolean(o.instanceColor), o.receiveShadow, Object.keys(o.geometry.attributes)].join(), fresh = o => { const k = kind(o), n = [o.material].flat().map(m => m.uuid + k).filter(m => !seen.has(m)); n.forEach(m => seen.add(m)); return n.length; };
  const sides = { [THREE.FrontSide]: THREE.BackSide, [THREE.BackSide]: THREE.FrontSide, [THREE.DoubleSide]: THREE.DoubleSide };
  const depth = o => { const own = o.material, ms = [own].flat(); for (const m of ms) { const side = m.shadowSide ?? sides[m.side], k = [side, Boolean(m.map), kind(o)].join(); if (seen.has(k)) continue; seen.add(k); const d = new THREE.MeshDepthMaterial({ side, map: m.map || null }); o.material = d; renderer.setRenderTarget(shadowRT); jobs.push(renderer.compileAsync(o, cam, sc)); renderer.setRenderTarget(null); } o.material = own; };   // y la versión que dibuja su sombra
  const calm = async () => { if (!onAir) return; await Promise.race([jobs[jobs.length - 1], new Promise(r => setTimeout(r, 500))]); await rest(); };   // con el recorrido en pantalla se compila de uno en uno, para no trabarlo
  for (const o of all) if (fresh(o)) { await slice(); await calm(); renderer.setRenderTarget(rt); jobs.push(renderer.compileAsync(o, cam, sc)); renderer.setRenderTarget(null); if (o.castShadow) depth(o); }
  await Promise.race([Promise.all(jobs), new Promise(r => setTimeout(r, 4000))]);                      // compila en segundo plano
  for (let i = 0; i < 400 && renderer.info.programs.some(p => !p.isReady()); i++) await new Promise(r => setTimeout(r, 15));   // dibujar con uno a medias congela la página
  const maps = new Set(); root.traverse(o => { for (const m of [o.material].flat()) if (m) for (const v of Object.values(m)) if (v?.isTexture && v.image?.width) maps.add(v); });
  for (const t of maps) { if (renderer.properties.get(t).__version === t.version) continue; await slice(); renderer.initTexture(t); }
  if (!stages.some(s => s.live)) return;
  seen.clear(); let set = new Set(), n = 0; const flush = () => new Promise(r => { draws.push({ set, root, sc, cam, rt, r }); set = new Set(); n = 0; });
  for (const o of all) { set.add(o); n += fresh(o); if (n > 1 || set.size > 23) await flush(); }
  if (set.size) await flush();
}
async function prepare(s) {
  await s.build(); const r = s.el.getBoundingClientRect(); s.w = r.width * PX; s.h = r.height * PX; s.def.layout?.(s.w, s.h);
  const { parts = [], need = 0 } = s.def; for (const p of parts.slice(0, need)) { await nap(); p(); }
  await (s.def.film ? toGPU(s.def.scene, s.def.scene, s.def.cam, s.def.target) : toGPU(s.group)); if (s.def.bake) { await nap(); s.def.bake(renderer); } s.live = true;
  for (const p of parts.slice(need)) later.push(async () => { const o = p(); await toGPU(o); });
}
/* primer dibujo en un solo píxel: sube la geometría sin que se note */
function firstDraw() {
  const j = draws.shift(); if (!j) return; const was = [], off = [], hid = [];
  for (const s of stages) if (s.group.visible) { off.push(s.group); s.group.visible = false; }
  for (let o = j.root; o && o !== scene; o = o.parent) { was.push([o, o.visible, o.frustumCulled]); o.visible = true; }
  j.root.traverse(o => { was.push([o, o.visible, o.frustumCulled]); o.visible = true; o.frustumCulled = false; if (o.isMesh && !j.set.has(o)) { o.layers.disableAll(); hid.push(o); } });
  if (j.rt) { renderer.setRenderTarget(j.rt); renderer.render(j.sc, j.cam); renderer.setRenderTarget(null); }   // esa textura todavía mide 4 px
  else { renderer.setScissorTest(true); renderer.setScissor(0, 0, 1, 1); renderer.render(j.sc, j.cam); renderer.setScissorTest(false); }
  for (const [o, v, f] of was.reverse()) { o.visible = v; o.frustumCulled = f; } for (const o of hid) o.layers.set(0); for (const g of off) g.visible = true; j.r();
}
/* siempre sigue con la escena más cercana a lo que se está viendo */
async function work() {
  if (busy) return; busy = true;
  const far = s => { const r = s.el.getBoundingClientRect(); return r.top > vh ? r.top - vh : r.bottom < 0 ? -r.bottom * 1.5 : 0; };
  for (;;) { const s = stages.filter(s => !s.job && s.el.getClientRects().length).sort((a, b) => far(a) - far(b))[0]; if (!s && !later.length) break;
    if (onAir && !(s && far(s) < vh * .9)) { holding = true; await new Promise(r => setTimeout(r, 250)); holding = false; continue; }   // preparar otras secciones traba la gráfica: mientras se ve el recorrido solo se adelanta la que sigue
    hurry = Boolean(s) && !far(s); await nap(); try { await (s ? s.prep() : later.shift()()); } catch (e) { console.error(e); } }
  busy = false;
}
/* ---------- mancha de tinta: el color nuevo de una sección se derrama desde el centro ---------- */
let wipe = null; const probe = document.createElement('canvas').getContext('2d', { willReadFrequently: true }); probe.canvas.width = probe.canvas.height = 1;
const readRGB = css => { probe.fillStyle = css; probe.fillRect(0, 0, 1, 1); return [...probe.getImageData(0, 0, 1, 1).data].slice(0, 3).map(v => v / 255); };
function spill(el, stage, hex) {
  const r = el.getBoundingClientRect(); wipe?.end();
  if (!renderer || still || !vh || r.bottom < 0 || r.top > vh) { paint(el, hex); return; }
  const from = getComputedStyle(el).backgroundColor; paint(el, hex); const to = getComputedStyle(el).backgroundColor; if (from === to) return;
  el.style.backgroundColor = from;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ depthWrite: false, depthTest: false, uniforms: { uP: { value: new THREE.Vector4() }, uT: { value: 0 }, uC: { value: new THREE.Vector3(...readRGB(to)) }, uS: { value: new THREE.Vector2() }, uO: { value: new THREE.Vector2() }, uR: { value: 1 }, uZ: { value: Math.random() * 50 } },
    vertexShader: 'uniform vec2 uS; uniform vec4 uP; varying vec2 p; void main(){ p = position.xy * uS; gl_Position = vec4( uP.xy + position.xy * uP.zw, 0., 1. ); }',
    fragmentShader: `uniform float uT, uR, uZ; uniform vec3 uC; uniform vec2 uO; varying vec2 p;
      float h( vec2 v ){ return fract( sin( dot( v, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
      float n( vec2 v ){ vec2 i = floor( v ), f = fract( v ); f = f * f * ( 3. - 2. * f ); return mix( mix( h( i ), h( i + vec2( 1, 0 ) ), f.x ), mix( h( i + vec2( 0, 1 ) ), h( i + 1. ), f.x ), f.y ); }
      void main(){ vec2 d = p - uO; float r = length( d ), e = uT * uR * 1.25; float w = ( n( d * .75 + uZ ) - .5 ) * 2.6 + ( n( d * 2.1 + uZ ) - .5 ) * 1.1; float k = e + w * min( 1., e * .5 ) - r;
        vec2 c = fract( d * 5.5 ) - .5; float drop = smoothstep( .0, .06, clamp( k + 1.5, 0., 1.5 ) * .5 - length( c ) );
        float a = max( smoothstep( 0., .02, k ), drop ); if ( a < .5 ) discard; gl_FragColor = vec4( uC, 1. ); }` }));
  m.renderOrder = -20; m.frustumCulled = false; scene.add(m);
  wipe = { m, el, stage, t: 0, end() { el.style.backgroundColor = ''; scene.remove(m); m.geometry.dispose(); m.material.dispose(); wipe = null; } };
}
function wipeTick(dt) {
  if (!wipe) return; const { m, el, stage } = wipe, u = m.material.uniforms, r = place(el), q = place(stage), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  wipe.t += dt / .75; if (wipe.t >= 1) { wipe.end(); return; }
  const ch = vh + over * 2; u.uP.value.set(cx / vw * 2 - 1, 1 - (cy + over) / ch * 2, r.width / vw * 2, r.height / ch * 2); u.uS.value.set(r.width * PX, r.height * PX);
  u.uO.value.set(0, -(q.top + q.height * .55 - cy) * PX); u.uR.value = Math.hypot(vw / 2, vh) * PX; u.uT.value = 1 - Math.pow(1 - wipe.t, 2.2);
}
let last = 0, slow = 0, frames = 0, drop = false, raw = 0, hz = .0167, odd = false, lastY = 0, onAir = null; const beat = [];
function frame(ms) {
  /* con el recorrido a la vista en pantallas de 90 Hz o más, un equipo que no llega a esa velocidad dibuja uno de cada dos cuadros: ritmo parejo en vez de tirones */
  beat.push(ms - raw); raw = ms; if (beat.length === 40) { hz = beat.sort((a, b) => a - b)[8] / 1000; beat.length = 0; }
  const half = onAir?.target && onAir.post.tier > 0 && hz < .0112, y = scrollY, moved = y !== lastY; lastY = y; odd = half && !odd;
  if (odd && !moved) { lenis?.raf(ms); return; }                                   // nada se movió: la pantalla conserva el cuadro anterior
  const t = ms / 1000, dt = Math.min(.05, Math.max(.001, t - last)); last = t;
  if (drop) { drop = false; quality = Math.max(1, quality - .25); renderer.setPixelRatio(Math.min(devicePixelRatio, quality)); }   // antes de dibujar, para que no parpadee
  lenis?.raf(ms); if (layer) follow(); firstDraw();
  night = damp(night, root.dataset.theme === 'dark' ? 1 : 0, 5, dt);
  mouse.x = damp(mouse.x, mouse.tx, 4, dt); mouse.y = damp(mouse.y, mouse.ty, 4, dt);
  key.intensity = 1.9 - .75 * night; scene.environmentIntensity = .58 - .33 * night;
  key.color.copy(DAY).lerp(NIGHT, night); shade.material.opacity = .3 + .25 * night;
  camera.position.x = mouse.x * .5; camera.position.y = mouse.y * .3; camera.lookAt(0, 0, 0);
  const wx = mouse.on ? mouse.tx * vw * PX / 2 : 1e3, wy = mouse.ty * vh * PX / 2; wipeTick(dt);
  let shot = null; onAir = null;
  for (const s of stages) {
    const r = place(s.el), pad = over + vh * .14, on = r.width > 0 && r.bottom > -pad && r.top < vh + pad;
    if (!on || !s.live) { if (s.def) s.group.visible = false; if (on && r.top < vh && r.bottom > 0) work(); continue; }
    s.group.visible = true;
    const w = r.width * PX, h = r.height * PX, cy = r.top + r.height / 2;
    if (Math.abs(w - s.w) > .02 || Math.abs(h - s.h) > .02) { s.w = w; s.h = h; s.def.layout?.(w, h); }
    if (s.def.size) s.group.scale.setScalar(Math.min(w / s.def.size[0], h / s.def.size[1]));
    s.group.position.set((r.left + r.width / 2 - vw / 2) * PX, -(cy - vh / 2) * PX, 0);
    const now = clamp(1 - Math.abs(cy - vh / 2) / (vh * .5 + r.height * .3)), vis = touch ? s.seen = Math.max(s.seen || 0, now) : now;   // en táctil lo que ya se desplegó no se vuelve a encoger al subir y bajar
    s.def.update({ t, dt, night, hold: odd, wx: wx - s.group.position.x, wy: wy - s.group.position.y, mx: mouse.x, my: mouse.y, vis, now, p: clamp((vh - r.top) / (vh + r.height)) });
    if (s.def.film && r.bottom > -over && r.top < vh + over) { r.top += over; r.bottom += over; shot = [s.def, r]; onAir = s.def; }
  }
  const buf = renderer.state.buffers; buf.depth.setMask(true); buf.color.setMask(true); renderer.clear();   // lo transparente deja la profundidad bloqueada
  if (shot) shot[0].render(renderer, shot[1], vw, vh + over * 2); shade.visible = stages.some(o => o.live && !o.def.film && o.group.visible); if (shade.visible || wipe) renderer.render(scene, camera);   // con solo el recorrido a la vista no hay sombras de pared que calcular
  // si el equipo no alcanza, baja la resolución antes que la fluidez
  if (shot?.[0].target) slow = frames = 0;                                         // el recorrido ajusta su propia calidad
  else if ((!busy || holding) && dt < .05 && devicePixelRatio > 1 && quality > 1) {
    slow += dt; if (++frames === 45) { drop = slow / 45 > .0195; slow = frames = 0; }
  }
}

/* ---------- cotizar: abre WhatsApp o el correo con el mensaje empezado; la persona lo completa y lo envía ---------- */
const ask = (what = '') => `Hola, quiero pedir una cotización${what ? ` de: ${what}` : ''}.\n\nQué necesito: \nMedidas: \nCantidad: \nPara qué fecha: \nCiudad: `;
const waUrl = what => `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(ask(what))}`;
const mailUrl = what => `mailto:${config.email}?subject=${encodeURIComponent(`Cotización${what ? `: ${what}` : ''}`)}&body=${encodeURIComponent(ask(what) + '\n\nMi nombre: \nMi teléfono: ')}`;
function quotes(r = document) {
  $$('[data-wa]', r).forEach(a => { if (!config.whatsapp) { a.hidden = true; return; } a.href = waUrl(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener'; });
  $$('[data-mailq]', r).forEach(a => { a.href = mailUrl(a.dataset.mailq); });
}

/* ---------- comunes ---------- */
function chrome() {
  quotes();
  $$('[data-year]').forEach(e => { e.textContent = new Date().getFullYear(); });
  const net = { facebook: 'Facebook', instagram: 'Instagram' };
  $('[data-social]').innerHTML = Object.entries(SOCIAL).filter(([, u]) => u).map(([k, u]) => `<a class="link" href="${esc(u)}" target="_blank" rel="noopener">${net[k] || esc(k)}</a>`).join('');
  const burger = $('#burger'), links = $('#navLinks');
  const menu = o => { links.classList.toggle('is-open', o); burger.setAttribute('aria-expanded', o); burger.setAttribute('aria-label', o ? 'Cerrar menú' : 'Abrir menú'); };
  burger.addEventListener('click', () => menu(!links.classList.contains('is-open')));
  links.addEventListener('click', () => menu(false));
  addEventListener('keydown', e => { if (e.key === 'Escape' && links.classList.contains('is-open')) { menu(false); burger.focus(); } });
  const lamp = $('#lamp'), sync = () => lamp.setAttribute('aria-label', root.dataset.theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
  lamp.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'; sync();
    try { localStorage.setItem('jp-theme', root.dataset.theme); } catch { /* sin almacenamiento */ }
  });
  sync();
}
let toastT;
const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('is-on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('is-on'), 2200); };
const on = (name, fn) => $$(`[data-${name}]`).forEach(b => b.addEventListener('click', () => fn(+b.dataset[name])));
const ARROWS = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1], Enter: [0, 0] };
const keys = (el, fn) => el.addEventListener('keydown', e => { const d = ARROWS[e.key]; if (d && e.target === el && fn(d[0], d[1], e.key) !== false) e.preventDefault(); });
const api = n => apis[n]?.def?.api;

/* ---------- inicio ---------- */
function homePage() {
  const st = n => $(`[data-scene="${n}"]`), small = innerWidth < 720, indexOf = id => services.findIndex(s => s.id === id);

  $('#reprint').addEventListener('click', () => apis.hero?.def?.api.reprint());

  // frase que se entinta al bajar
  const say = $('#say'), text = say.textContent.trim();
  say.innerHTML = `<span class="sr">${esc(text)}</span>` + text.split(/\s+/).map(w => `<i aria-hidden="true">${esc(w)}</i>`).join(' ');
  const words = $$('i', say);
  const read = () => { const r = say.getBoundingClientRect(), n = still ? 1e3 : clamp((innerHeight * .86 - r.top) / (r.height + innerHeight * .2)) * words.length * 1.1; words.forEach((w, i) => w.classList.toggle('on', i < n)); };
  addEventListener('scroll', read, { passive: true }); read();

  apis.hero = mount(st('hero'), S.hero, {
    lines: small ? ['Expertos', 'en lo que', 'hacemos.'] : ['Expertos en', 'lo que hacemos.'],
    zoom: z => { const D = vh * PX / 2 / Math.tan(FOV * Math.PI / 360); return D / (D - z); },
    onLayout(o) { const c = $('#inicio').style; c.setProperty('--x', o.left * 100 + 'px'); c.setProperty('--y', o.top * 100 + 'px'); c.setProperty('--w', o.width * 100 + 'px'); const h = $('#heroCopy').offsetHeight; c.setProperty('--need', Math.round(o.top * 100 + h + 250) + 'px'); return h * PX; },
    onFeed(gap, hide, done) { const s = $('#heroCopy').style; s.transform = gap ? `translateY(${-gap}px)` : ''; s.clipPath = gap ? `inset(${hide}px -40px -40px -40px)` : ''; $('#inicio').classList.add('is-live'); $('#inicio').classList.toggle('is-printed', done); }
  });
  mount(st('ribbon'), S.ribbon, { words: ['Gran formato', 'Lonas', 'Viniles', 'Canvas', 'Offset', 'Letras encajueladas', 'Estructuras metálicas', 'Mueblería', 'Acrílicos', 'Centro de copiado', 'Display publicitario', 'Promocionales'] });

  // servicios
  const sec = $('#servicios'), list = $('#svcList');
  list.innerHTML = services.map(s => `<li><a href="${svcUrl(s.id)}" data-id="${s.id}"><strong>${esc(s.title)}</strong><span>${esc(s.sub)}</span></a></li>`).join('');
  const bars = $('#svcBars'), live = $('#svcLive'); bars.innerHTML = '<i></i>'.repeat(services.length);
  const show = (i, auto) => {
    live.setAttribute('aria-live', auto ? 'off' : 'polite'); [...bars.children].forEach((b, k) => b.classList.toggle('is-on', k === i));
    const s = services[i]; spill(sec, st('ring'), s.color); $('#svcName').textContent = s.title; $('#svcSub').textContent = s.sub;
    $$('a', list).forEach((a, k) => k === i ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  };
  show(0);
  apis.ring = mount(st('ring'), S.ring, { services, auto: small && !still, onChange: show, onOpen: i => openSheet(i) });
  on('ring', d => api('ring')?.step(d));
  keys(st('ring'), (x, y, k) => { if (k === 'Enter') openSheet(api('ring')?.index ?? 0); else if (x) api('ring')?.step(x); else return false; });
  $('#svcOpen').addEventListener('click', () => openSheet(Math.max(0, api('ring')?.index ?? 0)));
  list.addEventListener('click', e => {
    const a = e.target.closest('a'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault(); openSheet(indexOf(a.dataset.id));
  });
  list.addEventListener('focusin', e => { const a = e.target.closest('a'); if (a) api('ring')?.go(indexOf(a.dataset.id)); });

  // ventana de detalle: la pieza se queda a la vista y la información entra al lado
  const dlg = $('#sheet');
  function openSheet(i) {
    const s = services[i], el = st('ring'), r = el.getBoundingClientRect(); api('ring')?.go(i);
    dlg.style.setProperty('--tag', s.color);
    $('#sheetBody').innerHTML = `<p class="kicker">${esc(s.tag)}</p><h2 id="sheetTitle">${esc(s.title)}</h2>${s.text.map(t => `<p>${esc(t)}</p>`).join('')}
      <ul>${s.list.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
      <div class="row"><a class="btn" data-wa="${esc(s.title)}" href="#contacto">Cotizar por WhatsApp</a><a class="btn btn--line" data-mailq="${esc(s.title)}" href="#contacto">Cotizar por correo</a><a class="link" href="${svcUrl(s.id)}">Ver página completa</a></div>
      <img src="${IMG}m-${s.img}.webp" alt="${esc(s.title)}" width="800" height="1245" loading="lazy">`; quotes(dlg);
    scrollTo(el, { offset: innerWidth < 820 ? 0 : -(innerHeight - 64 - r.height) / 2, duration: .7 });
    if (api('ring')) api('ring').detail = 1;
    dlg.showModal(); $('#sheetBody').scrollTop = 0;
  }
  dlg.addEventListener('close', () => { if (api('ring')) api('ring').detail = 0; });
  dlg.addEventListener('click', e => {
    const r = dlg.getBoundingClientRect();
    if (e.target.closest('[data-close]') || (e.target === dlg && (e.clientX < r.left || e.clientY < r.top))) dlg.close();
  });

  // proceso
  const steps = $$('#steps li'); let cur = 0;
  const step = i => {
    cur = i;
    steps.forEach((l, k) => { l.classList.toggle('is-on', k === cur); $('button', l).setAttribute('aria-expanded', k === cur); });
  };
  // la escena lleva el ritmo (un estado cada 3 s, sin fin) y avisa aquí; sin escena, los botones siguen funcionando
  apis.process = mount(st('process'), process, { still, onStep: step });
  steps.forEach((l, i) => $('button', l).addEventListener('click', () => api('process') ? api('process').go(i) : step(i))); on('step', d => api('process') ? api('process').step(d) : step((cur + d + 3) % 3));

  mount(st('honduras'), S.honduras);
  mount(st('twelve'), S.twelve, { colors: services.map(s => s.color) }); $('[data-count]').textContent = services.length;

  // a la medida
  const ow = $('#sizeW'), oh = $('#sizeH'); let shown = '';
  apis.measure = mount(st('measure'), measure, { still,
    onSize(w, h, x, top, left, y) {
      const k = [w, h, x, top, left].map(v => v.toFixed(2)).join(); if (k === shown) return; shown = k;
      ow.textContent = w.toFixed(2) + ' m'; oh.textContent = h.toFixed(2) + ' m';
      ow.style.transform = `translate(-50%,-50%) translate(${x * 100}px,${-top * 100 - 18}px)`;
      oh.style.transform = `translate(-50%,-50%) translate(${left * 100 - 18}px,${-y * 100}px) rotate(-90deg)`;
    }
  });
  keys(st('measure'), (x, y, k) => { if (k === 'Enter') return false; api('measure')?.nudge(x * .1, y * .1); });

  // trabajos
  apis.gallery = mount(st('gallery'), S.gallery, {
    items: GALLERY,
    onChange(i) { const q = GALLERY[i], s = services.find(v => v.id === q.service); $('#workTitle').textContent = q.title; $('#workTag').textContent = s ? s.title : ''; $('#workLink').href = svcUrl(q.service); }
  });
  on('work', d => api('gallery')?.step(d)); keys(st('gallery'), x => { if (!x) return false; api('gallery')?.step(x); });

  mount(st('frames'), S.frames, { images: ['lona', 'letras', 'canvas', 'acrilicos', 'muebleria'].map(i => `c-${i}.webp`) });

  // catálogo
  apis.book = mount(st('book'), S.book); on('book', d => api('book')?.step(d));
  $('#catIdx').innerHTML = [['gran-formato', 1], ['letras', 2], ['viniles', 2], ['muebleria', 3], ['acrilicos', 3], ['promocionales', 4]]
    .map(([id, p]) => `<li><a class="link" href="${svcUrl(id)}" data-p="${p}">${esc(services[indexOf(id)].title)}</a></li>`).join('');
  for (const ev of ['pointerover', 'focusin']) $('#catIdx').addEventListener(ev, e => { const a = e.target.closest('a'); if (a) api('book')?.go(+a.dataset.p); });
  $('#catMail').href = `mailto:${config.email}?subject=${encodeURIComponent('Solicitud del catálogo 2026')}&body=${encodeURIComponent('Hola, me gustaría recibir el catálogo 2026 de Just Print.\n\nNombre:\nEmpresa:\nTeléfono:')}`;

  $('#faqList').innerHTML = FAQS.map(f => `<details name="faq"><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('');

  // contacto
  $('[data-tel]').textContent = config.phoneLabel; $('[data-mail]').textContent = config.email;
  $$('[data-tel],[data-tel-btn]').forEach(a => { a.href = `tel:+${config.phone}`; });
  $$('[data-mail]').forEach(a => { a.href = `mailto:${config.email}`; });
  $('[data-address]').textContent = config.address; $('[data-hours]').innerHTML = config.hours.map(esc).join('<br>');
  $('[data-maps]').href = config.mapsLink || `https://www.google.com/maps/search/?api=1&query=${config.mapsLat},${config.mapsLng}`;
  $('[data-map]').src = `https://maps.google.com/maps?q=${config.mapsLat},${config.mapsLng}&z=16&output=embed&hl=es`;
  $$('[data-copy]').forEach(b => b.addEventListener('click', async () => {
    const v = b.dataset.copy === 'tel' ? config.phoneLabel : config.email;
    try { await navigator.clipboard.writeText(v); toast(`Copiado: ${v}`); } catch { toast('No se pudo copiar'); }
  }));

  
  // la toma: rótulo con la categoría que se está viendo
  const cap = $('#filmCap'), ticks = $('#filmTicks'), pause = $('#filmPause');
  ticks.innerHTML = CUES.map(([id], i) => `<button type="button" data-i="${i}" aria-label="${esc(services[indexOf(id)].title)}"></button>`).join('');
  apis.film = mount(st('film'), film, { still, get env() { return scene.environment; }, get renderer() { return renderer; }, get busy() { return busy && !holding; }, onCue(i) {
    cap.classList.toggle('is-on', i >= 0); $$('button', ticks).forEach((b, k) => b.classList.toggle('is-on', k === i)); if (i < 0) return;
    const s = services[indexOf(CUES[i][0])]; cap.href = svcUrl(s.id); cap.innerHTML = `<strong>${esc(s.title)}</strong><span>${esc(s.sub)}</span>`; cap.style.setProperty('--tag', s.color); cap.getAnimations().forEach(a => a.cancel()); if (!still) cap.animate([{ transform: 'translateY(16px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 320, easing: 'cubic-bezier(.22,1,.36,1)' });
  } });
  ticks.addEventListener('click', e => { const b = e.target.closest('button'); if (b) api('film')?.seek(+b.dataset.i); });
  const paused = p => { pause.classList.toggle('is-paused', p); pause.setAttribute('aria-label', p ? 'Reproducir' : 'Pausar'); }; paused(still);
  pause.addEventListener('click', () => { if (api('film')) paused(!api('film').toggle()); });
  mount(st('loupe'), S.loupe); mount(st('watch'), S.watch); mount(st('swatches'), S.swatches); mount(st('ink'), ink, { still });
  mount(st('card'), S.card, { phone: config.phoneLabel, email: config.email });

  // sección activa en el menú
  const links = $$('#navLinks a');
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.hash === '#' + e.target.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(s => io.observe(s));
}

/* borde en medio tono entre secciones: puntos que crecen hasta volverse color sólido */
(function seams() {
  const s = 26, n = 6; let d = ''; for (let j = 0; j < n * 2; j++) { const y = j * s / 2, r = s * .74 * Math.pow(1 - j / (n * 2), .8); for (const x of j % 2 ? [s / 2] : [0, s]) d += `<circle cx='${x}' cy='${y}' r='${r.toFixed(2)}'/>`; }
  root.style.setProperty('--dots', `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${s}' height='${n * s}'>${d}</svg>`)}")`); root.style.setProperty('--dots-h', n * s + 'px');
})();
chrome();
if (home) homePage(); else if (document.body.dataset.service) mount($('[data-scene="single"]'), S.single, { id: document.body.dataset.service });
mount($('[data-scene="sign"]'), S.sign);

/* el arranque va por pasos: de una sola vez congelaba el celular casi medio segundo */
const fonts = Promise.race([Promise.all([document.fonts.load('900 100px "JP Wide"', 'Expertos'), document.fonts.load('700 40px "JP Display"', 'a')]), new Promise(r => setTimeout(r, 2500))]);
await nap();
if (boot()) {
  await nap(); lightUp(); await nap();
  resize(); addEventListener('resize', resize);
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { mouse.on = true; mouse.tx = e.clientX / innerWidth * 2 - 1; mouse.ty = 1 - e.clientY / innerHeight * 2; } });
  const go = async () => {
    await stages[0].prep(); renderer.setAnimationLoop(frame);
    setTimeout(work, still || !home ? 100 : 1200);                                  // el resto se prepara mientras la impresora saca el titular
  };
  fonts.then(go, go);
} else if (lenis) requestAnimationFrame(function f(t) { lenis.raf(t); requestAnimationFrame(f); });
window.__jp = { apis, stages, lenis, get renderer() { return renderer; } };
