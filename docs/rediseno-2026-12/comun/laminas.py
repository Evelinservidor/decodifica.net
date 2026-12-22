"""Las cuatro imágenes para Jordi, a partir de las capturas de cada carpeta.

Uso: python3 comun/laminas.py     (escribe 1-….jpg, 2-….jpg, 3-….jpg y 4-las-tres-y-la-de-hoy.jpg)
     python3 comun/laminas.py --ciego carpeta orden   (hojas sin nombres, p. ej. orden «3,hoy,1,2», para la crítica)
"""
import io
import sys
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

BASE = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(BASE.parents[1] / "scripts" / "imagenes"))
from comun import abrir_navegador  # noqa: E402

NOMBRES = {"1": "1 · El cartel", "2": "2 · La hoja de instrucciones", "3": "3 · El dato a escala", "hoy": "La web de hoy"}
ESTILO = """<style>*{box-sizing:border-box;margin:0}body{background:#d9dadb;font:600 40px/1.2 system-ui,sans-serif;color:#111;padding:44px;width:max-content}
h1{font-size:76px;margin-bottom:10px}h2{font-size:44px;margin:0 0 18px}.f{display:flex;gap:44px}.f>div{width:780px}.m{display:block;width:780px;object-fit:cover;object-position:top}
.s{margin-top:44px}.r{display:grid;grid-template-columns:repeat(3,780px);gap:32px 44px}.r img{display:block;width:780px}.g{display:grid;grid-template-columns:780px 780px;gap:44px}</style>"""


def carpeta(clave):
    return BASE / "hoy" if clave == "hoy" else next(BASE.glob(f"{clave}-*/"))


def seis(clave):
    import json
    slugs = [g["slug"] for g in json.loads((BASE / "contenido/web.json").read_text(encoding="utf-8"))["guias"][:6]]
    if clave == "hoy":
        return [BASE.parents[1] / "public/og/blog" / f"{s}-tarjeta-960.webp" for s in slugs]
    return [carpeta(clave) / "portadas" / f"{s}-og.jpg" for s in slugs]


def foto(nav, html, destino, calidad=84):
    ctx = nav.new_context(viewport={"width": 2600, "height": 1200})
    pag = ctx.new_page()
    tmp = destino.with_suffix(".tmp.html")
    tmp.write_text("<meta charset=utf-8>" + ESTILO + html, encoding="utf-8")
    pag.goto(tmp.as_uri())
    img = Image.open(io.BytesIO(pag.locator("body").screenshot())).convert("RGB")
    img.save(destino, quality=calidad, optimize=True, progressive=True)
    tmp.unlink()
    ctx.close()
    print(destino.name, img.size, destino.stat().st_size // 1024, "KB")


def lamina(clave, titulo, alto=3400):
    c = carpeta(clave) / "capturas"
    cols = "".join(f'<div><h2>{n}</h2><img class=m style="height:{alto}px" src="{(c / f"{p}-movil-larga.webp").as_uri()}"></div>'
                   for p, n in (("portada", "Portada"), ("articulo", "Un artículo"), ("herramienta", "Una herramienta")))
    por = "".join(f'<img src="{p.as_uri()}">' for p in seis(clave))
    return f"<h1>{titulo}</h1><div class='f s'>{cols}</div><h2 class=s>Seis portadas de artículos seguidas</h2><div class=r>{por}</div>"


if __name__ == "__main__":
    with sync_playwright() as p:
        nav = abrir_navegador(p)
        if "--ciego" in sys.argv:
            salida, orden = Path(sys.argv[2]), sys.argv[3].split(",")
            salida.mkdir(parents=True, exist_ok=True)
            for letra, clave in zip("ABCD", orden):
                foto(nav, lamina(clave, f"Web {letra}"), salida / f"web-{letra}.jpg")
                for pag in ("portada", "articulo", "herramienta", "guias"):
                    for t in ("movil", "movil-oscuro", "ordenador", "movil-larga", "ordenador-larga"):
                        f = carpeta(clave) / "capturas" / f"{pag}-{t}.webp"
                        if f.exists():
                            Image.open(f).save(salida / f"web-{letra}-{pag}-{t}.webp", quality=84)
        else:
            for clave in "123":
                foto(nav, lamina(clave, NOMBRES[clave]), BASE / f"{carpeta(clave).name}.jpg")
            cuatro = "".join(f'<div><h2 style="font-size:56px">{NOMBRES[k]}</h2><img class=m src="{(carpeta(k) / "capturas/portada-movil.webp").as_uri()}"></div>' for k in ("1", "2", "3", "hoy"))
            foto(nav, f"<div class=g>{cuatro}</div>", BASE / "4-las-tres-y-la-de-hoy.jpg")
        nav.close()
