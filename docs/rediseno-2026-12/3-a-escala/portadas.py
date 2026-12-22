"""Portadas «A escala»: convierte los datos de una guía en formas planas que se cuentan o se miden.

Uso:  python3 portadas.py            (todas)
      python3 portadas.py <slug> …   (solo esas)
      python3 portadas.py --revisar  (comprueba los datos y no dibuja)

Lee portadas.json y escribe en portadas/:
  <slug>.svg, <slug>-alta.svg, <slug>-ancha.svg   las de la web (2-4 KB; cambian de tinta con el modo oscuro)
  <slug>-16x9.webp                                1600x900, para Google
  <slug>-og.jpg                                   1200x630, para redes

El programa SE NIEGA a dibujar si:
  - la frase de la que sale el dato no está en la guía;
  - un número del dibujo no aparece en esa frase (en cifra o en letra), o las piezas no suman;
  - la guía repite el tipo de dibujo o el color de la anterior.
"""
import calendar
import datetime as dt
import html
import io
import json
import math
import re
import sys
import time
import unicodedata
from pathlib import Path

AQUI = Path(__file__).resolve().parent
RAIZ = AQUI.parents[2]
SALIDA = AQUI / "portadas"

# Las tintas. En la web mandan las variables de estilo.css (de día y de noche); aquí, las de día.
TINTAS = {"papel": "#EEF1ED", "tinta": "#13231E", "verde": "#0A5C48", "rojo": "#C5351A", "cielo": "#78B9DA"}
FORMAS = {"": (1600, 900), "-alta": (1200, 1400), "-ancha": (2000, 800)}


class NoCuadra(Exception):
    """Los datos no permiten dibujar esta portada."""


# ------------------------------------------------------------------ el dibujo

class Letra:
    """Cifras convertidas en forma: así el SVG no necesita cargar ninguna letra."""

    def __init__(self, peso=800):
        from fontTools.ttLib import TTFont
        from fontTools.varLib.instancer import instantiateVariableFont
        f = TTFont(AQUI / "fuentes" / "jost.woff2")
        f.flavor = None
        self.f = instantiateVariableFont(f, {"wght": peso})
        self.glifos, self.cmap = self.f.getGlyphSet(), self.f.getBestCmap()
        self.alto = self.f["OS/2"].sCapHeight

    def medir(self, texto, cuerpo):
        """cuerpo = altura de las cifras en puntos del dibujo."""
        k = cuerpo / self.alto
        return sum(self.glifos[self.cmap[ord(c)]].width for c in texto) * k * 0.97

    def trazo(self, texto, x, y, cuerpo):
        from fontTools.pens.svgPathPen import SVGPathPen
        from fontTools.pens.transformPen import TransformPen
        k, d = cuerpo / self.alto, []
        for c in texto:
            g = self.glifos[self.cmap[ord(c)]]
            pluma = SVGPathPen(self.glifos, ntos=lambda v: f"{v:.0f}")
            g.draw(TransformPen(pluma, (k, 0, 0, -k, x, y)))
            d.append(pluma.getCommands())
            x += g.width * k * 0.97
        return "".join(d)


LETRA = None


