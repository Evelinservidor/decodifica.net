"""Capturas de una muestra. Uso: python3 comun/capturas.py 1-nombre [portada articulo herramienta guias]

En <muestra>/capturas/: <pagina>-movil.webp (primera pantalla), <pagina>-movil-larga.webp (los primeros 3.000 px),
<pagina>-ordenador.webp y las mismas de móvil en oscuro (<pagina>-movil-oscuro.webp).
"""
import io
import sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

BASE = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(BASE.parents[1] / "scripts" / "imagenes"))
from comun import abrir_navegador  # noqa: E402


def fotos(tarea):
    muestra, pagina = tarea
    salida = BASE / muestra / "capturas"
    salida.mkdir(exist_ok=True)
    url = (BASE / muestra / f"{pagina}.html").as_uri()
    with sync_playwright() as p:
        nav = abrir_navegador(p)
        for nombre, ancho, alto, dpr, oscuro in (("movil", 390, 844, 2, False), ("movil-oscuro", 390, 844, 2, True), ("ordenador", 1280, 800, 1, False)):
            ctx = nav.new_context(viewport={"width": ancho, "height": alto}, device_scale_factor=dpr, is_mobile=ancho < 500,
                                  has_touch=ancho < 500, color_scheme="dark" if oscuro else "light", reduced_motion="reduce")
            pag = ctx.new_page()
            pag.goto(url)
            pag.evaluate("t => { document.documentElement.dataset.theme = t; return document.fonts.ready.then(() => 1) }", "dark" if oscuro else "light")
            pag.wait_for_timeout(250)

            def guardar(ruta, png, q=84):
                Image.open(io.BytesIO(png)).convert("RGB").save(salida / ruta, quality=q, method=4)

            guardar(f"{pagina}-{nombre}.webp", pag.screenshot())
            total = pag.evaluate("document.documentElement.scrollHeight")
            if not oscuro:
                # La cabecera fija saldría en medio de la foto larga: se deja quieta arriba.
                pag.add_style_tag(content="header{position:static!important}")
                tope = 3000 if ancho < 500 else 2600
                guardar(f"{pagina}-{nombre}-larga.webp", pag.screenshot(full_page=True, clip={"x": 0, "y": 0, "width": ancho, "height": min(total, tope)}), 80)
            ctx.close()
        nav.close()
    return f"{muestra}/{pagina}"


if __name__ == "__main__":
    muestra, paginas = sys.argv[1].strip("/"), sys.argv[2:] or ["portada", "articulo", "herramienta", "guias"]
    with ProcessPoolExecutor(3) as grupo:
        for hecho in grupo.map(fotos, [(muestra, p) for p in paginas]):
            print("✓", hecho)
