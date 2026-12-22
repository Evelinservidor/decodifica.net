"""Monta las cuatro páginas de la muestra «A escala». Uso: python3 montar.py  (antes, python3 portadas.py)

Coge el contenido real de ../contenido/ y no cambia ni un texto: pone clases, mueve bloques y añade las formas.
Todo lo que se dibuja sale de contar lo que ya hay escrito; si algo no suma, se para y lo dice.
"""
import html as _html
import json
import re
import sys
from pathlib import Path

from bs4 import BeautifulSoup

AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI.parent / "comun"))
sys.path.insert(0, str(AQUI))
import portadas as P  # noqa: E402
from empaquetar import empaquetar  # noqa: E402

CONTENIDO = AQUI.parent / "contenido"
WEB = json.loads((CONTENIDO / "web.json").read_text(encoding="utf-8"))
GUIAS = {g["slug"]: g for g in WEB["guias"]}
PORTADAS = {p["slug"]: p for p in json.loads((AQUI / "portadas.json").read_text(encoding="utf-8"))["portadas"]}
e = _html.escape


def leer(nombre):
    return BeautifulSoup((CONTENIDO / f"{nombre}.main.html").read_text(encoding="utf-8"), "lxml")


def trozo(html):
    """Un trozo de HTML listo para meter en una página."""
    s = BeautifulSoup(html, "lxml")
    return [n.extract() for n in list(s.body.contents)]


def meter(antes_de, html):
    for n in trozo(html):
        antes_de.insert_before(n)


# ------------------------------------------------------------------ formas

P.LETRA = P.Letra()
_LETRA_INT = P.LETRA.trazo("?", 12 - P.LETRA.medir("?", 23) / 2, 23.5, 23)
ASPA = "M7.2 0L12 4.8L16.8 0L24 7.2L19.2 12L24 16.8L16.8 24L12 19.2L7.2 24L0 16.8L4.8 12L0 7.2Z"
VEREDICTO = {  # lleno, a media altura, aspa e interrogación: se distinguen sin color
    "si": '<path d="M0 0H24V24H0Z"/>',
    "a-medias": '<path class="flojo" d="M0 0H24V12H0Z"/><path d="M0 12H24V24H0Z"/>',
    "no": f'<path d="{ASPA}"/>',
    "sin-confirmar": f'<path d="{_LETRA_INT}"/>',
}


def ver(v, clase="v"):
    return f'<svg class="{clase} {clase}-{v}" viewBox="0 0 24 24" aria-hidden="true">{VEREDICTO[v]}</svg>'


def silueta(d, caja="0 0 100 100", clase="silueta"):
    return f'<svg class="{clase}" viewBox="{caja}" aria-hidden="true">{d}</svg>'


def cuadros(n, col, lado, hueco, x0=0, y0=0):
    paso = lado + hueco
    return "".join(f'<path d="M{x0 + i % col * paso} {y0 + i // col * paso}h{lado}v{lado}h-{lado}z"/>' for i in range(n))


HOJA = '<path d="M{x} {y}h14l8 8v28h-22z"/>'
SILUETAS = {
    "bocadillo": '<path d="M4 10H96V72H52L28 94V72H4Z"/>',
    "ordenador": '<path d="M4 12H96V70H4Z"/><path d="M36 76H64V84H80V92H20V84H36Z"/>',
    "cinco-hojas": "".join(HOJA.format(x=x, y=y) for x, y in ((4, 8), (39, 8), (74, 8), (21, 54), (56, 54))),
    "si-y-no": '<path class="si" d="M4 28H46V72H4Z"/><path transform="translate(54 28) scale(1.8)" d="' + ASPA + '"/>',
    "tres-columnas": '<path d="M4 64H30V94H4Z"/><path d="M37 36H63V94H37Z"/><path d="M70 6H96V94H70Z"/>',
    "subir": '<path d="M12 4H62L88 30V96H12Z"/><path class="hueco" d="M50 34L74 60H60V84H40V60H26Z"/>',
    "lupa": '<path fill-rule="evenodd" d="M42 6a36 36 0 1 0 0 72a36 36 0 1 0 0-72M42 24a18 18 0 1 1 0 36a18 18 0 1 1 0-36"/><path d="M62 72L72 62L98 88L88 98Z"/>',
    "tema": '<path fill-rule="evenodd" d="M50 4a46 46 0 1 0 0 92a46 46 0 1 0 0-92M50 20V80a30 30 0 1 1 0-60"/>',
    "menu": '<path d="M4 14H96V32H4ZM4 41H96V59H4ZM4 68H96V86H4Z"/>',
    "ojo": '<path fill-rule="evenodd" d="M2 50C18 22 34 12 50 12S82 22 98 50C82 78 66 88 50 88S18 78 2 50M50 28a22 22 0 1 0 0 44a22 22 0 1 0 0-44"/><circle cx="50" cy="50" r="11"/>',
    "nota": '<path d="M12 4H88V68L62 96H12Z"/><path class="hueco" d="M26 24H74V36H26ZM26 46H74V58H26Z"/>',
}


