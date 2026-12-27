# Versión 3D (propuesta)

Rediseño con [three.js](https://threejs.org) r187. Vive aparte: no cambia nada de la página actual y
`deploy.yml` no publica esta carpeta. Lee los textos y fotos de `../assets` (config.js, data.js, img).

- Ver: `preview.bat` en la raíz y abrir http://localhost:8080/version-3d/
- Compilar tras editar `src/`: `npm install` (una vez) y `npm run build` → `app.js`
- HTML: se genera con `python tools/make_html.py`
- `src/proc.js` generación procedural (arte, texturas, relieve, sombras) · `src/city.js` ciudad · `src/film.js` la toma (guion de cámara en SCRIPT) · `src/stages.js` proceso, medida y tinta · `src/kit.js` materiales y piezas · `src/products.js` los 12 productos · `src/scenes.js` escenas · `src/main.js` motor
- Licencias: three.js y Lenis (MIT), fuentes Anybody y Hanken Grotesk (OFL), mapa Natural Earth (dominio público)
