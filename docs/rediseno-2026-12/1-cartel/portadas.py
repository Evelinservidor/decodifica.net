"""Hace las portadas-cartel a partir de portadas.json.  Uso:  python3 portadas.py            (todas)
                                                              python3 portadas.py claude-o-gemini   (solo esa)
                                                              python3 portadas.py --mural       (además, portadas/_mural.webp para verlas juntas)

Quien lo usa solo escribe palabras. El programa decide el resto:
- QUÉ CARTEL ES sale de los campos que hayas rellenado, no de un sorteo:
    "pregunta" + "respuesta"      → la pregunta arriba y la respuesta enorme
    "uno" + "otro"                → duelo: papel partido, cada nombre en su lado
    "cifra" (+ "junto") + "texto" → la cifra manda
    "dia" + "mes" + "texto"       → la fecha manda, como en un cartel de fiestas
    "aviso" + "remate"            → aviso: el error en negro y el remate en grande
    "filas" (+ "cabecera")        → lista: cada fila, dos casillas
    "lineas"                      → pregón: la frase, y ya está
- DÓNDE SE PARTE cada frase, cuánto mide cada línea y qué anchura de letra lleva: prueba todas las maneras de partirla y se
  queda con la que llena mejor el papel. Si quieres mandar tú, pon « / » donde deba partirse.
- EL COLOR sale del tema de la guía (web.json).
Los logotipos entran como una palabra más: {claude}, {whatsapp}… (ficheros de scripts/imagenes/logos).

Por guía salen, en portadas/: <slug>.svg (la de la web, 5:4), <slug>-alta.svg (4:5) y <slug>-ancha.svg (8:5) para los demás
huecos de la pared, <slug>-og.jpg (1200x630, redes) y <slug>-16x9.webp (1600x900, una palabra o cifra, para Google).
Antes de imprimir comprueba que la frase del campo "de_donde_sale" está de verdad en la guía.
"""
import base64
import html
import io
import itertools
import json
import math
import re
import sys
import time
from functools import lru_cache
from pathlib import Path

from PIL import Image

AQUI = Path(__file__).resolve().parent
RAIZ = AQUI.parents[2]
sys.path[:0] = [str(AQUI), str(RAIZ / "scripts" / "imagenes")]
import imprenta  # noqa: E402

LOGOS = RAIZ / "scripts" / "imagenes" / "logos"
SALIDA = AQUI / "portadas"
TINTA = "#17120F"
# Un papel por tema. «segunda» es la segunda tinta, la que mejor se lee sobre ese papel.
PAPELES = {
    "chatbots": {"papel": "#FFCE1F", "segunda": "#C81E12"},     # amarillo
    "local": {"papel": "#62CB8C", "segunda": "#0B4A35"},        # verde
    "automatizar": {"papel": "#FF8B3D", "segunda": "#7A1208"},  # naranja
    "oficina": {"papel": "#FF9DB8", "segunda": "#B00F2B"},      # rosa
    "crear": {"papel": "#7CC6F0", "segunda": "#123C8C"},        # azul
}
FORMATOS = {"": (1000, 800), "-alta": (800, 1000), "-ancha": (1200, 750)}
FLOJAS = {"DE", "LA", "EL", "LO", "LAS", "LOS", "UN", "UNA", "A", "Y", "O", "EN", "CON", "SU", "TU", "TUS", "SE", "QUE", "SIN", "ES", "PARA", "POR", "DEL", "AL"}


# --- Piezas: una línea, una pila de líneas, dos casillas -----------------------------------------------------------------

@lru_cache(None)
def logo(nombre: str):
    """(proporción, datos) del logotipo, encogido a lo que se ve pero sin tocarle la forma ni el color."""
    im = Image.open(LOGOS / f"{nombre}.png").convert("RGBA")
    im = im.crop(im.getchannel("A").getbbox())
    im.thumbnail((320, 320), Image.LANCZOS)
    b = io.BytesIO()
    im.save(b, "WEBP", quality=84, method=6)
    return im.width / im.height, "data:image/webp;base64," + base64.b64encode(b.getvalue()).decode()


