/* Acabado de cine para la toma: la escena se dibuja en alto rango (HDR) y de ahí salen
   - reflejo planar del piso   - luz volumétrica (rayos)   - resplandor de lo que emite luz   - gradación de color
   Todo se calcula en texturas propias y al final se pega en el recuadro del video. */
import * as THREE from 'three';

const HDR = { type: THREE.HalfFloatType, format: THREE.RGBAFormat }, LITE = { type: THREE.UnsignedInt101111Type, format: THREE.RGBFormat }, cam2 = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const tri = new THREE.BufferGeometry(); tri.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
const target = (w, h, o = {}) => new THREE.WebGLRenderTarget(w, h, { ...LITE, depthBuffer: false, ...o });   // LITE: HDR de 32 bits, la mitad de memoria que mover
function pass(fragmentShader, uniforms, o = {}) {
  const u = {}; for (const k in uniforms) u[k] = { value: uniforms[k] };
  const m = new THREE.Mesh(tri, new THREE.ShaderMaterial({ uniforms: u, fragmentShader: 'varying vec2 q;\n' + fragmentShader, vertexShader: 'varying vec2 q; void main(){ q = position.xy * .5 + .5; gl_Position = vec4( position.xy, 0., 1. ); }', depthTest: false, depthWrite: false, toneMapped: false, ...o }));
  m.frustumCulled = false; const s = new THREE.Scene(); s.add(m); return { s, u, m };
}

/* ---------- reflejo planar: uniformes que comparten todos los pisos ---------- */
export const MIRROR = { mTex: { value: null }, mMat: { value: new THREE.Matrix4() }, mY: { value: 0 }, mOn: { value: 0 }, mWet: { value: 0 } };
const mirrored = [], skipped = [];
/* Vuelve reflejante un material de piso. base = brillo de frente, puddle = charcos (0..1), blur = qué tan difuso es el reflejo.
   mesh se esconde mientras se dibuja el reflejo. */
