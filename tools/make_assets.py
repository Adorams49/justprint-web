"""Genera src/shapes.js (logo, mapa y letras como trazos para extruir) y assets/fonts/*.woff2.
Uso: python tools/make_assets.py <Anybody.ttf> <HankenGrotesk.ttf> <ne_10m_admin_0_countries.geojson>"""
import sys, json
from pathlib import Path
import numpy as np, cv2
from PIL import Image
from fontTools.ttLib import TTFont
from fontTools import subset
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.recordingPen import DecomposingRecordingPen

HERE = Path(__file__).resolve().parent.parent
any_ttf, hanken_ttf, ne = sys.argv[1:4]
LATIN = list(range(0x20, 0x7F)) + list(range(0xA0, 0x180)) + [0x2013, 0x2014, 0x2018, 0x2019, 0x201C, 0x201D, 0x2026, 0x00D7, 0x2192]

def web(src, out, limits=None):
    f = TTFont(src)
    if limits: f = instantiateVariableFont(f, limits)
    for g in f.getGlyphOrder():                # glifos sin variación (p. ej. espacio duro)
        if "gvar" in f and g not in f["gvar"].variations: f["gvar"].variations[g] = []
    o = subset.Options(); o.flavor = "woff2"; o.layout_features = ["*"]
    s = subset.Subsetter(o); s.populate(unicodes=LATIN); s.subset(f)
    f.flavor = "woff2"; f.save(HERE / "assets/fonts" / out)
web(any_ttf, "jp-wide.woff2", {"wght": 900, "wdth": 128})     # títulos
web(any_ttf, "jp-display.woff2", {"wght": 750, "wdth": 104})  # subtítulos
web(hanken_ttf, "hanken.woff2", {"wght": (400, 800)})

# --- letras en formato typeface.json (FontLoader) ---
f = instantiateVariableFont(TTFont(any_ttf), {"wght": 850, "wdth": 120})
gs, cmap, upm = f.getGlyphSet(), f.getBestCmap(), f["head"].unitsPerEm
glyphs = {}
for ch in "0123456789JUSTPRINabcABC ":
    g = gs[cmap[ord(ch)]]; p = DecomposingRecordingPen(gs); g.draw(p); o = []
    r = lambda v: str(round(v * 1000 / upm))
    for op, a in p.value:
        if op == "moveTo": o += ["m", r(a[0][0]), r(a[0][1])]
        elif op == "lineTo": o += ["l", r(a[0][0]), r(a[0][1])]
        elif op == "curveTo": o += ["b", r(a[2][0]), r(a[2][1]), r(a[0][0]), r(a[0][1]), r(a[1][0]), r(a[1][1])]
        elif op == "qCurveTo":
            pts = list(a)
            for i in range(len(pts) - 1):
                c = pts[i]; e = pts[i + 1] if i == len(pts) - 2 else ((c[0] + pts[i + 1][0]) / 2, (c[1] + pts[i + 1][1]) / 2)
                o += ["q", r(e[0]), r(e[1]), r(c[0]), r(c[1])]
    glyphs[ch] = {"ha": round(g.width * 1000 / upm), "x_min": 0, "x_max": 0, "o": " ".join(o)}
font = {"glyphs": glyphs, "familyName": "Anybody", "ascender": 900, "descender": -200, "underlinePosition": -100, "underlineThickness": 50,
        "boundingBox": {"yMin": -200, "xMin": 0, "yMax": 900, "xMax": 1000}, "resolution": 1000, "original_font_information": {}}

# --- logo: contornos por color (el original es un PNG) ---
im = np.array(Image.open(HERE / "assets/img/logo-white-mark.png").convert("RGBA")).astype(float)
H, W = im.shape[:2]; K = 4
big = cv2.resize(im, (W * K, H * K), interpolation=cv2.INTER_CUBIC)
rgb, al = big[..., :3], big[..., 3] > 128
cols = {"white": (255, 255, 255), "magenta": (222, 8, 124), "yellow": (255, 232, 0), "green": (150, 190, 42), "cyan": (54, 168, 222)}
names = list(cols); d = np.stack([((rgb - np.array(c)) ** 2).sum(-1) for c in cols.values()])
lab = d.argmin(0); logo = []
for i, n in enumerate(names):
    m = ((lab == i) & al).astype("uint8") * 255
    m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((9, 9), np.uint8)); m = cv2.GaussianBlur(m, (9, 9), 0); m = (m > 127).astype("uint8") * 255
    cs, h = cv2.findContours(m, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)
    if h is None: continue
    def pts(c):
        c = cv2.approxPolyDP(c, 3.6, True)[:, 0] / K
        return [round(float(v), 1) for p in c for v in (p[0] - W / 2, H / 2 - p[1])]
    for j, c in enumerate(cs):
        if h[0][j][3] != -1 or cv2.contourArea(c) < 60 * K * K: continue
        holes = [pts(cs[k]) for k in range(len(cs)) if h[0][k][3] == j and cv2.contourArea(cs[k]) > 12 * K * K]
        logo.append({"c": n, "p": pts(c), "h": holes})
print([(l["c"], len(l["p"]) // 2, len(l["h"])) for l in logo])

# --- Honduras (Natural Earth, dominio público) ---
geo = next(x for x in json.load(open(ne, encoding="utf8"))["features"] if x["properties"]["ADMIN"] == "Honduras")["geometry"]["coordinates"]
land = []
for poly in sorted(geo, key=lambda p: -len(p[0]))[:4]:
    a = (np.array(poly[0]) * 10000).astype(np.int32).reshape(-1, 1, 2)
    land.append([round(float(v), 3) for p in cv2.approxPolyDP(a, 130, True)[:, 0] / 10000 for v in p])
print([len(l) // 2 for l in land])
(HERE / "src/shapes.js").write_text("/* GENERADO por tools/make_assets.py */\nexport const FONT = " + json.dumps(font) + ";\nexport const LOGO = " + json.dumps(logo) + ";\nexport const HONDURAS = " + json.dumps(land) + ";\n", encoding="utf8")