class Linea:
    """Una línea que llena el ancho. Los {logos} cuentan como palabras del mismo alto que las letras."""
    HUECO = 0.2  # blanco entre logotipo y palabra, en altos de letra

    def __init__(self, texto, peso=1.0, color=None):
        self.partes = [p.strip() for p in re.split(r"(\{[^}]+\})", texto.upper()) if p.strip()]
        self.texto, self.peso, self.color = texto, peso, color
        self.fijo = sum(logo(p[1:-1].lower())[0] for p in self.partes if p[0] == "{") + self.HUECO * (len(self.partes) - 1)

    def prop(self, w):
        return self.fijo + sum(imprenta.proporcion(p, w) for p in self.partes if p[0] != "{")

    @lru_cache(None)
    def _topes(self):
        return self.prop(imprenta.ESTRECHA), self.prop(imprenta.ANCHA)

    def altos(self, ancho):
        a, b = self._topes()
        return ancho / b, ancho / a

    def pintar(self, x, y, ancho, alto, tinta):
        color = self.color or tinta
        a, b = float(imprenta.ESTRECHA), float(imprenta.ANCHA)
        for _ in range(16):
            m = (a + b) / 2
            a, b = (a, m) if self.prop(m) * alto > ancho else (m, b)
        x += (ancho - self.prop(a) * alto) / 2
        trozos = []
        for p in self.partes:
            if p[0] == "{":
                r, datos = logo(p[1:-1].lower())
                trozos.append(f'<image x="{x:.1f}" y="{y:.1f}" width="{r * alto:.1f}" height="{alto:.1f}" href="{datos}"/>')
                x += (r + self.HUECO) * alto
            else:
                largo = imprenta.proporcion(p, a) * alto
                trozos.append(f'<path fill="{color}" d="{imprenta.trazo(p, x, y, largo, alto)}"/>')
                x += largo + self.HUECO * alto
        return "".join(trozos)


class Pila:
    """Líneas una encima de otra que llenan un hueco de lado a lado y de arriba abajo."""

    def __init__(self, piezas, hueco, peso=1.0):
        self.piezas, self.hueco, self.peso = piezas, hueco, peso

    def _blanco(self):
        return self.hueco * (len(self.piezas) - 1)

    def altos(self, ancho):
        r = [p.altos(ancho) for p in self.piezas]
        return sum(a for a, _ in r) + self._blanco(), sum(b for _, b in r) + self._blanco()

    def repartir(self, ancho, alto):
        r = [p.altos(ancho) for p in self.piezas]
        util = alto - self._blanco()
        a, b = 0.0, 40.0 * alto
        for _ in range(40):
            m = (a + b) / 2
            if sum(min(max(m * p.peso, lo), hi) for p, (lo, hi) in zip(self.piezas, r)) > util:
                b = m
            else:
                a = m
        return [min(max(a * p.peso, lo), hi) for p, (lo, hi) in zip(self.piezas, r)], a

    def pintar(self, x, y, ancho, alto, tinta):
        hs, _ = self.repartir(ancho, alto)
        sobra = alto - sum(hs) - self._blanco()
        encoge = 1.0
        if sobra < -1:  # no cabe ni con la letra más ancha: se encoge todo un poco y se centra
            encoge = (alto - self._blanco()) / sum(hs)
            hs, sobra = [h * encoge for h in hs], 0
        extra = sobra / (len(hs) + 1)
        y += extra
        t = ""
        for p, h in zip(self.piezas, hs):
            t += p.pintar(x + ancho * (1 - encoge) / 2, y, ancho * encoge, h, tinta)
            y += h + self.hueco + extra
        return t

    def nota(self, ancho, alto):
        """Cuánto se aparta de lo ideal (0 = perfecto). Sirve para elegir por dónde se parten las frases."""
        hs, a = self.repartir(ancho, alto)
        falta = abs(alto - sum(hs) - self._blanco()) / alto
        n = 14 * falta
        for p, h in zip(self.piezas, hs):
            n += abs(math.log(h / max(1e-6, a * p.peso))) * 0.5
            if isinstance(p, (Par, Pila)):
                n += p.nota(ancho, h) if hasattr(p, "nota") else 0
            elif isinstance(p, Linea):
                lo, hi = p.altos(ancho)
                n += 0.35 * (h / hi) ** 6  # letra al límite de estrecha: se lee peor
        return n


