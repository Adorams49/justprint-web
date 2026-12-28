#!/usr/bin/env python3
"""
Just Print — generador del sitio.

Lee data/services.json y genera:
  · assets/js/data.js          (datos para las escenas 3D)
  · servicios/<servicio>.html  (una página por servicio, para Google)
  · 404.html, sitemap.xml, robots.txt
  · en index.html: encabezado, menú, lista de servicios y pie (entre las marcas <!--build:...-->)

Uso:  python build.py      (o doble clic en build.bat, que además compila el 3D)
"""
import html
import json
import re
from datetime import date, datetime
from pathlib import Path

ROOT = Path(__file__).parent
DOMAIN = "https://justprinthn.com"   # <- cámbialo si el dominio final es otro
SITE = "Just Print"
BUILD = datetime.now().strftime("%Y%m%d%H%M")   # versión: obliga al navegador a bajar el CSS/JS nuevo

services = json.loads((ROOT / "data" / "services.json").read_text(encoding="utf-8"))
esc = lambda s: html.escape(str(s), quote=True)
ld_json = lambda d: '<script type="application/ld+json">' + json.dumps(d, ensure_ascii=False).replace("</", "<\\/") + "</script>"


# ---------------------------------------------------------------- fragmentos
def head_html(p, title, desc, path, img="assets/img/story-printer.webp", extra="", og_title=None, og_desc=None):
    canonical = f"{DOMAIN}/{path}"
    return f"""  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>{esc(title)}</title>
  <meta name="description" content="{esc(desc)}">
  <meta name="theme-color" content="#ffffff">
  <link rel="canonical" href="{canonical}">
  <meta property="og:site_name" content="{SITE}">
  <meta property="og:title" content="{esc(og_title or title)}">
  <meta property="og:description" content="{esc(og_desc or desc)}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="{canonical}">
  <meta property="og:image" content="{DOMAIN}/{img}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" type="image/png" href="{p}assets/img/favicon.png">
  <link rel="apple-touch-icon" href="{p}assets/img/favicon.png">
  <link rel="preload" href="{p}assets/fonts/jp-wide.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="{p}assets/fonts/jp-display.woff2" as="font" type="font/woff2" crossorigin>
  <script>document.documentElement.classList.add('js');try{{document.documentElement.dataset.theme=localStorage.getItem('jp-theme')||'light'}}catch(e){{}}</script>
  <link rel="stylesheet" href="{p}assets/css/style.css?v={BUILD}">
  {extra}"""


def nav_html(p):
    h = f"{p}index.html" if p else ""
    return f"""<a class="skip" href="#contenido">Saltar al contenido</a>
<canvas id="gl" aria-hidden="true"></canvas>
<header class="nav" id="nav">
  <a class="nav__logo" href="{h}#inicio" aria-label="Just Print, inicio"><img src="{p}assets/img/logo.png" alt="Just Print" width="901" height="573"></a>
  <nav id="navLinks" class="nav__links" aria-label="Principal">
    <a href="{h}#servicios">Servicios</a>
    <a href="{h}#proceso">Proceso</a>
    <a href="{h}#nosotros">Nosotros</a>
    <a href="{h}#catalogo">Catálogo</a>
    <a href="{h}#preguntas">Preguntas</a>
    <a href="{h}#contacto">Contacto</a>
  </nav>
  <button class="nav__lamp" id="lamp" type="button" aria-label="Cambiar a modo oscuro" title="Modo claro / oscuro"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6M10 21h4M8.500 14.500a6 6 0 1 1 7 0c-.6.5-.8 1-.9 1.500h-5.200c-.1-.5-.3-1-.9-1.500z"/></svg></button>
  <a class="btn nav__cta" href="{h}#contacto">Pedir cotización</a>
  <button class="nav__burger" id="burger" type="button" aria-label="Abrir menú" aria-expanded="false" aria-controls="navLinks"><i></i><i></i></button>
</header>"""