class Lienzo:
    """Un campo de color y formas macizas encima. Sin líneas ni contornos."""

    def __init__(self, w, h, campo):
        global LETRA
        LETRA = LETRA or Letra()
        self.w, self.h, self.campo, self.piezas = w, h, campo, []
        self.rect(0, 0, w, h, campo)

    def _pon(self, forma, color):
        self.piezas.append(f'<{forma} style="fill:var(--p-{color},{TINTAS[color]})"/>')

    def rect(self, x, y, w, h, color, r=0):
        self._pon(f'rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}"' + (f' rx="{r:.1f}"' if r else ""), color)

    def disco(self, cx, cy, r, color):
        self._pon(f'circle cx="{cx:.1f}" cy="{cy:.1f}" r="{r:.1f}"', color)

    def poli(self, puntos, color):
        self._pon('polygon points="' + " ".join(f"{x:.1f},{y:.1f}" for x, y in puntos) + '"', color)

    def trazo(self, d, color):
        self._pon(f'path d="{d}"', color)

    def cifra(self, texto, x, y, cuerpo, color, ancla="izq"):
        """Escribe con la base en y. ancla: izq, centro o der."""
        w = LETRA.medir(texto, cuerpo)
        x -= {"izq": 0, "centro": w / 2, "der": w}[ancla]
        self.trazo(LETRA.trazo(texto, x, y, cuerpo), color)

    def logo(self, nombre, cx, cy, lado):
        import base64
        from PIL import Image
        im = Image.open(RAIZ / "scripts/imagenes/logos" / f"{nombre}.png").convert("RGBA")
        im.thumbnail((240, 240))
        b = io.BytesIO()
        im.save(b, "WEBP", quality=88)
        k = lado / max(im.size)
        w, h = im.width * k, im.height * k
        self.piezas.append(f'<image x="{cx - w / 2:.1f}" y="{cy - h / 2:.1f}" width="{w:.1f}" height="{h:.1f}" '
                           f'href="data:image/webp;base64,{base64.b64encode(b.getvalue()).decode()}"/>')

    def svg(self):
        return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {self.w} {self.h}" preserveAspectRatio="xMidYMid slice">'
                + "".join(self.piezas) + "</svg>")


# --- siluetas propias: macizas y rotundas. Todas caben en la caja (x, y, w, h).

def cruz(L, x, y, w, h, color, grueso=0.30):
    """Aspa maciza: «no»."""
    g = min(w, h) * grueso
    a = g / math.sqrt(2)
    L.poli([(x + a, y), (x + w / 2, y + h / 2 - a), (x + w - a, y), (x + w, y + a), (x + w / 2 + a, y + h / 2), (x + w, y + h - a),
            (x + w - a, y + h), (x + w / 2, y + h / 2 + a), (x + a, y + h), (x, y + h - a), (x + w / 2 - a, y + h / 2), (x, y + a)], color)


def cartel(L, x, y, w, h, color, fondo):
    """Una hoja con un diseño dentro: dos líneas de título y un sol saliendo por abajo."""
    L.rect(x, y, w, h, color)
    L.rect(x + w * 0.12, y + h * 0.09, w * 0.76, h * 0.105, fondo)
    L.rect(x + w * 0.12, y + h * 0.24, w * 0.44, h * 0.105, fondo)
    r = w * 0.38
    cx, y2 = x + w / 2, y + h
    L.trazo(f"M{cx - r:.1f} {y2:.1f}A{r:.1f} {r:.1f} 0 0 1 {cx + r:.1f} {y2:.1f}Z", fondo)


def huella(L, x, y, largo, color, espejo=False):
    """Una pisada hacia la derecha: suela y tacón."""
    k = largo / 100
    s = -1 if espejo else 1

    def p(d):
        def punto(m):
            return f"{x + float(m[1]) * k:.1f} {y + s * float(m[2]) * k * 1.22:.1f}"
        return re.sub(r"(-?[\d.]+),(-?[\d.]+)", punto, d)
    L.trazo(p("M38,-15 C52,-13 66,-19 80,-18 C94,-17 101,-7 100,3 C99,14 88,19 75,18 C61,17 50,12 38,12 Z"), color)
    L.trazo(p("M30,-15 L14,-14 C4,-13 0,-7 0,-1 C0,6 4,12 14,12 L30,12 Z"), color)


def movil(L, x, y, w, h, cuerpo, pantalla):
    """Devuelve la caja de la pantalla."""
    r = w * 0.13
    L.rect(x, y, w, h, cuerpo, r)
    m = w * 0.075
    caja = (x + m, y + w * 0.2, w - 2 * m, h - w * 0.2 - m)
    L.rect(*caja, pantalla)
    L.rect(x + w * 0.36, y + w * 0.075, w * 0.28, w * 0.055, L.campo, w * 0.0275)
    return caja


def rejilla(n, w, h, forma=1.0, hueco=0.12):
    """La rejilla en la que n piezas (ancho/alto = forma) salen más grandes. Devuelve columnas, filas y tamaño."""
    mejor = None
    for col in range(1, n + 1):
        fil = math.ceil(n / col)
        alto = min(h / fil, (w / col) / forma) * (1 - hueco)
        if not mejor or alto > mejor[2] + 0.5:
            mejor = (col, fil, alto)
    return mejor


# ------------------------------------------------------------------ las maneras de enseñar