def logo(clase="logo"):
    """La D: un bloque y medio disco. El bloque tiene justo la mitad de superficie que el medio disco."""
    return (f'<svg class="{clase}" viewBox="0 0 78 100" aria-hidden="true"><path class="l1" d="M0 0H19.6V100H0Z"/>'
            '<path class="l2" d="M28 0A50 50 0 0 1 28 100Z"/></svg>')


def escribir_logo():
    t = P.TINTAS
    nombre = P.LETRA.trazo("Decodifica", 104, 85, 70)
    ancho = 104 + P.LETRA.medir("Decodifica", 70)
    simbolo = f'<path fill="{t["rojo"]}" d="M0 0H19.6V100H0Z"/><path fill="{t["tinta"]}" d="M28 0A50 50 0 0 1 28 100Z"/>'
    (AQUI / "logo.svg").write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {ancho:.0f} 100" role="img" aria-label="Decodifica">'
                                   f'{simbolo}<path fill="{t["tinta"]}" d="{nombre}"/></svg>\n', encoding="utf-8")
    # Icono de la pestaña: la D en claro sobre campo verde, sin el bloque rojo fino que a 16 px se perdería.
    (AQUI / "logo-icono.svg").write_text(
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path fill="{t["verde"]}" d="M0 0H32V32H0Z"/>'
        f'<path fill="{t["cielo"]}" d="M6 5H11V27H6Z"/><path fill="{t["papel"]}" d="M14 5A11 11 0 0 1 14 27Z"/></svg>\n', encoding="utf-8")


# ------------------------------------------------------------------ las portadas dentro de la página

# Cada manera de enseñar pide su forma de bloque: (en el móvil, en el ordenador). «lado» = dibujo al lado del título.
FORMA = {
    "si-no": ("pila", (1600, 960), "ancho", "pila", (1600, 900)),
    "reparto": ("pila", (1600, 900), "ancho", "pila", (1600, 720)),
    "parte": ("lado", (900, 1300), "medio", "lado", (900, 1400)),
    "tamanos": ("pila", (1600, 800), "ancho", "pila", (1600, 800)),
    "calendario": ("pila", (1600, 1000), "medio", "pila", (1600, 1130)),
    "pasos": ("pila", (1600, 720), "medio", "pila", (1600, 900)),
    "de-cada": ("pila", (1600, 1000), "ancho", "pila", (1600, 640)),
    "puertas": ("lado", (900, 1200), "ancho", "lado", (1500, 1300)),
    "llegadas": ("pila", (1600, 800), "medio", "pila", (1600, 1000)),
    "contar": ("pila", (1600, 1000), "ancho", "pila", (1600, 640)),
}


def dibujo(slug, w, h, clase="", ajuste="xMidYMid meet"):
    p = PORTADAS[slug]
    s = P.dibujar(p, w, h).replace('preserveAspectRatio="xMidYMid slice"', f'preserveAspectRatio="{ajuste}"')
    return s.replace("<svg ", f'<svg class="dibujo campo-{p["campo"]} {clase}" aria-hidden="true" ', 1)


