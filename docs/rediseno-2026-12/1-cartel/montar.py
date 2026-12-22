"""Monta las cuatro páginas de la muestra con los textos reales de contenido/. Uso: python3 montar.py

Los rótulos grandes son texto de verdad (se copia, se busca, lo lee un lector de pantalla). Aquí se calcula, para cada línea,
qué anchura de letra y qué tamaño la llevan de lado a lado: uno para el móvil y otro para el ordenador. No hace falta
JavaScript; solo el resultado de la calculadora, que cambia sobre la marcha, se ajusta con ajuste.js.
"""
import base64
import html as H
import json
import re
import sys
from pathlib import Path

from bs4 import BeautifulSoup

AQUI = Path(__file__).resolve().parent
sys.path[:0] = [str(AQUI), str(AQUI.parent / "comun")]
import imprenta  # noqa: E402
from empaquetar import empaquetar  # noqa: E402

CONTENIDO = AQUI.parent / "contenido"
WEB = json.loads((CONTENIDO / "web.json").read_text(encoding="utf-8"))
GUIAS = {g["slug"]: g for g in WEB["guias"]}
CON_CARTEL = {d["slug"] for d in json.loads((AQUI / "portadas.json").read_text(encoding="utf-8"))}
LOGO = (AQUI / "logo.svg").read_text(encoding="utf-8")
e = H.escape


# --- Rótulos ------------------------------------------------------------------------------------------------------------

def rotulo(texto, movil=12.0, orden=None, lineas=4, lineas_orden=None):
    """Trozos de texto con su anchura y tamaño para el móvil (m) y el ordenador (o). «movil» y «orden»: alto de línea buscado,
    en % del ancho. Los saltos de línea también son dos juegos; cada pantalla usa el suyo."""
    texto = " ".join(texto.split())
    orden = orden or movil
    juegos = []
    for alto, tope in ((movil, lineas), (orden, lineas_orden or lineas)):
        medidas = []
        for i, l in enumerate(imprenta.partir(texto, alto, tope)):
            w, tam, _, sangria = imprenta.ajustar(l, alto)
            n = len(l.split())
            medidas += [(i, w, imprenta.peso(w), tam, sangria)] + [(i, w, imprenta.peso(w), tam, 0)] * (n - 1)
        juegos.append(medidas)
    palabras, salida, grupo, primera = texto.split(), "", [], None
    for i, p in enumerate(palabras):
        ahora = (juegos[0][i], juegos[1][i])
        primera = primera or ahora
        grupo.append(p)
        sig = (juegos[0][i + 1], juegos[1][i + 1]) if i + 1 < len(palabras) else None
        # Un trozo se cierra cuando la palabra siguiente cambia de línea en alguna de las dos pantallas.
        if not sig or sig[0][0] != ahora[0][0] or sig[1][0] != ahora[1][0]:
            (_, wm, pm, tm, im), (_, wo, po, to, io) = primera
            salida += (f'<span style="--wm:{wm};--pm:{pm};--tm:{tm};--im:{im}em;--wo:{wo};--po:{po};--to:{to};--io:{io}em">'
                       f'{e(" ".join(grupo))}{" " if sig else ""}</span>')
            if sig:
                m, o = sig[0][0] != ahora[0][0], sig[1][0] != ahora[1][0]
                salida += "<br>" if m and o else '<br class="m">' if m else '<br class="o">'
            grupo, primera = [], None
    return salida


def poner_rotulo(nodo, *a, **k):
    """Cambia el texto de un título por su rótulo, sin tocar lo que dice."""
    if nodo.find("a"):
        return
    nuevo = BeautifulSoup(rotulo(nodo.get_text(), *a, **k), "html.parser")
    nodo.clear()
    nodo.append(nuevo)
    nodo["class"] = [*nodo.get("class", []), "rot"]


def titulo_de_apartado(h2):
    """«WhatsApp: Meta AI no se puede quitar…» → el nombre en grande, de lado a lado, y el resto en letra de leer.
    Así, bajando deprisa, se ve pasar tu aplicación."""
    t = " ".join(h2.get_text().split())
    clave, dos, resto = t.partition(": ")
    if dos and len(clave) <= 26:
        trozo = f'<span class="rot">{rotulo(clave + ":", 13, 12, 2, 2)}</span> <span class="resto">{e(resto)}</span>'
        h2.clear()
        h2.append(BeautifulSoup(trozo, "html.parser"))
        h2["class"] = [*h2.get("class", []), "partido"]
    else:
        poner_rotulo(h2, 11, 9.5, 4, 3)