def si_no(L, d):
    """Unas cuantas cosas: cuáles sí (cartel entero) y cuáles no (aspa)."""
    piezas = d["piezas"]
    n, si = len(piezas), sum(p["si"] for p in piezas)
    orden = sorted(piezas, key=lambda p: not p["si"])
    if L.w > L.h:
        # La cifra ocupa la primera columna; las piezas, la rejilla en la que salen más grandes.
        ancho_cifra = L.w * 0.25
        col, fil, _ = rejilla(n, L.w - ancho_cifra, L.h, 0.8)
        cw, ch = (L.w - ancho_cifra - L.h * 0.03) / col, L.h * 0.97 / fil
        sitios = [(ancho_cifra + c * cw, L.h * 0.015 + f * ch) for c in range(col) for f in range(fil)]
        pie = f"de {n}"
        c = min(L.h * 0.5, ancho_cifra * 0.62 / LETRA.medir(str(si), 1))
        c2 = min(L.h * 0.2, ancho_cifra * 0.74 / LETRA.medir(pie, 1))
        y = (L.h - c - c2 * 1.35) / 2 + c
        L.cifra(str(si), ancho_cifra * 0.54, y, c, "tinta", "centro")
        L.cifra(pie, ancho_cifra * 0.54, y + c2 * 1.35, c2, "tinta", "centro")
    else:
        franja = L.h * 0.17
        col, fil, _ = rejilla(n, L.w, L.h - franja, 0.8)
        cw, ch = L.w / col, (L.h - franja) / fil
        sitios = [(c * cw, f * ch) for f in range(fil) for c in range(col)]
        L.cifra(f"{si} de {n}", L.w / 2, L.h - franja * 0.32, franja * 0.52, "tinta", "centro")
    for p, (x, y) in zip(orden, sitios):
        ph = min(cw / 0.76, ch) * 0.88
        pw = ph * 0.76
        x, y = x + (cw - pw) / 2, y + (ch - ph) / 2
        if p["si"]:
            cartel(L, x, y, pw, ph, "verde", "papel")
        else:
            lado = min(cw, ch) * 0.8
            cruz(L, x + (pw - lado) / 2, y + (ph - lado) / 2, lado, lado, "rojo")


