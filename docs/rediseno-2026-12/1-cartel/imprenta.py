"""La imprenta: mide letras, ajusta cada línea al ancho del papel y la convierte en trazos.

La idea entera del diseño está aquí. Una línea de cartel tiene dos medidas fijas (el ancho del papel y el alto que le
toca) y una que se mueve: el ancho de la letra (eje «wdth» de Anybody, de 50 a 150). No se deforma nada: se busca el
punto del eje en el que la línea llega justa de lado a lado.

Lo usan portadas.py (los carteles, en SVG con las letras ya dibujadas) y montar.py (los rótulos de la web, que son texto
de verdad: aquí solo se calcula qué anchura y qué tamaño les toca).
Necesita: fonttools, brotli y uharfbuzz (pip install fonttools brotli uharfbuzz).
"""
import io
import itertools
import math
from functools import lru_cache
from pathlib import Path

import uharfbuzz as hb
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.recordingPen import RecordingPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

AQUI = Path(__file__).resolve().parent
ESTRECHA, ANCHA = 50, 150
ACENTOS = {"Á": "A", "É": "E", "Í": "I", "Ó": "O", "Ú": "U", "Ü": "U", "Ñ": "N"}


def peso(wdth: float) -> int:
    """Masa negra a tope; cuando la letra va muy estrecha se afloja un poco, para que no se cieguen los huecos."""
    return 900 if wdth >= 80 else round(760 + (wdth - 50) / 30 * 140)


def _cara():
    letra = TTFont(AQUI / "fuentes" / "origen-anybody.woff2")
    letra.flavor = None
    datos = io.BytesIO()
    letra.save(datos)
    return hb.Face(datos.getvalue()), letra["OS/2"].sCapHeight


CARA, CAJA = _cara()  # CAJA: alto de las mayúsculas, en unidades de la letra


@lru_cache(4096)
def _letra(wdth: float):
    f = hb.Font(CARA)
    f.set_variations({"wdth": wdth, "wght": peso(wdth)})
    return f


@lru_cache(20000)
def _glifo(gid: int, wdth: float):
    """Dibujo de una letra y su caja de tinta (x0, y0, x1, y1)."""
    pluma = RecordingPen()
    _letra(wdth).draw_glyph_with_pen(gid, pluma)
    caja = BoundsPen(None)
    pluma.replay(caja)
    return pluma, caja.bounds


@lru_cache(20000)
def componer(texto: str, wdth: float):
    """Coloca las letras de una línea. Devuelve (ancho de tinta, [(dibujo, escala, x, y)…]) con las mayúsculas a CAJA."""
    wdth = round(wdth, 2)
    f = _letra(wdth)
    buf = hb.Buffer()
    # Se mide sin acentos: las mayúsculas acentuadas se funden luego más bajas (ver _especial).
    buf.add_str("".join(ACENTOS.get(c, c) for c in texto))
    buf.guess_segment_properties()
    hb.shape(f, buf, {"kern": True, "liga": False})
    piezas, x, tinta0, tinta1 = [], 0, None, 0
    for info, pos in zip(buf.glyph_infos, buf.glyph_positions):
        c = texto[info.cluster]
        dibujo, caja = _glifo(info.codepoint, wdth)
        if caja:
            if c in ACENTOS or c == "Q":
                partes, asoma = _especial(c, wdth, caja)
            else:
                asoma, dy = 0, 0
                if c in "¿¡":  # en minúsculas cuelgan de la línea; en un cartel de mayúsculas se suben
                    dy = -caja[1]
                elif c in ",;":  # si la coma cuelga, sobre la línea de abajo parece una tilde: se sienta en la línea
                    dy = max(0, -caja[1])
                partes = ((dibujo, 1.0, 1.0, 0, dy, caja[0], caja[2]),)
            for d, ex, ey, dx, dy, x0, x1 in partes:
                piezas.append((d, ex, ey, x + asoma + dx, dy))
                tinta0 = x + asoma + x0 if tinta0 is None else min(tinta0, x + asoma + x0)
                tinta1 = max(tinta1, x + asoma + x1)
            x += 2 * asoma
        x += pos.x_advance
    tinta0 = tinta0 or 0
    return tinta1 - tinta0, [(d, ex, ey, px - tinta0, py) for d, ex, ey, px, py in piezas]


@lru_cache(4000)
def _especial(c: str, wdth: float, caja_base):
    """É, Í, Ñ, Q… como en la letra de madera: la mayúscula se corta algo más baja para que el acento (o el rabo de la Q)
    quepa dentro de la línea, y así las líneas pueden ir pegadas.

    La letra no se aplasta: se coge la misma, más pequeña y más ancha, hasta que mide de ancho lo que sus vecinas.
    Devuelve las partes (dibujo, escala x, escala y, dx, dy, tinta izquierda, tinta derecha) y lo que asoma el acento.
    """
    base = CARA_GID(ACENTOS.get(c, c))
    objetivo = caja_base[2] - caja_base[0]
    cola = -caja_base[1] if c == "Q" else 0
    e = CAJA / (CAJA + cola) if c == "Q" else 0.9
    a, b = wdth, float(ANCHA)
    for _ in range(14):
        m = round((a + b) / 2, 2)
        cb = _glifo(base, m)[1]
        a, b = (a, m) if (cb[2] - cb[0]) * e > objetivo else (m, b)
    w = round(a, 2)
    dibujo, cb = _glifo(base, w)
    dx = caja_base[0] + (objetivo - (cb[2] - cb[0]) * e) / 2 - cb[0] * e
    letra = (dibujo, e, e, dx, -cb[1] * e if c == "Q" else 0, dx + cb[0] * e, dx + cb[2] * e)
    if c == "Q":
        return (letra,), 0
    # El acento: los trazos de la letra acentuada que quedan por encima de la mayúscula.
    entera, _ = _glifo(CARA_GID(c), w)
    acento, trozo = RecordingPen(), []
    for orden in entera.value:
        trozo.append(orden)
        if orden[0] in ("closePath", "endPath"):
            ys = [pt[1] for _, pts in trozo for pt in pts if pt]
            if min(ys) > CAJA * 0.97:
                acento.value += trozo
            trozo = []
    caja = BoundsPen(None)
    acento.replay(caja)
    x0, y0, x1, y1 = caja.bounds
    alto = CAJA * 0.14
    ey = min(1.0, alto / (y1 - y0))
    ax = dx
    suelo = CAJA * (e + 0.03)
    return (letra, (acento, e, ey, ax, suelo - y0 * ey, ax + x0 * e, ax + x1 * e)), max(0, letra[5] - (ax + x0 * e), ax + x1 * e - letra[6]) * 0.6


