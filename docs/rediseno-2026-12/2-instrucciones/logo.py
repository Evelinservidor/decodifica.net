"""Dibuja logo.svg (la D es un botón: el hueco de la letra es lo que se pulsa) y favicon.svg. Solo hay que usarlo si cambia."""
from pathlib import Path

from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

AQUI = Path(__file__).resolve().parent
TINTA, COLOR = "var(--ink,#111)", "var(--roj,#de0a3c)"


def letra_d(x, y, k, canto=True):
    """La D: canto negro, letra gruesa y el hueco en color."""
    fuera = "M0 0H22C42 0 54 13 54 32S42 64 22 64H0Z"
    dentro = "M15 15H22C32 15 38 21 38 32S32 49 22 49H15Z"
    lado = "M0 0L9-6.4H31C51-6.4 63 6.6 63 25.6C63 38 58 48 49 53L40 58Z" if canto else ""
    return (f'<g transform="translate({x} {y})scale({k})">' + (f'<path d="{lado}" fill="{TINTA}"/>' if canto else "")
            + f'<path d="{fuera}" fill="{TINTA}"/><path d="{dentro}" fill="{COLOR}"/></g>')


def main():
    f = instantiateVariableFont(TTFont(AQUI / "fuentes" / "atkinson-next.woff2"), {"wght": 800})
    glifos, mapa, k = f.getGlyphSet(), f.getBestCmap(), .0905
    x, trazos = 66, ""
    for c in "ecodifica":
        pen = SVGPathPen(glifos, lambda v: f"{v:.1f}".rstrip("0").rstrip("."))
        glifos[mapa[ord(c)]].draw(TransformPen(pen, (k, 0, 0, -k, x, 72)))
        trazos += pen.getCommands()
        x += glifos[mapa[ord(c)]].width * k - .4
    (AQUI / "logo.svg").write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {x + 2:.0f} 76" role="img" aria-label="Decodifica">'
                                   + letra_d(2, 8, 1, False) + f'<path d="{trazos}" fill="{TINTA}"/></svg>', encoding="utf-8")
    (AQUI / "favicon.svg").write_text('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><style>:root{--ink:#111;--roj:#de0a3c}@media(prefers-color-scheme:dark){:root{--ink:#f3f2ec;--roj:#ff3d5e}}</style>'
                                      + letra_d(5, 0, 1, False) + "</svg>", encoding="utf-8")


if __name__ == "__main__":
    main()