# --- Piezas comunes -----------------------------------------------------------------------------------------------------

def datos_svg(nombre):
    return "data:image/svg+xml;base64," + base64.b64encode((AQUI / "portadas" / f"{nombre}.svg").read_bytes()).decode()


MEDIDAS = {"": (1000, 800), "-alta": (800, 1000), "-ancha": (1200, 750)}


def hoja(slug, movil="-ancha", orden="-alta", nivel="h3", clase="", primera=False, entradilla=False):
    """Un cartel de la pared: la portada y, en el mismo papel, el título de verdad."""
    g = GUIAS[slug]
    w, h = MEDIDAS[movil]
    fuente = f'<source media="(min-width:900px)" srcset="{datos_svg(slug + orden)}" width="{MEDIDAS[orden][0]}" height="{MEDIDAS[orden][1]}">' if orden != movil else ""
    # En la web, las que no son la primera irían con loading="lazy"; aquí van dentro del HTML y no ahorraría nada.
    carga = 'fetchpriority="high"' if primera else ""
    return f'''<a class="hoja t-{g["tema"]} {clase}" href="{g["href"]}"><picture>{fuente}<img src="portadas/{slug}{movil}.svg" width="{w}" height="{h}" alt="" decoding="async" {carga}></picture>
<div class="pie-hoja"><p class="tema">{e(g["tema_nombre"])}</p><{nivel}>{e(g["titulo"])}</{nivel}>{f'<p class="entradilla">{e(g["descripcion"])}</p>' if entradilla else ""}
<p class="tarjeta-meta"><time datetime="{g["fecha"]}">{g["fecha_texto"]}</time> · {g["minutos"]}</p></div></a>'''


def cabecera(actual):
    enlaces = "".join(f'<li><a href="{m["href"]}"{" aria-current=page" if m["href"] == actual else ""}>{e(m["texto"])}</a></li>' for m in WEB["menu"])
    movil = "".join(f'<li><a href="{m["href"]}" class="rot">{rotulo(m["texto"], 15, lineas=1)}</a></li>' for m in [*WEB["menu"], WEB["menu_movil_extra"]])
    return f'''<a class="saltar" href="#contenido">Saltar al contenido</a>
<header class="cabecera"><a class="logo" href="/" aria-label="Decodifica, portada">{LOGO.replace('role="img" aria-label="Decodifica"', 'aria-hidden="true"')}</a>
<nav class="menu-ancho" aria-label="Navegación principal"><ul>{enlaces}</ul></nav>
<a class="mando" href="{WEB["buscar"]["href"]}" aria-label="{e(WEB["buscar"]["texto"])}">Buscar</a>
<button class="mando noche" id="theme-toggle" type="button" aria-label="Cambiar a modo oscuro"><span aria-hidden="true"></span></button>
<details class="menu-movil"><summary class="mando">Menú</summary><nav aria-label="Menú"><ul>{movil}</ul></nav></details></header>'''


def pie():
    cols = "".join(f'<div><h2>{e(c["titulo"])}</h2><ul>{"".join(f"<li><a href={chr(34)}{e(a["href"])}{chr(34)}>{e(a["texto"])}</a></li>" for a in c["enlaces"])}</ul></div>' for c in WEB["pie"]["columnas"])
    legal = "".join(f'<li><a href="{a["href"]}">{e(a["texto"])}</a></li>' for a in WEB["pie"]["legal"])
    return f'''<footer class="pie"><p class="lema">{e(WEB["pie"]["texto"])}</p>{cols}<ul class="legal">{legal}</ul><p class="copia">{e(WEB["pie"]["copyright"])}</p>
<div class="firma-grande" aria-hidden="true">{LOGO.replace('role="img" aria-label="Decodifica"', "")}</div></footer>'''


TEMA_JS = """(()=>{let t=null;try{t=localStorage.getItem('decodifica-theme')}catch{}document.documentElement.dataset.theme=t||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')})()"""
MANDOS_JS = """const b=document.getElementById('theme-toggle'),r=document.documentElement,rot=()=>b.setAttribute('aria-label',r.dataset.theme==='dark'?'Cambiar a modo claro':'Cambiar a modo oscuro');rot();
b.addEventListener('click',()=>{r.dataset.theme=r.dataset.theme==='dark'?'light':'dark';rot();try{localStorage.setItem('decodifica-theme',r.dataset.theme)}catch{}});
document.querySelectorAll('.menu-movil a').forEach(a=>a.addEventListener('click',()=>a.closest('details').open=false));"""


