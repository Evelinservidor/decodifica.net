#!/usr/bin/env python3
"""Pantallas oficiales de las aplicaciones (portada de la web).

Baja las imágenes de la ficha oficial de cada app en la App Store, recorta la pantalla y la guarda
comprimida (AVIF, y WebP para navegadores antiguos) en public/img/apps/. No se retoca lo que se ve: solo se recorta y se redondea.
De dónde sale cada una: scripts/imagenes/pantallas/FUENTES.md

    python3 scripts/imagenes/pantallas.py            # todas
    python3 scripts/imagenes/pantallas.py whatsapp   # una
"""
import io
import sys
import urllib.request
from pathlib import Path

from PIL import Image, ImageDraw

SALIDA = Path(__file__).resolve().parents[2] / "public" / "img" / "apps"
BASE = "https://is1-ssl.mzstatic.com/image/thumb/"

# recorte: (izquierda, arriba, derecha, abajo) en la imagen original.
# formas: rectángulos redondeados que se conservan (x0, y0, x1, y1, radio); lo demás queda transparente.
PANTALLAS = {
    "gemini": {
        "origen": "PurpleSource221/v4/fc/3d/91/fc3d912a-9c1a-6370-8944-149d75364383/APP_IPHONE_65-1.png",
        "recorte": (132, 480, 1156, 2596),
        "formas": [(132, 480, 1109, 2595, 150), (900, 1660, 1153, 1920, 130)],
        "ancho": 580,
        "movil": 510,  # la que se ve al abrir la portada: una versión justa para móviles normales
    },
    "whatsapp": {
        "origen": "PurpleSource211/v4/2a/88/22/2a8822f1-eb05-5468-14f8-49ad567ecaaf/6.9__Display_1-es_LA.png",
        "recorte": (222, 842, 1068, 2140),
        "formas": [(222, 842, 1067, 2640, 88)],
        "ancho": 528,
        "grande": 800,  # guía destacada en el ordenador
    },
    "claude": {
        "origen": "PurpleSource221/v4/5c/05/79/5c057955-dd51-8b70-9a67-167b9d8b3ba7/Useful_answers.png",
        "recorte": (0, 440, 1242, 2200),
        "ancho": 480,
    },
    "gemini-chat": {
        "origen": "PurpleSource221/v4/88/59/17/885917e1-dbfb-d984-ded6-fef9c0f57897/APP_IPHONE_65-3.png",
        "recorte": (132, 480, 1110, 1866),
        "formas": [(132, 480, 1109, 2595, 150)],
        "ancho": 480,
    },
    "locally-ai": {
        "origen": "PurpleSource211/v4/e5/13/36/e5133620-56b0-5bf2-2248-31905e5c76ce/01-photo-chat.png",
        "recorte": (114, 1139, 1092, 2600),
        "formas": [(116, 1140, 1090, 3200, 118)],
        "ancho": 528,
    },
}


def bajar(ruta: str) -> Image.Image:
    with urllib.request.urlopen(f"{BASE}{ruta}/1290x2796bb.png", timeout=60) as r:
        return Image.open(io.BytesIO(r.read())).convert("RGBA")


def main() -> None:
    SALIDA.mkdir(parents=True, exist_ok=True)
    for nombre in sys.argv[1:] or PANTALLAS:
        p = PANTALLAS[nombre]
        img = bajar(p["origen"])
        if p.get("formas"):
            mascara = Image.new("L", img.size, 0)
            for x0, y0, x1, y1, radio in p["formas"]:
                ImageDraw.Draw(mascara).rounded_rectangle((x0, y0, x1, y1), radio, fill=255)
            img.putalpha(mascara)
        img = img.crop(p["recorte"])
        for ancho, sufijo in ((p["ancho"], ""), (p.get("movil"), "-movil"), (p.get("grande"), "-grande")):
            if not ancho:
                continue
            chica = img.resize((ancho, round(img.height * ancho / img.width)), Image.LANCZOS)
            for formato, opciones in (("avif", {"quality": 42, "speed": 2}), ("webp", {"quality": 74, "method": 6})):
                if sufijo and formato == "webp":
                    continue
                destino = SALIDA / f"{nombre}{sufijo}.{formato}"
                chica.save(destino, **opciones)
                print(f"{destino.name}: {chica.width}x{chica.height}, {destino.stat().st_size / 1024:.0f} KB")


if __name__ == "__main__":
    main()