def bloque(slug, nivel="h3", entradilla=False, extra="", clase="", destacado=False):
    """Una guía: su dato y su título, en un solo campo de color."""
    g, p = GUIAS[slug], PORTADAS[slug]
    mov, fm, tam, orde, fo = FORMA[p["tipo"]]
    aj = {"lado": "xMidYMax meet"}
    if destacado:
        tam, orde, fo = "entero", "pila", (1600, 900)
    svgs = dibujo(slug, *fm, "en-movil", aj.get(mov, "xMidYMid meet")) + dibujo(slug, *fo, "en-ancho", aj.get(orde, "xMidYMid meet"))
    return (f'<a class="bloque f-{p["domina"]} m-{mov} o-{orde} t-{tam} {clase}" href="{g["href"]}"{extra}><span class="cuadro">{svgs}</span>'
            f'<span class="texto"><span class="tema">{e(g["tema_nombre"])}</span><{nivel}>{e(g["titulo"])}</{nivel}>'
            + (f'<span class="entradilla">{e(g["descripcion"])}</span>' if entradilla else "")
            + f'<span class="meta"><time datetime="{g["fecha"]}">{g["fecha_texto"]}</time> · {g["minutos"]}</span></span></a>')


# ------------------------------------------------------------------ cabecera, pie y página

def cabecera():
    menu = "".join(f'<li><a href="{a["href"]}">{e(a["texto"])}</a></li>' for a in WEB["menu"])
    extra, b = WEB["menu_movil_extra"], WEB["buscar"]
    return f'''<a class="saltar" href="#contenido">Ir al contenido</a>
<header class="cabecera"><a class="marca" href="/">{logo()}<span>Decodifica</span></a>
<nav class="menu-ancho" aria-label="Principal"><ul>{menu}</ul></nav>
<a class="boton" href="{b["href"]}" aria-label="{b["texto"]}" title="{b["texto"]}">{silueta(SILUETAS["lupa"])}</a>
<button class="boton" id="cambiar-tema" type="button" aria-label="Cambiar entre claro y oscuro" title="Cambiar entre claro y oscuro">{silueta(SILUETAS["tema"])}</button>
<details class="menu-movil"><summary class="boton" aria-label="Menú">{silueta(SILUETAS["menu"])}</summary>
<nav aria-label="Menú"><ul>{menu}<li><a href="{extra["href"]}">{e(extra["texto"])}</a></li></ul></nav></details></header>'''


def pie():
    p = WEB["pie"]
    col = "".join(f'<div><h2>{e(c["titulo"])}</h2><ul>' + "".join(f'<li><a href="{a["href"]}">{e(a["texto"])}</a></li>' for a in c["enlaces"]) + "</ul></div>"
                  for c in p["columnas"])
    legal = "".join(f'<li><a href="{a["href"]}">{e(a["texto"])}</a></li>' for a in p["legal"])
    return f'''<footer class="pie"><div class="pie-marca">{logo()}<p>{e(p["texto"])}</p></div>
<div class="pie-columnas">{col}</div><ul class="pie-legal">{legal}</ul><p class="pie-copia">{e(p["copyright"])}</p></footer>'''


TEMA_ANTES = "try{var t=localStorage.getItem('tema');if(t)document.documentElement.dataset.theme=t}catch(e){}"
TEMA = """document.getElementById('cambiar-tema').addEventListener('click',()=>{const d=document.documentElement,
n=d.dataset.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'),t=n==='dark'?'light':'dark';d.dataset.theme=t;try{localStorage.setItem('tema',t)}catch(e){}});"""


def pagina(nombre, titulo, descripcion, cuerpo, scripts=""):
    icono = "data:image/svg+xml," + (AQUI / "logo-icono.svg").read_text(encoding="utf-8").strip().replace("#", "%23").replace('"', "'").replace("<", "%3C").replace(">", "%3E")
    html = f'''<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(titulo)}</title><meta name="description" content="{e(descripcion)}"><meta name="robots" content="noindex">
<link rel="icon" href="{icono}"><script>{TEMA_ANTES}</script>
<link rel="stylesheet" href="estilo.css"></head>
<body class="p-{nombre}">{cabecera()}
<main id="contenido">{cuerpo}</main>
{pie()}
<script>{TEMA}</script>{scripts}</body></html>'''
    (AQUI / f"{nombre}.html").write_text(empaquetar(html, AQUI), encoding="utf-8")
    print(f"✓ {nombre}.html, {(AQUI / f'{nombre}.html').stat().st_size // 1024} KB")


def titular(id_, texto, enlace=None):
    a = f'<a href="{enlace["href"]}">{e(enlace["texto"])}</a>' if enlace else ""
    return f'<div class="titular"><h2 id="{id_}">{e(texto)}</h2>{a}</div>'


