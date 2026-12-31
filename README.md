# Just Print: página web

Sitio público de Just Print, empresa de impresión digital en Honduras: **[justprinthn.com](https://justprinthn.com)**

[![Inicio de la página: una impresora 3D imprime el titular "Expertos en lo que hacemos."](docs/home.webp)](https://justprinthn.com)

Es un sitio estático (HTML, CSS y JavaScript) con escenas en 3D hechas con [three.js](https://threejs.org). No usa servidor ni base de datos.

## Qué tiene la página

- **Inicio:** una impresora de gran formato imprime el titular, con un diseño distinto en cada visita.
- **Recorrido por la ciudad:** una toma continua que muestra las 12 categorías en uso.
- **Servicios:** carrusel 3D con ventana de detalle. Cada servicio tiene además su propia página en `servicios/`, pensada para Google.
- **Proceso:** de boceto a impresión y a rótulo instalado, en ciclo continuo.
- **A la medida:** una lona que se estira para ver el tamaño en metros.
- **Galería, nosotros, catálogo, preguntas frecuentes y contacto** (con mapa).
- **Modo claro y oscuro**, con el botón de la lámpara en el menú.

No hay formulario ni descarga del catálogo, a propósito: todo invita a escribir por WhatsApp o correo, o a llamar. Los botones de cotizar abren el mensaje ya empezado (texto en `ask()`, `src/main.js`).

## Ver la página en tu PC

Doble clic en **`preview.bat`**. Abre `http://localhost:8080` con lo que haya en la carpeta en ese momento, aunque no esté subido a GitHub. Necesita [Python](https://www.python.org).

## Cómo actualizar

1. Edita los archivos (ver la tabla de abajo).
2. Doble clic en **`build.bat`**: compila el 3D y regenera las páginas de servicio, el menú, el pie y el sitemap. Sin [Node.js](https://nodejs.org) usa el 3D que ya está compilado.
3. Revisa el resultado con `preview.bat`.
4. Cuando quieras publicar, haz commit y `git push` a `main`.

> [!IMPORTANT]
> Todo lo que se sube a `main` sale en la página real en más o menos un minuto.

## Dónde editar

| Archivo | Qué contiene |
|---|---|
| `assets/js/config.js` | Teléfono, correo, horario, dirección, mapa, redes sociales, preguntas frecuentes, galería, clientes y testimonios. No necesita `build.bat`. |
| `data/services.json` | Los 12 servicios: textos, listas y colores. En la página de cada uno salen además `uses` (Ideal para), `tips` (Bueno saber) y `quote` (datos para cotizar). |
| `index.html` | Textos fijos de la página principal. |
| `build.py` | Encabezado, menú, pie y plantilla de las páginas de servicio y guía de archivos (`GUIDE_STEPS`, `GUIDE_SIZES`). También el dominio (`DOMAIN`). |
| `assets/css/style.css` | Estilos. |
| `assets/img/` | Fotos y logos. Al cambiar una foto `c-` o `m-` o el logo, corre `python tools/make_small.py` (necesita Pillow) para rehacer sus versiones ligeras, y después `build.py`. |
| `src/` | El 3D. |

**No edites a mano** lo que generan los programas, porque se pierde en la siguiente compilación:

- `servicios/`, `guia-de-archivos.html`, `404.html`, `sitemap.xml`, `robots.txt` y `assets/js/data.js` (los escribe `build.py`)
- En `index.html`, lo que está entre las marcas `<!--build:...-->` (también `build.py`)
- `assets/js/app.js` (sale de `src/`)

### Cambios comunes

- **Teléfono o correo:** cámbialos en `config.js` y también en `index.html`, donde están escritos como respaldo.
- **WhatsApp:** el número está en `whatsapp` de `config.js`. Vacío oculta los botones.
- **Horario:** cámbialo en `config.js` y en `HOURS` de `build.py` (el que lee Google). `hours` lleva una fila por elemento, por ejemplo una para lunes a viernes y otra para sábado.
- **Foto en la galería:** súbela a `assets/img/` en proporción 2:1 (como 800×405) y agrega una línea en `GALLERY`.
- **Clientes y testimonios:** `CLIENTS` y `TESTIMONIALS` están vacíos, por eso esas secciones no aparecen. Al agregar datos se muestran solas.
- **Redes sociales:** en `SOCIAL`. Un enlace vacío no aparece en el pie.
- **Servicios:** cambiar textos y colores es seguro. No cambies ni borres un `id` sin buscarlo antes en `src/` y en `config.js`: el recorrido, el catálogo y la galería lo usan, y la página principal puede dejar de funcionar.

## El 3D

Un solo lienzo fijo dibuja las escenas, y cada una se coloca sobre su `<div data-scene="...">`. El color de fondo de cada sección es CSS y las sombras caen encima.

| Archivo | Qué hace |
|---|---|
| `src/main.js` | Motor, textos y botones. |
| `src/scenes.js` | La mayoría de las escenas: inicio, servicios, mapa de Honduras, galería, catálogo, contacto y pie. |
| `src/stages.js` | Proceso, lona a la medida y tinta líquida. |
| `src/film.js` | Recorrido por la ciudad, con su propia cámara: guion en `SCRIPT`, categorías en `CUES`, ritmo en `SPEED`. |
| `src/city.js` | La ciudad, distinta en cada visita. |
| `src/post.js` | Acabado del recorrido: reflejos del piso, rayos de luz, resplandor y gradación de color. Suelta efectos solo si el equipo no alcanza. |
| `src/products.js` | Los 12 productos modelados. |
| `src/kit.js` | Materiales y piezas básicas. |
| `src/proc.js` | Arte impreso, texturas y sombras suaves, todo calculado. |
| `src/shapes.js` | Logo, letras y mapa como trazos. Lo genera `tools/make_assets.py`. |

Para trabajar en el 3D:

```bash
npm install      # solo la primera vez
npm run watch    # recompila al guardar
npm run build    # versión final, antes de publicar
```

GitHub **no** compila el 3D: después de cambiar `src/` hay que correr `npm run build` (o `build.bat`) e incluir `assets/js/app.js` en el commit.

Sin WebGL la página se lee igual, sin las escenas. Si la persona tiene activado "reducir movimiento", casi no hay animación.

## Publicación

- [GitHub Pages](https://pages.github.com) publica el sitio con el flujo [`deploy.yml`](.github/workflows/deploy.yml) en cada push a `main`.
- Solo se publican `index.html`, `guia-de-archivos.html`, `404.html`, `assets/`, `servicios/`, `sitemap.xml` y `robots.txt`. El resto se queda en el repositorio.
- GitHub emite y renueva el HTTPS automáticamente.

## Créditos

Desarrollado por **Ari Ramos**.

three.js y Lenis (licencia MIT) · fuentes Anybody y Hanken Grotesk (OFL) · mapa de Natural Earth (dominio público).
