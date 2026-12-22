"""Saca de la web construida (dist/) el contenido REAL que comparten las tres muestras.

Uso: npm run build && python3 docs/rediseno-2026-12/comun/extraer.py
Escribe en docs/rediseno-2026-12/contenido/:
  web.json                 menú, pie, temas, pilares, las 48 guías, lo más leído y las herramientas de la portada
  <pagina>.main.html       el <main> de cada página, sin las clases de aspecto (Tailwind) y con las de significado
  <pagina>.js              el programa que hace funcionar esa página (filtros de la tabla, calculadora)
"""
import json
import re
from pathlib import Path

from bs4 import BeautifulSoup

RAIZ = Path(__file__).resolve().parents[3]
DIST = RAIZ / "dist"
SALIDA = Path(__file__).resolve().parents[1] / "contenido"
PAGINAS = {
    "portada": "index.html",
    "guias": "blog/index.html",
    "articulo": "blog/como-quitar-la-ia/index.html",
    "herramienta": "herramientas/me-compensa-pagar/index.html",
}
ASPECTO = re.compile(
    r"^(\[|-?m[trblxy]?-|-?p[trblxy]?-|(sm|md|lg|xl|focus|hover|group-hover):|text-|bg-|border|rounded|grid$|gap-|flex|"
    r"items-|justify-|max-w-|min-h-|w-|h-|font-|leading-|tracking-|uppercase|inline-|hidden$|surface-panel|pressable|"
    r"fondo-|not-prose|site-main|underline|mx-auto|action-secondary)")


def limpiar(nodo):
    for e in [nodo, *nodo.find_all(True)]:
        for a in [a for a in e.attrs if a.startswith("data-astro") or a.startswith("data-track") or a in ("srcset", "sizes")]:
            del e[a]
        if e.get("class"):
            clases = [c for c in e["class"] if not ASPECTO.search(c)]
            if clases:
                e["class"] = clases
            else:
                del e["class"]
        if e.name == "img":
            m = re.search(r"/og/blog/(.+?)-(tarjeta|16x9)", e.get("src", ""))
            if m:  # las portadas las pone cada muestra
                e["data-portada"] = m[1]
                e["data-version"] = "gancho" if m[2] == "tarjeta" else "limpia"
                del e["src"]
    for e in nodo.find_all(["script", "style"]):
        if e.find_parent("noscript") is None:
            e.decompose()


def enlaces(caja):
    return [{"href": a["href"], "texto": a.get_text(" ", strip=True)} for a in caja.find_all("a")]


def main():
    SALIDA.mkdir(exist_ok=True)
    sopas = {k: BeautifulSoup((DIST / v).read_text(encoding="utf-8"), "lxml") for k, v in PAGINAS.items()}
    portadas = json.loads((RAIZ / "src/data/portadas.json").read_text(encoding="utf-8"))

    # Las guías, en el orden de la web.
    guias = []
    for caja in sopas["guias"].select("[data-guia]"):
        a = caja.a
        slug = a["href"].strip("/").split("/")[-1]
        pagina = BeautifulSoup((DIST / "blog" / slug / "index.html").read_text(encoding="utf-8"), "lxml")
        resumen = pagina.select_one(".respuesta-rapida")
        guias.append({
            "slug": slug, "href": a["href"], "titulo": a.h2.get_text(strip=True),
            "descripcion": pagina.find("meta", {"name": "description"})["content"],
            "tema": caja["data-tema"], "tema_nombre": a.select_one(".tema-etiqueta").get_text(strip=True),
            "fecha": a.time["datetime"], "fecha_texto": a.time.get_text(strip=True),
            "minutos": a.select_one(".tarjeta-meta").get_text(strip=True).split("·")[-1].strip(),
            "buscar": caja.get("data-texto", ""),
            "en_resumen": re.sub(r"^Respuesta rápida\s*", "", resumen.get_text(" ", strip=True)) if resumen else None,
            "portada_actual": portadas.get(slug),
        })
    por_slug = {g["slug"]: g for g in guias}

    p = sopas["portada"]
    web = {
        "nombre": "Decodifica",
        "menu": enlaces(p.select_one("header.site-header nav ul")),
        "menu_movil_extra": {"href": "/empieza/", "texto": "Empieza por tu tarea"},
        "buscar": {"href": "/blog/#buscar", "texto": "Buscar guías", "placeholder": "Busca una herramienta o una tarea…"},
        "portada": {
            "h1": p.h1.get_text(" ", strip=True), "bajada": p.h1.find_next("p").get_text(" ", strip=True),
            "secciones": [h.get_text(" ", strip=True) for h in p.main.find_all("h2")],
            "pilares": [{"href": a["href"], "grupo": a.select_one(".pilar-grupo").text, "titulo": a.b.text,
                         "texto": a.find_all("span")[-1].text} for a in p.select(".pilares a")],
            "ultimo": p.select_one("a.destacado")["href"].strip("/").split("/")[-1],
            "ultimos": [a["href"].strip("/").split("/")[-1] for a in p.select("a.fila-articulo")],
            "mas_guias": [a["href"].strip("/").split("/")[-1] for a in p.select("a.tarjeta")],
            "mas_leido": [a["href"].strip("/").split("/")[-1] for a in p.select(".top5 a")],
            "temas": [{"href": a["href"], "nombre": a.b.text, "guias": a.span.text} for a in p.select(".mosaico-temas a")],
            "herramientas": [{"href": a["href"], "titulo": a.b.text, "texto": a.span.text} for a in p.select("a.utilidad")],
            "otros_enlaces": [{"href": "/blog/", "texto": "Todas las guías →"}, {"href": "/herramientas/", "texto": "Ver todas →"}],
        },
        "pie": {
            "texto": p.select_one("footer p").get_text(" ", strip=True),
            "columnas": [{"titulo": h.get_text(strip=True), "enlaces": enlaces(h.find_next("ul"))} for h in p.select("footer h2")],
            "legal": enlaces(p.select("footer ul")[-1]),
            "copyright": p.select("footer p")[-1].get_text(" ", strip=True),
        },
        "guias": guias,
    }
    assert all(s in por_slug for s in web["portada"]["ultimos"])
    (SALIDA / "web.json").write_text(json.dumps(web, ensure_ascii=False, indent=1), encoding="utf-8")

    for nombre in PAGINAS:
        cuerpo = sopas[nombre].main
        if nombre == "articulo":  # el filtro de la tabla
            js = next(s.string for s in cuerpo.find_all("script") if s.string and "tabla-ia" in s.string)
            (SALIDA / "articulo.js").write_text(js, encoding="utf-8")
        limpiar(cuerpo)
        html = cuerpo.decode_contents().strip()
        html = re.sub(r"(</(?:p|li|ul|ol|h[1-6]|tr|table|section|div|figure|aside|header|details|fieldset|a)>)(?=<)", r"\1\n", html)
        (SALIDA / f"{nombre}.main.html").write_text(html + "\n", encoding="utf-8")
    js = next((DIST / "_astro").glob("me-compensa-pagar*.js")).read_text(encoding="utf-8")
    assert "import" not in js[:40]
    (SALIDA / "herramienta.js").write_text(js, encoding="utf-8")
    print("contenido/:", ", ".join(f"{f.name} {f.stat().st_size // 1024} KB" for f in sorted(SALIDA.iterdir())), "·", len(guias), "guías")


if __name__ == "__main__":
    main()