# ------------------------------------------------------------------ portada

def pilares():
    formas = ("bocadillo", "ordenador", "cinco-hojas", "si-y-no")
    filas = "".join(f'<a href="{x["href"]}">{silueta(SILUETAS[f])}<span><span class="grupo">{e(x["grupo"])}</span><b>{e(x["titulo"])}</b>'
                    f'<span class="nota">{e(x["texto"])}</span></span></a>' for x, f in zip(WEB["portada"]["pilares"], formas, strict=True))
    return f'<section class="empieza" aria-labelledby="empieza-aqui">{titular("empieza-aqui", "Empieza aquí")}<div class="pilares">{filas}</div></section>'


def temas_a_escala():
    """Cinco bloques con la superficie que toca al número de guías que dice cada uno."""
    t = WEB["portada"]["temas"]
    n = [int(x["guias"].split()[0]) for x in t]
    if sum(n) != len(WEB["guias"]):
        raise SystemExit(f"los temas suman {sum(n)} guías y hay {len(WEB['guias'])}")
    corte = min(range(1, len(n)), key=lambda i: abs(sum(n[:i]) - sum(n[i:])))
    a, b = sum(n[:corte]), sum(n[corte:])
    colores = ("verde", "cielo", "tinta", "rojo", "papel2")
    cajas = "".join(f'<a class="f-{c}" href="{x["href"]}" style="--n:{k};--c:{k * (b if i < corte else a)}"><b>{e(x["nombre"])}</b><span>{e(x["guias"])}</span></a>'
                    for i, (x, k, c) in enumerate(zip(t, n, colores, strict=True)))
    return (f'<section aria-labelledby="por-tema">{titular("por-tema", "Explora por tema")}'
            f'<div class="mosaico-temas" style="--total:{a * b};--alto1:{a};--alto2:{b}">{cajas}</div></section>')


def tira_temas(boton=False):
    t = [("", "/blog/", "Todas")] + [(x["href"].split("=")[1], x["href"], x["nombre"]) for x in WEB["portada"]["temas"]]
    if boton:
        dentro = "".join(f'<button type="button" class="ficha" data-tema="{k}" aria-pressed="{str(not k).lower()}">{e(n)}</button>' for k, _, n in t)
        return f'<div class="tira" role="group" aria-label="Filtrar por tema">{dentro}</div>'
    return '<nav class="tira" aria-label="Temas">' + "".join(f'<a class="ficha{"" if k else " activa"}" href="{h}">{e(n)}</a>' for k, h, n in t) + "</nav>"


def portada():
    w = WEB["portada"]
    ultimos = bloque(w["ultimo"], entradilla=True, destacado=True) + "".join(bloque(s) for s in w["ultimos"])
    leidas = "".join(f'<li style="--i:{i}"><a href="{GUIAS[s]["href"]}"><h3>{e(GUIAS[s]["titulo"])}</h3><p>{e(GUIAS[s]["tema_nombre"])}</p></a></li>'
                     for i, s in enumerate(w["mas_leido"]))
    # «5 procesos y 32 fichas»: se cuentan del propio texto.
    a, b = (int(x) for x in re.findall(r"\d+", w["herramientas"][3]["texto"]))
    fichas = cuadros(a, 5, 16, 5) + cuadros(b, 8, 9, 3.85, 0, 34)
    formas = [silueta(SILUETAS["bocadillo"]), silueta(SILUETAS["tres-columnas"]), silueta(SILUETAS["subir"]), silueta(fichas)]
    utiles = "".join(f'<a href="{x["href"]}">{f}<span><b>{e(x["titulo"])}</b><span class="nota">{e(x["texto"])}</span></span></a>'
                     for x, f in zip(w["herramientas"], formas, strict=True))
    todas, ver_h = w["otros_enlaces"]
    cuerpo = f'''<header class="apertura"><h1>{e(w["h1"])}</h1><p>{e(w["bajada"])}</p></header>{tira_temas()}
<section aria-labelledby="lo-ultimo">{titular("lo-ultimo", "Lo último", todas)}<div class="mosaico">{ultimos}</div></section>
{pilares()}
<section aria-labelledby="mas-guias">{titular("mas-guias", "Más guías")}<div class="mosaico">{"".join(bloque(s) for s in w["mas_guias"])}</div></section>
<section class="leido" aria-labelledby="mas-leido">{titular("mas-leido", "Lo más leído")}<ol>{leidas}</ol></section>
{temas_a_escala()}
<section class="utiles" aria-labelledby="utilidades">{titular("utilidades", "Herramientas gratis", ver_h)}<div class="pilares">{utiles}</div></section>'''
    pagina("portada", "Decodifica · Guías de IA práctica en español", w["bajada"], cuerpo)


