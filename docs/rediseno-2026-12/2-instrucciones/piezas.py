"""La caja de piezas de Decodifica: objetos de casa dibujados con el mismo trazo.

Cada pieza es una función que recibe el grosor de línea y su «estado» (qué sale en la pantalla, si está encendida…).
Todas apoyan los pies en el punto (0, 0) y crecen hacia arriba, salvo las manos, que tienen ahí la yema del dedo, y las
que cuelgan o flotan, que tienen ahí el centro. Al final, PIEZAS dice cuánto mide cada una.
El color solo se usa para lo que se toca o lo que cambia: por eso casi todas aceptan «color=True».
"""
import base64
import functools
import io
import re
from pathlib import Path

from PIL import Image

from trazo import *  # noqa: F403

LOGOS = Path(__file__).resolve().parents[3] / "scripts" / "imagenes" / "logos"
SIN_FONDO = {"ai-edge-gallery", "locally-ai", "google-maps", "notebooklm", "n8n"}  # iconos de color sobre blanco liso

@functools.lru_cache(None)
def logo_datos(nombre, lado=200):
    im = Image.open(LOGOS / f"{nombre}.png").convert("RGBA")
    if nombre in SIN_FONDO:  # el blanco de alrededor pasa a transparente; el dibujo no se toca
        px = im.load()
        for y in range(im.height):
            for x in range(im.width):
                r, v, a, o = px[x, y]
                m = min(r, v, a)
                if m > 235:
                    px[x, y] = (r, v, a, min(o, int((255 - m) * 12.7)))
        im = im.crop(im.getbbox())
    im.thumbnail((lado, lado), Image.LANCZOS)
    f = io.BytesIO()
    im.save(f, "WEBP", quality=88, method=6)
    return "data:image/webp;base64," + base64.b64encode(f.getvalue()).decode(), im.width / im.height


def logo(nombre, x, y, lado):
    """Logotipo centrado en (x, y), siempre de frente y con sus proporciones."""
    datos, prop = logo_datos(nombre)
    w, h = (lado, lado / prop) if prop >= 1 else (lado * prop, lado)
    return f'<image href="{datos}" x="{n(x - w / 2)}" y="{n(y - h / 2)}" width="{n(w)}" height="{n(h)}"/>'


# ---------------------------------------------------------------- manos

def ventana(t, estado="rueda", w=560, h=440, color=True, **_):
    """La ventana de un programa, para dibujar pasos: rueda, pestana, opciones o guardar. (0, 0) es el centro del pie."""
    x, y, c = -w / 2, -h, "r" if color else "p"
    s = canto(x, y, w, h, 22, 30) + P(rr(x, y, w, h, 22)) + P(f"M{pt(x, y + 78)}h{n(w)}", "l") + "".join(P(circ(x + 40 + i * 38, y + 39, 9), "n") for i in range(3))
    if estado == "rueda":
        s += rueda(-x - 92, y + 170, 56, t, c) + renglones(x + 44, y + 150, [210, 300, 250, 280, 170], t, 52)
    elif estado == "pestana":
        s += P(f"M{pt(x, y + 176)}h{n(w)}", "l") + P(f"M{pt(x + 36, y + 176)}v-46a18 18 0 0 1 18-18h140a18 18 0 0 1 18 18v46z", c)
        s += renglones(x + 80, y + 146, [90], t) + renglones(x + 262, y + 146, [80], t) + renglones(x + 400, y + 146, [90], t) + renglones(x + 44, y + 232, [300, 380, 240, 340], t, 50)
    elif estado == "opciones":
        for i, on in enumerate((True, True)):
            yy = y + 170 + i * 128
            s += renglones(x + 44, yy - 18, [230, 170], t, 40) + conmutador(-x - 100, yy, 132, 72, "no", t) + (P(circ(-x - 130, yy, 36), c) if on else "")
    elif estado == "guardar":
        s += renglones(x + 44, y + 140, [380, 300, 340], t, 50) + P(rr(-x - 250, y + 306, 206, 88, 10), c) + P(f"M{pt(-x - 206, y + 350)}h118", "lp", stroke_width=n(t * 1.3))
    return s


def rueda(x, y, r, t, c="p"):
    """La rueda de los ajustes."""
    d = ""
    for i in range(8):
        for k, a in ((r, -13), (r * 1.34, -9), (r * 1.34, 9), (r, 13)):
            q = math.radians(i * 45 + a)
            d += ("M" if not d else "L") + pt(x + math.cos(q) * k, y + math.sin(q) * k)
    return P(d + "z", c) + P(circ(x, y, r * .42))


def manga(x, y1, y2, largo, t, negra=True):
    h = y2 - y1
    s = P(poli((x + 50, y1 - 6), (x + largo, y1 - 46), (x + largo, y2 + 66), (x + 50, y2 + 6)), "n" if negra else "p")
    if not negra:
        s += P("".join(f"M{pt(x + 150 + i * 90, y1 - 12 - i * 5)}L{pt(x + 150 + i * 90, y2 + 14 + i * 7)}" for i in range(int(largo / 90))), "l")
    return s + P(rr(x, y1 - 14, 66, h + 28, 16))


def mano_pulsa(t, manga_negra=True, largo=1100, **_):
    """Un dedo que señala o pulsa hacia la izquierda."""
    s = manga(560, -60, 128, largo, t, manga_negra)
    s += tubo("M300 160L216 168", 54, t) + tubo("M290 114L186 122", 62, t) + tubo("M280 64L166 74", 66, t)
    s += P("M32-32C10-32-2-17-2 0C-2 19 12 33 34 33C92 37 150 34 204 30C230 60 240 118 262 158C286 198 372 192 432 162"
           "C482 138 524 128 578 126L578-58C522-60 482-72 432-82C372-94 306-94 256-76C220-62 192-54 152-49C110-44 72-34 32-32Z")
    d = "M404 18C350 14 302 28 266 38C234 46 210 42 190 50C162 62 164 100 194 108C232 118 288 112 326 118C356 124 380 142 388 164"
    s += P(d + "L440 120L430 30Z", "f") + P(d, "l")
    s += P("M186 66C200 62 214 64 226 70", "l") + P("M14-14C30-6 50-6 66-14", "l")
    s += P("M140-46C146-36 146-28 142-18M262-74C272-64 278-54 278-42", "l")
    return s