def pagina(nombre, titulo, descripcion, cuerpo, actual="", programas=""):
    html = f'''<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(titulo)}</title><meta name="description" content="{e(descripcion)}"><link rel="icon" href="icono.svg" type="image/svg+xml">
<script>{TEMA_JS}</script>
<link rel="stylesheet" href="estilo.css"></head>
<body>{cabecera(actual)}
{cuerpo}
{pie()}
<script>{MANDOS_JS}</script>{programas}</body></html>'''
    (AQUI / f"{nombre}.html").write_text(empaquetar(html, AQUI), encoding="utf-8")
    print(f"✓ {nombre}.html {(AQUI / f'{nombre}.html').stat().st_size // 1024} KB")


def tira(id_, texto, enlace=None, alto=11.0, orden=8.0):
    """Encabezado de bloque: una tira de lado a lado, como la que se pega encima de los carteles con la fecha."""
    a = f'<a href="{enlace[0]}">{e(enlace[1])}</a>' if enlace else ""
    return f'<div class="tira"><h2 id="{id_}" class="rot">{rotulo(texto, alto, orden, 1)}</h2>{a}</div>'


def pilares(nivel_tira=True):
    papel = {"/blog/claude-ia-que-es-gratis/": "chatbots", "/blog/ia-local-sin-internet/": "local", "/herramientas/generador-prompts/": "crear", "/blog/como-quitar-la-ia/": "oficina"}
    return "".join(f'<a class="pilar t-{papel[p["href"]]}" href="{p["href"]}"><span class="pilar-grupo rot">{rotulo(p["grupo"], 15, 15, 2)}</span><b>{e(p["titulo"])}</b><span class="texto">{e(p["texto"])}</span></a>' for p in WEB["portada"]["pilares"])


# --- Páginas ------------------------------------------------------------------------------------------------------------

def portada():
    p = WEB["portada"]
    temas = "".join(f'<li><a class="t-{t["href"].split("=")[1]}" href="{t["href"]}">{e(t["nombre"])}</a></li>' for t in p["temas"])
    leido = "".join(f'<li><a href="{GUIAS[s]["href"]}"><h3>{e(GUIAS[s]["titulo"])}</h3><p class="tarjeta-meta">{e(GUIAS[s]["tema_nombre"])}</p></a></li>' for s in p["mas_leido"])
    por_tema = "".join(f'<a class="t-{t["href"].split("=")[1]}" href="{t["href"]}"><b class="rot">{rotulo(t["nombre"], 11, 6.6, 1)}</b> <span>{e(t["guias"])}</span></a>' for t in p["temas"])
    utiles = "".join(f'<a class="utilidad" href="{h["href"]}"><b class="rot">{rotulo(h["titulo"], 14, 14, 3)}</b><span>{e(h["texto"])}</span></a>' for h in p["herramientas"])
    cuerpo = f'''<main id="contenido" class="pared inicio">
<header class="presenta"><h1 class="rot">{rotulo(p["h1"], 12.5, 22, 3, 5)}</h1><p class="bajada">{e(p["bajada"])}</p></header>
<section class="ultimo" aria-labelledby="lo-ultimo">{tira("lo-ultimo", "Lo último", ("/blog/", "Todas las guías →"), 14, 17)}
{hoja(p["ultimo"], "", "", clase="grande", primera=True, entradilla=True)}
<div class="cuatro">{"".join(hoja(s) for s in p["ultimos"])}</div></section>
<nav class="temas" aria-label="Temas"><ul><li><a href="/blog/">Todas</a></li>{temas}</ul></nav>
<section aria-labelledby="mas-guias">{tira("mas-guias", "Más guías")}
<div class="dos">{"".join(hoja(s, "-alta", "-ancha") for s in p["mas_guias"])}</div></section>
<div class="mitades"><section class="leido" aria-labelledby="mas-leido"><h2 id="mas-leido" class="rot">{rotulo("Lo más leído", 12, 12, 1)}</h2><ol>{leido}</ol></section>
<section aria-labelledby="empieza-aqui">{tira("empieza-aqui", "Empieza aquí", None, 11, 9)}<div class="pilares">{pilares()}</div></section></div>
<section aria-labelledby="por-tema">{tira("por-tema", "Explora por tema", None, 11, 5)}<div class="mosaico-temas">{por_tema}</div></section>
<section aria-labelledby="utilidades">{tira("utilidades", "Herramientas gratis", ("/herramientas/", "Ver todas →"), 11, 5)}<div class="utilidades">{utiles}</div></section>
</main>'''
    pagina("portada", "Decodifica: guías de IA práctica en español", p["bajada"], cuerpo)