def footer_html(p):
    h = f"{p}index.html" if p else ""
    svc = "".join(f'<a href="{p}servicios/{s["id"]}.html">{esc(s["title"])}</a>' for s in services)
    return f"""<div class="toast" id="toast" role="status" aria-live="polite"></div>
<footer class="foot" style="--c:#062f5e">
  <div class="foot__stage stage" data-scene="sign" role="img" aria-label="Just Print"></div>
  <div class="wrap foot__in up">
    <div>
      <p class="foot__tag">Expertos en lo que hacemos</p>
      <p>Diseño, impresión e instalación a nivel nacional en Honduras.</p>
      <div class="social" data-social></div>
    </div>
    <div class="foot__svc"><h2>Servicios</h2><div>{svc}</div></div>
    <div>
      <h2>Empresa</h2>
      <a href="{h}#nosotros">Nosotros</a>
      <a href="{h}#proceso">Cómo trabajamos</a>
      <a href="{h}#catalogo">Catálogo</a>
      <a href="{h}#preguntas">Preguntas frecuentes</a>
      <a href="{h}#contacto">Contacto</a>
    </div>
  </div>
  <div class="wrap foot__legal up"><span>© <span data-year>{date.today().year}</span> Just Print. Todos los derechos reservados.</span><span>Desarrollado por <strong>Ari Ramos</strong></span></div>
</footer>
<script src="{p}assets/js/config.js?v={BUILD}"></script>
<script src="{p}assets/js/data.js?v={BUILD}"></script>
<script type="module" src="{p}assets/js/app.js?v={BUILD}"></script>"""


def page(p, attrs, head, main):
    return f"""<!DOCTYPE html>
<html lang="es" data-theme="light" data-base="{p}">
<head>
{head}
</head>
<body {attrs}>
{nav_html(p)}
<main id="contenido">
{main}
</main>
{footer_html(p)}
</body>
</html>
"""


# ---------------------------------------------------------------- páginas de servicio
def summary(s):
    txt = f'{s["sub"]} {s["text"][0]}'
    return txt if len(txt) <= 158 else txt[:155].rsplit(" ", 1)[0] + "…"


def service_page(i, s):
    p, n = "../", len(services)
    path, desc = f'servicios/{s["id"]}.html', summary(s)
    ld = ld_json({"@context": "https://schema.org", "@graph": [
        {"@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Inicio", "item": f"{DOMAIN}/"},
            {"@type": "ListItem", "position": 2, "name": "Servicios", "item": f"{DOMAIN}/#servicios"},
            {"@type": "ListItem", "position": 3, "name": s["title"], "item": f"{DOMAIN}/{path}"}]},
        {"@type": "Service", "name": s["title"], "description": desc, "areaServed": {"@type": "Country", "name": "Honduras"},
         "provider": {"@type": "Organization", "name": SITE, "url": f"{DOMAIN}/"}}]})
    paras = "".join(f"<p>{esc(t)}</p>" for t in s["text"])
    items = "".join(f"<li>{esc(t)}</li>" for t in s["list"])
    others = "\n".join(
        f'      <a href="{o["id"]}.html"><img src="../assets/img/c-{o["img"]}.webp" alt="" width="800" height="407" loading="lazy"><strong>{esc(o["title"])}</strong><span>{esc(o["sub"])}</span></a>'
        for o in (services[(i + k) % n] for k in (1, 2, 3)))
    prev, nxt = services[(i - 1) % n], services[(i + 1) % n]
    main = f"""  <section class="one" style="--c:{s['color']}"><div class="wrap one__in">
    <div class="up">
      <nav class="crumbs" aria-label="Ruta de navegación"><a href="../index.html">Inicio</a> / <a href="../index.html#servicios">Servicios</a> / <span aria-current="page">{esc(s['title'])}</span></nav>
      <p class="kicker">{esc(s['tag'])}</p>
      <h1>{esc(s['title'])}</h1>
      <p>{esc(s['sub'])}</p>
      <div class="row"><a class="btn" href="../index.html#contacto">Pedir cotización</a><a class="btn btn--line" href="../index.html#catalogo">Ver catálogo</a></div>
    </div>
    <div class="one__stage stage stage--drag" data-scene="single" role="img" aria-label="{esc(s['title'])} en 3D"></div>
  </div></section>

  <section class="det" id="descripcion" style="--c:#ffffff"><div class="wrap det__in up">
    <img src="../assets/img/m-{s['img']}.webp" alt="Ejemplos de {esc(s['title'].lower())}" width="800" height="1245" loading="lazy">
    <div>
      <p class="kicker">Sobre este servicio</p>
      <h2>{esc(s['title'])}</h2>
      {paras}
      <h3 id="incluye">Incluye</h3>
      <ul>{items}</ul>
      <a class="btn" href="../index.html#contacto">Pedir cotización</a>
    </div>
  </div></section>

  <section class="oth" id="otros" style="--c:#cfeafa"><div class="wrap up">
    <h2>Otros servicios</h2>
    <div class="oth__g">
{others}
    </div>
    <div class="pager"><a href="{prev['id']}.html"><small>Anterior</small>{esc(prev['title'])}</a><a href="{nxt['id']}.html"><small>Siguiente</small>{esc(nxt['title'])}</a></div>
  </div></section>

  <section class="ask" style="--c:#ffe100"><div class="wrap up">
    <h2>¿Listo para empezar tu proyecto?</h2>
    <p>Cuéntanos qué necesitas y te enviamos una cotización.</p>
    <a class="btn" href="../index.html#contacto">Pedir cotización</a>
  </div></section>"""
    return page(p, f'data-page="servicio" data-service="{s["id"]}"',
                head_html(p, f'{s["title"]} en Honduras | {SITE}', desc, path, img=f"assets/img/c-{s['img']}.webp", extra=ld), main)


