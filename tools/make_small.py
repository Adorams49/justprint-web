"""
Versiones ligeras de las imágenes, para que el celular no baje fotos más grandes de lo que muestra:
  · assets/img/c-<foto>-sm.webp (480 px de ancho) y m-<foto>-sm.webp (660 px)
  · assets/img/logo-nav.webp y logo-white-nav.webp  (150 px de alto: 50 px del menú en pantallas 3x)

Uso:  python tools/make_small.py   (necesita Pillow; correr al agregar o cambiar una foto c- o m-, y después build.py)
"""
from pathlib import Path
from PIL import Image

IMG = Path(__file__).parent.parent / "assets" / "img"


def small(src, out, size, **opt):
    with Image.open(src) as im:
        im.resize(size(im), Image.LANCZOS).save(out, "WEBP", method=6, **opt)
    print(f"  {out.name}: {src.stat().st_size // 1024} KB -> {out.stat().st_size // 1024} KB")


WIDTH = {"c": 480, "m": 660}      # si cambian, cámbialos también en srcset() de build.py
for f in sorted([*IMG.glob("c-*.webp"), *IMG.glob("m-*.webp")]):
    if not f.stem.endswith("-sm"):
        w = WIDTH[f.stem[0]]
        small(f, f.with_name(f.stem + "-sm.webp"), lambda im: (w, round(im.height * w / im.width)), quality=78)
for src, out in (("logo.png", "logo-nav.webp"), ("logo-white-mark.png", "logo-white-nav.webp")):
    small(IMG / src, IMG / out, lambda im: (round(im.width * 150 / im.height), 150), quality=90)