class Par:
    """Dos casillas a la misma altura (cifra y su unidad, nombre y veredicto…)."""

    def __init__(self, izq, der, hueco, peso=1.0, reparto=0.5, fondo=None):
        self.izq, self.der, self.hueco, self.peso, self.reparto = izq, der, hueco, peso, reparto
        self.fondo = fondo  # (cartel, casilla): esa casilla va en negro, sangrando hasta el borde
        self.fijo = None  # para que las casillas de una lista caigan todas en la misma vertical

    @lru_cache(None)
    def _corte(self, ancho, alto):
        mejor = None
        for i in [self.fijo] if self.fijo else range(12, 89):
            wi = (ancho - self.hueco) * i / 100
            wd = ancho - self.hueco - wi
            fuera = 0
            for p, w in ((self.izq, wi), (self.der, wd)):
                lo, hi = p.altos(w)
                fuera += max(0, lo - alto) / alto + max(0, alto - hi) / alto
            n = fuera * 30 + abs(i / 100 - self.reparto)
            if mejor is None or n < mejor[0]:
                mejor = (n, wi, wd, fuera)
        return mejor

    @lru_cache(None)
    def altos(self, ancho):
        if self.fijo:
            wi = (ancho - self.hueco) * self.fijo / 100
            (a, b), (c, d) = self.izq.altos(wi), self.der.altos(ancho - self.hueco - wi)
            return max(a, c), max(min(b, d), max(a, c))
        buenos = [h for h in range(20, 1200, 10) if self._corte(ancho, h)[3] < 0.002]
        return (buenos[0], buenos[-1]) if buenos else (ancho * 0.2, ancho * 0.25)

    def pintar(self, x, y, ancho, alto, tinta):
        _, wi, wd, _ = self._corte(ancho, alto)
        t = ""
        for i, (p, px, w) in enumerate(((self.izq, x, wi), (self.der, x + wi + self.hueco, wd))):
            p, letra = p if isinstance(p, Pila) else Pila([p], 0), tinta
            if self.fondo and self.fondo[1] == i:
                c, m = self.fondo[0], self.hueco / 2
                t += f'<path fill="{TINTA}" d="M{px - m:.1f} {y - m - .5:.1f}h{w + 2 * m:.1f}v{alto + 2 * m + 1:.1f}h{-w - 2 * m:.1f}z"/>'
                letra = c.papel
            t += p.pintar(px, y, w, alto, letra)
        return t


# --- Partir las frases ---------------------------------------------------------------------------------------------------

def particiones(texto, maximo=4, peso=1.0, color=None):
    """Todas las maneras razonables de partir la frase en líneas. Con « / » manda quien escribe."""
    if " / " in texto:
        return [[Linea(t, peso, color) for t in texto.split(" / ")]]
    pal = re.findall(r"\{[^}]+\}|[^\s{}]+", texto)
    # Un logotipo no se separa de su nombre.
    unidas = []
    for p in pal:
        if unidas and unidas[-1].startswith("{") and unidas[-1].endswith("}"):
            unidas[-1] += " " + p
        else:
            unidas.append(p)
    salida = []
    for n in range(1, min(maximo, len(unidas)) + 1):
        for cortes in itertools.combinations(range(1, len(unidas)), n - 1):
            lim = (0, *cortes, len(unidas))
            salida.append([Linea(" ".join(unidas[a:b]), peso, color) for a, b in zip(lim, lim[1:])])
    return salida