export function reflective(m, { base = .04, gain = .6, puddle = 0, blur = 2, bend = .05 } = {}) {
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, MIRROR);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform mat4 mMat; uniform float mY; varying vec4 vMir; varying vec3 vWp;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvWp = ( modelMatrix * vec4( transformed, 1. ) ).xyz; vMir = mMat * vec4( vWp.x, 2. * mY - vWp.y, vWp.z, 1. );');   // corrige los pisos que no están justo en el plano
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      uniform sampler2D mTex; uniform float mOn, mWet; varying vec4 vMir; varying vec3 vWp;
      float mh( vec2 v ){ return fract( sin( dot( v, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
      float mn( vec2 v ){ vec2 i = floor( v ), f = fract( v ); f = f * f * ( 3. - 2. * f ); return mix( mix( mh( i ), mh( i + vec2( 1, 0 ) ), f.x ), mix( mh( i + vec2( 0, 1 ) ), mh( i + 1. ), f.x ), f.y ); }`)
      .replace('#include <opaque_fragment>', `if ( mOn > 0. && vMir.w > 0. ) {
        float nv = saturate( dot( nonPerturbedNormal, normalize( vViewPosition ) ) ), fr = ${base.toFixed(3)} + ${gain.toFixed(3)} * pow( 1. - nv, 3. );
        float pool = ${puddle ? `smoothstep( .5, .66, mn( vWp.xz * 1.3 ) * .65 + mn( vWp.xz * 4.1 ) * .35 ) * ${puddle.toFixed(3)} * mWet` : '0.'};
        vec2 st = vMir.xy / vMir.w + ( normal - nonPerturbedNormal ).xy * ${bend.toFixed(3)} * ( 1. - pool * .9 ); float lod = ${blur.toFixed(2)} * ( 1. - pool * .5 ); vec2 e = exp2( lod ) / vec2( textureSize( mTex, 0 ) );
        vec3 rf = textureLod( mTex, st, lod ).rgb * .36 + ( textureLod( mTex, st + e, lod ).rgb + textureLod( mTex, st - e, lod ).rgb + textureLod( mTex, st + vec2( e.x, -e.y ), lod ).rgb + textureLod( mTex, st + vec2( -e.x, e.y ), lod ).rgb ) * .16;
        outgoingLight = mix( outgoingLight * ( 1. - pool * .4 ), min( rf, vec3( 4. ) ), saturate( mix( fr, .22 + fr * 1.1, pool ) ) * mOn );
      }
      #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => ['mir', base, gain, puddle, blur, bend].join(); return m;
}
export const reflects = o => { mirrored.push(o); return o; };
export const unseen = o => { skipped.push(o); return o; };                        // detalle tan chico que no vale la pena reflejarlo

const BLUR_DOWN = `uniform sampler2D t; uniform vec2 px; uniform float cut;
  vec3 s( vec2 o ){ return clamp( textureLod( t, q + o * px, 0. ).rgb, 0., 12. ); }
  void main(){ vec3 c = s( vec2( 0 ) ) * .125 + ( s( vec2( -1, -1 ) ) + s( vec2( 1, -1 ) ) + s( vec2( -1, 1 ) ) + s( vec2( 1, 1 ) ) ) * .125 + ( s( vec2( -2, 0 ) ) + s( vec2( 2, 0 ) ) + s( vec2( 0, -2 ) ) + s( vec2( 0, 2 ) ) ) * .0625 + ( s( vec2( -2, -2 ) ) + s( vec2( 2, -2 ) ) + s( vec2( -2, 2 ) ) + s( vec2( 2, 2 ) ) ) * .03125;
    if ( cut > 0. ) { float b = max( c.r, max( c.g, c.b ) ), k = clamp( b - cut + .25, 0., .5 ); c *= max( k * k, b - cut ) / max( b, 1e-4 ); }
    gl_FragColor = vec4( c, 1. ); }`;
const BLUR_UP = `uniform sampler2D t; uniform vec2 px; uniform float k;
  vec3 s( float x, float y ){ return textureLod( t, q + vec2( x, y ) * px, 0. ).rgb; }
  void main(){ gl_FragColor = vec4( ( s( 0., 0. ) * 4. + ( s( -1., 0. ) + s( 1., 0. ) + s( 0., -1. ) + s( 0., 1. ) ) * 2. + s( -1., -1. ) + s( 1., -1. ) + s( -1., 1. ) + s( 1., 1. ) ) / 16. * k, 1. ); }`;
/* rayos: se camina desde la cámara y en cada paso se pregunta al mapa fijo de sombras si ahí llega el sol */
const RAYS = `precision highp sampler2DShadow; uniform sampler2D dep; uniform sampler2DShadow sh; uniform mat4 inv, sm; uniform vec3 eye, col; uniform float reach, y0, fall;
  void main(){ vec4 w = inv * vec4( vec3( q, textureLod( dep, q, 0. ).r ) * 2. - 1., 1. ); vec3 d = w.xyz / w.w - eye; float L = length( d ); d /= L; L = min( L, reach );
    float j = fract( 52.9829189 * fract( dot( floor( mod( gl_FragCoord.xy, 4. ) ), vec2( .7548777, .5698403 ) ) ) ), dt = L / float( N ), a = 0.;
    for ( int i = 0; i < N; i ++ ) { vec3 p = eye + d * ( float( i ) + j ) * dt; vec3 s = ( sm * vec4( p, 1. ) ).xyz; a += textureLod( sh, vec3( s.xy, s.z - .0006 ), 0. ) * exp( - max( p.y - y0, 0. ) * fall ); }
    gl_FragColor = vec4( col * a * dt / reach, 1. ); }`;
const FINAL = `uniform sampler2D t, bl, vo; uniform vec2 vpx; uniform float bloom, n, rays, asp, sharp;
  void main(){ vec3 c = textureLod( t, q, 0. ).rgb;
    if ( sharp > 0. ) { vec2 x = 1. / vec2( textureSize( t, 0 ) ); vec3 a = textureLod( t, q + vec2( x.x, 0. ), 0. ).rgb, b = textureLod( t, q - vec2( x.x, 0. ), 0. ).rgb, d = textureLod( t, q + vec2( 0., x.y ), 0. ).rgb, e = textureLod( t, q - vec2( 0., x.y ), 0. ).rgb;
      c = clamp( c + ( c - ( a + b + d + e ) * .25 ) * sharp, min( c, min( min( a, b ), min( d, e ) ) ), max( c, max( max( a, b ), max( d, e ) ) ) ); }   // nitidez al ampliar, sin halos
    if ( rays > 0. ) { vec3 v = vec3( 0. ); for ( int i = 0; i < 2; i ++ ) for ( int k = 0; k < 2; k ++ ) v += textureLod( vo, q + ( vec2( i, k ) * 2. - 1. ) * vpx, 0. ).rgb; c += v * .25; }
    c += textureLod( bl, q, 0. ).rgb * bloom;
    // hombro suave: las tintas quedan iguales y solo se comprimen las luces altas
    c = max( c, 0. ); c = mix( c, .72 + .28 * ( 1. - exp( ( .72 - c ) / .28 ) ), step( .72, c ) );
    c = mix( c * 12.92, 1.055 * pow( c, vec3( 1. / 2.4 ) ) - .055, step( .0031308, c ) );
    // gradación: sombras frías, luces cálidas; al atardecer más dorado y de noche más azul
    float dusk = 1. - abs( n - .5 ) * 2., nt = max( n * 2. - 1., 0. ), l = dot( c, vec3( .2126, .7152, .0722 ) );
    vec3 lo = mix( mix( vec3( -.012, .0, .018 ), vec3( .012, -.012, .03 ), dusk ), vec3( -.018, -.002, .034 ), nt ), hi = mix( mix( vec3( .012, .006, -.012 ), vec3( .05, .012, -.04 ), dusk ), vec3( .016, .008, -.006 ), nt );
    c += mix( lo, hi, smoothstep( .1, .85, l ) ) * smoothstep( 0., .06, l ); c = clamp( c, 0., 1. );
    c = mix( c, c * c * ( 3. - 2. * c ), .2 ); c = mix( vec3( dot( c, vec3( .2126, .7152, .0722 ) ) ), c, 1.07 );
    vec2 e = ( q - .5 ) * vec2( min( asp, 1.6 ), 1. ); c *= 1. - .3 * smoothstep( .35, 1.15, length( e ) );
    c += ( fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( .06711056, .00583715 ) ) ) ) - .5 ) / 160.;    // grano fijo: evita las bandas del cielo sin hormiguear
    gl_FragColor = vec4( clamp( c, 0., 1. ), 1. ); }`;

export function cinema(small) {
  const LV = small ? 4 : 5, main = target(4, 4, { ...HDR, depthBuffer: true, samples: 4, depthTexture: new THREE.DepthTexture(4, 4, THREE.UnsignedIntType) }), mir = target(4, 4, { depthBuffer: true, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }), vol = target(4, 4), lv = [...Array(LV)].map(() => target(4, 4));
  const down = pass(BLUR_DOWN, { t: null, px: new THREE.Vector2(), cut: 0 }), up = pass(BLUR_UP, { t: null, px: new THREE.Vector2(), k: 1 }, { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendEquation: THREE.AddEquation, transparent: true });
  const ray = pass(RAYS, { dep: main.depthTexture, sh: null, inv: new THREE.Matrix4(), sm: null, eye: new THREE.Vector3(), col: new THREE.Color(), reach: 1, y0: 0, fall: 1 }, { defines: { N: 14 } });
  const fin = pass(FINAL, { t: main.texture, bl: lv[0].texture, vo: vol.texture, vpx: new THREE.Vector2(), bloom: 1, n: 0, rays: 0, asp: 1.8, sharp: 0 });
  const vcam = new THREE.PerspectiveCamera(), v = new THREE.Vector3(), up3 = new THREE.Vector3(), plane = new THREE.Plane(), clip = new THREE.Vector4(), Q = new THREE.Vector4(), hidden = [];
  const draw = (r, p, rt) => { r.setRenderTarget(rt); r.render(p.s, cam2); };
  const wipe = r => { r.state.buffers.depth.setMask(true); r.state.buffers.color.setMask(true); r.clear(); };
  let W = 0, H = 0, tier = small ? 1 : 0, sum = 0, cnt = 0, prev = 0, ok = null, was = 0, fixed = false, held = false, turn = 0, plano = -1;
  /* si el equipo no alcanza se sueltan efectos antes que fluidez; si soltarlos no ayudó (pantalla o ahorro de batería a 30 cuadros), se devuelven y ya no se toca */
  function judge(ms) {
    if (fixed) return; if (was && ms > was * .96 && Math.abs(ms - 33.3) < 1.6) { tier--; W = 0; fixed = true; return; }
    if (ms > 21 && tier < 3) { was = ms; tier++; W = 0; } else was = 0;
  }

  function resize(w, h) {
    const cap = [2.4e6, 9.5e5, 7.5e5, 6e5][tier], k = Math.min(1, Math.sqrt(cap / (w * h))); w = Math.max(8, Math.round(w * k)); h = Math.max(8, Math.round(h * k));
    if (w === W && h === H) return; W = w; H = h; const m = [.5, .36, .3, .3][tier]; held = false; plano = -1;
    main.setSize(w, h); mir.setSize(Math.round(w * m), Math.round(h * m)); vol.setSize(w >> 1, h >> 1); lv.forEach((t, i) => t.setSize(Math.max(2, w >> i + 1), Math.max(2, h >> i + 1)));
    fin.u.vpx.value.set(1 / (w >> 1), 1 / (h >> 1)); fin.u.asp.value = w / h;
  }
  /* cámara espejo bajo el piso, con el plano cercano inclinado para cortar lo que queda debajo (Lengyel) */
  function reflect(r, scene, cam, y) {
    cam.updateMatrixWorld(); vcam.position.setFromMatrixPosition(cam.matrixWorld); v.set(0, 0, -1).transformDirection(cam.matrixWorld).add(vcam.position); up3.set(0, 1, 0).transformDirection(cam.matrixWorld);
    vcam.position.y = 2 * y - vcam.position.y; v.y = 2 * y - v.y; up3.y *= -1; vcam.up.copy(up3); vcam.lookAt(v); vcam.near = cam.near; vcam.far = cam.far; vcam.updateMatrixWorld();
    const P = vcam.projectionMatrix.copy(cam.projectionMatrix), e = P.elements; e[8] *= -1;
    MIRROR.mMat.value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(P).multiply(vcam.matrixWorldInverse); MIRROR.mY.value = y;
    plane.set(v.set(0, 1, 0), -y - .001).applyMatrix4(vcam.matrixWorldInverse); clip.set(plane.normal.x, plane.normal.y, plane.normal.z, plane.constant);
    Q.set((Math.sign(clip.x) + e[8]) / e[0], (Math.sign(clip.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]); clip.multiplyScalar(2 / clip.dot(Q)); e[2] = clip.x; e[6] = clip.y; e[10] = clip.z + 1; e[14] = clip.w;
    vcam.projectionMatrixInverse.copy(P).invert();
    hidden.length = 0; for (const o of [...mirrored, ...skipped]) if (o.visible) { o.visible = false; hidden.push(o); }
    const auto = r.shadowMap.autoUpdate; r.shadowMap.autoUpdate = false; r.setRenderTarget(mir); wipe(r); r.render(scene, vcam); r.shadowMap.autoUpdate = auto; for (const o of hidden) o.visible = true;
  }
  const paste = (r, x, y, w, h) => {r.setRenderTarget(null); r.setScissorTest(true); r.setScissor(x, y, w, h - 1); r.setViewport(x, y, w, h); r.render(fin.s, cam2); };   // un px menos arriba: que no asome sobre el borde de puntos
  return {
    target: main,                                                                 // los materiales se compilan para esta salida
    get tier() { return tier; }, set tier(k) { tier = k; W = 0; },
    /* las gráficas integradas arrancan en un nivel que sostienen: así no se nota ningún cambio de calidad a media toma */
    choose(r) { const g = r.getContext(), x = g.getExtension('WEBGL_debug_renderer_info'), s = String(g.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : g.RENDERER)); if (/swiftshader|llvmpipe|basic render/i.test(s)) tier = 3; else if (tier < 1 && /intel|iris|uhd|radeon\(tm\) graphics|vega|mali|adreno|powervr/i.test(s) && !/arc\b/i.test(s)) tier = 1; },
    lock(k) { tier = k; W = 0; fixed = true; },                                    // para pruebas: deja fijo un nivel
    supported(r) { return ok ??= r.extensions.has('EXT_color_buffer_float') || r.extensions.has('EXT_color_buffer_half_float'); },
    warm(r) { for (const [p, rt] of [[down, vol], [up, vol], [ray, vol], [fin, null]]) { r.setRenderTarget(rt); r.compile(p.s, cam2); } r.setRenderTarget(null); },
    /* x, y, w, h: recuadro en px de CSS desde abajo; o = { y, wet, n, sun, rays, reach, fall, time, busy } */
    render(r, scene, cam, x, y, w, h, o) {
      const pr = r.getPixelRatio(); resize(w * pr, h * pr); if (o.hold && held) { paste(r, x, y, w, h); return; }                 // cuadro repetido: solo se vuelve a pegar
      const now = performance.now(), ms = now - prev; prev = now;
      if (!o.busy && ms < 90) { sum += ms; if (++cnt === 75) { judge(sum / cnt); sum = cnt = 0; } } else sum = cnt = 0;
      r.setScissorTest(false);
      /* el reflejo se consulta con la cámara con la que se dibujó: en equipos modestos se renueva cada dos cuadros sin que se note */
      MIRROR.mOn.value = 0; if (tier < 3 && o.mirror > .004) { if (!tier || o.y !== plano || turn++ % 2 === 0) { MIRROR.mTex.value = null; reflect(r, scene, cam, o.y); plano = o.y; } MIRROR.mTex.value = mir.texture; MIRROR.mOn.value = o.mirror; MIRROR.mWet.value = o.wet; }
      r.setRenderTarget(main); wipe(r); r.render(scene, cam);
      const rays = tier < 2 && o.rays > .001;
      if (rays) { const u = ray.u; u.sh.value = o.sun.shadow.map.depthTexture; u.sm.value = o.sun.shadow.matrix; u.inv.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse).invert(); u.eye.value.setFromMatrixPosition(cam.matrixWorld); u.col.value.copy(o.tone).multiplyScalar(o.rays); u.reach.value = o.reach; u.y0.value = o.y; u.fall.value = o.fall; draw(r, ray, vol); }
      for (let i = 0; i < LV; i++) { const s = i ? lv[i - 1] : main; down.u.t.value = s.texture; down.u.px.value.set(1 / s.width, 1 / s.height); down.u.cut.value = i ? 0 : 1.05; draw(r, down, lv[i]); }
      for (let i = LV - 1; i > 0; i--) { up.u.t.value = lv[i].texture; up.u.px.value.set(1 / lv[i].width, 1 / lv[i].height); up.u.k.value = .82; draw(r, up, lv[i - 1]); }
      fin.u.n.value = o.n; fin.u.bloom.value = .16 + .1 * o.n; fin.u.rays.value = rays ? 1 : 0; fin.u.sharp.value = tier ? .5 : 0; held = true;
      paste(r, x, y, w, h);
    }
  };
}