def tablas_para_movil(sopa):
    """Cada celda lleva el nombre de su columna: en el móvil la tabla se lee hacia abajo, sin deslizar de lado."""
    for t in sopa.select(".tabla table"):
        cols = [th.get_text(" ", strip=True) for th in t.select("thead th")]
        t["role"] = "table"
        for tr in t.select("tr"):
            tr["role"] = "row"
            for th in tr.select("th"):
                th["role"] = "columnheader"
            for td, c in zip(tr.select("td"), cols):
                td["data-col"], td["role"] = c, "cell"
        for g in t.select("thead,tbody"):
            g["role"] = "rowgroup"


def articulo():
    s = BeautifulSoup((CONTENIDO / "articulo.main.html").read_text(encoding="utf-8"), "lxml")
    g = GUIAS["como-quitar-la-ia"]
    cab, prosa, lado = s.select_one("article header"), s.select_one(".prosa"), s.select_one("aside.articulo-lado")
    poner_rotulo(cab.h1, 14.5, 15, 4, 5)
    cab["class"] = "titular"
    # «En resumen» es el cartel del artículo: sale de la prosa y se pega al lado del título.
    resumen = prosa.select_one(".respuesta-rapida").extract()
    resumen.select_one(".respuesta-rapida-titulo").decompose()
    fuerte = resumen.select_one("p > strong")
    poner_rotulo(fuerte, 16, 16, 1)
    # La imagen sin frases (la que lee Google) va justo antes del dato que cuenta.
    s.select_one("img.articulo-portada").decompose()
    imagen = BeautifulSoup('<img class="articulo-portada" src="portadas/como-quitar-la-ia-16x9.webp" width="1600" height="900" decoding="sync" '
                           'alt="Cartel con la cifra 17 de 59: las funciones de IA que se pueden apagar">', "html.parser")
    prosa.select_one(".cifra").insert_before(imagen)
    for h2 in s.select(".prosa > h2"):
        titulo_de_apartado(h2)
    for t in s.select(".caja-titulo"):
        poner_rotulo(t, 30, 30, 1)
    for th in s.select("tr.grupo th"):
        th.string = " ".join(th.get_text().split())
        # Dentro de una celda el rótulo necesita su propia caja para medir el ancho.
        th.string.replace_with(BeautifulSoup(f'<span class="rot">{rotulo(th.get_text(), 11, 11, 1)}</span>', "html.parser"))
    banda = s.select_one(".conversion-band")
    poner_rotulo(banda.h2, 12, 12, 4, 3)
    rel = s.find(id="relacionados").find_parent("section")
    otros = [a["href"].split("/")[2] for a in rel.select("a.tarjeta")]
    nuevo = f'''<section class="seguir" aria-labelledby="relacionados">{tira("relacionados", "Sigue con esto", ("/blog/?tema=oficina", "Más guías →"), 11, 7)}<div class="tres">{"".join(hoja(x) for x in otros)}</div></section>'''
    cuerpo_art = "".join(str(x) for x in prosa.contents)
    resto = "".join(str(x) for x in s.select(".conversion-band, .autor-caja"))
    cuerpo = f'''<main id="contenido" class="articulo t-{g["tema"]}"><article>
<div class="entrada">{cab}<section class="resumen" aria-label="En resumen">{"".join(str(x) for x in resumen.contents)}</section></div>
<div class="cuerpo">{lado}<div class="prosa">{cuerpo_art}</div></div>{resto}</article>{nuevo}</main>'''
    pagina("articulo", g["titulo"], g["descripcion"], cuerpo, programas='<script type="module" src="../contenido/articulo.js"></script>')


