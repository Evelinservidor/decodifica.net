"""Dibuja las portadas de Decodifica a partir de portadas.json.

    python3 portadas.py                 todas
    python3 portadas.py <slug> …        solo esas
    python3 portadas.py --hoja          además, una hoja con todas seguidas (capturas/portadas-hoja.webp)

Por guía salen, en portadas/: <slug>.svg (la de la web: cambia sola en oscuro), <slug>-16x9.webp (1600x900, sin frases)
y <slug>-og.jpg (1200x630, para redes, con el rótulo debajo del dibujo).

La escena se escribe como quien monta un mueble: qué piezas, dónde y en qué estado. Campos de cada pieza:
    pieza    nombre de la caja de piezas (están al final de piezas.py)
    x, y     dónde apoya los pies, en un lienzo de 1600x900. En lugar de números valen las palabras de SITIOS
    apoya    "suelo": se pone sola encima de la línea del suelo o de la mesa
    tamano   pequeno, mediano, grande, enorme, o un número
    giro     grados; espejo: true le da la vuelta
    toca     "nombre.punto": lleva la yema del dedo a ese punto de otra pieza. desde: por dónde entra la mano
    lo demás es el estado (pantalla, logos, color, palabra…)
Las piezas se dibujan en el orden de la lista: la última queda delante. Lo que se sale del lienzo no sobra: se ve en los
recortes más anchos.
"""
import argparse
import base64
import html
import io
import json
import re
import sys
import time
import unicodedata
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

AQUI = Path(__file__).resolve().parent
RAIZ = AQUI.parents[2]
sys.path.insert(0, str(RAIZ / "scripts" / "imagenes"))
sys.dont_write_bytecode = True
from comun import abrir_navegador  # noqa: E402

from piezas import PIEZAS  # noqa: E402
from trazo import GROSOR, P, g, n, tubo  # noqa: E402

SALIDA = AQUI / "portadas"
SITIOS = {"muy-izquierda": 180, "izquierda": 440, "centro": 800, "derecha": 1160, "muy-derecha": 1420}
TAMANOS = {"pequeno": .6, "mediano": .85, "grande": 1.1, "enorme": 1.6}
DESDE = {"derecha": (0, False), "abajo-derecha": (42, False), "abajo": (90, False), "arriba-derecha": (-42, False), "arriba": (-90, False),
         "izquierda": (0, True), "abajo-izquierda": (-42, True), "arriba-izquierda": (42, True)}
CAMPOS = {"pieza", "nombre", "x", "y", "apoya", "tamano", "giro", "espejo", "toca", "desde", "agarra", "dentro"}
ENCUADRES = {"mesa", "pared", "panel", "despiece", "cerca", "interior", "suelo"}


def girar(x, y, grados):
    import math
    q = math.radians(grados)
    return x * math.cos(q) - y * math.sin(q), x * math.sin(q) + y * math.cos(q)


def montar(piezas, suelo=780, grosor=GROSOR):
    """Devuelve el SVG de una lista de piezas."""
    puestas, salida = {}, ""
    for p in piezas:
        if "cable" in p:  # un cable suelto: el camino, tal cual
            salida += tubo(p["cable"], p.get("ancho", 34), grosor)
            continue
        f, puntos = PIEZAS[p["pieza"]]
        e = TAMANOS.get(p.get("tamano"), p.get("tamano", 1))
        giro, espejo = p.get("giro", 0), p.get("espejo", False)
        x, y = SITIOS.get(p.get("x"), p.get("x", 800)), suelo if p.get("apoya") else p.get("y", 450)
        if "desde" in p:
            giro, espejo = DESDE[p["desde"]][0] + giro, DESDE[p["desde"]][1]
        if "toca" in p:
            otra, punto = p["toca"].split(".")
            x, y = puestas[otra](punto)
        estado = {k: v for k, v in p.items() if k not in CAMPOS}
        if "pantalla" in estado:
            estado["pantalla_"] = estado.pop("pantalla")
        if "dentro" in p:
            estado["dentro"] = montar(p["dentro"], grosor=grosor) if isinstance(p["dentro"], list) else {("pantalla_" if k == "pantalla" else k): v for k, v in p["dentro"].items()}
        if "agarra" in p:  # lo que lleva en la mano, siempre derecho
            salida += montar([{**p["agarra"], "x": x + p["agarra"].get("x", 0), "y": y + p["agarra"].get("y", 0)}], grosor=grosor)
        salida += g(f(grosor / e, **estado), x, y, e, giro, grosor / e, espejo)

        def donde(punto, x=x, y=y, e=e, giro=giro, espejo=espejo, puntos=puntos):
            a, b = puntos[punto]
            a, b = girar(-a * e if espejo else a * e, b * e, giro)
            return x + a, y + b
        puestas[p.get("nombre", p["pieza"])] = donde
    return salida


