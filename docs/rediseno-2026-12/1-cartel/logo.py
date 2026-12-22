"""El logotipo: DECODIFICA pasa de apretada a abierta, letra a letra. Es la misma letra de los carteles, con el eje de
anchura en marcha: empieza costando leerla y acaba clara, que es lo que hace la web. Uso: python3 logo.py

Salen logo.svg (color del texto que tenga alrededor), icono.svg (la D de lado a lado, para 16-32 px) y logo-tamanos.webp.
"""
import io
import sys
from pathlib import Path

from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from PIL import Image

AQUI = Path(__file__).resolve().parent
sys.path[:0] = [str(AQUI), str(AQUI.parents[2] / "scripts" / "imagenes")]
import imprenta as im  # noqa: E402

ALTO, AIRE = 100, 4


def logo():
    pluma = SVGPathPen(None, ntos=lambda v: f"{v:.1f}".rstrip("0").rstrip("."))
    k, x, palabra = ALTO / im.CAJA, 0, "DECODIFICA"
    for i, c in enumerate(palabra):
        ancho, piezas = im.componer(c, 50 + 100 * (i / (len(palabra) - 1)) ** 1.15)
        for dibujo, ex, ey, px, py in piezas:
            dibujo.replay(TransformPen(pluma, (k * ex, 0, 0, -k * ey, x + px * k, ALTO + 1.5 - py * k)))
        # La A final entra un poco debajo de la C: si no, se abre un hueco.
        x += ancho * k + (AIRE + i * 0.35 if palabra[i + 1:i + 2] != "A" else -2)
    ancho = x - AIRE - 9 * 0.35
    (AQUI / "logo.svg").write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {ancho:.0f} {ALTO + 3}" role="img" aria-label="Decodifica"><path fill="currentColor" d="{pluma.getCommands()}"/></svg>')
    (AQUI / "icono.svg").write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path fill="#FFCE1F" d="M0 0h32v32H0z"/><path fill="#17120F" d="{im.trazo("D", 3, 4, 26, 24)}"/></svg>')


def tamanos():
    from comun import abrir_navegador
    from playwright.sync_api import sync_playwright
    svg, ico = (AQUI / "logo.svg").read_text(), (AQUI / "icono.svg").as_uri()
    fila = "".join(f'<div style="display:flex;align-items:center;gap:26px;padding:12px 0">{"".join(f"<img src={ico!r} width={t} height={t}>" for t in (16, 24, 32, 64))}'
                   f'<span style="display:block;height:{h}px">{svg.replace("<svg ", f"<svg height={h} ")}</span></div>' for h in (16, 22, 32, 60))
    (AQUI / "_t.html").write_text(f'<body style="margin:0;display:grid;grid-template-columns:1fr 1fr"><div style="padding:16px;background:#fff;color:#17120F">{fila}</div><div style="padding:16px;background:#17120F;color:#fff">{fila}</div>')
    with sync_playwright() as p:
        nav = abrir_navegador(p)
        pag = nav.new_page(viewport={"width": 1500, "height": 300}, device_scale_factor=2)
        pag.goto((AQUI / "_t.html").as_uri())
        Image.open(io.BytesIO(pag.screenshot(full_page=True))).convert("RGB").save(AQUI / "logo-tamanos.webp", quality=90)
        nav.close()
    (AQUI / "_t.html").unlink()


if __name__ == "__main__":
    logo()
    tamanos()
    print("✓ logo.svg, icono.svg, logo-tamanos.webp")
