# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Public website of Just Print, a print shop in Honduras: https://justprinthn.com. It is a static site with a three.js layer, no backend. Site copy, code comments and the README are in Spanish. File names are in English, except `servicios/`, whose names are public URLs.

## Publishing

A push to `main` deploys to the live site within about a minute, with no review. Commit locally if useful, but **push only when the user explicitly asks** ("push a main", "sube a main"); permission does not carry over to later changes.

## Commands

```bash
npm install                 # first time only
npm run build               # bundle src/main.js -> assets/js/app.js (minified)
npm run watch               # same, unminified, rebuilds on save; run `npm run build` before committing
python -X utf8 build.py     # regenerate service pages, data.js, sitemap, shared markup
python -m http.server 8080  # preview at http://localhost:8080
```

`build.bat` runs both build steps; `preview.bat` serves the folder. There are no tests or linter, so verify changes in a browser.

`python tools/make_assets.py <Anybody.ttf> <HankenGrotesk.ttf> <countries.geojson>` regenerates `src/shapes.js` and the fonts. Its inputs are not in the repo and it is rarely needed.

## Build pipeline

Build output is committed. The deploy workflow runs `build.py` but **not** `npm run build`, so after editing `src/` you must rebuild and commit `assets/js/app.js`, or the live site keeps the old 3D.

Do not hand-edit what `build.py` writes:

- `servicios/*.html` (deleted and rewritten on every run), `guia-de-archivos.html`, `404.html`, `sitemap.xml`, `robots.txt`, `assets/js/data.js`
- in `index.html`, everything between `<!--build:NAME-->` and `<!--/build:NAME-->` (head, nav, services, footer)

So header, menu, footer, `<head>` and service page markup are edited in `build.py`; the rest of the home page is edited in `index.html`. Every run stamps a new `?v=` cache version and sitemap date, so diffs in generated files are expected.

Only `index.html`, `guia-de-archivos.html`, `404.html`, `assets/`, `servicios/`, `sitemap.xml` and `robots.txt` are published (see `.github/workflows/deploy.yml`). A new public file outside `assets/` must be added there.

## Content

- `assets/js/config.js`: phone, email, hours, address, social links, FAQs, gallery, clients, testimonials (the last two sections appear only when non-empty). It applies at runtime without a build. `index.html` also has phone and email as static fallback text, so change both. `build.py` also reads phone, email, address, map and social links from it for the Google business data (JSON-LD); opening hours are repeated there in `HOURS`.
- `data/services.json`: the 12 services. Run `build.py` after editing.

`build.py` turns the JSON into the `SERVICES` global in `data.js`. `config.js` and `data.js` are classic scripts whose globals the bundled module reads.

Service ids are also hardcoded elsewhere: `CUES` and the shop layout in `src/film.js`, the models in `src/products.js`, the catalog index in `src/main.js`, and `service` in `GALLERY`. Renaming or removing an id used by `CUES` or the catalog index throws at load and stops the home page script. A new service also needs `assets/img/c-<img>.webp` and `m-<img>.webp` (then run `python tools/make_small.py`, which needs Pillow, for the light `-sm` versions that `build.py` offers to phones), and a model (otherwise it shows the `lona` one). Service names are repeated in the ribbon words (`src/main.js`), its `aria-label` (`index.html`) and the first FAQ answer.

## 3D architecture

The page is ordinary HTML over which a single fixed canvas (`#gl`) draws every scene with one renderer and one camera. Each scene is positioned each frame over the rectangle of its `<div data-scene="...">`. Section background colours are CSS (the inline `--c` variable, contrast-corrected by `paint()` in `main.js`); the canvas is transparent and adds only objects and their shadows on the "wall".

On touch screens the canvas is not fixed: the system scrolls the page on another thread, so a fixed canvas lags and every object bounces. `boot()` moves it into `.gl-layer`, inside the document, and `follow()` re-centres it each frame with spare height (`over`) above and below. Read positions in the render loop through `place()`, not `getBoundingClientRect()`. There, `c.vis` keeps its maximum so pieces do not resize while scrolling; use `c.now` for the live value.

The same bundle runs on every page: `data-page` on `<body>` selects home behaviour or the single-product viewer of a service page, and `data-base` on `<html>` (`''`, `'../'`, `'/'`) prefixes asset URLs.

`src/main.js` is the engine (render loop, scene scheduling, ink-spill colour transitions) and also wires all DOM behaviour: menu, theme, service dialog, FAQ, contact.

**Scene contract** (documented at the top of `src/scenes.js`): `factory(stage, data)` returns `{ group, size, layout(w,h)?, update(c), api? }`. With `size` set the group is scaled to fit; with `null` it builds in real units (100 px = 1). Register it with `mount()` in `main.js`; DOM controls reach it through `api`.

Scenes are built lazily, nearest to the viewport first, and shaders and textures are uploaded before a scene is shown so scrolling does not stall. Heavy factories are therefore generators that `yield` between steps, and `parts`/`need` defers pieces. Keep new heavy work sliced the same way.

`src/film.js` is the exception: a continuous camera shot through a procedural city, with its own scene and camera, drawn scissored into its section. `SCRIPT` is the camera path, `CUES` the second at which each category appears (the two must agree), `SPEED` the pace. It renders through `cinema()` in `src/post.js` (HDR target, planar floor mirror, volumetric rays, bloom, grading) with quality tiers that step down on slow devices; floors must go through `reflective()` and `reflects()`, and its shaders must output linear colour. Its one fixed sun uses three shadow maps (`shadowLayer()` / `layered()` in `src/proc.js`): city and shop are baked once by `bake()`, the third holds only what moves, so a new moving object must be added to layer 2. Test performance on an integrated GPU too (Chrome flag `--force_low_power_gpu`): it must hold 60 fps at tier 1. Do not change `side` or similar on shared materials from `kit.js` (clone them): it recompiles shaders mid-scroll.

## Behaviour to preserve

- Without WebGL (`.no-gl`) the page must still be readable, and `prefers-reduced-motion` must keep animation to almost nothing.
- Put `:hover` styles inside `@media (hover: hover)`.
- There is deliberately no contact form and no catalog download: visitors use WhatsApp, call or email. Quote buttons (`data-wa`, `data-mailq`) open a prefilled message built by `ask()` in `src/main.js`; an empty `whatsapp` in `config.js` hides the WhatsApp ones.

## Debugging

`window.__jp` exposes `apis`, `stages`, `lenis` and `renderer`; `__jp.apis.film.def.api.at(seconds)` jumps to a moment of the shot. The render loop uses `requestAnimationFrame`, so scenes do not advance while the tab is hidden.