def dibujar(guia):
    """El dibujo entero, sin la etiqueta <svg>."""
    suelo = guia.get("suelo")
    linea = P(f"M-900 {n(suelo)}H2500", "l") if suelo and guia.get("linea", True) else ""
    return linea + montar(guia["escena"], suelo or 780)


def svg(guia, clase="dibujo", alt=None, cuadrado=False):
    """El SVG para meterlo en la página: los colores los pone estilo.css. «cuadrado»: el recorte para viñetas estrechas."""
    x, y, w, h = [*guia["recorte"], guia["recorte"][2]] if cuadrado else (0, 0, 1600, 900)
    quien = f'role="img" aria-label="{html.escape(alt)}"' if alt else 'aria-hidden="true"'
    return f'<svg class="{clase}" viewBox="{x} {y} {w} {h}" stroke-width="{GROSOR}" {quien}>{dibujar(guia)}</svg>'


def vineta(piezas, w, h, ancho_css, suelo=None):
    """Una viñeta pequeña con piezas sueltas (temas, herramientas…): la línea sale igual de gorda que en las portadas."""
    t = 2.9 * w / ancho_css
    linea = P(f"M-900 {n(suelo)}H2500", "l") if suelo else ""
    return f'<svg class="dibujo" viewBox="0 0 {w} {h}" stroke-width="{n(t)}" aria-hidden="true">{linea}{montar(piezas, suelo or 780, t)}</svg>'


def css_dibujo():
    """Los colores y tintas del dibujo salen de estilo.css, para no tenerlos en dos sitios."""
    css = (AQUI / "estilo.css").read_text(encoding="utf-8")
    raiz = re.search(r":root\s*{.*?}", css, re.S)[0]
    return raiz + re.search(r"/\* DIBUJO \*/(.*?)/\* FIN DIBUJO \*/", css, re.S)[1]


# ---------------------------------------------------------------- comprobaciones

def liso(t):
    t = unicodedata.normalize("NFD", html.unescape(re.sub(r"<[^>]+>|\{['\"] ['\"]\}|&nbsp;", " ", t))).encode("ascii", "ignore").decode().lower()
    return " ".join(re.sub(r"[^a-z0-9]+", " ", t).split())


def todas(piezas):
    for p in piezas:
        yield p
        for dentro in ([p["dentro"]] if isinstance(p.get("dentro"), dict) else p.get("dentro", [])) + ([p["agarra"]] if "agarra" in p else []):
            yield from todas([dentro])


def revisar(guia, anterior):
    """Avisos que entiende quien no ve la imagen."""
    avisos = []
    fuente = RAIZ / "src/pages/blog" / f"{guia['slug']}.astro"
    texto_guia = liso(fuente.read_text(encoding="utf-8")) if fuente.exists() else ""
    for campo in ("frase", "rotulo"):
        if liso(guia[campo]) not in texto_guia:
            avisos.append(f"«{campo}» no sale tal cual en la guía: {guia[campo]}")
    if len(guia["rotulo"]) > 46:
        avisos.append(f"rótulo de {len(guia['rotulo'])} letras; máximo 46")
    piezas = list(todas(guia["escena"]))
    for p in piezas:
        for l in p.get("logos", []):
            if liso(l).split()[0] not in texto_guia:
                avisos.append(f"el logotipo «{l}» no es de esta guía")
        for campo in ("palabra", "dia"):
            if p.get(campo) and liso(p[campo]) not in texto_guia:
                avisos.append(f"«{p[campo]}» no sale en la guía")
    if guia["encuadre"] not in ENCUADRES:
        avisos.append(f"encuadre desconocido: {guia['encuadre']}")
    dibujo = dibujar(guia)
    if not re.search(r'class="(r|tr|lr|fr)"', dibujo):
        avisos.append("no hay nada en color: marca con «color» lo que se toca o lo que cambia")
    if anterior:
        if anterior["encuadre"] == guia["encuadre"]:
            avisos.append(f"mismo encuadre que la anterior ({guia['encuadre']})")
        grande = lambda x: max((p for p in x["escena"] if "pieza" in p and not p["pieza"].startswith("mano")), key=lambda p: TAMANOS.get(p.get("tamano"), p.get("tamano", 1)))["pieza"]  # noqa: E731
        if grande(anterior) == grande(guia):
            avisos.append(f"misma pieza principal que la anterior ({grande(guia)})")
    return avisos


