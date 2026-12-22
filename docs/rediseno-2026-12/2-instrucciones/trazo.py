"""El lápiz: lo que comparten todas las piezas dibujadas (piezas.py).

Un solo grosor de línea, puntas redondas, y cuatro «tintas»:
  p  papel con línea negra      n  negro macizo (el canto de las cosas)
  r  color con línea negra      l  solo línea
La perspectiva es siempre la misma, la «caballera» de los manuales: lo de delante se ve de frente (así un logotipo
nunca se deforma) y el fondo se va hacia arriba a la derecha.
"""
import math

GROSOR = 11          # grosor de la línea en una escena de 1600x900
FONDO = (0.62, -0.44)  # hacia dónde se va la profundidad


def n(v):
    """Número corto, para que el SVG pese poco."""
    v = round(v, 1)
    return str(int(v)) if v == int(v) else str(v)


def pt(*xy):
    return " ".join(n(v) for v in xy)


def rr(x, y, w, h, r=0):
    """Rectángulo con esquinas de radio r."""
    r = min(r, w / 2, h / 2)
    if r <= 0:
        return f"M{pt(x, y)}h{n(w)}v{n(h)}h{n(-w)}z"
    return (f"M{pt(x + r, y)}h{n(w - 2 * r)}a{pt(r, r)} 0 0 1 {pt(r, r)}v{n(h - 2 * r)}a{pt(r, r)} 0 0 1 {pt(-r, r)}"
            f"h{n(2 * r - w)}a{pt(r, r)} 0 0 1 {pt(-r, -r)}v{n(2 * r - h)}a{pt(r, r)} 0 0 1 {pt(r, -r)}z")


def circ(x, y, r, ry=None):
    ry = ry or r
    return f"M{pt(x - r, y)}a{pt(r, ry)} 0 1 1 {pt(2 * r, 0)}a{pt(r, ry)} 0 1 1 {pt(-2 * r, 0)}z"


def poli(*puntos, cierra=True):
    return "M" + "L".join(pt(*q) for q in puntos) + ("z" if cierra else "")


def P(d, c="p", **kw):
    extra = "".join(f' {k.replace("_", "-")}="{v}"' for k, v in kw.items())
    return f'<path class="{c}" d="{d}"{extra}/>'


def tubo(d, ancho, t, relleno="tp"):
    """Una línea gorda con borde: dedos, cables, asas."""
    return P(d, "ti", stroke_width=n(ancho + t)) + P(d, relleno, stroke_width=n(ancho - t))


def junta(t, *partes):
    """Varias formas y tubos fundidos en una sola silueta. Cada parte: ("t", camino, ancho) o ("f", camino)."""
    abajo = "".join(P(x[1], "ti", stroke_width=n(x[2] + t)) if x[0] == "t" else P(x[1], "n", stroke_width=n(2 * t)) for x in partes)
    arriba = "".join(P(x[1], "tp", stroke_width=n(x[2] - t)) if x[0] == "t" else P(x[1], "f") for x in partes)
    return abajo + arriba


def tapa(x, y, r):
    """Borra una línea por dentro (para que un dedo nazca de la mano)."""
    return P(circ(x, y, r), "f")


def canto(x, y, w, h, r, fondo, c="n"):
    """Lado macizo de una cosa plana y redondeada: da el grosor hacia arriba a la derecha."""
    dx, dy = FONDO[0] * fondo, FONDO[1] * fondo
    r = min(r, w / 2, h / 2)
    l = math.hypot(dx, dy) or 1
    nx, ny = dy / l * r, -dx / l * r
    a, b = (x + r + nx, y + r + ny), (x + w - r - nx, y + h - r - ny)
    return P(rr(x + dx, y + dy, w, h, r), c) + P(poli(a, (a[0] + dx, a[1] + dy), (b[0] + dx, b[1] + dy), b), c)


def g(contenido, x=0, y=0, escala=1, giro=0, t=None, espejo=False, clase=""):
    tr = f"translate({pt(x, y)})" + (f"rotate({n(giro)})" if giro else "")
    if escala != 1 or espejo:
        tr += f"scale({round(-escala if espejo else escala, 3)} {round(escala, 3)})"
    return f'<g transform="{tr}"' + (f' stroke-width="{n(t)}"' if t else "") + (f' class="{clase}"' if clase else "") + f">{contenido}</g>"


def renglones(x, y, anchos, t, salto=None, c="l"):
    """Texto dibujado: rayas de distinto largo."""
    salto = salto or t * 2.6
    return P("".join(f"M{pt(x, y + i * salto)}h{n(a)}" for i, a in enumerate(anchos)), c)


def texto(x, y, palabra, tam, c="x", ancla="middle"):
    return f'<text class="{c}" x="{n(x)}" y="{n(y)}" font-size="{n(tam)}" text-anchor="{ancla}">{palabra}</text>'
