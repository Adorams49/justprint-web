"""Genera index.html y servicio.html de la versión 3D. Uso: python tools/make_html.py"""
from pathlib import Path
HERE = Path(__file__).resolve().parent.parent

HEAD = '''<!DOCTYPE html>
<html lang="es" data-theme="light">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="robots" content="noindex">
  <title>%s</title>
  <meta name="description" content="Just Print: diseño gráfico, impresión de gran formato, offset, letras encajueladas, viniles, rotulación vehicular y más. Servicio rápido, a menor costo y a nivel nacional en Honduras.">
  <meta name="theme-color" content="#ffffff">
  <link rel="icon" type="image/png" href="../assets/img/favicon.png">
  <link rel="preload" href="fonts/jp-wide.woff2" as="font" type="font/woff2" crossorigin>
  <script>document.documentElement.classList.add('js');try{document.documentElement.dataset.theme=localStorage.getItem('jp3d-theme')||'light'}catch(e){}</script>
  <link rel="stylesheet" href="style.css">
</head>
'''


def arrow(d):
    path = "M20 12H5M11 5l-7 7 7 7" if d < 0 else "M4 12h15M13 5l7 7-7 7"
    return f'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="square" aria-hidden="true"><path d="{path}"/></svg>'


def arrows(name, a, b):
    return f'<div class="arrows"><button type="button" data-{name}="-1" aria-label="{a}">{arrow(-1)}</button><button type="button" data-{name}="1" aria-label="{b}">{arrow(1)}</button></div>'


def nav(p):
    return f'''<a class="skip" href="#contenido">Saltar al contenido</a>
<canvas id="gl" aria-hidden="true"></canvas>
<header class="nav" id="nav">
  <a class="nav__logo" href="{p}#inicio" aria-label="Just Print, inicio"><img src="../assets/img/logo.png" alt="Just Print" width="901" height="573"></a>
  <nav id="navLinks" class="nav__links" aria-label="Principal">
    <a href="{p}#servicios">Servicios</a>
    <a href="{p}#proceso">Proceso</a>
    <a href="{p}#nosotros">Nosotros</a>
    <a href="{p}#catalogo">Catálogo</a>
    <a href="{p}#preguntas">Preguntas</a>
    <a href="{p}#contacto">Contacto</a>
  </nav>
  <button class="nav__lamp" id="lamp" type="button" aria-label="Cambiar a modo oscuro" title="Modo claro / oscuro"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6M10 21h4M8.500 14.500a6 6 0 1 1 7 0c-.6.5-.8 1-.9 1.500h-5.200c-.1-.5-.3-1-.9-1.500z"/></svg></button>
  <a class="btn nav__cta" href="{p}#contacto">Pedir cotización</a>
  <button class="nav__burger" id="burger" type="button" aria-label="Abrir menú" aria-expanded="false" aria-controls="navLinks"><i></i><i></i></button>
</header>
'''


def footer(p):
    return f'''<footer class="foot" style="--c:#062f5e">
  <div class="foot__stage stage" data-scene="sign" role="img" aria-label="Just Print"></div>
  <div class="wrap foot__in up">
    <div>
      <p class="foot__tag">Expertos en lo que hacemos</p>
      <p>Diseño, impresión e instalación a nivel nacional en Honduras.</p>
      <div class="social" data-social></div>
    </div>
    <div class="foot__svc"><h2>Servicios</h2><div data-foot-services></div></div>
    <div>
      <h2>Empresa</h2>
      <a href="{p}#nosotros">Nosotros</a>
      <a href="{p}#proceso">Cómo trabajamos</a>
      <a href="{p}#catalogo">Catálogo</a>
      <a href="{p}#preguntas">Preguntas frecuentes</a>
      <a href="{p}#contacto">Contacto</a>
    </div>
  </div>
  <div class="wrap foot__legal up"><span>© <span data-year>2026</span> Just Print. Todos los derechos reservados.</span><span>Desarrollado por <strong>Ari Ramos</strong></span></div>
</footer>
'''


