"""Piezas comunes de las herramientas de imágenes de Decodifica.

Colores de la web (tailwind.config.mjs), fuentes libres guardadas en el
repositorio (Inter, licencia OFL) y utilidades para abrir Chromium sin
pantalla y guardar imágenes ligeras. Funciona en Linux, macOS y Windows.
"""
from __future__ import annotations

import os
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

RAIZ = Path(__file__).resolve().parents[2]
FUENTES = Path(__file__).resolve().parent / "fuentes"
LOGOS = Path(__file__).resolve().parent / "logos"

# Colores de la web (src/styles/global.css)
COLORES = {
    "pagina": (255, 255, 255),
    "gris": (245, 245, 247),
    "linea": (226, 226, 231),
    "tinta": (29, 29, 31),
    "tinta2": (66, 66, 69),
    "tinta3": (107, 107, 112),
    "azul": (10, 102, 216),
    "azul_suave": (234, 242, 253),
    "verde": (17, 113, 58),
}

# Fondo de las portadas: del gris de las tarjetas a un azul muy claro
FONDO = ((248, 248, 250), (226, 236, 250))


def fuente(peso: str, tam: int) -> ImageFont.FreeTypeFont:
    archivos = {"semibold": "Inter-SemiBold.otf", "medium": "Inter-Medium.otf"}
    return ImageFont.truetype(str(FUENTES / archivos[peso]), tam)


def letra_junta(d: ImageDraw.ImageDraw, xy, texto: str, f, color, ajuste: float = -0.022, anchor: str = "ls") -> float:
    """Escribe con las letras algo más juntas, como los títulos de la web. Devuelve el ancho."""
    x, y = xy
    if not ajuste:
        d.text((x, y), texto, font=f, fill=color, anchor=anchor)
        return f.getlength(texto)
    for i, c in enumerate(texto):
        d.text((x, y), c, font=f, fill=color, anchor=anchor)
        # el ancho con la siguiente letra incluye su acercamiento propio (kerning)
        x += f.getlength(texto[i:i + 2]) - f.getlength(texto[i + 1:i + 2]) + f.size * ajuste
    return x - xy[0]


def ancho_junto(texto: str, f, ajuste: float = -0.022) -> float:
    return f.getlength(texto) + len(texto) * f.size * ajuste


def degradado(w: int, h: int, c1, c2) -> Image.Image:
    """Degradado diagonal de c1 (arriba izquierda) a c2 (abajo derecha)."""
    from PIL import ImageChops

    base = Image.new("RGB", (w, h), c1)
    horiz = Image.linear_gradient("L").rotate(90).resize((w, h))
    vert = Image.linear_gradient("L").resize((w, h))
    mascara = ImageChops.add(ImageChops.invert(horiz), vert, scale=2)
    return Image.composite(Image.new("RGB", (w, h), c2), base, mascara)


def redondear(img: Image.Image, r: int) -> Image.Image:
    img = img.convert("RGBA")
    mascara = Image.new("L", img.size, 0)
    ImageDraw.Draw(mascara).rounded_rectangle((0, 0, img.width - 1, img.height - 1), r, fill=255)
    img.putalpha(Image.composite(img.getchannel("A"), mascara, mascara))
    return img


def guardar(img: Image.Image, destino: Path, calidad: int = 80) -> int:
    """Guarda en WebP, PNG (paleta optimizada) o JPEG según la extensión. Devuelve bytes."""
    destino.parent.mkdir(parents=True, exist_ok=True)
    ext = destino.suffix.lower()
    img = img.convert("RGB")
    if ext == ".webp":
        img.save(destino, "WEBP", quality=calidad, method=6)
    elif ext == ".png":
        img.quantize(colors=256, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.FLOYDSTEINBERG).save(
            destino, "PNG", optimize=True
        )
    elif ext in (".jpg", ".jpeg"):
        img.save(destino, "JPEG", quality=calidad, optimize=True, progressive=True)
    else:
        raise ValueError(f"Formato no soportado: {ext}")
    return destino.stat().st_size


def abrir_navegador(p):
    """Lanza Chromium sin pantalla. Usa el navegador de Playwright o el de la nube."""
    ruta = os.environ.get("CHROMIUM_PATH")
    candidatos = [ruta] if ruta else []
    candidatos += [None, "/opt/pw-browsers/chromium"]
    ultimo = None
    for c in candidatos:
        try:
            if c is None:
                return p.chromium.launch()
            if Path(c).exists():
                return p.chromium.launch(executable_path=c)
        except Exception as e:  # noqa: BLE001
            ultimo = e
    raise RuntimeError(f"No se pudo abrir Chromium: {ultimo}")


AGENTE = (
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) "
    "Chrome/140.0.0.0 Safari/537.36"
)