def feas(lineas):
    """Castigo a los cortes feos: líneas de una sola palabra floja o que acaban en «de», «la»…"""
    n = 0
    for i, l in enumerate(lineas):
        pal = l.texto.upper().split()
        if all(p in FLOJAS for p in pal):
            n += 3
        elif pal[-1] in FLOJAS and i < len(lineas) - 1:
            n += 0.35
    return n


# --- Los carteles --------------------------------------------------------------------------------------------------------

class Cartel:
    def __init__(self, W, H, tema):
        self.W, self.H, self.tema = W, H, tema
        self.papel, self.segunda = PAPELES[tema]["papel"], PAPELES[tema]["segunda"]
        lado = min(W, H)
        self.m, self.g = round(lado * 0.045), round(lado * 0.034)
        self.t = ""

    def plancha(self, x, y, w, h, color):
        self.t += f'<path fill="{color}" d="M{x:.1f} {y:.1f}h{w:.1f}v{h:.1f}h{-w:.1f}z"/>'

    def franjas(self, zonas):
        """zonas: [(fondo, letra, peso, [opciones de líneas])…], de arriba abajo. Cada una sangra hasta los bordes."""
        W, m, g = self.W, self.m, self.g
        mejor = None
        for combo in itertools.product(*(z[3] for z in zonas)):
            if not 1 <= sum(len(c) for c in combo) <= 6:
                continue
            pilas = [Pila(list(c), g, z[2]) for c, z in zip(combo, zonas)]
            # Todas las líneas del cartel compiten por el mismo alto, cada una con su peso.
            todas = []
            for c, z in zip(combo, zonas):
                todas += list(c)
            blancos = 2 * m * len(zonas) + sum(p._blanco() for p in pilas)
            junta = Pila(todas, 0)
            n = junta.nota(W - 2 * m, self.H - blancos) + sum(feas([x for x in c if isinstance(x, Linea)]) for c in combo)
            if mejor is None or n < mejor[0]:
                mejor = (n, pilas, junta, blancos)
        n, pilas, junta, blancos = mejor
        hs, _ = junta.repartir(W - 2 * m, self.H - blancos)
        sobra = max(0, self.H - blancos - sum(hs)) / len(zonas)
        y, i = 0, 0
        for (fondo, letra, _, _), p in zip(zonas, pilas):
            alto = sum(hs[i:i + len(p.piezas)]) + p._blanco() + 2 * m + sobra
            i += len(p.piezas)
            if fondo != self.papel:
                self.plancha(0, y, W, self.H - y if p is pilas[-1] else alto, fondo)
            self.t += p.pintar(m, y + m, W - 2 * m, alto - 2 * m, letra)
            y += alto
        self.nota, self.altos = n, hs
        return self

    def dos_columnas(self, opciones, corta):
        """Para papeles muy apaisados y respuestas de una palabra: la frase a la izquierda y la palabra a la derecha."""
        W, H, m = self.W, self.H, self.m
        # Se prueban varios anchos para la palabra y se queda el que deja la frase mejor partida.
        mejor = None
        for i in range(26, 52, 2):
            ancho = W * i / 100 - 2 * m
            if not corta.prop(imprenta.ESTRECHA) <= ancho / (H - 2 * m) <= corta.prop(imprenta.ANCHA):
                continue
            x = W - ancho - 2 * m
            for o in opciones:
                n = Pila(o, self.g).nota(x - 2 * m, H - 2 * m) + feas(o)
                if mejor is None or n < mejor[0]:
                    mejor = (n, o, x, ancho)
        self.nota, mejor, x, ancho = mejor
        self.t += Pila(mejor, self.g).pintar(m, m, x - 2 * m, H - 2 * m, TINTA)
        self.plancha(x, 0, W - x, H, TINTA)
        self.t += Pila([corta], 0).pintar(x + m, m, ancho, H - 2 * m, self.papel)
        return self

    def svg(self):
        return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {self.W} {self.H}" width="{self.W}" height="{self.H}">'
                f'<path fill="{self.papel}" d="M0 0h{self.W}v{self.H}H0z"/>{self.t}</svg>')