TAPADOS = """() => [...document.querySelectorAll('#lienzo image')].map(i => { const r = i.getBoundingClientRect(), a = r.width * .2;
  const pts = [[.5, .5], [.25, .5], [.75, .5], [.5, .25], [.5, .75]].map(([u, v]) => [r.x + r.width * u, r.y + r.height * v]);
  const fuera = r.x < 0 || r.y < 0 || r.right > 1600 || r.bottom > 900;
  const tapado = pts.filter(([x, y]) => document.elementFromPoint(x, y) !== i).length;
  return fuera ? 'un logotipo se sale del lienzo' : tapado > 0 ? 'un logotipo queda tapado por otra pieza' : ''; }).filter(Boolean)"""


# ---------------------------------------------------------------- imágenes

def exportar(pag, guia, css, marca):
    dibujo = svg(guia)
    base = f"<!doctype html><meta charset=utf-8><style>{css}*{{margin:0;box-sizing:border-box}}body{{background:#fff;font-family:Atkinson}}svg{{overflow:visible;display:block}}"
    pag.set_viewport_size({"width": 1600, "height": 900})
    pag.set_content(base + f"</style><div id=lienzo style='width:1600px;height:900px;overflow:hidden'>{dibujo}</div>")
    pag.evaluate("document.fonts.ready.then(() => 1)")
    avisos = pag.evaluate(TAPADOS)
    im = Image.open(io.BytesIO(pag.screenshot())).convert("RGB")
    im.save(SALIDA / f"{guia['slug']}-16x9.webp", quality=88, method=6)
    pag.set_viewport_size({"width": 1200, "height": 630})
    pag.set_content(base + "p{font-size:46px;font-weight:750;line-height:1;letter-spacing:-.01em}#pie svg{height:54px;width:auto}</style>"
                    f"<div style='height:512px;overflow:hidden;border-bottom:9px solid #111'><div style='height:100%;display:grid;place-items:center'>{dibujo.replace('<svg ', '<svg height=512 ')}</div></div>"
                    f"<div id=pie style='height:118px;display:flex;align-items:center;justify-content:space-between;padding:0 44px'><p>{html.escape(guia['rotulo'])}</p>{marca}</div>")
    pag.evaluate("document.fonts.ready.then(() => 1)")
    im = Image.open(io.BytesIO(pag.screenshot())).convert("RGB")
    im.save(SALIDA / f"{guia['slug']}-og.jpg", quality=90, optimize=True, progressive=True)
    return avisos


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("slugs", nargs="*")
    ap.add_argument("--hoja", action="store_true")
    a = ap.parse_args()
    guias = json.loads((AQUI / "portadas.json").read_text(encoding="utf-8"))
    SALIDA.mkdir(exist_ok=True)
    letra = base64.b64encode((AQUI / "fuentes" / "atkinson-next.woff2").read_bytes()).decode()
    css = f"@font-face{{font-family:Atkinson;font-weight:200 800;src:url(data:font/woff2;base64,{letra})}}" + css_dibujo()
    marca = (AQUI / "logo.svg").read_text(encoding="utf-8")
    mal = 0
    with sync_playwright() as p:
        nav = abrir_navegador(p)
        pag = nav.new_page()
        for i, guia in enumerate(guias):
            if a.slugs and guia["slug"] not in a.slugs:
                continue
            t0 = time.time()
            avisos = revisar(guia, guias[i - 1] if i else None) + exportar(pag, guia, css, marca)
            solo = svg(guia, alt=guia["alt"]).replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" ', 1)
            (SALIDA / f"{guia['slug']}.svg").write_text(solo.replace("viewBox", f'style="background:#fff" viewBox', 1).replace(">", f"><style>{css_dibujo()}</style>", 1), encoding="utf-8")
            pesos = " · ".join(f"{f.name.removeprefix(guia['slug'])} {f.stat().st_size // 1024} KB" for f in sorted(SALIDA.glob(guia["slug"] + "*")))
            print("✗" if avisos else "✓", guia["slug"], f"{time.time() - t0:.1f} s · {pesos}")
            for x in avisos:
                print("   -", x)
            mal += len(avisos)
        nav.close()
    if a.hoja:
        ims = [Image.open(SALIDA / f"{x['slug']}-16x9.webp").resize((800, 450)) for x in guias]
        hoja = Image.new("RGB", (1620, 470 * ((len(ims) + 1) // 2)), "#ccc")
        for i, im in enumerate(ims):
            hoja.paste(im, ((i % 2) * 820, (i // 2) * 470))
        (AQUI / "capturas").mkdir(exist_ok=True)
        hoja.save(AQUI / "capturas" / "portadas-hoja.webp", quality=84)
    raise SystemExit(1 if mal else 0)


if __name__ == "__main__":
    main()