# ------------------------------------------------------------------ lista de guías

def guias():
    s = leer("guias")
    h1, bajada = s.h1.get_text(" ", strip=True), s.h1.find_next("p").get_text(" ", strip=True)
    vacio = s.select_one("#sin-resultados").decode_contents()
    recursos = s.select("main section p, section p")[-1].decode_contents()
    slugs = [g["slug"] for g in WEB["guias"] if g["slug"] in PORTADAS]
    lista = "".join(bloque(x, "h2", extra=f' data-guia data-tema="{GUIAS[x]["tema"]}" data-texto="{e(GUIAS[x]["buscar"])}"', destacado=i == 0)
                    for i, x in enumerate(slugs))
    cuerpo = f'''<header class="apertura con-buscador"><h1>{e(h1)}</h1><p>{e(bajada)}</p>
<label class="buscador" for="buscar">{silueta(SILUETAS["lupa"])}<span class="sr-only">{WEB["buscar"]["texto"]}</span><input id="buscar" type="search" autocomplete="off" placeholder="{e(WEB["buscar"]["placeholder"])}"></label></header>
{tira_temas(True)}
<p id="sin-resultados" role="status" hidden>{vacio}</p>
<div class="mosaico" id="lista-guias">{lista}</div>
{pilares()}
<section class="recursos"><p>{recursos}</p></section>'''
    js = """<script>{const q=document.getElementById('buscar'),f=[...document.querySelectorAll('[data-guia]')],b=[...document.querySelectorAll('button[data-tema]')],v=document.getElementById('sin-resultados');
let tema=new URLSearchParams(location.search).get('tema')||'';const llano=t=>t.normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').toLowerCase();
const ver=()=>{const p=llano(q.value).split(/\\s+/).filter(Boolean);let n=0;for(const e of f){const si=(!tema||e.dataset.tema===tema)&&p.every(x=>e.dataset.texto.includes(x));e.hidden=!si;n+=si}
v.hidden=n>0;for(const x of b)x.setAttribute('aria-pressed',String(x.dataset.tema===tema))};
q.addEventListener('input',ver);for(const x of b)x.addEventListener('click',()=>{tema=x.dataset.tema;ver()});ver();if(location.hash==='#buscar')q.focus()}</script>"""
    pagina("guias", f"{h1} · Decodifica", bajada, cuerpo, js)


# ------------------------------------------------------------------ artículo

NOMBRE_V = {"si": "Sí", "a-medias": "A medias", "no": "No", "sin-confirmar": "Sin confirmar"}
# Apartados que hablan de una sola fila de la tabla: el veredicto se lee de esa fila.
APARTADO_FILA = {
    "whatsapp-meta-ai-no-se-puede-quitar-pero-si-apartar": "whatsapp-meta-ai",
    "instagram-sin-instrucciones-oficiales-para-quitar-meta-ai": "instagram",
    "gmail-gemini-si-se-puede-apagar-con-efectos": "gmail",
    "google-los-resumenes-de-ia-no-se-pueden-desactivar": "google-resumenes",
    "android-cambiar-gemini-por-otro-asistente-o-por-nada": "gemini-movil",
}