def herramienta():
    s = BeautifulSoup((CONTENIDO / "herramienta.main.html").read_text(encoding="utf-8"), "lxml")
    cab = s.select_one("header")
    poner_rotulo(cab.h1, 16, 16, 4, 4)
    resumen = cab.select_one(".resumen-rapido").extract()
    poner_rotulo(resumen.strong, 16, 16, 1)
    entradilla = cab.select_one(".entradilla").extract()
    etiqueta = cab.select_one(".etiqueta").extract()
    cab.append(etiqueta)
    cab["class"] = "titular"
    for paso in (s.select_one(".campo > span"), s.select_one("h2.paso")):
        poner_rotulo(paso, 11, 9, 2, 1)
    poner_rotulo(s.find(id="res-titular"), 20, 19, 5)
    for h2 in s.select(".prosa > h2"):
        titulo_de_apartado(h2)
    tablas_para_movil(s)
    cuerpo = f'''<main id="contenido" class="articulo calculadora t-chatbots">
<div class="entrada">{cab}<section class="resumen" aria-label="En resumen">{resumen}</section></div>
<div class="taller"><div class="papeleta">{entradilla}{s.find(id="uso")}</div>{s.find(id="resultado")}</div>
<div class="cuerpo solo">{s.select_one("article.prosa")}</div></main>'''
    pagina("herramienta", "¿Me compensa pagar por la IA?", entradilla.get_text(), cuerpo, "/herramientas/",
           '<script type="module" src="../contenido/herramienta.js"></script><script type="module" src="ajuste.js"></script>')


def guias():
    s = BeautifulSoup((CONTENIDO / "guias.main.html").read_text(encoding="utf-8"), "lxml")
    h1, bajada = s.h1.get_text(), s.select_one("header p").get_text()
    botones = "".join(f'<button type="button" class="t-{b["data-tema"] or "todas"}" data-tema="{b["data-tema"]}" aria-pressed="{b["aria-pressed"]}">{e(b.get_text())}</button>' for b in s.select("button[data-tema]"))
    # En ordenador, cada fila de la pared mide cuatro módulos: un cartel ancho (dos) y dos altos (uno y uno), o cuatro altos.
    ritmo, n = ["-ancha", "-alta", "-alta", "-alta", "-alta", "-ancha", "-ancha", "-ancha", "-ancha", "-ancha"], 0
    con, sin = "", ""
    for d in s.select("[data-guia]"):
        slug = d.a["href"].split("/")[2]
        datos = f'data-guia data-tema="{d["data-tema"]}" data-texto="{e(d["data-texto"])}"'
        if slug in CON_CARTEL:
            f = ritmo[n % len(ritmo)]
            con += f'<div {datos} class="m{f}">{hoja(slug, "-ancha", f, "h2", primera=n == 0)}</div>'
            n += 1
        else:
            g = GUIAS[slug]
            sin += f'<div {datos} class="suelta t-{g["tema"]}"><a href="{g["href"]}"><h2>{e(g["titulo"])}</h2><p class="tarjeta-meta"><time datetime="{g["fecha"]}">{g["fecha_texto"]}</time> · {g["minutos"]}</p></a></div>'
    vacio, final = s.find(id="sin-resultados"), s.select("section")[-1]
    vacio["hidden"] = ""
    cuerpo = f'''<main id="contenido" class="pared lista">
<header class="presenta"><h1 class="rot">{rotulo(h1, 14, 7, 2, 1)}</h1><div class="presenta-fila"><p class="bajada">{e(bajada)}</p>
<label class="buscador" for="buscar"><span class="oculto">Buscar guías</span><input autocomplete="off" id="buscar" placeholder="{e(WEB["buscar"]["placeholder"])}" type="search"></label></div></header>
<div class="filtro-temas" role="group" aria-label="Filtrar por tema">{botones}</div>
{vacio}
<div id="lista-guias"><div class="con-cartel">{con}</div><div class="sin-cartel" id="resto-guias">{sin}</div></div>
<p class="mas"><button id="ver-mas" type="button" hidden>Ver más guías</button></p>
<section aria-labelledby="empieza-aqui">{tira("empieza-aqui", "Empieza aquí", None, 11, 6)}<div class="pilares cuatro-pilares">{pilares()}</div></section>
<section class="recursos">{final.decode_contents()}</section></main>'''
    pagina("guias", h1, bajada, cuerpo, "/blog/", '<script type="module" src="guias.js"></script>')


if __name__ == "__main__":
    portada()
    articulo()
    herramienta()
    guias()