def _abrir(camino, abre):
    """Separa las yemas del pulgar y del índice para agarrar algo de «abre» de ancho."""
    puntos = iter(re.findall(r"-?[\d.]+", camino))
    letras = re.sub(r"-?[\d.]+", "#", camino)
    pares = []
    for x in puntos:
        x, y = float(x), float(next(puntos))
        peso = max(0.0, min(1.0, (250 - x) / 190))
        pares += [n(x), n(y + (abre / 2 if y > 0 else -abre / 2) * peso)]
    it = iter(pares)
    out, prev = "", ""
    for ch in letras:
        if ch == "#":
            v = next(it)
            out += (" " if prev == "#" and not v.startswith("-") else "") + v
        elif ch not in " ,":
            out += ch
        prev = "#" if ch == "#" else ("" if ch in " ," and prev == "#" and False else ("#" if ch in " ," else ch))
    return out


def mano_pellizca(t, manga_negra=True, largo=1100, abre=0, **_):
    """Dos dedos que agarran algo. El agarre está en (0, 0) y la mano viene de la derecha."""
    s = manga(600, -112, 76, largo, t, manga_negra)
    s += tubo("M330-60C300-80 246-60 236 0", 56, t) + tubo("M320-96C270-120 190-96 160-28", 60, t)
    s += P(_abrir("M2 -32C24 -98 74 -152 136 -176C196 -196 262 -190 322 -176C420 -160 520 -126 612 -112L612 74C560 78 500 98 440 114C380 128 320 126 262 120"
           "C190 116 96 104 24 64C-4 48 -8 18 12 6C34 1 54 12 74 24C120 48 180 50 232 40C268 32 288 6 284 -28C280 -72 248 -104 200 -106"
           "C140 -106 94 -66 64 -20C52 -1 28 -1 10 -8C0 -14 -2 -22 2 -32", abre) + "Z")
    s += P(_abrir("M22 -30C30 -48 40 -62 52 -74M20 42C34 52 48 58 62 62M150 -178C160 -168 164 -158 162 -146M330 -174C342 -164 348 -152 348 -140M268 116C262 104 262 96 266 86", abre), "l")
    return s


def mano_sostiene(t, manga_negra=True, largo=900, dentro=None, **e):
    """Una mano que sujeta un móvil por detrás, vista de frente. (0, 0) es el centro del pie del móvil."""
    s = P(poli((-30, 150), (240, 108), (240 + largo * .42, 108 + largo), (-30 + largo * .3, 150 + largo)), "n" if manga_negra else "p")
    s += P("M-58 176L-44 112L238 60L268 122Z")
    s += P("M-40 122C-92 60-172 10-198-90C-214-160-200-250-180-300L120-300L176-196C216-140 240-30 234 68C190 104 60 126-40 122Z")
    s += movil(t, **(dentro or {}))
    for y, x in ((-332, -126), (-260, -118), (-188, -120), (-120, -128)):
        s += tubo(f"M-170 {y + 8}L{x} {y}", 58, t)
    s += P("M150 4C146-60 126-116 78-196C54-232 60-262 82-276C106-290 134-280 152-254C204-180 236-60 234 68L160 60Z", "f")
    s += P("M150 4C146-60 126-116 78-196C54-232 60-262 82-276C106-290 134-280 152-254C204-180 236-60 234 68", "l")
    return s + P("M84-240C92-256 104-262 118-262", "l") + P("M196-140C186-134 180-128 178-118", "l")


# ---------------------------------------------------------------- pantallas

def bocadillo(x, y, w, h, t, lado="i", c="p", r=26):
    """Globo de chat: con el pico abajo a la izquierda (i) o a la derecha (d)."""
    r = min(r, h / 2 - 1)
    if lado == "i":
        d = f"M{pt(x + r, y)}h{n(w - 2 * r)}a{pt(r, r)} 0 0 1 {pt(r, r)}v{n(h - 2 * r)}a{pt(r, r)} 0 0 1 {pt(-r, r)}H{n(x + 62)}L{pt(x + 14, y + h + 32)}V{n(y + r)}" \
            f"a{pt(r, r)} 0 0 1 {pt(r, -r)}z"
        d = d.replace(f"V{n(y + r)}a", f"L{pt(x + 24, y + h - 3)}Q{pt(x, y + h - 6)} {pt(x, y + h - r)}V{n(y + r)}a")
    else:
        d = f"M{pt(x + r, y)}h{n(w - 2 * r)}a{pt(r, r)} 0 0 1 {pt(r, r)}v{n(h - 2 * r)}Q{pt(x + w, y + h - 6)} {pt(x + w - 24, y + h - 3)}L{pt(x + w - 14, y + h + 32)}L{pt(x + w - 62, y + h)}" \
            f"H{n(x + r)}a{pt(r, r)} 0 0 1 {pt(-r, -r)}V{n(y + r)}a{pt(r, r)} 0 0 1 {pt(r, -r)}z"
    return P(d, c)