def recuento(s):
    """El «17 de 59»: una pieza por fila de la tabla. Si no suma lo que dice el texto, no se dibuja."""
    filas = s.select("tr.fila")
    grupos = {v: [f for f in filas if f["data-veredicto"] == v] for v in NOMBRE_V}
    cifra = s.select_one("p.cifra")
    si, total = (int(x) for x in re.findall(r"\d+", cifra.strong.get_text()))
    dichos = [int(x) for x in re.findall(r"\b\d+\b", cifra.span.get_text().split("(")[0])]
    hay = [total, *(len(grupos[v]) for v in NOMBRE_V)]
    if len(filas) != total or len(grupos["si"]) != si or dichos != hay:
        raise SystemExit(f"el recuento no cuadra: el texto dice {dichos} y la tabla tiene {hay}")
    piezas = ""
    for v, fs in grupos.items():
        for f in fs:
            nombre = " ".join(f.th.get_text(" ", strip=True).split())
            piezas += f'<a class="pieza" href="#{f["id"]}" tabindex="-1" title="{e(nombre)}: {NOMBRE_V[v]}">{ver(v)}</a>'
    leyenda = "".join(f'<li>{ver(v)}<b>{len(fs)}</b> {NOMBRE_V[v]}</li>' for v, fs in grupos.items())
    caja = s.new_tag("div", attrs={"class": "recuento sangre"})
    cifra.insert_before(caja)
    cifra.extract()
    cifra.strong.extract()
    cifra["class"] = "cifra-texto"
    caja.append(trozo(f'<p class="cifra"><strong class="cifra-numero">{si} de {total}</strong></p>')[0])
    caja.append(cifra)
    for n in trozo(f'<div class="censo" aria-hidden="true">{piezas}</div><ul class="leyenda" aria-hidden="true">{leyenda}</ul>'):
        caja.append(n)
    return {v: len(fs) for v, fs in grupos.items()}


def articulo():
    s = leer("articulo")
    cuenta = recuento(s)
    art = s.select_one("article")
    art.header["class"] = "articulo-cabeza"
    # La portada, a sangre; el texto alternativo dice el dato que enseña.
    img = art.select_one("img.articulo-portada")
    alt = e(PORTADAS["como-quitar-la-ia"]["alt"])
    dib = [dibujo("como-quitar-la-ia", w, h, c).replace('aria-hidden="true"', f'role="img" aria-label="{alt}"', 1)
           for w, h, c in ((1600, 620, "en-movil"), (2000, 420, "en-ancho"))]
    meter(img, f'<div class="articulo-portada">{"".join(dib)}</div>')
    img.decompose()
    # El índice de escritorio entra junto al texto.
    prosa, lado = art.select_one(".prosa"), s.select_one("aside.articulo-lado")
    rejilla = s.new_tag("div", attrs={"class": "articulo-rejilla2"})
    prosa.insert_before(rejilla)
    rejilla.append(lado.extract())
    rejilla.append(prosa.extract())
    rr = prosa.select_one(".respuesta-rapida")
    rr.select_one(".respuesta-rapida-titulo").decompose()  # el texto ya empieza por «En resumen:»
    rr["class"] = "respuesta-rapida f-cielo sangre"
    # Veredictos con forma.
    for x in s.select("span.veredicto"):
        v = x.find_parent("tr")["data-veredicto"]
        x.insert(0, trozo(ver(v))[0])
        x.find_parent("td")["class"] = f"fila-veredicto c-{v}"
    for b in s.select('button[data-filtro="veredicto"]'):
        v = b["data-valor"]
        n = int(re.search(r"\d+", b.get_text())[0])
        if n != cuenta[v]:
            raise SystemExit(f"el botón de {v} dice {n} y hay {cuenta[v]}")
        b.insert(0, trozo(ver(v))[0])
        b["class"] = "ficha con-barra"
        b["style"] = f"--n:{n / max(cuenta.values()):.3f}"
        b.append(trozo(f'<span class="barra b-{v}" aria-hidden="true"></span>')[0])
    for b in s.select('button.chip'):
        b["class"] = "ficha"
    s.select('.filtro')[0]["class"] = "filtro filtro-barras"
    for id_, fila in APARTADO_FILA.items():
        h = s.find(id=id_)
        v = s.find("tr", id=fila)["data-veredicto"]
        h["class"] = "con-veredicto"
        h.insert(0, trozo(ver(v))[0])
    # El criterio de cada veredicto lleva su forma en lugar del punto de la lista.
    for ul in prosa.select("ul"):
        lis = ul.find_all("li", recursive=False)
        if [li.get_text().split(":")[0].strip() for li in lis] == list(NOMBRE_V.values()):
            ul["class"] = "criterio"
            for li, v in zip(lis, NOMBRE_V):
                dentro = s.new_tag("span")
                for n in list(li.contents):
                    dentro.append(n.extract())
                li.append(trozo(ver(v))[0])
                li.append(dentro)
    s.select_one(".filtros-ia")["class"] = "filtros-ia sangre"
    s.select_one(".directorio")["class"] = "directorio sangre"
    for f in prosa.select("figure"):
        f["class"] = "figura"
    for c in s.select("aside.caja"):
        ojo = "caja-ojo" in c["class"]
        t = c.select_one(".caja-titulo")
        c["class"] = f"caja sangre {'f-rojo' if ojo else 'f-papel2'}"
        resto = [n for n in c.contents if n is not t]
        dentro = s.new_tag("div")
        t.extract()
        for n in resto:
            dentro.append(n.extract())
        c.append(trozo(silueta(SILUETAS["ojo" if ojo else "nota"]))[0])
        dentro.insert(0, t)
        c.append(dentro)
    for a in s.select("a.btn-compartir"):
        a.svg.replace_with(trozo(silueta(SILUETAS["bocadillo"]))[0])
    band = s.select_one("aside.conversion-band")
    band["class"] = "conversion f-verde"
    rel = s.find(id="relacionados").find_parent("section")
    slugs = [a["href"].strip("/").split("/")[-1] for a in rel.select("a.tarjeta")]
    enlace = rel.select_one(".seccion-cabecera a")
    html_rel = (f'<section aria-labelledby="relacionados">{titular("relacionados", "Sigue con esto", {"href": enlace["href"], "texto": enlace.get_text()})}'
                f'<div class="mosaico">{"".join(bloque(x) for x in slugs)}</div></section>')
    pagina("articulo", s.h1.get_text(" ", strip=True) + " · Decodifica", GUIAS["como-quitar-la-ia"]["descripcion"], str(art) + html_rel,
           '<script type="module" src="../contenido/articulo.js"></script>')


