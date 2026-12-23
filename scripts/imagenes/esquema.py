"""Esquemas propios con el aspecto de la web para meter dentro de un artículo.

Escribe dos archivos a partir de la misma descripción:
  public/img/blog/<artículo>/<nombre>.webp        la imagen (para redes y vídeos)
  src/data/esquemas/<artículo>/<nombre>.json      los datos: con ellos la página escribe
      el esquema como texto, que se lee bien en el móvil y en modo oscuro.
En el artículo se pone <FiguraArticulo src="/img/blog/…webp" …/> como con cualquier imagen.

Tres tipos, descritos en un JSON (archivo o texto):

  pasos        pasos en orden, numerados
  comparativa  dos o tres columnas (p. ej. gratis / de pago)
  resumen      cuadro resumen de filas «etiqueta: valor»

Ejemplos:
  python3 scripts/imagenes/esquema.py public/img/blog/n8n/pasos.webp --json '{
    "tipo": "pasos", "titulo": "Tu primer flujo en n8n",
    "pasos": ["Crea la cuenta o instala n8n", "Añade un disparador", "Conecta la app", "Prueba y activa"],
    "pie": "Según la documentación oficial de n8n (consultada en octubre de 2026)"}'

  python3 scripts/imagenes/esquema.py salida.webp --archivo esquema.json

  python3 scripts/imagenes/esquema.py --todos      # rehace las imágenes de src/data/esquemas

Campos: «titulo» (opcional), «pie» (opcional, para la fuente), y según el tipo:
  pasos: "pasos": ["texto", ...]  (o [["título", "detalle"], ...])
  comparativa: "columnas": [{"nombre": "Gratis", "precio": "0 €", "puntos": ["...", ...], "destacar": false}, ...]
               marca un punto que NO incluye empezándolo por "✗ " y uno que sí por "✓ ".
  resumen: "filas": [["Qué es", "..."], ["Precio", "..."], ...]
Imprime ancho, alto y peso: copia ancho y alto en el <img>. Todo dato del
esquema debe estar también en el texto del artículo y salir de una fuente.
"""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

from PIL import Image, ImageDraw

sys.path.insert(0, str(Path(__file__).resolve().parent))
from comun import COLORES, RAIZ, ancho_junto, fuente, guardar, letra_junta  # noqa: E402

IMAGENES = RAIZ / "public" / "img" / "blog"
DATOS = RAIZ / "src" / "data" / "esquemas"
ANCHO = 1200
M = 56  # margen
C = COLORES


def partir(texto: str, f, ancho: int) -> list[str]:
    lineas: list[str] = []
    for parrafo in str(texto).split("\n"):
        actual = ""
        for palabra in parrafo.split():
            prueba = f"{actual} {palabra}".strip()
            if f.getlength(prueba) <= ancho or not actual:
                actual = prueba
            else:
                lineas.append(actual)
                actual = palabra
        lineas.append(actual)
    return lineas


class Lienzo:
    """Dibuja en un lienzo alto y al final recorta a la altura usada."""

    def __init__(self) -> None:
        self.img = Image.new("RGB", (ANCHO, 4000), C["gris"])
        self.d = ImageDraw.Draw(self.img)
        self.y = M

    def texto(self, x, texto, f, color, ancho, interlineado=1.3) -> int:
        alto = round(f.size * interlineado)
        y0 = self.y
        for linea in partir(texto, f, ancho):
            self.d.text((x, self.y), linea, font=f, fill=color)
            self.y += alto
        return self.y - y0

    def cerrar(self, pie: str | None) -> Image.Image:
        self.y += 12
        y0 = self.y
        if pie:
            self.texto(M, pie, fuente("medium", 23), C["tinta3"], ANCHO - 2 * M - 200, 1.4)
        else:
            self.y += 32
        f = fuente("semibold", 26)
        base = max(self.y, y0 + 32) - 9
        letra_junta(self.d, (ANCHO - M - ancho_junto("Decodifica", f), base), "Decodifica", f, C["tinta"])
        return self.img.crop((0, 0, ANCHO, max(self.y, y0 + 32) + M - 12))


def titulo(l: Lienzo, t: str | None) -> None:
    if t:
        f = fuente("semibold", 50)
        for linea in partir(t, f, ANCHO - 2 * M):
            letra_junta(l.d, (M, l.y + 46), linea, f, C["tinta"])
            l.y += 58
        l.y += 30


def pasos(spec: dict) -> Image.Image:
    l = Lienzo()
    titulo(l, spec.get("titulo"))
    r = 29
    for i, paso in enumerate(spec["pasos"], 1):
        cab, det = paso if isinstance(paso, list) else (paso, None)
        y0 = l.y
        l.d.ellipse((M, y0, M + 2 * r, y0 + 2 * r), fill=C["azul"])
        l.d.text((M + r, y0 + r), str(i), font=fuente("semibold", 30), fill="white", anchor="mm")
        x = M + 2 * r + 26
        l.y += 8
        l.texto(x, cab, fuente("semibold", 33), C["tinta"], ANCHO - x - M, 1.24)
        if det:
            l.y += 3
            l.texto(x, det, fuente("medium", 28), C["tinta2"], ANCHO - x - M, 1.36)
        l.y = max(l.y, y0 + 2 * r) + 26
    return l.cerrar(spec.get("pie"))


