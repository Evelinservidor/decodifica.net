"""Prepara las dos letras de la web a partir de las originales (carpeta fuentes/). Uso: python3 fuentes.py

- cartel.woff2: Anybody, solo mayúsculas, cifras y signos, con el eje de anchura entero (50-150) y el peso de 700 a 900.
  Dos arreglos de cartelista: las mayúsculas con acento se funden un poco más bajas, para que el acento no pise la línea de
  arriba, y ¿ ¡ y las comas suben para no salirse de la línea. La caja de la letra pasa a ser justo la mayúscula: así CSS puede
  pegar las líneas.
- lectura.woff2: Atkinson Hyperlegible Next, para leer, de 400 a 800.
La licencia (OFL) permite recortarlas y cambiarlas; la copia modificada se llama de otra manera.
"""
import io
from pathlib import Path

from fontTools import subset
from fontTools.pens.boundsPen import BoundsPen
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

F = Path(__file__).resolve().parent / "fuentes"
SIGNOS = "0123456789 .,;:!?¡¿()«»“”‘’'\"-–—…·%€$+&/›‹ªº@#*=" + "\u00a0"
MAYUSCULAS = "ABCDEFGHIJKLMNOPQRSTUVWXYZÁÉÍÓÚÜÑÇ"
LETRAS = MAYUSCULAS + MAYUSCULAS.lower() + "ÀÈÒÏàèòïâêôäößãõłœæø°½²³×•¬→←↑↓≥≤≈−™®©§|_~^`{}[]<>\\"


def recortar(fuente, caracteres, salida, nombre=None):
    b = io.BytesIO()  # se guarda y se vuelve a abrir: fonttools no recorta bien una letra recién limitada
    fuente.flavor = None
    fuente.save(b)
    fuente = TTFont(io.BytesIO(b.getvalue()))
    caben = [c for c in caracteres if ord(c) in fuente.getBestCmap()]
    o = subset.Options()
    o.flavor, o.hinting, o.notdef_outline, o.layout_features = "woff2", False, True, ["kern", "ccmp", "liga", "tnum", "mark"]
    s = subset.Subsetter(o)
    s.populate(text="".join(caben))
    s.subset(fuente)
    if nombre:
        for n in fuente["name"].names:
            if n.nameID in (1, 3, 4, 6, 16):
                n.string = nombre.replace(" ", "") if n.nameID == 6 else nombre
    fuente.flavor = "woff2"
    fuente.save(F / salida)
    print(f"✓ {salida}: {(F / salida).stat().st_size / 1024:.0f} KB")


def cartel():
    f = instancer.instantiateVariableFont(TTFont(F / "origen-anybody.woff2"), {"wght": (700, 900)})
    glifos, mapa, caja = f["glyf"], f.getBestCmap(), f["OS/2"].sCapHeight
    baja, aplasta = 0.9, 0.72
    for c in "ÁÉÍÓÚÜÑ":
        letra, acento = glifos[mapa[ord(c)]].components
        letra.transform = [[baja, 0], [0, baja]]
        letra.x = 45
        acento.transform = [[1, 0], [0, aplasta]]
        acento.y = round(caja * (baja + 0.035) - glifos[acento.glyphName].yMin * aplasta)
    # Lo que cuelga por debajo de la línea se mide con la letra en negra, que es como se usa.
    negra = f.getGlyphSet(location={"wght": 900, "wdth": 100})

    def cuelga(c):
        caja_letra = BoundsPen(negra)
        negra[mapa[ord(c)]].draw(caja_letra)
        return -caja_letra.bounds[1]

    subir = {"¿": cuelga("¿"), "¡": cuelga("¡"), ",": cuelga(",")}
    for c, cuanto in subir.items():
        glifos[mapa[ord(c)]].coordinates.translate((0, round(cuanto)))
    # El rabo de la Q tocaba la línea de abajo: se recorta. El resto de la letra no se toca.
    q = mapa[ord("Q")]
    puntos = glifos[q].coordinates
    rabo = {i for i, (_, y) in enumerate(puntos) if y < -20}
    corto = 0.4
    for i in rabo:
        puntos[i] = (puntos[i][0], round(puntos[i][1] * corto))
    for v in f["gvar"].variations[q]:
        v.coordinates = [(d[0], round(d[1] * corto)) if d and i in rabo else d for i, d in enumerate(v.coordinates)]
    for nombre in mapa.values():
        glifos[nombre].recalcBounds(glifos)
    f["hhea"].ascent = f["OS/2"].sTypoAscender = f["OS/2"].usWinAscent = caja
    f["hhea"].descent = f["OS/2"].sTypoDescender = f["OS/2"].usWinDescent = 0
    f["hhea"].lineGap = f["OS/2"].sTypoLineGap = 0
    recortar(f, SIGNOS + MAYUSCULAS, "cartel.woff2", "Decodifica Cartel")


if __name__ == "__main__":
    cartel()
    recortar(instancer.instantiateVariableFont(TTFont(F / "origen-atkinson.woff2"), {"wght": (400, 800)}), SIGNOS + LETRAS, "lectura.woff2")