def pantalla(tipo, x, y, w, h, t, logos=(), color=True, palabra=None, **_):
    """Lo que se ve en una pantalla de w x h."""
    cx, k = x + w / 2, w / 260
    rojo = "r" if color else "p"
    s = ""
    if tipo == "logo":
        s += logo(logos[0], cx, y + h / 2, min(w, h) * .56)
    elif tipo == "chat":  # le escribes y contesta
        s += logo(logos[0], x + 52 * k, y + 78 * k, 62 * k) if logos else P(circ(x + 52 * k, y + 78 * k, 26 * k), "n")
        s += P(f"M{pt(x, y + 128 * k)}h{n(w)}", "l") + renglones(x + 104 * k, y + 78 * k, [100 * k], t)
        s += bocadillo(x + 70 * k, y + 158 * k, 170 * k, 78 * k, t, "d", rojo) + P(f"M{pt(x + 98 * k, y + 197 * k)}h{n(114 * k)}", "l")
        s += bocadillo(x + 20 * k, y + 286 * k, 190 * k, 130 * k, t, "i") + renglones(x + 50 * k, y + 324 * k, [128 * k, 104 * k, 66 * k][: 3 if t < 14 else 2], t)
    elif tipo == "apps":  # iconos de aplicaciones en fila o en columna
        for i, a in enumerate(logos):
            s += logo(a, x + w * (.27 if i % 2 == 0 else .73), y + h * .36 + (i // 2) * 110 * k, 78 * k)
    elif tipo == "chat-ancho":  # un chat en un ordenador
        s += bocadillo(x + w * .5, y + h * .12, w * .4, h * .26, t, "d", rojo) + P(f"M{pt(x + w * .57, y + h * .25)}h{n(w * .26)}", "l")
        s += bocadillo(x + w * .08, y + h * .5, w * .46, h * .32, t, "i") + renglones(x + w * .15, y + h * .61, [w * .32, w * .2], t, h * .1)
    elif tipo == "avion":  # modo avión encendido y las aplicaciones debajo
        s += avioncito(x + 62 * k, y + 104 * k, 1.05 * k, t) + conmutador(x + 182 * k, y + 104 * k, 100 * k, 54 * k, "si", t, color)
        s += P(f"M{pt(x, y + 164 * k)}h{n(w)}", "l")
        for i, a in enumerate(logos):
            s += logo(a, x + 58 * k, y + (222 + i * 92) * k, 64 * k) + renglones(x + 112 * k, y + (222 + i * 92) * k, [(112, 84, 100)[i % 3] * k], t)
    elif tipo == "lista":  # lista de chats
        s += logo(logos[0], x + 54 * k, y + 82 * k, 68 * k) + renglones(x + 108 * k, y + 82 * k, [104 * k], t) + P(f"M{pt(x, y + 136 * k)}h{n(w)}", "l")
        for i in range(3):
            yy = y + (196 + i * 104) * k
            s += P(circ(x + 54 * k, yy, 30 * k), "n" if i == 1 else "p") + renglones(x + 104 * k, yy - 14 * k, [(120, 96, 112)[i] * k, (76, 120, 60)[i] * k], t, 28 * k)
    elif tipo == "lienzo":  # el diseño que ha hecho el asistente
        s += logo(logos[0], x + 50 * k, y + 74 * k, 58 * k) + renglones(x + 100 * k, y + 74 * k, [96 * k], t)
        s += g(cartel(t / (.62 * k), palabra=palabra, color=color), cx, y + 412 * k, .62 * k, t=t / (.62 * k))
        s += P(rr(x + 22 * k, y + 452 * k, w - 44 * k, 62 * k, 31 * k)) + renglones(x + 54 * k, y + 483 * k, [90 * k], t)
    elif tipo == "onda-texto":  # el sonido entra y sale escrito
        alto = [.22, .5, .82, .42, 1, .6, .3]
        if logos:
            s += logo(logos[0], x + w * .1, y + h * .155, h * .2) + P(f"M{pt(x, y + h * .3)}h{n(w)}", "l")
            y, h = y + h * .26, h * .76
        for i, a in enumerate(alto):
            s += P(f"M{pt(x + w * .09 + i * w * .05, y + h * .5 - a * h * .24)}v{n(a * h * .48)}", "l")
        s += P(f"M{pt(x + w * .46, y + h * .5)}h{n(w * .06)}m{n(-w * .025)} {n(-h * .045)}l{n(w * .025)} {n(h * .045)}l{n(-w * .025)} {n(h * .045)}", "l")
        s += renglones(x + w * .6, y + h * .27, [w * .31, w * .24, w * .3, w * .17], t, h * .155, "lr" if color else "l")
    elif tipo == "hueco":  # el sitio que deja la aplicación que se ha ido
        s += P(circ(cx, y + h * .36, w * .3), "l", stroke_dasharray=f"{n(t * 1.6)} {n(t * 2.6)}")
    return s


def avioncito(x, y, k, t):
    d = "M0-46C8-46 10-36 10-24L10-12L46 14L46 24L10 12L8 32L20 42L20 48L0 42L-20 48L-20 42L-8 32L-10 12L-46 24L-46 14L-10-12L-10-24C-10-36-8-46 0-46Z"
    return f'<g transform="translate({pt(x, y)})rotate(90)scale({round(k, 3)})">' + P(d, "fn") + "</g>"


def conmutador(x, y, w, h, estado, t, color=True):
    """Interruptor de ajustes, centrado: si (a la derecha y en color), medias, no."""
    r = h / 2
    px = {"si": x + w / 2 - r, "medias": x, "no": x - w / 2 + r}[estado]
    s = P(rr(x - w / 2, y - h / 2, w, h, r), "r" if estado == "si" and color else "p")
    return s + P(circ(px, y, r), "p")


# ---------------------------------------------------------------- aparatos

def movil(t, pantalla_="vacia", w=300, h=620, boton=False, fondo=44, lamina=None, **e):
    """Móvil de frente, con su canto y su botón de encendido."""
    x, y = -w / 2, -h
    s = canto(x, y, w, h, 50, fondo) + P(rr(x, y, w, h, 50))
    dx, dy = FONDO[0] * fondo, FONDO[1] * fondo
    bx = w / 2
    s += P(poli((bx + dx * .3, y + 176 + dy * .3), (bx + dx * .95, y + 176 + dy * .95), (bx + dx * .95, y + 268 + dy * .95), (bx + dx * .3, y + 268 + dy * .3)), "fr" if boton else "f")
    m = 20
    s += P(rr(x + m, y + m, w - 2 * m, h - 2 * m, 32))
    s += P(f"M{pt(-26, y + m + 24)}h52", "l", stroke_width=n(t * 1.5))
    return s + pantalla(pantalla_, x + m, y + m, w - 2 * m, h - 2 * m, t, **e)


def portatil(t, pantalla_="vacia", w=680, h=430, **e):
    """Portátil abierto."""
    f, base = 300, 26
    dx, dy = FONDO[0] * f, FONDO[1] * f
    hy = -base + dy  # la bisagra
    x = -w / 2 + dx / 2
    s = canto(x, hy - h, w, h, 28, 26) + P(rr(x, hy - h, w, h, 28)) + P(rr(x + 24, hy - h + 24, w - 48, h - 54, 8))
    s += pantalla(pantalla_, x + 24, hy - h + 24, w - 48, h - 54, t, **e)
    a, b, c, d = (x, hy), (x + w, hy), (x + w - dx, hy - dy), (x - dx, hy - dy)
    s += P(poli(b, (b[0], b[1] + base), (c[0], c[1] + base), c), "n") + P(poli(d, c, (c[0], c[1] + base), (d[0], d[1] + base)), "n") + P(poli(a, b, c, d))

    def pl(u, v):
        return x + u * w - v * dx, hy - v * dy
    teclas = ""
    for fila, (u1, u2) in enumerate(((.05, .95), (.05, .95), (.05, .95))):
        p, q = pl(u1, .14 + fila * .17), pl(u2, .14 + fila * .17)
        teclas += f"M{pt(*p)}L{pt(*q)}"
    s += P(teclas, "l", stroke_width=n(t * 1.35), stroke_dasharray=f"{n(t * 2.4)} {n(t * 2.75)}")
    s += P(poli(pl(.36, .66), pl(.64, .66), pl(.64, .92), pl(.36, .92)))
    return s


def cartel(t, palabra="CENA", color=True, w=300, h=400, doblez=True, **_):
    """Cartel de una cena de vecinos: la olla, el vapor y los datos."""
    x, y = -w / 2, -h
    c = 46 if doblez else 0
    s = P(f"M{pt(x, y)}h{n(w)}v{n(h - c)}l{pt(-c, c)}h{n(c - w)}z")
    if doblez:
        s += P(f"M{pt(x + w, y + h - c)}h{n(-c)}v{n(c)}z", "n")
    if palabra:
        s += texto(0, y + 92, palabra, 86)
    s += P(f"M-34 {y + 150}c-14-14 14-24 0-40M30 {y + 150}c-14-14 14-24 0-40", "l")
    s += P(f"M-92 {y + 192}h184v70c0 34-24 54-58 54h-68c-34 0-58-20-58-54z", "r" if color else "p")
    s += P(f"M-92 {y + 216}h-26v26h26M92 {y + 216}h26v26h-26", "l")
    s += P(f"M-106 {y + 192}h212", "l") + P(f"M-14 {y + 172}h28", "l", stroke_width=n(t * 1.7))
    return s + renglones(-92, y + 352, [120], t)


def iman(t, color=False, r=22, **_):
    return P(circ(r * .3, -r * .22, r), "n") + P(circ(0, 0, r), "r" if color else "p")


def nota(t, w=170, h=210, dibujo="lista", **_):
    """Papel suelto en la nevera: la lista de la compra o el dibujo de un niño."""
    x, y = -w / 2, -h
    s = P(rr(x, y, w, h))
    if dibujo == "lista":
        s += "".join(P(rr(x + 24, y + 48 + i * 46, 20, 20, 2), "n" if i < 2 else "p") for i in range(3)) + renglones(x + 68, y + 58, [74, 56, 66], t, 46)
    else:
        s += P(circ(x + 44, y + 50, 18), "l") + P(f"M{pt(x + 60, y + 120)}l46-44l46 44v62h-92zM{pt(x + 96, y + 182)}v-34h22v34", "l")
    return s


def nevera(t, w=640, h=1180, **_):
    """Nevera vista de frente: congelador arriba, tirador y patas."""
    x, y = -w / 2, -h - 30
    s = canto(x, y, w, h, 34, 120) + P(rr(x + 30, -34, 60, 34, 4), "n") + P(rr(x + w - 90, -34, 60, 34, 4), "n") + P(rr(x, y, w, h, 34))
    s += P(f"M{pt(x, y + 250)}h{n(w)}", "l")
    s += P(rr(x + 34, y + 292, 34, 250, 17)) + P(rr(x + 34, y + 110, 34, 104, 17))
    return s


def impresora(t, hoja="cartel", color=True, w=480, **_):
    """Impresora que saca una hoja."""
    h = 210
    x, y = -w / 2, -h
    s = P(poli((x + 70, y - 110), (x + w - 34, y - 110), (x + w - 34, y), (x + 70, y)))
    s += canto(x, y, w, h, 26, 110) + P(rr(x, y, w, h, 26))
    s += P(f"M{pt(x + 60, y + 104)}h{n(w - 120)}", "l", stroke_width=n(t * 2.2))
    s += P(poli((x + 84, y + 104), (x + w - 84, y + 104), (x + w - 100, 60), (x + 68, 60)))
    s += renglones(x + 122, y + 150, [w - 260, w - 300, w - 240, w - 340][:3], t, 40, "lr" if color else "l")
    return s + P(circ(x + w - 52, y + 48, 14), "r" if color else "p") + P(f"M{pt(x + 40, y + 48)}h70", "l")


def microfono(t, h=540, **_):
    """Micrófono de mesa, de los de radio."""
    s = canto(-120, -26, 240, 26, 13, 70) + P(rr(-120, -26, 240, 26, 13))
    s += tubo("M0-34V-130", 30, t) + P(rr(-34, -150, 68, 34, 8), "n")
    s += tubo(f"M-108 {-h + 150}V{-h + 268}A108 108 0 0 0 108 {-h + 268}V{-h + 150}", 26, t)
    s += canto(-70, -h, 140, 300, 70, 46) + P(rr(-70, -h, 140, 300, 70))
    s += P("".join(f"M{pt(-70, -h + 74 + i * 30)}h140" for i in range(4)), "l") + P("".join(f"M{pt(-28 + i * 28, -h + (12 if i == 1 else 20))}V{n(-h + 164)}" for i in range(3)), "l")
    s += P(rr(-70, -h + 164, 140, 30, 0), "n")
    return s + P(circ(0, -h + 236, 15), "l") + P(circ(-108, -h + 190, 15), "n") + P(circ(108, -h + 190, 15), "n")


def cable_red(t, d="M96 0C260 0 300 90 480 80C640 70 700 20 900 60", color=True, **_):
    """Clavija del cable de internet, desenchufada. La punta, a la izquierda, está en (0, 0)."""
    s = tubo(d, 40, t)
    s += P("M0-46H112V46H0Z", "r" if color else "p") + P("M112-34h44c10 0 16 8 16 18v32c0 10-6 18-16 18h-44z")
    s += P("M0-24h38M0 0h38M0 24h38", "l") + P("M24-46L70-78H112", "l", stroke_width=n(t * 1.3))
    return s


def cargador(t, logos=(), **_):
    """Cargador enchufado en la pared, con su logotipo. (0, 0) es el centro del enchufe."""
    s = P(rr(-130, -130, 260, 260, 30)) + P(circ(0, 0, 98))
    s += canto(-84, -96, 168, 196, 26, 90) + P(rr(-84, -96, 168, 196, 26))
    return s + logo(logos[0], 0, 0, 112)


def conector(t, color=True, **_):
    """Clavija de carga hacia arriba: la punta metálica está en (0, 0)."""
    s = P(rr(-28, 0, 56, 52, 12)) + P("M-10 26h20", "l")
    return s + P(rr(-46, 48, 92, 132, 24), "r" if color else "p") + P("M-20 146h40M-20 122h40", "l")


def caja(t, logos=(), dentro="", w=560, h=330, solapas=True, **_):
    """Caja de cartón abierta. «dentro» se dibuja asomando: su (0, 0) es el centro de la boca."""
    dx, dy = 230, -128
    x, y = -w / 2, -h
    s = ""
    if solapas:
        s += P(poli((x + dx, y + dy), (x + w + dx, y + dy), (x + w + dx + 60, y + dy - 86), (x + dx + 40, y + dy - 86)))
    s += P(poli((x, y), (x + dx, y + dy), (x + w + dx, y + dy), (x + w, y)), "p")
    s += P(f"M{pt(x + dx, y + dy)}V{n(y)}", "l")
    s += g(dentro, dx / 2, y + dy / 2 + 40)
    s += P(poli((x + w, y), (x + w + dx, y + dy), (x + w + dx, y + dy + h), (x + w, y + h)), "n") + P(rr(x, y, w, h))
    if solapas:
        s += P(poli((x + w, y), (x + w + dx, y + dy), (x + w + dx + 118, y + dy + 30), (x + w + 112, y + 34)))
        s += P(poli((x, y), (x + dx, y + dy), (x + dx - 96, y + dy + 6), (x - 118, y + 6)))
        s += P(poli((x, y), (x + w, y), (x + w - 34, y + 92), (x - 40, y + 92)))
    ly = y + (92 if solapas else 0) + (h - (92 if solapas else 0)) / 2
    if logos:
        s += logo(logos[0], x + w * .27, ly, 150)
    fx = x + w * .74
    s += P(f"M{pt(fx - 74, ly + 62)}h148M{pt(fx - 40, ly + 34)}v-76m-26 26l26-28l26 28M{pt(fx + 40, ly + 34)}v-76m-26 26l26-28l26 28", "l")
    return s


def video(t, color=False, w=170, h=270, **_):
    """Un vídeo vertical, como una ficha."""
    x, y = -w / 2, -h
    s = canto(x, y, w, h, 22, 18) + P(rr(x, y, w, h, 22), "r" if color else "p")
    return s + P(poli((-26, y + 86), (36, y + 122), (-26, y + 158)), "n" if not color else "p") + P(f"M{pt(x + 26, y + 206)}h{n(w - 52)}", "l")


def calendario(t, dia="14", mes="ENE", w=270, h=310, color=False, **_):
    """Taco de pared con una fecha. (0, 0) es el centro de arriba, donde cuelga."""
    x = -w / 2
    s = canto(x, 0, w, h, 14, 46) + P(rr(x, 0, w, h, 14)) + P(rr(x, 0, w, 86, 14), "n")
    s += texto(0, 64, mes, 62, "xp") + texto(0, 246, dia, 172)
    s += "".join(P(circ(i, 18, 13), "f") + P(f"M{i}-26v44", "l", stroke_width=n(t * 1.3)) for i in (-86, 86)) + P(f"M{pt(x + 26, h - 26)}h{n(w - 52)}", "l")
    return s


def ventanilla(t, w=420, h=560, **_):
    """Ventanilla de avión con el ala y las nubes. (0, 0) es el centro."""
    x, y = -w / 2, -h / 2
    m = 54
    s = P(f"M{pt(-60, -64)}c14-34 60-38 78-10c18-16 50-12 58 10h70M-150 40c20-30 62-28 76-4c20-18 50-12 56 6h60", "l")
    s += P("M-104 250V196L92 60L112 2L142-6L142 72L20 250Z", "n") + P("M-60 190L70 100", "lp")
    s += P(rr(x, y, w, h, 170) + rr(x + m, y + m, w - 2 * m, h - 2 * m, 120), "p", fill_rule="evenodd")
    s += P(f"M{pt(x + m, -112)}V{n(y + m + 120)}a120 120 0 0 1 120-120h{n(w - 2 * m - 240)}a120 120 0 0 1 120 120V-112z") + P(rr(-46, -146, 92, 18, 9), "n")
    return s


def tablero(t, w=1000, fondo=230, grueso=34, **_):
    """Mesa o bandeja. (0, 0) es el centro del borde de delante."""
    dx, dy = FONDO[0] * fondo, FONDO[1] * fondo
    x = -w / 2
    return P(poli((x, 0), (x + dx, dy), (x + w + dx, dy), (x + w, 0))) + P(poli((x + w, 0), (x + w + dx, dy), (x + w + dx, dy + grueso), (x + w, grueso)), "n") + P(rr(x, 0, w, grueso, 8), "n")


def taza(t, **_):
    s = P("M70-116h26c30 0 40 20 40 38s-14 40-44 40H62", "l", stroke_width=n(t * 2.6)) + P("M70-116h26c30 0 40 20 40 38s-14 40-44 40H62", "lp", stroke_width=n(t * .6))
    s += P("M-78-150C-78-90-74-40-56-12C-50-2-40 0-30 0H30C40 0 50-2 56-12C74-40 78-90 78-150Z") + P(circ(0, -150, 78, 22)) + P("M-52-146C-30-136 30-136 52-146", "l")
    return s + P("M-26-190c-16-18 16-28 0-50M26-190c-16-18 16-28 0-50", "l")


def mando(t, angulo=-38, r=200, posiciones=(), color=True, **_):
    """Mando giratorio de lavadora. «posiciones»: ángulos de las marcas (0 es arriba). (0, 0) es el centro."""
    s = ""
    for a in posiciones:
        q = math.radians(a)
        s += P(f"M{pt(math.sin(q) * (r + 44), -math.cos(q) * (r + 44))}L{pt(math.sin(q) * (r + 78), -math.cos(q) * (r + 78))}", "l", stroke_width=n(t * 1.5))
    f = 74
    dx, dy = FONDO[0] * f, FONDO[1] * f
    l = math.hypot(dx, dy)
    nx, ny = dy / l * r, -dx / l * r
    s += P(circ(0, 0, r + 14), "p") + P(circ(dx, dy, r - 10), "n") + P(poli((nx * .95, ny * .95), (nx * .95 + dx, ny * .95 + dy), (-nx * .95 + dx, -ny * .95 + dy), (-nx * .95, -ny * .95)), "n") + P(circ(0, 0, r - 10))
    c = f'<g transform="rotate({angulo})">' + P(rr(-44, -r + 10, 88, 2 * r - 20, 40)) + P(rr(-14, -r + 38, 28, 96, 14), "r" if color else "n") + "</g>"
    return s + c


def interruptor_luz(t, estado="arriba", logos=(), candado_=False, color=False, w=160, h=430, **_):
    """Un automático del cuadro de luces. estado: arriba (sigue encendido), medio o abajo (apagado)."""
    x, y = -w / 2, -h
    s = P(rr(x, y, w, h, 12))
    s += P(circ(0, y + 44, 20)) + P(f"M-9 {n(y + 53)}l18-18", "l")
    s += P(rr(-46, y + 92, 92, 176, 10), "n")
    ly = {"arriba": y + 98, "medio": y + 140, "abajo": y + 186}[estado]
    c = "r" if color else "p"
    if estado == "abajo":
        s += P(rr(-34, ly - 34, 68, 40, 6), c) + P(rr(-38, ly, 76, 76, 8), c)
    elif estado == "medio":
        s += P(rr(-38, ly, 76, 80, 8), c) + P(f"M-38 {n(ly + 40)}h76", "l")
    else:
        s += P(rr(-34, ly + 70, 68, 40, 6), c) + P(rr(-38, ly, 76, 76, 8), c)
    if logos:
        s += logo(logos[0], 0, y + h - 78, 96)
    return s


def candado(t, abierto=False, w=150, color=False, **_):
    h = w * .8
    s = P(f"M{pt(-w * .3, -h + 6)}v{n(-w * .3)}a{pt(w * .3, w * .3)} 0 0 1 {pt(w * .6, 0)}v{n(w * .3 if not abierto else w * .05)}", "l", stroke_width=n(t * 2.6))
    s += canto(-w / 2, -h, w, h, 18, 34) + P(rr(-w / 2, -h, w, h, 18), "r" if color else "p")
    return s + P(circ(0, -h * .58, 11), "n") + P(f"M0 {n(-h * .55)}v{n(h * .24)}", "l")


def boton(t, color=True, **_):
    """Botón gordo de seta sobre su caja. (0, 0) es el pie; se pulsa a 178 de alto."""
    s = canto(-130, -84, 260, 84, 16, 100) + P(rr(-130, -84, 260, 84, 16)) + P("M-104-44h60M-104-22h34", "l")
    return s + P("M-66-150C-66-196-24-220 32-220S130-196 130-150C130-138 80-128 32-128S-66-138-66-150Z", "r" if color else "p") + P("M-20-182C-6-192 10-196 30-196", "l")


def sobre(t, w=230, color=False, **_):
    h = w * .66
    x, y = -w / 2, -h / 2
    return canto(x, y, w, h, 10, 16) + P(rr(x, y, w, h, 10), "r" if color else "p") + P(f"M{pt(x + 6, y + 8)}L0 {n(y + h * .56)}L{pt(-x - 6, y + 8)}", "l")


def bolsa(t, w=210, h=240, logos=(), **_):
    x, y = -w / 2, 0
    s = P(f"M-46 {n(y + 6)}v-34c0-60 92-60 92 0v34", "l", stroke_width=n(t * 1.4))
    s += P(poli((x + w, y), (x + w + 34, y - 24), (x + w + 34, y + h - 24), (x + w, y + h)), "n") + P(rr(x, y, w, h, 6))
    return s + P("M-46 34v1M46 34v1", "l", stroke_width=n(t * 2))


def coche(t, color=False, logos=(), **_):
    """Coche de lado."""
    s = P("M-330-60C-344-130-320-168-250-178L-196-186L-120-276C-108-290-92-296-74-296H92C112-296 130-288 144-272L216-186L292-172C338-162 348-130 338-60Z")
    s += P("M-162-188L-100-262C-96-268-90-270-84-270H-14V-188ZM18-270H86C96-270 104-266 112-258L172-188H18Z", "n")
    s += P("M2-188V-66M34-150h40M-330-116h44M338-116h-40", "l") + P("M-330-62H338", "l")
    for x in (-206, 206):
        s += P(circ(x, -58, 62), "n") + P(circ(x, -58, 26))
    return s


def altavoz(t, color=True, **_):
    s = canto(-90, -260, 180, 260, 60, 50) + P(rr(-90, -260, 180, 260, 60)) + P("M-90-196h180", "l") + P("M-40-226h80", "lr" if color else "l", stroke_width=n(t * 1.6))
    return s + P("".join(f"M-54 {-150 + i * 40}h108" for i in range(3)), "l")


def hoja(t, w=230, h=300, datos=True, color=False, **_):
    """Un documento con texto."""
    c, x, y = 56, -w / 2, -h
    s = P(f"M{pt(x, y)}h{n(w - c)}l{pt(c, c)}v{n(h - c)}h{n(-w)}z") + P(f"M{pt(x + w - c, y)}v{n(c)}h{n(c)}z", "n")
    return s + renglones(x + 34, y + 62, [w * .4], t) + renglones(x + 34, y + 122, [w - 74, w - 74, w - 74, w - 130], t, 42, "lr" if color else "l")


def memoria(t, palabra="16 GB", color=True, w=620, h=150, **_):
    """Módulo de memoria RAM. (0, 0) es el centro del canto de abajo."""
    x = -w / 2
    s = canto(x, -h, w, h, 6, 26) + P(rr(x, -h, w, h, 6), "r" if color else "p")
    s += P("".join(f"M{pt(x + 26 + i * 26, -26)}V0" for i in range(int((w - 40) / 26)) if abs(i - 14) > .5), "l", stroke_width=n(t * .9))
    s += P(rr(x + 30, -h + 26, 96, 70, 6), "n") + P(rr(-x - 126, -h + 26, 96, 70, 6), "n") + P(rr(-164, -h + 20, 328, 84, 6)) + texto(0, -h + 88, palabra, 78)
    return s


def flecha(t, d, color=True, ancho=34, punta=None, **_):
    """Flecha gorda de manual siguiendo un camino; punta=(x, y, ángulo)."""
    x, y, a = punta
    q = math.radians(a)
    k = ancho * 1.5

    def r(u, v):
        return x + u * math.cos(q) - v * math.sin(q), y + u * math.sin(q) + v * math.cos(q)
    tri = poli(r(k * 1.25, 0), r(0, -k), r(0, k))
    return P(d, "ti", stroke_width=n(ancho + t), stroke_linecap="butt") + P(tri, "r" if color else "p") + P(d, "tr" if color else "tp", stroke_width=n(ancho - t), stroke_linecap="butt")


def ondas(t, x=0, y=0, n_=3, **_):
    """Sonido que va hacia la derecha."""
    return P("".join(f"M{pt(i * 46, -40 - i * 26)}Q{pt(34 + i * 62, 0)} {pt(i * 46, 40 + i * 26)}" for i in range(n_)), "l")


def llave(t, color=True, **_):
    """La llave Allen que viene con todos los muebles."""
    return P("M-150-10H110C140-10 150-26 150-50V-170", "l", stroke_width=n(t + 34), stroke_linecap="butt") + P("M-150-10H110C140-10 150-26 150-50V-170", "tr" if color else "tp", stroke_width=n(34 - t), stroke_linecap="butt") + P("M-150-27v34M133-170h34", "l")


def lapiz(t, color=True, largo=330, **_):
    """Un lápiz con la punta en (0, 0), inclinado como al escribir."""
    c = "r" if color else "p"
    s = P(f"M-30-74V{-largo}h60V-74L0 0z") + P(f"M-30-74V{-largo + 40}h60V-74l-15 14l-15-14l-15 14z", c) + P(f"M0-60V{-largo + 40}", "l")
    s += P(rr(-30, -largo - 36, 60, 76, 14)) + P(f"M-30 {-largo + 14}h60", "l", stroke_width=n(t * 1.6)) + P("M-11-28L0 0L11-28z", "n")
    return f'<g transform="rotate(38)">{s}</g>'


def bocadillo_logo(t, logos=(), color=False, **_):
    """Un globo con un logotipo dentro: lo que se oye. (0, 0) es el centro."""
    return bocadillo(-90, -74, 180, 140, t, "i", "r" if color else "p", 30) + logo(logos[0], 0, -4, 92)


def moneda(t, palabra="€", r=74, color=True, **_):
    return canto(-r, -r, 2 * r, 2 * r, r, 30) + P(circ(0, 0, r), "r" if color else "p") + texto(0, 34, palabra, 98, "xp" if color else "x")


# ---------------------------------------------------------------- piezas de escena (las que solo tienen sentido grandes)

def panel_lavadora(t, logos=(), angulo=-52, color=True, **_):
    """El frontal de una lavadora: el mando elige programa, y cada programa es una tarea. (0, 0) es el centro del mando.
    A la izquierda, lo que va mejor en el primer logotipo; a la derecha, lo del segundo."""
    s = P(rr(-2200, -1400, 4400, 3600, 0), "f") + P("M-2200-600H2200", "l") + P("M-2200 296H2200", "l")
    s += P(rr(-1640, -310, 520, 480, 24)) + P(rr(-1460, -120, 160, 40, 20), "n")  # cajetín del jabón
    s += P(rr(1100, -310, 520, 170, 16)) + P("".join(f"M{1150 + i * 86}-225h42" for i in range(5)), "l", stroke_width=n(t * 1.7))
    s += "".join(P(circ(1160 + i * 150, 40, 40)) for i in range(3))
    s += P(circ(30, 918, 580), "n") + P(circ(0, 940, 580)) + P(circ(0, 940, 440), "p") + P("M-300 700C-210 600-90 556 40 552M-236 742C-186 676-120 636-60 620", "l")
    s += mando(t, angulo, 226, (-106, -52, 52, 106), color)

    def en(a, r):
        return math.sin(math.radians(a)) * r, -math.cos(math.radians(a)) * r
    x, y = en(-52, 462)
    s += g(sobre(t, 200), x, y + 10)
    x, y = en(-106, 402)
    s += g(hoja(t / .62, 210, 270), x, y + 76, .62, t=t / .62)
    x, y = en(52, 462)
    s += canto(x - 92, y - 46, 184, 136, 8, 16) + P(rr(x - 92, y - 46, 184, 136, 8)) + P(circ(x - 40, y - 6, 15), "n") + P(f"M{pt(x - 78, y + 72)}l58-60 40 40 24-24 36 40", "l")
    x, y = en(106, 408)
    s += g(movil(t / .28, "vacia", fondo=60), x, y + 84, .28, t=t / .28)
    return s + logo(logos[0], -626, -56, 250) + logo(logos[1], 626, -56, 262)


def portatil_abierto(t, palabra="16 GB", color=True, **_):
    """Vista despiezada: la tapa con el teclado, la memoria y la base. (0, 0) es el centro de la memoria."""
    f, w = 330, 900
    dx, dy = FONDO[0] * f, FONDO[1] * f
    guia = {"stroke_dasharray": f"{n(t * .1)} {n(t * 2.4)}"}

    def plancha(yy, ww, grosor=28, r=0):
        x = -ww / 2 - dx / 2
        a, b, c, d = (x, yy - dy / 2), (x + ww, yy - dy / 2), (x + ww + dx, yy + dy / 2), (x + dx, yy + dy / 2)
        s = P(poli(b, c, (c[0], c[1] + grosor), (b[0], b[1] + grosor)), "n") + P(rr(a[0], a[1], ww, grosor, 0), "n") + P(poli(a, b, c, d))
        return s, lambda u, v: (x + u * ww + (1 - v) * dx, yy + dy / 2 - (1 - v) * 0 - v * dy)
    # base
    s, q = plancha(330, w, 46)
    s += P(poli(q(.03, .08), q(.97, .08), q(.97, .92), q(.03, .92)), "n")
    for i in range(3):
        u = .08 + i * .155
        s += P(poli(q(u, .5), q(u + .135, .5), q(u + .135, .84), q(u, .84)))
    s += P(poli(q(.6, .5), q(.92, .5), q(.92, .84), q(.6, .84)))
    fx, fy = q(.2, .28)
    s += P(circ(fx, fy, 76, 25)) + P(circ(fx, fy, 22, 8), "n")
    s += P(poli(q(.4, .2), q(.9, .2), q(.9, .34), q(.4, .34)), "r" if color else "p")
    # guías
    p1, p2 = q(.4, .26), q(.9, .26)
    s += P(f"M{pt(p1[0] + 10, 0)}V{n(p1[1])}M{pt(p2[0] - 70, 0)}V{n(p2[1])}", "l", **guia)
    # tapa
    a, qa = plancha(-250, w, 28)
    pa, pb = qa(.03, .97), qa(.985, .1)
    s += P(f"M{pt(pa[0], pa[1])}V{n(q(.03, .97)[1])}M{pt(pb[0], pb[1] + 60)}V{n(q(.985, .1)[1])}", "l", **guia)
    hy = -250 + dy / 2
    x = -w / 2 + dx / 2
    s += canto(x, hy - 560, w, 560, 30, 26) + P(rr(x, hy - 560, w, 560, 30)) + P(rr(x + 28, hy - 532, w - 56, 500, 8))
    s += P(f"M{pt(x + 560, hy - 60)}l150-210M{pt(x + 640, hy - 60)}l80-112", "l")
    s += a
    teclas = "".join(f"M{pt(*qa(.05, v))}L{pt(*qa(.95, v))}" for v in (.14, .3, .46))
    s += P(teclas, "l", stroke_width=n(t * 1.7), stroke_dasharray=f"{n(t * 2.8)} {n(t * 3.3)}") + P(poli(qa(.37, .62), qa(.63, .62), qa(.63, .9), qa(.37, .9)))
    return s + g(memoria(t / 1.18, palabra, color), 6, 84, 1.18, t=t / 1.18)


def tarjeta_sim(t, logos=(), color=True, w=360, h=330, **_):
    """La tarjeta que sale del móvil, con el logotipo de la aplicación. (0, 0) es el centro del lado derecho."""
    x, y = -w, -h / 2
    s = P(f"M{pt(x + 14, y + 26)}l40-22h{n(w - 86)}l44 44v{n(h - 70)}a16 16 0 0 1-16 16H{n(x + 14)}z", "n", transform=f"translate({pt(22, -15)})")
    s += P(f"M{pt(x, y + 16)}a16 16 0 0 1 16-16h{n(w - 72)}l56 56v{n(h - 72)}a16 16 0 0 1-16 16h{n(32 - w)}a16 16 0 0 1-16-16z")
    s += P(f"M{pt(x + w - 56, y)}l56 56v{n(h - 72)}a16 16 0 0 1-16 16h-40z", "r" if color else "p")
    return s + logo(logos[0], x + (w - 56) / 2, 0, 190)


def cuadro_luces(t, logos=(), estados=(), w=1120, h=640, **_):
    """El cuadro de luces de casa, con la puerta abierta. Un automático por aplicación. (0, 0) es el centro."""
    x, y = -w / 2, -h / 2
    s = canto(x, y, w, h, 26, 60)
    s += P(poli((x, y + 6), (x, y + h - 6), (x - 300, y + h + 120), (x - 300, y + 130))) + P(rr(x - 268, y + 330, 34, 120, 17), "n")
    s += P(rr(x, y, w, h, 26)) + P(rr(x + 44, y + 58, w - 88, h - 116, 14))
    s += P(f"M{pt(x + 44, 6)}h{n(w - 88)}M{pt(x + 44, 40)}h{n(w - 88)}", "l")
    n_, paso = len(logos), 172
    x0 = -(n_ * paso + 214) / 2
    # el general, más ancho y sin logotipo
    gx = x0 + 107
    s += P(rr(gx - 98, -226, 196, 452, 12)) + P(rr(gx - 66, -132, 132, 176, 10), "n") + P(rr(gx - 54, -126, 108, 76, 8)) + P(rr(gx - 50, -50, 100, 40, 6))
    s += P(circ(gx - 46, -180, 18), "l") + P(circ(gx + 46, -180, 18), "l") + renglones(gx - 58, 120, [116, 76], t, 42)
    for i, (l, e) in enumerate(zip(logos, estados)):
        cx = x0 + 214 + paso * (i + .5)
        s += g(interruptor_luz(t, {"si": "abajo", "medias": "medio", "no": "arriba"}[e], [l], color=e != "no", h=452), cx, 226)
        if e == "no":
            s += g(candado(t, w=104), cx, 74)
    return s


def bandeja_avion(t, **_):
    """La mesita plegable del asiento. (0, 0) es el centro del borde de delante."""
    return P("M700 34V900M860 34V900", "l", stroke_width=n(t * 2.4)) + tablero(t, 1500, 250, 40)


def expendedora(t, **_):
    """Una máquina que pide moneda: ranura, precio y botones. (0, 0) es el centro de la ranura."""
    s = canto(-420, -620, 640, 1500, 30, 90) + P(rr(-420, -620, 640, 1500, 30))
    s += P(rr(-360, -560, 520, 230, 16)) + P("M-310-470h150M-310-420h240", "l") + P(circ(76, -446, 52)) + P("M52-446l18 20 34-42", "l")
    s += P(rr(-96, -190, 192, 380, 24)) + P(rr(-20, -130, 40, 260, 16), "n")
    s += "".join(P(rr(-360, -190 + i * 132, 190, 96, 12)) + P(f"M-322 {-142 + i * 132}h{(110, 76, 96)[i]}", "l") for i in range(3))
    return s + P(rr(-360, 290, 520, 190, 16), "n") + P(rr(-320, 330, 440, 150, 8))


# Nombre → (función, dónde se la puede tocar)
PIEZAS = {
    "mano-pulsa": (mano_pulsa, {}), "mano-pellizca": (mano_pellizca, {}), "movil-en-mano": (mano_sostiene, {"pantalla": (0, -310)}),
    "movil": (movil, {"boton": (168, -400), "pantalla": (0, -310), "clavija": (0, 0)}), "portatil": (portatil, {"pantalla": (90, -370)}),
    "cartel": (cartel, {"iman": (0, -386), "centro": (0, -200)}), "iman": (iman, {}), "nota": (nota, {}), "nevera": (nevera, {}),
    "impresora": (impresora, {"boton": (188, -162)}), "microfono": (microfono, {}), "cable-de-red": (cable_red, {}), "cargador": (cargador, {}),
    "conector": (conector, {"agarre": (0, 112)}), "caja": (caja, {"boca": (115, -350)}), "video": (video, {}), "calendario": (calendario, {}),
    "ventanilla": (ventanilla, {}), "bandeja-avion": (bandeja_avion, {}), "tablero": (tablero, {}), "taza": (taza, {}), "mando": (mando, {}),
    "panel-lavadora": (panel_lavadora, {}), "portatil-despiezado": (portatil_abierto, {}), "tarjeta-sim": (tarjeta_sim, {"borde": (-14, 40)}),
    "cuadro-de-luces": (cuadro_luces, {}), "candado": (candado, {}), "boton": (boton, {"arriba": (32, -222)}), "sobre": (sobre, {}),
    "bolsa": (bolsa, {}), "coche": (coche, {}), "altavoz": (altavoz, {}), "hoja": (hoja, {}), "memoria": (memoria, {}), "moneda": (moneda, {}),
    "llave-allen": (llave, {}), "ventana": (ventana, {"rueda": (188, -262), "pestana": (-140, -290), "opcion": (150, -262), "guardar": (133, -84)}), "maquina-de-monedas": (expendedora, {}), "interruptor": (interruptor_luz, {}), "ondas": (ondas, {}),
    "lapiz": (lapiz, {}), "bocadillo-logo": (bocadillo_logo, {}),
}