def reparto(L, d):
    """Un disco por tarea: cae en el lado que toca o, si vale para los dos, encima de la raya."""
    lados = d["lados"]
    cuantos = {k: sum(p["lado"] == k for p in d["piezas"]) for k in (*lados, "los dos")}
    medio, a, b = L.w / 2, "verde", "papel"
    L.rect(0, 0, medio, L.h, a)
    L.rect(medio, 0, medio, L.h, b)
    # Tres filas: arriba, los logotipos; debajo, los discos, apoyados en el suelo y a la misma escala.
    apaisado = L.w > L.h
    mayor = max(cuantos.values())
    alto = max(2, cuantos["los dos"]) if apaisado else mayor
    columnas = max(math.ceil(cuantos[k] / alto) for k in lados)
    paso = min(L.h / (alto + 1), L.w / (2 * columnas + 1.3))
    r = paso * 0.45
    base = L.h - (L.h - paso * (alto + 1)) * 0.5 - paso / 2

    def disco(cx, i, color):
        L.disco(cx, base - i * paso, r, color)
    for i in range(cuantos["los dos"]):
        y = base - i * paso
        L.trazo(f"M{medio:.1f} {y - r:.1f}A{r:.1f} {r:.1f} 0 0 0 {medio:.1f} {y + r:.1f}Z", b)
        L.trazo(f"M{medio:.1f} {y - r:.1f}A{r:.1f} {r:.1f} 0 0 1 {medio:.1f} {y + r:.1f}Z", a)
    for lado, signo, color in ((lados[0], -1, b), (lados[1], 1, a)):
        for i in range(cuantos[lado]):
            disco(medio + signo * paso * (1 + i // alto), i % alto, color)
    for k, signo in ((0, -1), (1, 1)):
        L.logo(d["logos"][k], medio + signo * paso * (columnas + 1) / 2, base - alto * paso, r * 1.9)


def parte(L, d):
    """Un móvil con su memoria a escala: un bloque por GB y, lleno, lo que ocupa el modelo."""
    total, ocupa = d["total"], d["ocupa"]
    if L.w > L.h:
        w = min(L.h * 0.92, L.w * 0.52)
        x, y = L.w - w - L.w * 0.055, L.h * 0.06
        c = min(L.h * 0.6, x * 0.66 / LETRA.medir(str(total), 1))
        L.cifra(str(total), x / 2, L.h * 0.5 + c * 0.36, c, "papel", "centro")
        L.cifra(d["unidad"], x / 2, L.h * 0.5 + c * 0.36 + c * 0.42, c * 0.27, "papel", "centro")
    else:
        w = L.w * 0.84
        x, y = L.w * 0.08, L.h * 0.27
        L.cifra(f"{total} {d['unidad']}", L.w / 2, L.h * 0.2, L.h * 0.13, "papel", "centro")
    px, py, pw, _ = movil(L, x, y, w, L.h * 1.5, "tinta", "tinta")
    g = L.h * 0.014
    alto = (L.h - py - g) / total  # la pantalla que se ve es toda la memoria: un bloque por GB
    for i in range(total):
        fondo = L.h - g - i * alto
        lleno = max(0, min(1, ocupa - i)) * (alto - g)
        L.rect(px, fondo - (alto - g), pw, alto - g, "papel")
        if lleno:
            L.rect(px, fondo - lleno, pw, lleno, "cielo")


def tamanos(L, d):
    """Bloques con el área que les toca. Si cada uno dobla al anterior, encajan como un juego de piezas."""
    v = d["valores"]
    colores = d["colores"]
    letra = {"verde": "papel", "rojo": "papel", "tinta": "papel", "cielo": "tinta", "papel": "tinta"}
    cajas = []
    if len(v) == 3 and v[1] == 2 * v[0] and v[2] == 4 * v[0] and L.w > L.h * 1.6:
        u = min(L.w / 4, L.h / 2)
        x = (L.w - 4 * u) / 2
        cajas = [(x, L.h - u, u, u), (x + u, L.h - 2 * u, u, 2 * u), (x + 2 * u, L.h - 2 * u, 2 * u, 2 * u)]
        if x > 1:  # a sangre: los de los lados llegan al borde sin cambiar de altura
            k = L.w / (4 * u)
            cajas = [(0, L.h - u, u * k, u), (u * k, L.h - 2 * u, u * k, 2 * u), (2 * u * k, L.h - 2 * u, 2 * u * k, 2 * u)]
    else:
        # Mosaico: el mayor ocupa su parte del lienzo y los demás se reparten el resto.
        x, y, w, h, resto = 0, 0, L.w, L.h, sum(v)
        for i, valor in reversed(list(enumerate(v))):
            if i == 0:
                cajas.insert(0, (x, y, w, h))
            elif w >= h:
                a = w * valor / resto
                cajas.insert(0, (x + w - a, y, a, h))
                w -= a
            else:
                a = h * valor / resto
                cajas.insert(0, (x, y + h - a, w, a))
                h -= a
            resto -= valor
    for valor, color, (x, y, w, h) in zip(v, colores, cajas):
        L.rect(x, y, w + 0.6, h, color)
        c = min(h * 0.5, w * 0.62 / max(1, LETRA.medir(str(valor), 1)))
        L.cifra(str(valor), x + w / 2, y + h / 2 + c * 0.38, c, letra[color], "centro")
        L.cifra(d["unidad"], x + w / 2, y + h / 2 + c * 0.38 + c * 0.42, c * 0.24, letra[color], "centro")


def calendario(L, d):
    """El mes entero: días sueltos antes de la fecha y, desde ella, un solo bloque."""
    f = dt.date.fromisoformat(d["fecha"])
    primero, dias = calendar.monthrange(f.year, f.month)
    filas = math.ceil((primero + dias) / 7)
    cw, ch = L.w / 7, L.h / filas
    g = min(cw, ch) * 0.06
    for n in range(1, dias + 1):
        c, r = (primero + n - 1) % 7, (primero + n - 1) // 7
        if n < f.day:
            L.rect(c * cw + g, r * ch + g, cw - 2 * g, ch - 2 * g, d["antes"])
    c, r = (primero + f.day - 1) % 7, (primero + f.day - 1) // 7
    L.rect(c * cw, r * ch, L.w - c * cw, ch + 1, d["despues"])
    if r + 1 < filas:
        L.rect(0, (r + 1) * ch - 0.5, L.w, L.h - (r + 1) * ch + 0.5, d["despues"])
    cuerpo = min(ch * 0.62, cw * 0.74 / LETRA.medir(str(f.day), 1))
    L.cifra(str(f.day), (c + 0.5) * cw, (r + 0.5) * ch + cuerpo / 2, cuerpo, "papel", "centro")


def pasos(L, d):
    """Tantas pisadas como pasos. La última cambia de color si es la que importa."""
    n = len(d["piezas"])
    if L.w > L.h:
        largo = min(L.w / (n * 0.55 + 0.42), L.h * 0.92)
        paso = (L.w - largo) / (n - 1) * 0.94
        ini = (L.w - largo - paso * (n - 1)) / 2
        for i in range(n):
            izq = i % 2 == 0
            huella(L, ini + i * paso, L.h * (0.27 if izq else 0.73), largo, "cielo" if i == n - 1 else "papel", espejo=not izq)
    else:
        largo = L.w * 0.62
        for i in range(n):
            izq = i % 2 == 0
            y = L.h * (0.14 + 0.72 * i / (n - 1))
            huella(L, L.w * (0.05 if izq else 0.33), y, largo, "cielo" if i == n - 1 else "papel", espejo=not izq)


def de_cada(L, d):
    """Una página de texto con 100 palabras (macizas). Las que fallan, en rojo; las que a veces, a media altura."""
    total, seguro, quiza = d["total"], d["desde"], d["hasta"]
    anchos = [max(2.2, len(p)) for p in re.findall(r"\w+", texto_guia(d["slug"]))[40:40 + total]]
    filas = max(5, round(math.sqrt(total * L.h / L.w * 1.9)))
    alto = L.h / filas
    g = alto * 0.3
    # Se reparten en filas de peso parecido, sin partir palabras.
    meta, lineas, linea, suma, quedan = sum(anchos) / filas, [], [], 0, filas
    for i, a in enumerate(anchos):
        linea.append((i, a))
        suma += a
        if suma >= meta and quedan > 1:
            lineas.append(linea)
            linea, suma, quedan = [], 0, quedan - 1
            meta = sum(anchos[i + 1:]) / quedan
    lineas.append(linea)
    # Los fallos, repartidos por la página de forma fija (siempre salen en el mismo sitio).
    malas = [round((k + 0.62) * total / quiza) for k in range(quiza)]
    flojas = set(malas[1::2][:quiza - seguro])
    pintadas = 0
    for r, linea in enumerate(lineas):
        sangria = L.w * 0.025
        libre = L.w - 2 * sangria - g * 0.7 * (len(linea) - 1)
        k = libre / sum(a for _, a in linea)
        x = sangria
        for i, a in linea:
            y, h = r * alto + g / 2, alto - g
            if i in flojas:
                L.rect(x, y + h / 2, a * k, h / 2, "rojo")
            else:
                L.rect(x, y, a * k, h, "rojo" if i in malas else "tinta")
            pintadas += 1
            x += a * k + g * 0.7
    if pintadas != total:
        raise NoCuadra(f"han salido {pintadas} palabras y tenían que ser {total}")


def puertas(L, d):
    """Tantas puertas como caminos; con una abierta basta."""
    n, abierta = len(d["piezas"]), d["abierta"]
    filas = 1 if L.w > L.h else 2
    col = math.ceil(n / filas)
    cw, ch = L.w / col, L.h / filas
    for i in range(n):
        c, f = i % col, i // col
        w = cw * 0.68
        h = ch * 0.86
        x, y = c * cw + (cw - w) / 2, (f + 1) * ch - h
        if i + 1 == abierta:
            L.rect(x, y, w, h, "papel")
            v = w * 0.42
            L.poli([(x, y), (x + v, y + h * 0.1), (x + v, y + h * 1.0 + h * 0.0), (x, y + h)], "verde")
            L.disco(x + v * 0.78, y + h * 0.55, w * 0.045, L.campo)
        else:
            L.rect(x, y, w, h, "tinta")
            L.disco(x + w * 0.82, y + h * 0.53, w * 0.065, L.campo)


def llegadas(L, d):
    """Una banda por país: empieza el día que llegó y acaba el día de la consulta. Los largos son días."""
    hasta = dt.date.fromisoformat(d["hasta"])
    p = [(q["color"], (hasta - dt.date.fromisoformat(q["fecha"])).days) for q in d["piezas"]]
    maximo = p[0][1]
    alto = L.h / len(p)
    for i, (color, dias) in enumerate(p):
        w = L.w * dias / maximo
        L.rect(L.w - w, i * alto, w, alto + 0.6, color)
    f = dt.date.fromisoformat(d["piezas"][-1]["fecha"])
    libre = L.w * (1 - p[-1][1] / maximo)
    rotulo = f"{f.day} {'ene feb mar abr may jun jul ago sep oct nov dic'.split()[f.month - 1]}"
    c = min(alto * 0.6, libre * 0.86 / LETRA.medir(rotulo, 1))
    L.cifra(rotulo, libre - L.w * 0.03, L.h - alto / 2 + c / 2, c, d["tinta_cifra"], "der")


def contar(L, d):
    """Todas las piezas, una por una; llenas, las que sí."""
    total, si = d["total"], d["si"]
    ancha = L.w > L.h
    # Rejilla casi cuadrada a sangre: la que deja menos sitio vacío.
    col = min(range(3, total), key=lambda c: abs((L.w / c) - (L.h / math.ceil(total / c))))
    fil = math.ceil(total / col)
    if ancha:  # se llena por columnas: que no sobre ninguna
        col = math.ceil(total / fil)
    cw, ch = L.w / col, L.h / fil
    lado = min(cw, ch)
    for i in range(total):
        c, f = (i // fil, i % fil) if ancha else (i % col, i // col)
        if i >= si:
            m = lado * 0.42
            L.rect(c * cw + (cw - m) / 2, f * ch + (ch - m) / 2, m, m, "tinta")
    # La cifra va dentro del bloque lleno.
    llenas = si // fil if ancha else si // col
    if ancha:
        w, h = llenas * cw, L.h
        L.rect(0, 0, w + 1, h, "verde")
        L.rect(w - 1, 0, cw + 1, si % fil * ch, "verde")
    else:
        w, h = L.w, llenas * ch
        L.rect(0, 0, w, h + 1, "verde")
        L.rect(0, h - 1, si % col * cw, ch + 1, "verde")
    c = min(h * 0.5, w * 0.84 / LETRA.medir(str(si), 1))
    L.cifra(str(si), w / 2, h / 2 + c * 0.36, c, "papel", "centro")
    L.cifra(f"de {total}", w / 2, h / 2 + c * 0.36 + c * 0.44, c * 0.27, "papel", "centro")


TIPOS = {"si-no": si_no, "reparto": reparto, "parte": parte, "tamanos": tamanos, "calendario": calendario, "pasos": pasos,
         "de-cada": de_cada, "puertas": puertas, "llegadas": llegadas, "contar": contar}


# ------------------------------------------------------------------ comprobar antes de dibujar

PALABRAS = {0: "cero", 1: "un|una|uno", 2: "dos", 3: "tres", 4: "cuatro", 5: "cinco", 6: "seis", 7: "siete", 8: "ocho", 9: "nueve", 10: "diez"}
MESES = "enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre".split()


def llano(t):
    """Sin etiquetas, tildes, signos ni espacios de más: para comparar frases."""
    t = html.unescape(re.sub(r"<[^>]+>", " ", re.sub(r"\{\"\s*\"\}", " ", t)))
    t = unicodedata.normalize("NFD", t.lower())
    t = "".join(c for c in t if not unicodedata.combining(c))
    return " ".join(re.findall(r"[a-z0-9]+(?:[.,][0-9]+)*|/[a-z-]+", t))


_GUIAS = {}


def texto_guia(slug):
    """El texto de la guía: su fichero .astro y, si una cifra la calcula la web al construirse, la página ya hecha."""
    if slug not in _GUIAS:
        t = (RAIZ / "src/pages/blog" / f"{slug}.astro").read_text(encoding="utf-8")
        t = re.sub(r"(?s)^---.*?\n---\n", " ", t, count=1)
        hecha = AQUI.parent / "contenido" / "articulo.main.html"
        if slug == "como-quitar-la-ia" and hecha.exists():
            t += hecha.read_text(encoding="utf-8")
        _GUIAS[slug] = llano(t)
    return _GUIAS[slug]


def esta(slug, frase):
    if not frase or f" {llano(frase)} " not in f" {texto_guia(slug)} ":
        raise NoCuadra(f"esta frase no está en la guía: «{frase}»")


def dice(frase, *numeros):
    """La frase tiene que decir cada número, en cifra o en letra."""
    f = f" {llano(frase)} "
    for n in numeros:
        formas = {str(n), str(n).replace(".", ",")}
        if isinstance(n, int) and n in PALABRAS:
            formas |= set(PALABRAS[n].split("|"))
        if not any(re.search(rf"(?<![\d.,]){re.escape(x)}(?![\d]|[.,]\d)", f) for x in formas):
            raise NoCuadra(f"la frase no dice «{n}»: «{frase}»")


def dice_fecha(frase, iso):
    f = dt.date.fromisoformat(iso)
    if f"{f.day} de {MESES[f.month - 1]}" not in llano(frase):
        raise NoCuadra(f"la frase no dice el {f.day} de {MESES[f.month - 1]}: «{frase}»")


def comprobar(p, anterior):
    d, slug, tipo = p["dato"], p["slug"], p["tipo"]
    if tipo not in TIPOS:
        raise NoCuadra(f"no conozco el tipo «{tipo}». Hay: {', '.join(TIPOS)}")
    if p["campo"] not in TINTAS:
        raise NoCuadra(f"el campo «{p['campo']}» no es una de las tintas: {', '.join(TINTAS)}")
    if anterior:
        if anterior["tipo"] == tipo:
            raise NoCuadra(f"la guía de al lado ({anterior['slug']}) ya usa el tipo «{tipo}»: elige otro dato")
        if anterior["domina"] == p["domina"]:
            raise NoCuadra(f"la guía de al lado ({anterior['slug']}) ya es de color {p['domina']}")
    if not p.get("alt") or len(p["alt"]) < 30:
        raise NoCuadra("falta el texto alternativo (alt), que dice con palabras lo que enseña el dibujo")
    frase = p.get("frase", "")
    esta(slug, frase)
    piezas = d.get("piezas", [])
    for q in piezas:  # cada pieza trae su frase
        esta(slug, q.get("frase", ""))
    if len({llano(q["frase"]) for q in piezas}) != len(piezas):
        raise NoCuadra("hay dos piezas con la misma frase: se contaría dos veces lo mismo")
    if tipo in ("si-no", "reparto", "pasos", "puertas", "llegadas") and len(piezas) < 2:
        raise NoCuadra("faltan las piezas: hacen falta al menos dos, cada una con su frase")
    if tipo == "si-no":  # la frase de cada pieza acaba en Sí o en No, y tiene que coincidir
        for q in piezas:
            if not llano(q["frase"]).endswith(" si" if q["si"] else " no"):
                raise NoCuadra(f"la pieza está puesta como «{'sí' if q['si'] else 'no'}» y su frase no acaba así: «{q['frase']}»")
    if tipo == "reparto":  # si la frase nombra a uno solo, la pieza es suya
        for q in piezas:
            nombra = [x for x in d["lados"] if llano(x) in llano(q["frase"])]
            if (nombra if len(nombra) == 1 else ["los dos"]) != [q["lado"]]:
                raise NoCuadra(f"la pieza está puesta en «{q['lado']}» y su frase dice otra cosa: «{q['frase']}»")
    if tipo == "si-no" and not 0 < sum(q["si"] for q in piezas) < len(piezas):
        raise NoCuadra("tiene que haber alguna pieza que sí y alguna que no")
    if tipo == "reparto" and any(q["lado"] not in [*d["lados"], "los dos"] for q in piezas):
        raise NoCuadra("hay una pieza que no es de ningún lado")
    if tipo == "parte":
        dice(frase, d["total"])
        esta(slug, d["frase_ocupa"])
        dice(d["frase_ocupa"], d["ocupa"])
        if not 0 < d["ocupa"] < d["total"]:
            raise NoCuadra(f"lo que ocupa ({d['ocupa']}) no cabe en el total ({d['total']})")
    if tipo == "tamanos":
        for v, f in zip(d["valores"], d["frases"], strict=True):
            esta(slug, f)
            dice(f, v)
        if d["valores"] != sorted(d["valores"]) or min(d["valores"]) <= 0:
            raise NoCuadra("los tamaños van de menor a mayor")
    if tipo == "calendario":
        dice_fecha(frase, d["fecha"])
    if tipo == "de-cada":
        dice(frase, d["desde"], d["hasta"], d["total"])
        if not 0 < d["desde"] <= d["hasta"] < d["total"]:
            raise NoCuadra("los que fallan no pueden ser más que el total")
    if tipo == "puertas":
        dice(frase, len(piezas))
        if not 1 <= d["abierta"] <= len(piezas):
            raise NoCuadra("la puerta abierta no existe")
    if tipo == "llegadas":
        for q in piezas:
            dice_fecha(q["frase"], q["fecha"])
        dice_fecha(d["frase_hasta"], d["hasta"])
        esta(slug, d["frase_hasta"])
        fechas = [q["fecha"] for q in piezas] + [d["hasta"]]
        if fechas != sorted(fechas):
            raise NoCuadra("las fechas van de la más antigua a la más nueva")
    if tipo == "contar":
        dice(frase, d["total"], d["si"])
        if not 0 < d["si"] < d["total"]:
            raise NoCuadra("las llenas no pueden ser más que el total")


# ------------------------------------------------------------------ guardar

def dibujar(p, w, h):
    L = Lienzo(w, h, p["campo"])
    TIPOS[p["tipo"]](L, {**p["dato"], "slug": p["slug"]})
    return L.svg()


def fotos(portadas):
    """Pasa los SVG a imagen con el navegador que ya usa el repositorio."""
    from PIL import Image
    from playwright.sync_api import sync_playwright
    sys.path.insert(0, str(RAIZ / "scripts/imagenes"))
    from comun import abrir_navegador
    with sync_playwright() as pw:
        nav = abrir_navegador(pw)
        pag = nav.new_page()
        for p in portadas:
            for sufijo, w, h in (("-16x9.webp", 1600, 900), ("-og.jpg", 1200, 630)):
                pag.set_viewport_size({"width": w, "height": h})
                pag.set_content("<style>*{margin:0}svg{display:block;width:100vw;height:100vh}</style>" + dibujar(p, w, h))
                im = Image.open(io.BytesIO(pag.screenshot())).convert("RGB")
                f = SALIDA / f"{p['slug']}{sufijo}"
                im.save(f, quality=90, **({"method": 6} if sufijo.endswith("webp") else {"optimize": True, "subsampling": 0}))
                if sufijo == "-og.jpg" and f.stat().st_size > 200_000:
                    raise NoCuadra(f"{f.name} pesa más de 200 KB")
        nav.close()


def main():
    todas = json.loads((AQUI / "portadas.json").read_text(encoding="utf-8"))["portadas"]
    pedidas = [a for a in sys.argv[1:] if not a.startswith("--")]
    mal, buenas = 0, []
    for i, p in enumerate(todas):
        try:
            comprobar(p, todas[i - 1] if i else None)
            buenas.append(p)
        except (NoCuadra, KeyError) as e:
            mal += 1
            print(f"✗ {p['slug']}: no la dibujo; {e if isinstance(e, NoCuadra) else f'falta el campo {e}'}")
    buenas = [p for p in buenas if not pedidas or p["slug"] in pedidas]
    if "--revisar" not in sys.argv:
        SALIDA.mkdir(exist_ok=True)
        t = time.time()
        for p in buenas:
            for sufijo, (w, h) in FORMAS.items():
                (SALIDA / f"{p['slug']}{sufijo}.svg").write_text(dibujar(p, w, h), encoding="utf-8")
        fotos(buenas)
        for p in buenas:
            print(f"✓ {p['slug']}: {p['tipo']}, {p['domina']}")
        print(f"{len(buenas)} portadas en {time.time() - t:.1f} s")
    else:
        print(f"{len(buenas)} portadas con los datos bien")
    raise SystemExit(1 if mal else 0)


if __name__ == "__main__":
    main()