# ------------------------------------------------------------------ calculadora

def hojas(n, alto, x0=0.0, w=22.0, hueco=5.0):
    y = 60 - alto
    q = w * 0.34
    return "".join(f'<path d="M{x0 + i * (w + hueco):.1f} {y}h{w - q:.1f}l{q:.1f} {q:.1f}V60h-{w}z"/>' for i in range(n))


def mas(x):
    return f'<path d="M{x + 6} 33h7v7h7v7h-7v7h-7v-7h-7v-7h7z"/>'


def nivel(nombre, valor, texto):
    """Lo marcado, en cantidad: si la opción dice una cifra, se cuentan piezas; si no, el bloque llega a media altura o arriba."""
    ajuste = "none"  # los bloques ocupan todo el ancho; las piezas que se cuentan guardan su proporción
    n = re.search(r"\d+", texto)
    n = int(n[0]) if n else 1 if texto.startswith("Uno") else None
    if not valor:
        d = '<path d="M0 54H100V60H0Z"/>'
    elif nombre == "archivos":
        ajuste = "xMinYMax meet"
        d = hojas(n, 34) + (mas(80) if valor == "mucho" else "")
    elif nombre in ("programar", "investigacion"):
        ajuste = "xMinYMax meet"
        n = n or {"programar": 2, "investigacion": 1}[nombre]
        d = "".join(f'<path d="M{i * 36} 26h30v34h-30z"/>' for i in range(n)) + (mas(n * 36 + 1) if valor == "mucho" else "")
    else:
        d = '<path d="M0 32H100V60H0Z"/>' if valor == "poco" else '<path d="M0 2H100V60H0Z"/>'
    return f'<svg class="nivel" viewBox="0 0 100 60" preserveAspectRatio="{ajuste}" aria-hidden="true">{d}</svg>'


def nombres(celda):
    t = celda.get_text(" ", strip=True)
    return [] if t in ("—", "Ninguna") else [x.strip() for x in re.split(r",| y ", t) if x.strip()]


