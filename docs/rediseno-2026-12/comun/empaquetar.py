"""Mete en un solo HTML la hoja de estilo, las letras, las imágenes y los programas: así cada muestra se abre sola.

Uso desde el montar.py de cada muestra:
    sys.path.insert(0, str(AQUI.parent / "comun")); from empaquetar import empaquetar
    (AQUI / "portada.html").write_text(empaquetar(html, AQUI), encoding="utf-8")

- Rutas relativas («estilo.css», «portadas/x.webp», «fuentes/x.woff2»): se buscan en la carpeta de la muestra.
- Rutas de la web («/img/blog/…»): se buscan en public/.
- Enlaces: los de las cuatro páginas de la muestra se abren entre sí; los demás van a https://decodifica.net.
  El enlace de verdad queda en data-web, para comprobar que no se ha cambiado ninguno.
"""
import base64
import html as _html
import mimetypes
import re
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[3]
MUESTRA = {
    "/": "portada.html", "/blog/": "guias.html", "/blog/como-quitar-la-ia/": "articulo.html",
    "/herramientas/me-compensa-pagar/": "herramienta.html",
}
mimetypes.add_type("font/woff2", ".woff2")
mimetypes.add_type("image/webp", ".webp")


def _ruta(ref: str, base: Path) -> Path:
    ref = ref.split("?")[0].split("#")[0]
    return RAIZ / "public" / ref.lstrip("/") if ref.startswith("/") else base / ref


def _datos(ref: str, base: Path) -> str:
    f = _ruta(ref, base)
    tipo = mimetypes.guess_type(f.name)[0] or "application/octet-stream"
    return f"data:{tipo};base64,{base64.b64encode(f.read_bytes()).decode()}"


def _css(css: str, base: Path) -> str:
    return re.sub(r"url\(\s*['\"]?(?!data:|#|https?:)([^'\")]+)['\"]?\s*\)", lambda m: f'url("{_datos(m[1], base)}")', css)


def _enlace(m: re.Match) -> str:
    href = _html.unescape(m[2])
    if not href.startswith("/"):
        return m[0]
    limpio, _, ancla = href.partition("#")
    destino = MUESTRA.get(limpio)
    nuevo = destino + (f"#{ancla}" if ancla else "") if destino else "https://decodifica.net" + href
    return f'{m[1]}href="{_html.escape(nuevo)}" data-web="{_html.escape(href)}"'


def empaquetar(html: str, base: Path) -> str:
    html = re.sub(r'<link[^>]+rel="stylesheet"[^>]+href="([^"]+)"[^>]*>',
                  lambda m: f"<style>{_css(_ruta(m[1], base).read_text(encoding='utf-8'), base)}</style>", html)
    html = re.sub(r"(<style[^>]*>)(.*?)(</style>)", lambda m: m[1] + _css(m[2], base) + m[3], html, flags=re.S)
    html = re.sub(r'<script([^>]*)\ssrc="([^"]+)"([^>]*)></script>',
                  lambda m: f"<script{m[1]}{m[3]}>" + _ruta(m[2], base).read_text(encoding="utf-8").replace("</script", "<\\/script") + "</script>", html)
    html = re.sub(r'(<(?:img|source|link)\b[^>]*?\s(?:src|href)=")(?!data:|https?:)([^"]+)(")', lambda m: m[1] + _datos(m[2], base) + m[3], html)
    html = re.sub(r'(<a\b[^>]*?\s)href="([^"]*)"', _enlace, html)
    if 'name="robots"' not in html:
        html = html.replace("<head>", '<head><meta name="robots" content="noindex">', 1)
    return html