def comparativa(spec: dict) -> Image.Image:
    l = Lienzo()
    titulo(l, spec.get("titulo"))
    cols = spec["columnas"]
    hueco, pad = 20, 32
    w = (ANCHO - 2 * M - hueco * (len(cols) - 1)) // len(cols)
    y_ini = l.y
    alto = 0

    def columna(col: dict, x: int, dibujar: bool) -> int:
        def t(texto, f, color, inter=1.3, sangria=0):
            ancho = w - 2 * pad - sangria
            if dibujar:
                l.texto(x + pad + sangria, texto, f, color, ancho, inter)
            else:
                l.y += len(partir(texto, f, ancho)) * round(f.size * inter)

        l.y = y_ini + pad
        t(col["nombre"], fuente("semibold", 36), C["tinta"], 1.2)
        if col.get("precio"):
            l.y += 4
            t(col["precio"], fuente("semibold", 29), C["azul"], 1.25)
        l.y += 18
        for punto in col.get("puntos", []):
            no = punto.startswith("✗")
            limpio = punto[1:].strip() if punto[0] in "✓✗" else punto
            if dibujar:
                px, py = x + pad, l.y + 6
                trazo = [(4, 12), (10, 18), (21, 4)]
                if no:
                    l.d.line((px + 5, py + 4, px + 19, py + 18), fill=C["tinta3"], width=4)
                    l.d.line((px + 19, py + 4, px + 5, py + 18), fill=C["tinta3"], width=4)
                else:
                    l.d.line([(px + a, py + b) for a, b in trazo], fill=C["verde"], width=4, joint="curve")
            t(limpio, fuente("medium", 27), C["tinta3" if no else "tinta"], 1.32, sangria=38)
            l.y += 11
        return l.y - 11 + pad - y_ini

    # Primero se mide, para que todas las columnas tengan la misma altura
    alto = max(columna(col, 0, False) for col in cols)
    for n, col in enumerate(cols):
        x = M + n * (w + hueco)
        l.d.rounded_rectangle(
            (x, y_ini, x + w, y_ini + alto), 28, fill=C["pagina"], outline=C["azul"] if col.get("destacar") else None, width=3
        )
        columna(col, x, True)
    l.y = y_ini + alto + 20
    return l.cerrar(spec.get("pie"))


def resumen(spec: dict) -> Image.Image:
    l = Lienzo()
    titulo(l, spec.get("titulo"))
    ancho_etq = 350
    x_val = M + ancho_etq + 30
    for i, (etq, val) in enumerate(spec["filas"]):
        if i:
            l.d.line((M, l.y, ANCHO - M, l.y), fill=C["linea"], width=2)
            l.y += 20
        y0 = l.y
        l.texto(M, etq, fuente("semibold", 29), C["tinta"], ancho_etq, 1.34)
        fin = l.y
        l.y = y0
        l.texto(x_val, val, fuente("medium", 29), C["tinta2"], ANCHO - M - x_val, 1.34)
        l.y = max(l.y, fin) + 20
    return l.cerrar(spec.get("pie"))


TIPOS = {"pasos": pasos, "comparativa": comparativa, "resumen": resumen}


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("salida", nargs="?", help="public/img/blog/<artículo>/<nombre>.webp")
    g = ap.add_mutually_exclusive_group(required=True)
    g.add_argument("--json", help="descripción del esquema en JSON")
    g.add_argument("--archivo", help="archivo JSON con la descripción")
    g.add_argument("--todos", action="store_true", help="rehace las imágenes de todos los esquemas guardados")
    ap.add_argument("--calidad", type=int, default=82)
    a = ap.parse_args()
    if a.todos:
        for datos in sorted(DATOS.glob("*/*.json")):
            spec = json.loads(datos.read_text(encoding="utf-8"))
            guardar(TIPOS[spec["tipo"]](spec), IMAGENES / datos.relative_to(DATOS).with_suffix(".webp"), a.calidad)
        print("✓ Imágenes rehechas")
        return 0
    if not a.salida:
        ap.error("falta la ruta de salida")
    spec = json.loads(a.json) if a.json else json.loads(Path(a.archivo).read_text(encoding="utf-8"))
    if spec.get("tipo") not in TIPOS:
        print(f"✗ «tipo» debe ser uno de: {', '.join(TIPOS)}")
        return 1
    img = TIPOS[spec["tipo"]](spec)
    destino = Path(a.salida)
    peso = guardar(img, destino, a.calidad)
    print(f"✓ {destino} · {img.width}x{img.height} · {peso // 1024} KB")
    if destino.resolve().is_relative_to(IMAGENES):
        datos = (DATOS / destino.resolve().relative_to(IMAGENES)).with_suffix(".json")
        datos.parent.mkdir(parents=True, exist_ok=True)
        datos.write_text(json.dumps(spec, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        print(f"✓ {datos.relative_to(RAIZ)} (la página lo escribe como texto)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