def not_found_page():
    main = """  <section class="nf" style="--c:#ffe100"><div class="wrap up">
    <b aria-hidden="true">404</b>
    <h1>Esta página no existe.</h1>
    <p>Puede que el enlace haya cambiado. Volvamos a un lugar seguro.</p>
    <div class="row"><a class="btn" href="/index.html">Ir al inicio</a><a class="btn btn--line" href="/index.html#servicios">Ver servicios</a></div>
  </div></section>"""
    return page("/", 'data-page="404"', head_html("/", f"Página no encontrada | {SITE}", "La página que buscas no existe.", "404.html", extra='<meta name="robots" content="noindex">'), main)


# ---------------------------------------------------------------- escritura
def write(path, content):
    f = ROOT / path
    f.parent.mkdir(parents=True, exist_ok=True)
    f.write_text(content, encoding="utf-8", newline="\n")
    print("  ✔", path)


def inject(text, name, content):
    pat = re.compile(rf"(<!--build:{name}-->).*?(<!--/build:{name}-->)", re.S)
    if not pat.search(text):
        raise SystemExit(f"Falta la marca <!--build:{name}--> en index.html")
    return pat.sub(lambda m: f"{m.group(1)}\n{content}\n{m.group(2)}", text)


def main():
    print("Generando sitio…")
    write("assets/js/data.js", "/* GENERADO por build.py desde data/services.json — no editar a mano */\nconst SERVICES = "
          + json.dumps(services, ensure_ascii=False, indent=2) + ";\n")

    for old in (ROOT / "servicios").glob("*.html"):
        old.unlink()
    for i, s in enumerate(services):
        write(f"servicios/{s['id']}.html", service_page(i, s))
    write("404.html", not_found_page())

    org = ld_json({"@context": "https://schema.org", "@type": "Organization", "name": SITE, "url": f"{DOMAIN}/", "logo": f"{DOMAIN}/assets/img/logo.png",
                   "slogan": "Expertos en lo que hacemos", "description": "Diseño, impresión e instalación a nivel nacional en Honduras.",
                   "areaServed": {"@type": "Country", "name": "Honduras"}})
    idx = (ROOT / "index.html").read_text(encoding="utf-8")
    idx = inject(idx, "head", head_html(
        "", "Just Print | Expertos en impresión digital en Honduras",
        "Just Print: diseño gráfico, impresión de gran formato, offset, letras encajueladas, viniles, rotulación vehicular y más. Servicio rápido, a menor costo y a nivel nacional en Honduras.",
        "", extra=org, og_title="Just Print | Expertos en lo que hacemos", og_desc="Diseño, impresión e instalación con servicio a nivel nacional en Honduras."))
    idx = inject(idx, "nav", nav_html(""))
    idx = inject(idx, "services", "\n".join(
        f'    <li><a href="servicios/{s["id"]}.html" data-id="{s["id"]}"><strong>{esc(s["title"])}</strong><span>{esc(s["sub"])}</span></a></li>' for s in services))
    idx = inject(idx, "footer", footer_html(""))
    write("index.html", idx)

    today = date.today().isoformat()
    urls = [("", "1.0")] + [(f"servicios/{s['id']}.html", "0.8") for s in services]
    sm = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    sm += [f"  <url><loc>{DOMAIN}/{path}</loc><lastmod>{today}</lastmod><priority>{prio}</priority></url>" for path, prio in urls]
    write("sitemap.xml", "\n".join(sm + ["</urlset>"]) + "\n")
    write("robots.txt", f"User-agent: *\nAllow: /\n\nSitemap: {DOMAIN}/sitemap.xml\n")
    print(f"Listo: {len(services)} páginas de servicio.")


if __name__ == "__main__":
    main()