SCRIPTS = '''<script src="../assets/js/config.js"></script>
<script src="../assets/js/data.js"></script>
<script type="module" src="app.js"></script>
</body>
</html>
'''

HOME = f'''
<main id="contenido">
<section class="hero" id="inicio" style="--c:#35a2db">
  <div class="hero__stage stage" data-scene="hero"></div>
  <div class="hero__copy" id="heroCopy">
    <h1>Expertos en lo que hacemos.</h1>
    <p>Diseño, impresión e instalación para que tu marca se vea increíble, a menor costo y en todo Honduras.</p>
    <div class="row">
      <a class="btn" href="#contacto">Pedir cotización</a>
      <a class="btn btn--line" href="#servicios">Ver servicios</a>
      <a class="link hero__cat" href="#catalogo">Pide el catálogo 2026</a>
    </div>
  </div>
  <button class="hero__again" id="reprint" type="button" aria-label="Imprimir otro diseño" title="Imprimir otro diseño"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.300 6.300M20 4v7h-7"/></svg></button>
</section>

<section class="say" style="--c:#ffffff">
  <div class="say__ribbon stage" data-scene="ribbon" role="img" aria-label="Gran formato, lonas, viniles, canvas, offset, letras encajueladas, estructuras metálicas, mueblería, acrílicos, centro de copiado, display publicitario, promocionales"></div>
  <p class="say__text wrap up" id="say">En un mundo globalizado, la imagen de tu empresa debe proyectar tus valores con la más alta calidad. En Just Print te ayudamos a mantener, adaptar y evolucionar tu marca.</p>
  <div class="film stage" data-scene="film" role="group" aria-label="Recorrido por una ciudad que muestra los servicios de Just Print">
    <a class="film__cap" id="filmCap" href="#servicios"></a>
    <div class="film__bar"><button id="filmPause" type="button" aria-label="Pausar"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path class="i-pause" d="M6 4h4v16H6zM14 4h4v16h-4z"/><path class="i-play" d="M7 4l13 8-13 8z"/></svg></button><div class="film__ticks" id="filmTicks"></div></div>
  </div>
</section>

<section class="svc" id="servicios" style="--c:#e3262e">
  <div class="wrap svc__head up">
    <h2>Todo lo que tu marca necesita, en un solo lugar.</h2>
    <p>Gira el carrusel y toca el servicio del frente para ver materiales, medidas y aplicaciones.</p>
  </div>
  <div class="svc__stage stage stage--drag" data-scene="ring" tabindex="0" role="group" aria-label="Carrusel de servicios. Usa las flechas para girar y Enter para abrir."></div>
  <div class="wrap svc__now up">
    <div aria-live="polite"><h3 id="svcName"></h3><p id="svcSub"></p></div>
    <button class="btn" id="svcOpen" type="button">Ver servicio</button>
    {arrows('ring', 'Servicio anterior', 'Servicio siguiente')}
  </div>
  <ul class="wrap svc__list up" id="svcList" aria-label="Lista de servicios"></ul>
</section>

<section class="proc" id="proceso" style="--c:#062f5e">
  <div class="wrap proc__in">
    <div class="proc__text up">
      <p class="kicker">Cómo trabajamos</p>
      <h2>De la idea a la pared.</h2>
      <ol id="steps">
        <li class="is-on"><button type="button" aria-expanded="true"><b>1</b>Diseño</button><div><p>Nuestro departamento de diseño, con años de experiencia, trabaja con creatividad, dinamismo y profesionalismo para llevar tu marca al siguiente nivel.</p></div></li>
        <li><button type="button" aria-expanded="false"><b>2</b>Impresión</button><div><p>Equipos de alta calidad para pequeño y gran formato, offset y centro de copiado láser. Un servicio sin limitaciones.</p></div></li>
        <li><button type="button" aria-expanded="false"><b>3</b>Instalación</button><div><p>El mejor equipo en producción y acabados, con amplia experiencia y servicio a nivel nacional.</p></div></li>
      </ol>
      {arrows('step', 'Paso anterior', 'Paso siguiente')}
    </div>
    <div class="proc__stage stage" data-scene="process" role="img" aria-label="Un rótulo de Just Print pasa de boceto a impresión y luego a letras con luz instaladas"></div>
  </div>
</section>

<section class="why" id="porque" style="--c:#ffe100">
  <div class="wrap">
    <h2 class="up">Lo mejor de cada etapa, en un solo lugar.</h2>
    <div class="why__map">
      <div class="why__hn stage" data-scene="honduras" role="img" aria-label="Mapa de Honduras en relieve con líneas que salen de San Pedro Sula hacia todo el país"></div>
      <div class="up why__big"><h3>Todo Honduras.</h3><p><strong>A nivel nacional.</strong> Producción e instalación en todo el país, con el mismo cuidado en cada pieza.</p></div>
    </div>
    <div class="why__twelve">
      <div class="why__num stage" data-scene="twelve" aria-hidden="true"></div>
      <div class="up why__big"><h3><span class="sr" data-count>12</span> líneas de productos y servicios.</h3><p><strong>Un solo lugar.</strong> Diseño, impresión, rotulación, mobiliario y promocionales bajo un mismo techo.</p></div>
    </div>
    <div class="why__rest up">
      <div><div class="why__mini stage" data-scene="loupe" aria-hidden="true"></div><h3>Impresión sin limitaciones.</h3><p><strong>Alta calidad.</strong> Equipos de alta calidad para pequeño y gran formato, offset y copiado láser.</p></div>
      <div><div class="why__mini stage" data-scene="watch" aria-hidden="true"></div><h3>El mejor servicio, a menor costo.</h3><p><strong>Rápido y accesible.</strong> Comprometidos con cada cliente, con atención adaptada a lo que necesitas.</p></div>
      <div><div class="why__mini stage" data-scene="swatches" aria-hidden="true"></div><h3>Tu marca, en manos creativas.</h3><p><strong>Diseño gráfico.</strong> Nuestro departamento de diseño te ayuda a mantener, adaptar y evolucionar tu imagen.</p><a class="link" href="#contacto">Pedir cotización</a></div>
    </div>
  </div>
</section>

<section class="size" id="taller" style="--c:#ffffff">
  <div class="wrap size__in">
    <div class="up size__text">
      <h2>Tú pones la medida. Nosotros la imprimimos.</h2>
      <p>Lonas, viniles y rótulos al tamaño exacto de tu espacio.</p>
      <a class="btn" href="#contacto">Pedir cotización</a>
    </div>
    <div class="size__stage stage" data-scene="measure" tabindex="0" role="group" aria-label="Lona de ejemplo: arrastra una esquina o usa las flechas del teclado para cambiar la medida">
      <output id="sizeW"></output><output id="sizeH"></output>
    </div>
  </div>
</section>

<section class="work" id="trabajo" style="--c:#c4066c">
  <div class="wrap work__head up">
    <h2>Míralo en detalle.</h2>
    <p>Lonas, letras con luz, canvas, acrílicos y mucho más. Arrastra la foto o usa las flechas.</p>
  </div>
  <div class="work__stage stage stage--drag" data-scene="gallery" tabindex="0" role="group" aria-label="Galería de trabajos. Usa las flechas para avanzar."></div>
  <div class="wrap work__now up">
    <div aria-live="polite"><h3 id="workTitle"></h3><p id="workTag"></p></div>
    <a class="btn" id="workLink" href="#servicios">Ver servicio</a>
    {arrows('work', 'Trabajo anterior', 'Trabajo siguiente')}
  </div>
</section>

<section class="about" id="nosotros" style="--c:#cfeafa">
  <div class="wrap about__in">
    <div class="about__stage stage" data-scene="frames" role="img" aria-label="Trabajos de lona, letras encajueladas, canvas, acrílicos y mueblería montados en acrílico"></div>
    <div class="up">
      <p class="kicker">¿Quiénes somos?</p>
      <h2>Tu mejor opción en impresión digital.</h2>
      <p>Atendemos las exigencias del mercado en Honduras, comprometidos con nuestros clientes para brindarles el mejor servicio, a menor costo y con atención adaptada a sus necesidades.</p>
      <blockquote><p>“Agradecemos la confianza depositada en nosotros para poder brindarles lo mejor en impresión digital, impresión offset, láser, etc.”</p><footer>Gerente y colaboradores de Just Print</footer></blockquote>
    </div>
  </div>
</section>

<section class="cat" id="catalogo" style="--c:#96be2a">
  <div class="wrap cat__in">
    <div class="up">
      <h2>Todo nuestro trabajo, en tus manos.</h2>
      <p>Contáctanos y te compartimos el catálogo completo de productos y servicios.</p>
      <div class="row"><a class="btn" id="catMail" href="mailto:jfigueroa@justprinthn.com?subject=Solicitud%20del%20cat%C3%A1logo%202026">Pedir el catálogo por correo</a></div>
      <p>O llámanos al <a class="link" href="tel:+50433924640">+504 3392-4640</a></p>
      <ul class="cat__idx" id="catIdx"></ul>
    </div>
    <div class="cat__book">
      <div class="cat__stage stage stage--drag" data-scene="book" role="img" aria-label="Catálogo de productos y servicios de Just Print"></div>
      <div class="up">{arrows('book', 'Página anterior', 'Página siguiente')}</div>
    </div>
  </div>
</section>

<section class="faq" id="preguntas" style="--c:#ffffff">
  <div class="wrap faq__in">
    <div><div class="up"><h2>Resolvemos tus dudas.</h2><p>¿No encuentras lo que buscas? Escríbenos y te ayudamos.</p><a class="btn" href="#contacto">Pedir cotización</a></div><div class="faq__ink stage" data-scene="ink" aria-hidden="true"></div></div>
    <div class="up" id="faqList"></div>
  </div>
</section>

<section class="talk" id="contacto" style="--c:#35a2db">
  <div class="wrap">
    <div class="talk__top"><div class="up">
    <p class="kicker">Contacto</p>
    <h2>Hablemos de tu proyecto.</h2>
    <p class="talk__lead">Cuéntanos qué necesitas por llamada o correo y te respondemos con una cotización.</p>
    <a class="talk__tel" data-tel href="tel:+50433924640">+504 3392-4640</a>
    <a class="talk__mail" data-mail href="mailto:jfigueroa@justprinthn.com">jfigueroa@justprinthn.com</a>
    <div class="talk__acts">
      <h3>Escríbenos directamente</h3>
      <div class="row">
        <a class="btn" data-tel-btn href="tel:+50433924640">Llamar</a>
        <a class="btn btn--line" data-mail-btn href="mailto:jfigueroa@justprinthn.com">Escribir correo</a>
        <button class="link" type="button" data-copy="tel">Copiar teléfono</button>
        <button class="link" type="button" data-copy="mail">Copiar correo</button>
      </div>
    </div>
    </div><div class="talk__card stage" data-scene="card" aria-hidden="true"></div></div>
    <div class="talk__place up">
      <div class="talk__info">
        <h3>Nuestra ubicación</h3><p data-address></p>
        <a class="btn" data-maps target="_blank" rel="noopener" href="#">Cómo llegar</a>
        <h3>Horario</h3><p data-hours></p>
      </div>
      <iframe data-map title="Ubicación de Just Print en Google Maps" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
    </div>
  </div>
</section>
</main>

<dialog class="sheet" id="sheet" aria-labelledby="sheetTitle">
  <button class="sheet__x" type="button" data-close aria-label="Cerrar"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.6" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button>
  <div class="sheet__body" id="sheetBody"></div>
</dialog>
'''
TOAST = '<div class="toast" id="toast" role="status" aria-live="polite"></div>\n'

(HERE / "index.html").write_text(
    HEAD % "Just Print | Expertos en impresión digital en Honduras" + '<body data-page="home">\n' + nav("") + HOME + TOAST + footer("") + SCRIPTS, encoding="utf-8")
(HERE / "servicio.html").write_text(
    HEAD % "Servicio | Just Print" + '<body data-page="servicio">\n' + nav("index.html") + '<main id="contenido"></main>\n' + TOAST + footer("index.html") + SCRIPTS, encoding="utf-8")