def pregunta(c, d):
    corta = Linea(d["respuesta"], 2.6)
    if c.H / corta.altos(c.W - 2 * c.m)[0] < 1.45:
        return c.dos_columnas(particiones(d["pregunta"], 4), corta)
    return c.franjas([(c.papel, TINTA, 1, particiones(d["pregunta"], 3, 1.0)),
                      (TINTA, c.papel, 1, particiones(d["respuesta"], 3, 2.6 if len(d["respuesta"]) < 9 else 1.35))])


def aviso(c, d):
    return c.franjas([(c.segunda, c.papel, 1, particiones(d["aviso"], 3, 1.0)),
                      (c.papel, TINTA, 1, particiones(d["remate"], 2, 1.7))])


def pregon(c, d):
    return c.franjas([(c.papel, TINTA, 1, particiones(" / ".join(d["lineas"]) if len(d["lineas"]) > 1 else d["lineas"][0], 5))])


def cifra(c, d):
    grande = Linea(d["cifra"], 2.3)
    if d.get("junto"):
        grande = Par(Linea(d["cifra"]), Pila([Linea(t) for t in d["junto"].split(" / ")], c.g), c.g * 1.2, 2.3, 0.62)
    return c.franjas([(c.papel, TINTA, 1, [[grande]]), (TINTA, c.papel, 1, particiones(d["texto"], 3))])


def fecha(c, d):
    """El día, enorme; el mes y el año al lado; y lo que pasa ese día, debajo."""
    dia = Par(Linea(d["dia"], color=c.segunda), Pila([Linea(t, color=c.segunda) for t in (d["mes"], d.get("anio")) if t], c.g), c.g * 1.2, 2.2, 0.46)
    arriba = particiones(d["antes"], 1) if d.get("antes") else [[]]
    abajo = particiones(d["texto"], 3)
    return c.franjas([(c.papel, TINTA, 1, [a + [dia] + b for a in arriba for b in abajo])])


def lista(c, d):
    """Cada fila son dos casillas en colores contrarios, como un tablero: se ve de un golpe qué va con qué."""
    corta = max(len(b) for _, b in d["filas"]) < 4
    mejor = None
    for corte in range(30, 82, 3):
        prueba = Cartel(c.W, c.H, c.tema)
        zonas = [(c.papel, TINTA, 1, particiones(d["cabecera"], 2, 0.8))] if d.get("cabecera") else []
        for i, (a, b) in enumerate(d["filas"]):
            par = Par(Linea(a), Linea(b), 2 * c.m, 1.0, fondo=(c, 1 if corta or i % 2 == 0 else 0))
            par.fijo = corte
            zonas.append((c.papel, TINTA, 1, [[par]]))
        prueba.franjas(zonas)
        desajuste = sum(z[3][0][0]._corte(c.W - 2 * c.m, h)[3] for z, h in zip(zonas[-len(d["filas"]):], prueba.altos[-len(d["filas"]):]))
        n = prueba.nota + 25 * desajuste
        if mejor is None or n < mejor[0]:
            mejor = (n, prueba)
    mejor[1].nota = mejor[0]
    return mejor[1]


