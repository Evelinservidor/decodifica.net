"""Cuánto habría que descargar para ver la primera pantalla en el móvil: la web de hoy y las tres muestras.

Uso: npm run build && python3 comun/peso.py
Suma, comprimido como lo sirve la web: página + hoja de estilo + letras + imágenes de la primera pantalla (390x844).
Es una estimación del peso, no una medida de tiempo: las muestras llevan todo dentro de un solo fichero.
"""
import base64
import gzip
import re
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

BASE = Path(__file__).resolve().parents[1]
RAIZ = BASE.parents[1]
sys.path.insert(0, str(RAIZ / "scripts" / "imagenes"))
from comun import abrir_navegador  # noqa: E402

RUTAS = {"portada": "index.html", "articulo": "blog/como-quitar-la-ia/index.html", "herramienta": "herramientas/me-compensa-pagar/index.html"}
gz = lambda b: len(gzip.compress(b, 6))  # noqa: E731
DATOS = re.compile(r"data:([\w/+.-]+);base64,([A-Za-z0-9+/=]+)")


def hoy(pagina):
    f = RAIZ / "dist" / RUTAS[pagina]
    html = f.read_text(encoding="utf-8")
    css = sum(gz((RAIZ / "dist" / h.lstrip("/")).read_bytes()) for h in re.findall(r'<link[^>]+href="(/_astro/[^"]+\.css)"', html))
    letra = (RAIZ / "public/fonts/inter-display-800.woff2").stat().st_size
    imagen = {"articulo": "og/blog/como-quitar-la-ia-16x9-800.webp"}.get(pagina)
    return gz(html.encode()) + css, letra, (RAIZ / "public" / imagen).stat().st_size if imagen else 0


def muestra(nav, ruta):
    html = ruta.read_text(encoding="utf-8")
    letras = sum(len(base64.b64decode(d)) for t, d in {(m[1], m[2]) for m in DATOS.finditer(html)} if "font" in t)
    pag = nav.new_page(viewport={"width": 390, "height": 844})
    pag.goto(ruta.as_uri())
    vistas = pag.evaluate("[...document.images].filter(i => { const r = i.getBoundingClientRect(); return r.top < 844 && r.bottom > 0 && r.width > 0 }).map(i => i.currentSrc)")
    pag.close()
    imagenes = sum(gz(base64.b64decode(m[2])) if "svg" in m[1] else len(base64.b64decode(m[2])) for m in map(DATOS.match, set(vistas)) if m)
    return gz(DATOS.sub("", html).encode()), letras, imagenes


if __name__ == "__main__":
    kb = lambda t: f"{sum(t) / 1024:6.0f} KB  (página y estilo {t[0] / 1024:.0f}, letras {t[1] / 1024:.0f}, imágenes {t[2] / 1024:.0f})"  # noqa: E731
    with sync_playwright() as p:
        nav = abrir_navegador(p)
        for pagina in RUTAS:
            print(pagina)
            print("  hoy              ", kb(hoy(pagina)))
            for d in sorted(BASE.glob("[123]-*/")):
                print(f"  {d.name:17}", kb(muestra(nav, d / f"{pagina}.html")))
        nav.close()