@lru_cache(None)
def CARA_GID(c: str) -> int:
    return _letra(100).get_nominal_glyph(ord(c))


def proporcion(texto: str, wdth: float) -> float:
    """Ancho de la línea dividido por el alto de sus mayúsculas."""
    return componer(texto, round(wdth, 2))[0] / CAJA


def anchura(texto: str, prop: float) -> float:
    """El punto del eje de anchura en el que la línea tiene esa proporción."""
    a, b = ESTRECHA, ANCHA
    if proporcion(texto, a) >= prop:
        return a
    if proporcion(texto, b) <= prop:
        return b
    for _ in range(16):
        m = (a + b) / 2
        if proporcion(texto, m) > prop:
            b = m
        else:
            a = m
    return round(a, 2)


def trazo(texto: str, x: float, y: float, ancho: float, alto: float) -> str:
    """La línea ya ajustada, como trazo de SVG. (x, y) es la esquina de arriba a la izquierda."""
    w = anchura(texto, ancho / alto)
    real, piezas = componer(texto, w)
    k = alto / CAJA
    # Lo que falte o sobre por redondeo (o por llegar al tope del eje) se reparte en el blanco de los lados.
    x += (ancho - real * k) / 2
    pluma = SVGPathPen(None, ntos=lambda v: f"{v:.1f}".rstrip("0").rstrip("."))
    for dibujo, ex, ey, px, py in piezas:
        dibujo.replay(TransformPen(pluma, (k * ex, 0, 0, -k * ey, x + px * k, y + alto - py * k)))
    return pluma.getCommands()


# --- Rótulos de la web (texto de verdad, ajustado con CSS) -------------------------------------------------------------

@lru_cache(20000)
def avance(texto: str, wdth: float) -> tuple[float, float]:
    """(ancho de la tinta, blanco que trae la primera letra por la izquierda), en «em», tal como lo pone el navegador."""
    buf = hb.Buffer()
    buf.add_str(texto.upper())
    buf.guess_segment_properties()
    wdth = round(wdth, 2)
    hb.shape(_letra(wdth), buf, {"kern": True})
    total = sum(p.x_advance for p in buf.glyph_positions)
    primera, ultima = (_glifo(buf.glyph_infos[i].codepoint, wdth)[1] for i in (0, -1))
    return (total - primera[0] - (buf.glyph_positions[-1].x_advance - ultima[2])) / CARA.upem, primera[0] / CARA.upem


EM = CAJA / CARA.upem  # alto de las mayúsculas en «em»


def ajustar(texto: str, alto: float) -> tuple[float, float, float, float]:
    """Línea que ocupa todo el ancho, de tinta a tinta. «alto»: el que se busca, en % del ancho del papel.

    Devuelve (anchura de letra, tamaño de letra en % del ancho, alto que sale de verdad, sangría en «em»).
    """
    a, b = float(ESTRECHA), float(ANCHA)
    for _ in range(14):
        m = (a + b) / 2
        a, b = (m, b) if 100 / avance(texto, m)[0] * EM > alto else (a, m)
    w = round((a + b) / 2, 1)
    tinta, izq = avance(texto, w)
    em = 99.9 / tinta
    return w, round(em, 3), em * EM, round(-izq, 3)


FLOJAS = set("DE LA EL LO LAS LOS UN UNA A Y O EN CON SU TU TUS SE QUE PARA POR DEL AL SIN ES SI NO".split())


def partir(texto: str, alto: float, maximo: int = 5) -> list[str]:
    """Parte un título en líneas que salgan de una altura parecida a «alto» (en % del ancho), sin cortes feos."""
    pal, mejor = texto.split(), None
    for n in range(1, min(maximo, len(pal)) + 1):
        for cortes in itertools.combinations(range(1, len(pal)), n - 1):
            lim = (0, *cortes, len(pal))
            lineas = [" ".join(pal[a:b]) for a, b in zip(lim, lim[1:])]
            nota = 0
            for i, l in enumerate(lineas):
                w, _, h, _ = ajustar(l, alto)
                nota += abs(math.log(h / alto)) * 1.6 + abs(w - 95) / 200
                ps = [p.strip("¿¡?!:,.«»") for p in l.upper().split()]
                nota += 1.5 if all(p in FLOJAS for p in ps) else 0.5 if ps[-1] in FLOJAS and i < n - 1 else 0
            nota = nota / n + n * 0.02
            if mejor is None or nota < mejor[0]:
                mejor = (nota, lineas)
    return mejor[1]
