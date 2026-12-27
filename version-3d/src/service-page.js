/* Página de servicio: misma información que servicios/<id>.html, armada desde data.js */
export function servicePage({ services, svcUrl, esc, $ }) {
  const id = new URLSearchParams(location.search).get('id');
  const i = Math.max(0, services.findIndex(s => s.id === id)), s = services[i], n = services.length;
  const prev = services[(i + n - 1) % n], next = services[(i + 1) % n], others = [1, 2, 3].map(k => services[(i + k) % n]);
  document.title = `${s.title} en Honduras | Just Print`;
  document.body.dataset.service = s.id;
  $('#contenido').innerHTML = `
  <section class="one" style="--c:${s.color}"><div class="wrap one__in">
    <div class="up">
      <nav class="crumbs" aria-label="Ruta de navegación"><a href="index.html">Inicio</a> / <a href="index.html#servicios">Servicios</a> / <span aria-current="page">${esc(s.title)}</span></nav>
      <p class="kicker">${esc(s.tag)}</p><h1>${esc(s.title)}</h1><p>${esc(s.sub)}</p>
      <div class="row"><a class="btn" href="index.html#contacto">Pedir cotización</a><a class="btn btn--line" href="index.html#catalogo">Ver catálogo</a></div>
    </div>
    <div class="one__stage stage stage--drag" data-scene="single" role="img" aria-label="${esc(s.title)} en 3D"></div>
  </div></section>
  <section class="det" style="--c:#ffffff"><div class="wrap det__in up">
    <img src="../assets/img/m-${s.img}.webp" alt="Ejemplos de ${esc(s.title.toLowerCase())}" width="800" height="1245">
    <div><p class="kicker">Sobre este servicio</p><h2>${esc(s.title)}</h2>${s.text.map(t => `<p>${esc(t)}</p>`).join('')}
      <h3>Incluye</h3><ul>${s.list.map(t => `<li>${esc(t)}</li>`).join('')}</ul><a class="btn" href="index.html#contacto">Pedir cotización</a></div>
  </div></section>
  <section class="oth" style="--c:#cfeafa"><div class="wrap up"><h2>Otros servicios</h2>
    <div class="oth__g">${others.map(o => `<a href="${svcUrl(o.id)}"><img src="../assets/img/c-${o.img}.webp" alt="" width="800" height="407" loading="lazy"><strong>${esc(o.title)}</strong><span>${esc(o.sub)}</span></a>`).join('')}</div>
    <div class="pager"><a href="${svcUrl(prev.id)}"><small>Anterior</small>${esc(prev.title)}</a><a href="${svcUrl(next.id)}"><small>Siguiente</small>${esc(next.title)}</a></div></div></section>
  <section class="ask" style="--c:#ffe100"><div class="wrap up"><h2>¿Listo para empezar tu proyecto?</h2><p>Cuéntanos qué necesitas y te enviamos una cotización.</p><a class="btn" href="index.html#contacto">Pedir cotización</a></div></section>`;
}