def duelo(c, d, solo=False):
    """Papel partido en dos, uno en cada tinta, encajados como una Z. La «O» queda justo encima de la raya y cambia de color."""
    W, H, m = c.W, c.H, c.m
    a, b = Linea(d["uno"]), Linea(d["otro"])
    if solo:
        ha = hb = -m
        medio = H
    else:
        ha, hb = (min(x.altos(W - 2 * m)[1], (H - 4 * m) * 0.36) for x in (a, b))
        medio = H - ha - hb - 4 * m
    y0 = 0 if solo else ha + 2 * m
    c.t += f'<path fill="{TINTA}" d="M{W / 2} {y0:.1f}H{W}V{H}H0V{y0 + medio:.1f}H{W / 2}z"/>'
    if not solo:
        c.t += a.pintar(m, m, W - 2 * m, ha, TINTA) + b.pintar(m, H - m - hb, W - 2 * m, hb, c.papel)
    # La O, del alto de la franja y mitad en cada color.
    alto = medio - 2 * m if solo else medio
    anchoO = min(alto * 1.05, W * 0.34)
    o = imprenta.trazo("O", W / 2 - anchoO / 2, y0 + (medio - alto) / 2, anchoO, alto)
    lado = f"M0 0H{W / 2}V{H}H0z"
    c.t += (f'<clipPath id="i"><path d="{lado}"/></clipPath><path fill="{c.papel}" d="{o}"/><path clip-path="url(#i)" fill="{TINTA}" d="{o}"/>')
    for i, nombre in enumerate(d.get("logos", [])[:2]):
        r, datos = logo(nombre)
        hueco = (W - anchoO) / 2
        h = min(alto, (hueco - 3 * m) / r) if solo else min(alto, (hueco - 2 * m) / r)
        x = hueco / 2 - h * r / 2 if i == 0 else W - hueco / 2 - h * r / 2
        c.t += f'<image x="{x:.1f}" y="{y0 + medio / 2 - h / 2:.1f}" width="{h * r:.1f}" height="{h:.1f}" href="{datos}"/>'
    c.nota = 0
    return c


def palabra(c, d):
    """La versión para Google: una palabra o una cifra que llena el papel y, si la hay, la marca en su casilla negra."""
    if "uno" in d:
        return duelo(c, d, solo=True)
    linea = Linea(d["una_palabra"])
    W, H, m = c.W, c.H, c.m
    logos = [logo(n) for n in d.get("logos", [])]
    c.nota = 0
    casilla = W * 0.34
    if logos and linea.prop(imprenta.ESTRECHA) * (H - 2 * m) <= W - casilla - 2 * m:  # palabra corta: la marca, al lado
        ancho = min(W - casilla - 2 * m, linea.prop(imprenta.ANCHA) * (H - 2 * m))
        zx, zy, zw, zh = ancho + 2 * m, 0, W - ancho - 2 * m, H
        h = H - 2 * m
    else:  # palabra larga: la marca, debajo
        ancho = W - 2 * m
        h = min(linea.altos(ancho)[1], H - 2 * m - (H * 0.3 if logos else 0))
        zx, zy, zw, zh = 0, h + 2 * m, W, H - h - 2 * m
    y = m
    if logos:
        c.plancha(zx, zy, zw, zh, TINTA)
        alto = min(zh * 0.7, *(zw * 0.7 / len(logos) / r for r, _ in logos))
        x = zx + (zw - sum(alto * r for r, _ in logos) - m * (len(logos) - 1)) / 2
        for r, datos in logos:
            c.t += f'<image x="{x:.1f}" y="{zy + (zh - alto) / 2:.1f}" width="{alto * r:.1f}" height="{alto:.1f}" href="{datos}"/>'
            x += alto * r + m
    elif zh > 8:  # sin marca y con la letra al límite: el papel sobrante son dos filetes iguales, arriba y abajo
        c.plancha(0, 0, W, zh / 2, TINTA)
        c.plancha(0, H - zh / 2, W, zh / 2, TINTA)
        y = m + zh / 2
    c.t += Pila([linea], 0).pintar(m, y, ancho, h, TINTA)
    return c


CLASES = [("pregunta", pregunta), ("uno", duelo), ("cifra", cifra), ("dia", fecha), ("aviso", aviso), ("filas", lista), ("lineas", pregon)]


def clase(d):
    for campo, f in CLASES:
        if campo in d:
            return campo, f
    raise SystemExit(f"{d['slug']}: falta decir qué cuenta el cartel ({', '.join(x for x, _ in CLASES)})")