def herramienta():
    s = leer("herramienta")
    caja = s.select_one(".herramienta")
    s.select_one("p.resumen-rapido")["class"] = "resumen-rapido f-cielo"
    for lab in s.select(".cuanto label"):
        i = lab.input
        i.insert_after(trozo(nivel(i["name"], i["value"], lab.span.get_text()))[0])
    ias = [o.get_text() for o in s.select("#ia option") if o["value"]]
    piezas = "".join(f'<i class="v-basta" title="{e(x)}"></i>' for x in ias)
    form, res = s.select_one("#uso"), s.select_one("#resultado")
    form.append(trozo(f'<a class="marcador" href="#resultado"><span>Ver el resultado</span><span class="nueve" data-nueve aria-hidden="true">{piezas}</span></a>')[0])
    det = s.select_one("#res-detalle")
    meter(det, f'<div class="nueve-caja" aria-hidden="true"><div class="nueve grande" data-nueve>{piezas}</div><p class="nueve-cuenta" data-cuenta><span><i class="forma v-basta"></i><b>{len(ias)}</b> Te basta el gratis</span></p></div>')
    # Formulario y resultado, juntos: en ordenador, uno al lado del otro.
    par = s.new_tag("div", attrs={"class": "par"})
    form.insert_before(par)
    par.append(form.extract())
    par.append(res.extract())
    tablas = s.select(".tabla table")
    for t in tablas:
        etq = [th.get_text(" ", strip=True) for th in t.select("thead th")]
        for tr in t.select("tbody tr"):
            for td, x in zip(tr.select("td"), etq, strict=True):
                td["data-etq"] = x
    # Tabla 1: por cada tarea, los 9 asistentes repartidos. Tienen que sumar 9.
    tablas[0]["class"] = "t-reparto"
    for tr in tablas[0].select("tbody tr"):
        celdas = tr.select("td")
        gratis, nose = len(nombres(celdas[1])), len(nombres(celdas[3]))
        lineas = [x.get_text() for x in celdas[2].select(".linea")]
        ninguno = sum("en ninguno" in x for x in lineas)
        pago = len(lineas) - ninguno
        if gratis + pago + ninguno + nose != len(ias):
            raise SystemExit(f"en «{celdas[0].get_text(strip=True)}» salen {gratis}+{pago}+{ninguno}+{nose} asistentes y son {len(ias)}")
        dentro = "".join(f'<i class="v-{c}"></i>' * k for c, k in (("basta", gratis), ("paga", pago), ("no", ninguno), ("duda", nose)))
        celdas[0].append(trozo(f'<span class="nueve" aria-hidden="true">{dentro}</span>')[0])
    # Leyenda: cada columna lleva delante la forma que la cuenta.
    for fila in tablas[0].select("tr"):
        for celda, c in zip(fila.select("th, td")[1:], ("basta", "paga", "duda"), strict=True):
            celda.insert(0, trozo(f'<i class="forma v-{c}" aria-hidden="true"></i>')[0])
    tablas[1]["class"] = "t-limites"
    # Tabla 3: el precio de la App Store de España, la única columna con una sola moneda, en barras a escala.
    tablas[2]["class"] = "t-precios"
    precios = [(tr, float(tr.select("td")[4].get_text().replace("€", "").replace(",", ".").strip()))
               for tr in tablas[2].select("tbody tr") if "€" in tr.select("td")[4].get_text()]
    tope = max(v for _, v in precios)
    for tr, v in precios:
        tr.select("td")[4].append(trozo(f'<span class="barra-precio" style="--v:{v / tope:.4f}" aria-hidden="true"></span>')[0])
    js = """<script>{const d=document.getElementById('res-detalle'),T=document.querySelectorAll('[data-nueve]'),C=document.querySelector('[data-cuenta]'),O=['basta','prueba','paga','duda','no'];
const ver=()=>{const p=[...d.querySelectorAll('details.ia')].map(x=>({n:x.querySelector('.ia-nombre').textContent,v:x.querySelector('.pastilla').className.match(/v-(\\w+)/)[1],t:x.querySelector('.pastilla').textContent}));
p.sort((a,b)=>O.indexOf(a.v)-O.indexOf(b.v));for(const t of T)t.innerHTML=p.map(x=>`<i class="v-${x.v}" title="${x.n}: ${x.t}"></i>`).join('');
C.innerHTML=O.map(v=>{const g=p.filter(x=>x.v===v);return g.length?`<span><i class="forma v-${v}"></i><b>${g.length}</b> ${g[0].t}</span>`:''}).join('')};
new MutationObserver(ver).observe(d,{childList:true});ver()}</script>"""
    pagina("herramienta", s.h1.get_text(" ", strip=True) + " · Decodifica", s.select_one("p.entradilla").get_text(" ", strip=True), str(caja),
           '<script type="module" src="../contenido/herramienta.js"></script>' + js)


if __name__ == "__main__":
    escribir_logo()
    portada()
    guias()
    articulo()
    herramienta()
