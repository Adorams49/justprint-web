# Just Print — página web

Sitio público de Just Print: **https://justprinthn.com**

## Dónde vive

- El código está en este repositorio público (`Adorams49/justprint-web`), separado del repo de la app de operaciones (`Just-Print`).
- Se publica solo con **GitHub Pages** cada vez que se sube un cambio a la rama `main` (flujo `.github/workflows/deploy.yml`, tarda ~1 minuto).
- El HTTPS (candado) lo emite y renueva GitHub automáticamente. No hay certificados que renovar a mano.
- GoDaddy solo es el registrador del dominio: el DNS de `justprinthn.com` apunta a GitHub Pages. El correo (Google Workspace) no depende de esto.
- Solo se publican `index.html`, `404.html`, `assets/`, `servicios/`, `sitemap.xml` y `robots.txt`. Los archivos de trabajo (`build.py`, `data/`, `src/`, `tools/`, `package.json`, los `.bat`, este README) nunca quedan visibles en la página.

## Ver la página en tu PC

Doble clic en **`preview.bat`** → abre `http://localhost:8080` con lo que haya en la carpeta en ese momento (aunque no esté subido a GitHub).

## Cómo actualizar

1. Se editan los archivos (ver abajo).
2. Doble clic en **`build.bat`**: compila el 3D (si Node.js está instalado) y regenera las páginas de servicio, el menú, el pie y el sitemap.
3. Se revisa con `preview.bat`.
4. Solo cuando se decide publicar: `git add -A`, `git commit` y `git push` a `main`.

## Dónde editar

| Archivo | Qué contiene |
|---|---|
| `assets/js/config.js` | Teléfono, correo, horario, dirección, coordenadas del mapa, redes sociales, preguntas frecuentes, galería, clientes y testimonios. |
| `data/services.json` | Los 12 servicios (textos, listas, colores). Después de editarlo, correr `build.bat`. |
| `assets/img/` | Fotos y logos. |
| `index.html` | Textos fijos de la página principal (lo que está entre marcas `<!--build:...-->` lo escribe `build.py`). |
| `assets/css/style.css` | Estilos. |
| `src/` | El 3D. Se compila a `assets/js/app.js`, que es lo que carga la página. |

En `config.js`:

- `GALLERY`: fotos de "Nuestro trabajo" (lonas colgadas de un cable). Para agregar una, súbela a `assets/img/` (proporción 2:1, como 800×405) y agrega una línea.
- `CLIENTS` / `TESTIMONIALS`: vacíos = esas secciones no aparecen.
- `SOCIAL`: enlaces de Facebook e Instagram (salen en el pie de página). Vacío = no aparece.
- `hours`: una fila por elemento (por ejemplo, una para lunes a viernes y otra para sábado).

## El 3D (three.js)

Un solo lienzo fijo dibuja todas las escenas; cada una se coloca sobre su `<div data-scene="...">`. El color de fondo de cada sección es CSS, y las sombras caen encima.

| Archivo | Qué hace |
|---|---|
| `src/main.js` | Motor, textos y botones. |
| `src/scenes.js`, `src/stages.js` | Las escenas (inicio, servicios, Honduras, catálogo / proceso, medida, tinta). |
| `src/film.js` | La toma por la ciudad: guion de cámara en `SCRIPT`, categorías en `CUES`, ritmo en `SPEED`. |
| `src/city.js`, `src/proc.js` | Ciudad y generación procedural (arte impreso, texturas, relieve, sombras suaves). |
| `src/kit.js`, `src/products.js` | Materiales y piezas / los 12 productos. |
| `src/shapes.js` | Logo y mapa como trazos (generado por `tools/make_assets.py`). |

Para recompilar: `npm install` la primera vez y luego `npm run build`. Sin WebGL la página se lee igual, sin las escenas; con "reducir movimiento" activado casi no hay animación. Licencias: three.js y Lenis (MIT), fuentes Anybody y Hanken Grotesk (OFL), mapa Natural Earth (dominio público).

## Notas

- No hay formulario ni descarga del catálogo: todo invita a llamar o escribir al correo.
- Los subdominios `cpanel/ftp/webdisk/whm.justprinthn.com` dejaron de funcionar (apuntaban al hosting viejo). El panel de GoDaddy se usa desde "Mis productos".
- El sitio viejo sigue de respaldo en el hosting de GoDaddy (`respaldo_sitio_anterior/`). Ahí también quedaron archivos sueltos de la renovación manual de HTTPS (ya no se usan) que se pueden borrar cuando se entre al panel.
- `build.py` tiene `DOMAIN = "https://justprinthn.com"` para el sitemap y Google.