# --- Comprobar e imprimir -------------------------------------------------------------------------------------------------

def liso(t):
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", t))).strip()


def comprobar(d):
    guia = liso((RAIZ / "src" / "pages" / "blog" / f"{d['slug']}.astro").read_text(encoding="utf-8"))
    malas = [f for f in d["de_donde_sale"] if liso(f) not in guia]
    if malas:
        raise SystemExit(f"✗ {d['slug']}: esto no está en la guía, así que no se imprime: {malas}")


def imprimir(d, tema, pag):
    comprobar(d)
    nombre, hacer = clase(d)
    notas = []
    for sufijo, (W, H) in FORMATOS.items():
        c = hacer(Cartel(W, H, tema), d)
        notas.append(round(c.nota, 1))
        (SALIDA / f"{d['slug']}{sufijo}.svg").write_text(c.svg(), encoding="utf-8")
    for svg, W, H, fichero in ((hacer(Cartel(1200, 630, tema), d).svg(), 1200, 630, f"{d['slug']}-og.jpg"),
                               (palabra(Cartel(1600, 900, tema), d).svg(), 1600, 900, f"{d['slug']}-16x9.webp")):
        pag.set_viewport_size({"width": W, "height": H})
        pag.set_content(f'<body style="margin:0">{svg}')
        im = Image.open(io.BytesIO(pag.screenshot())).convert("RGB")
        im.save(SALIDA / fichero, quality=88, **({"optimize": True, "progressive": True} if fichero.endswith("jpg") else {"method": 6}))
    return nombre, notas


def main():
    datos = json.loads((AQUI / "portadas.json").read_text(encoding="utf-8"))
    temas = {g["slug"]: g["tema"] for g in json.loads((AQUI.parent / "contenido" / "web.json").read_text(encoding="utf-8"))["guias"]}
    pedidas = [a for a in sys.argv[1:] if not a.startswith("--")]
    SALIDA.mkdir(exist_ok=True)
    from comun import abrir_navegador
    from playwright.sync_api import sync_playwright
    antes = None
    with sync_playwright() as p:
        nav = abrir_navegador(p)
        pag = nav.new_page()
        for d in datos:
            tipo = clase(d)[0]
            if tipo == antes:
                print(f"! {d['slug']} sale igual compuesta que la anterior («{tipo}»): cuenta otra cosa de la guía.")
            antes = tipo
            if pedidas and d["slug"] not in pedidas:
                continue
            t = time.time()
            nombre, notas = imprimir(d, temas[d["slug"]], pag)
            peso = [(SALIDA / f"{d['slug']}{s}").stat().st_size // 1024 for s in (".svg", "-og.jpg", "-16x9.webp")]
            print(f"✓ {d['slug']:32} {nombre:9} {time.time() - t:4.1f} s  web {peso[0]} KB · redes {peso[1]} KB · Google {peso[2]} KB  notas {notas}")
        if "--mural" in sys.argv:
            mural(datos, pag)
        nav.close()


def mural(datos, pag):
    """Todas seguidas, para mirarlas como las verá la gente."""
    fila = lambda s, w: "".join(f'<img src="{(SALIDA / (d["slug"] + s)).as_uri()}" style="width:{w}px;display:block">' for d in datos)
    f = AQUI / "portadas" / "_mural.html"
    f.write_text(f'<body style="margin:0;width:2000px;background:#fff"><div style="display:grid;grid-template-columns:repeat(5,400px)">{fila(".svg", 400)}{fila("-alta.svg", 400)}{fila("-ancha.svg", 400)}{fila("-og.jpg", 400)}{fila("-16x9.webp", 400)}</div>')
    pag.set_viewport_size({"width": 2000, "height": 900})
    pag.goto(f.as_uri())
    pag.wait_for_timeout(500)
    Image.open(io.BytesIO(pag.screenshot(full_page=True))).convert("RGB").save(SALIDA / "_mural.webp", quality=85)
    f.unlink()


if __name__ == "__main__":
    main()
