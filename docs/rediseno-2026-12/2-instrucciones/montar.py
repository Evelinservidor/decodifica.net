"""Monta las cuatro páginas de la muestra con el contenido real de ../contenido/ y los dibujos de portadas.json.

    python3 montar.py        →  portada.html, articulo.html, herramienta.html, guias.html (cada una se abre sola)

Aquí no se escribe ni un texto de la web: solo se cambia el orden de algún bloque y se ponen los dibujos en su sitio.
"""
import copy
import html
import json
import sys
from pathlib import Path

from bs4 import BeautifulSoup

sys.dont_write_bytecode = True
AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI.parent / "comun"))
from empaquetar import empaquetar  # noqa: E402

from portadas import svg, vineta  # noqa: E402

CONTENIDO = AQUI.parent / "contenido"
WEB = json.loads((CONTENIDO / "web.json").read_text(encoding="utf-8"))
ESCENAS = {g["slug"]: g for g in json.loads((AQUI / "portadas.json").read_text(encoding="utf-8"))}
LOGO = (AQUI / "logo.svg").read_text(encoding="utf-8")


def sopa(t):
    return BeautifulSoup(t, "html.parser")


def nodo(t):
    return sopa(t).find(True)


# ---------------------------------------------------------------- dibujos

def escena(slug, alt=None, clase=""):
    e = ESCENAS[slug]
    x, y, l = e["recorte"]
    return f'<div class="escena {clase}" style="--x:{x};--y:{y};--l:{l}">{svg(e, alt=alt)}</div>'


# Viñetas pequeñas: las mismas piezas, para temas, atajos y herramientas. La clave es el enlace al que acompañan.
MINIS = {
    "/blog/claude-ia-que-es-gratis/": [{"pieza": "movil", "x": 300, "y": 720, "tamano": 1.05, "giro": 5, "pantalla": "chat", "logos": ["claude"]}],
    "/blog/ia-local-sin-internet/": [{"pieza": "portatil", "x": 300, "y": 400, "tamano": .68, "pantalla": "chat-ancho"}, {"pieza": "cable-de-red", "x": 60, "y": 420, "tamano": .7}],
    "/herramientas/generador-prompts/": [{"pieza": "hoja", "x": 215, "y": 560, "tamano": 1.5, "giro": -6}, {"pieza": "lapiz", "x": 262, "y": 330, "tamano": 1.25}],
    "/herramientas/generador-prompts/#h": [{"pieza": "boton", "x": 250, "y": 420, "tamano": 1.25}, {"pieza": "mano-pulsa", "toca": "boton.arriba", "desde": "arriba-derecha", "tamano": .8}],
    "/blog/como-quitar-la-ia/": [{"pieza": "interruptor", "x": 120, "y": 520, "tamano": 1.12, "estado": "abajo", "color": True}, {"pieza": "interruptor", "x": 302, "y": 520, "tamano": 1.12, "estado": "medio", "color": True},
                                 {"pieza": "interruptor", "x": 484, "y": 520, "tamano": 1.12, "estado": "arriba"}],
    "/herramientas/comparador/": [{"pieza": "movil", "x": 170, "y": 520, "tamano": .72, "giro": -4, "pantalla": "chat", "color": False}, {"pieza": "movil", "x": 430, "y": 520, "tamano": .72, "giro": 4, "pantalla": "chat"}],
    "/herramientas/preflight-datos/": [{"pieza": "hoja", "x": 240, "y": 500, "tamano": 1.45, "giro": -5}, {"pieza": "candado", "x": 400, "y": 410, "tamano": 1.35, "color": True}],
    "/empieza/": [{"pieza": "caja", "x": 235, "y": 420, "tamano": .62, "dentro": [{"pieza": "llave-allen", "x": 20, "y": 60, "tamano": 1.5, "giro": -50}]}],
    "/blog/?tema=chatbots": [{"pieza": "movil", "x": 300, "y": 660, "tamano": 1.0, "giro": -5, "pantalla": "chat"}],
    "/blog/?tema=local": [{"pieza": "portatil", "x": 300, "y": 400, "tamano": .68}, {"pieza": "cable-de-red", "x": 60, "y": 420, "tamano": .7}],
    "/blog/?tema=automatizar": [{"pieza": "mano-pellizca", "x": 280, "y": 128, "giro": 86, "tamano": .62, "largo": 300, "manga_negra": False, "agarra": {"pieza": "sobre", "x": 0, "y": -40, "giro": 4, "color": True}},
                                {"pieza": "caja", "x": 235, "y": 560, "tamano": .68}],
    "/blog/?tema=oficina": [{"pieza": "impresora", "x": 270, "y": 330, "tamano": .95}],
    "/blog/?tema=crear": [{"pieza": "cartel", "x": 400, "y": 480, "tamano": 1.0, "giro": 5, "palabra": None, "color": False}, {"pieza": "video", "x": 190, "y": 430, "tamano": 1.25, "giro": -6, "color": True}],
    # lo más leído
    "/blog/quitar-muse-whatsapp/": [{"cable": "M310 300C300 420 420 460 640 440", "ancho": 38}, {"pieza": "cargador", "x": 270, "y": 220, "tamano": 1.25, "logos": ["muse"]}],
    "/blog/lm-studio-que-es-como-usar/": [{"pieza": "portatil", "x": 300, "y": 430, "tamano": .72, "pantalla": "logo", "logos": ["lmstudio"]}],
    "/blog/gemini-android-auto/": [{"pieza": "coche", "x": 300, "y": 390, "tamano": .82}, {"pieza": "bocadillo-logo", "x": 330, "y": 150, "tamano": 1.1, "logos": ["gemini"]}],
    "/blog/prompts-para-claude/": [{"pieza": "hoja", "x": 215, "y": 560, "tamano": 1.5, "giro": -6}, {"pieza": "lapiz", "x": 262, "y": 330, "tamano": 1.25}],
    "/recursos/": [{"pieza": "caja", "x": 235, "y": 420, "tamano": .62, "dentro": [{"pieza": "hoja", "x": -60, "y": 130, "tamano": 1.1, "giro": -9}, {"pieza": "hoja", "x": 120, "y": 120, "tamano": 1.1, "giro": 10}]}],
}


def mini(href, ancho_css=165, clase="mini"):
    return f'<div class="{clase}">{vineta(MINIS[href], 600, 450, ancho_css)}</div>'


PASOS_GMAIL = [("rueda", "ventana.rueda", "arriba-derecha"), ("pestana", "ventana.pestana", "abajo-derecha"), ("opciones", "ventana.opcion", "abajo-derecha"), ("guardar", "ventana.guardar", "abajo-derecha")]


def paso_gmail(estado, punto, desde):
    return vineta([{"pieza": "ventana", "x": 300, "y": 520, "tamano": .88, "estado": estado}, {"pieza": "mano-pulsa", "toca": punto, "desde": desde, "tamano": .72, "giro": 12 if desde[0] == "a" else 0}], 620, 620, 200)


def ojo():
    from piezas import P
    from trazo import circ
    return ('<svg class="dibujo senal" viewBox="0 0 120 100" stroke-width="5" aria-hidden="true">' + P("M8 54C30 22 90 22 112 54C90 86 30 86 8 54Z") + P(circ(60, 54, 21), "p") + P(circ(60, 54, 10), "n")
            + P("M22 24L30 36M44 12L48 26M76 12L72 26M98 24L90 36", "l") + "</svg>")


def chincheta():
    from piezas import P
    return ('<svg class="dibujo senal" viewBox="0 0 120 100" stroke-width="5" aria-hidden="true">' + P("M18 14H102V74L84 92H18Z") + P("M102 74H84V92Z", "n") + P("M34 40H86M34 56H86M34 72H64", "l")
            + P("M60 2a10 10 0 1 1 0 20a10 10 0 1 1 0-20z", "n") + "</svg>")


LUPA = '<svg class="dibujo ico" viewBox="0 0 32 32" stroke-width="3.4" aria-hidden="true"><circle class="l" cx="13.500" cy="13.500" r="9.500"/><path class="l" d="M20.500 20.500L29 29" stroke-width="5"/></svg>'
LUZ = ('<svg class="dibujo ico luz-ico" viewBox="0 0 32 36" stroke-width="3" aria-hidden="true"><rect class="p" x="2" y="2" width="28" height="32" rx="4"/>'
       '<rect class="n" x="10" y="9" width="12" height="18" rx="1.500"/><rect class="f tecla" x="11" y="10" width="10" height="9"/></svg>')


# ---------------------------------------------------------------- cabecera, pie y envoltorio

def enlaces(lista, actual=""):
    return "".join(f'<li><a href="{html.escape(e["href"])}"{" aria-current=page" if e["href"] == actual else ""}>{html.escape(e["texto"])}</a></li>' for e in lista)


def cabecera(seccion):
    b = WEB["buscar"]
    todo = WEB["menu"] + [WEB["menu_movil_extra"], {"href": b["href"], "texto": b["texto"]}]
    return f"""<a class="saltar" href="#contenido">Ir al contenido</a>
<header class="cabecera"><a class="marca" href="/">{LOGO}</a>
<nav class="menu-ancho" aria-label="Principal"><ul>{enlaces(WEB["menu"], seccion)}</ul></nav>
<a class="casilla" href="{b["href"]}" aria-label="{b["texto"]}">{LUPA}</a>
<button class="casilla" id="luz" type="button" aria-label="Cambiar entre claro y oscuro">{LUZ}</button>
<details class="menu-movil"><summary>Menú</summary><nav aria-label="Menú"><ul>{enlaces(todo, seccion)}</ul></nav></details></header>"""


def pie():
    p = WEB["pie"]
    columnas = "".join(f'<div class="pie-columna"><h2>{c["titulo"]}</h2><ul>{enlaces(c["enlaces"])}</ul></div>' for c in p["columnas"])
    return f"""<footer class="pie"><div class="pie-marca">{LOGO}<p>{p["texto"]}</p></div>{columnas}
<div class="pie-legal"><ul>{enlaces(p["legal"])}</ul><p>{p["copyright"]}</p></div></footer>"""


TEMA_JS = """try{const t=localStorage.getItem('decodifica-theme');if(t)document.documentElement.dataset.theme=t}catch{}"""
LUZ_JS = """(()=>{const r=document.documentElement,b=document.getElementById('luz');b.addEventListener('click',()=>{const oscuro=r.dataset.theme?r.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;
r.dataset.theme=oscuro?'light':'dark';try{localStorage.setItem('decodifica-theme',r.dataset.theme)}catch{}});})()"""


def pagina(nombre, titulo, descripcion, cuerpo, seccion="", guiones=""):
    doc = f"""<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>{html.escape(titulo)}</title><meta name="description" content="{html.escape(descripcion)}"><link rel="icon" href="favicon.svg">
<script>{TEMA_JS}</script><link rel="stylesheet" href="estilo.css"></head>
<body class="pag-{nombre}"><div class="hoja">{cabecera(seccion)}
<main id="contenido">{cuerpo}</main>
{pie()}</div><script>{LUZ_JS}</script>{guiones}</body></html>"""
    (AQUI / f"{nombre}.html").write_text(empaquetar(doc, AQUI), encoding="utf-8")
    print("✓", nombre, (AQUI / f"{nombre}.html").stat().st_size // 1024, "KB")


# ---------------------------------------------------------------- arreglos comunes

def poner_portadas(s, alt_articulo=False):
    for img in s.select("img[data-portada]"):
        slug = img["data-portada"]
        if slug not in ESCENAS:
            img.decompose()
            continue
        alt = ESCENAS[slug]["alt"] if "articulo-portada" in img.get("class", []) else None
        img.replace_with(nodo(escena(slug, alt, "portada-grande" if alt else "")))


def poner_minis(s, selector, ancho=165):
    for a in s.select(selector):
        clave = a["href"] + "#h" if "utilidad" in a.get("class", []) and a["href"] + "#h" in MINIS else a["href"]
        a.insert(0, nodo(mini(clave, ancho)))
        a["class"] = a.get("class", []) + ["con-mini"]


def tablas(s):
    """En el móvil cada fila se lee como una ficha: cada celda necesita saber su cabecera."""
    for t in s.select(".tabla table"):
        cab = [th.get_text(" ", strip=True) for th in t.select("thead th")]
        for tr in t.select("tbody tr"):
            for th, td in zip(cab, tr.find_all("td")):
                td["data-th"] = th


def cajas(s):
    for a in s.select(".caja"):
        a.insert(0, nodo(ojo() if "caja-ojo" in a["class"] else chincheta()))


def contenido(nombre):
    return sopa((CONTENIDO / f"{nombre}.main.html").read_text(encoding="utf-8"))


# ---------------------------------------------------------------- páginas

def portada():
    s = contenido("portada")
    poner_portadas(s)
    poner_minis(s, ".pilares a")
    poner_minis(s, ".mosaico-temas a", 180)
    poner_minis(s, "a.utilidad")
    for a in s.select(".top5 a"):
        a.append(nodo(mini(a["href"], 130)))
    raiz = s.select_one("body > .contenedor") or s.find("div", class_="contenedor", recursive=False)
    nav = s.find("nav", attrs={"aria-label": "Temas"})
    cab = raiz.find("header", recursive=False)
    cab["class"] = "presentacion"
    cab.append(nav.extract())
    secciones = {x["aria-labelledby"]: x for x in s.select("section[aria-labelledby]")}
    ultimo = secciones["lo-ultimo"].extract()
    ultimo["class"] = "ultimo"
    grande = ultimo.select_one("a.destacado")
    fila = grande.find_next_sibling("div")
    fila["class"] = "vinetas ultimos"
    arriba = nodo('<div class="arriba"></div>')
    cab.insert_before(arriba)
    arriba.append(cab.extract())
    arriba.append(ultimo)
    mas, leido = secciones["mas-guias"], secciones["mas-leido"]
    mas["class"], leido["class"] = "mas", "leido"
    mas.parent["class"] = "dos"
    mas.select_one("a.tarjeta").parent["class"] = "vinetas cuatro"
    s.select_one("a.utilidad").parent["class"] = "utilidades"
    pilares = secciones["empieza-aqui"].extract()
    arriba.insert_after(pilares)
    pagina("portada", "Decodifica: guías de IA práctica en español", WEB["portada"]["bajada"], str(s), "/")


SI_NO = {"si": 17, "a-medias": 27, "no": 11, "sin-confirmar": 4}


def articulo():
    s = contenido("articulo")
    poner_portadas(s)
    tablas(s)
    cajas(s)
    cuerpo = s.select_one(".articulo-cuerpo")
    cuerpo.select_one("header")["class"] = "articulo-cabecera"
    s.select_one(".respuesta-rapida-titulo").decompose()
    # 17 de 59: los 59 interruptores, uno por fila de la tabla
    cuentas = {v: len(s.select(f'tr.fila[data-veredicto="{v}"]')) for v in SI_NO}
    assert cuentas == SI_NO, cuentas
    s.select_one(".cifra").insert_after(nodo('<div class="panel-59" aria-hidden="true">' + "".join(f'<i class="sw sw-{v}"></i>' * k for v, k in cuentas.items()) + "</div>"))
    # Las dos figuras hechas con el diseño viejo, dibujadas de nuevo con lo mismo que decían
    f1 = s.select_one('img[src$="que-se-puede-apagar.webp"]')
    alt = f1["alt"]
    trozos = [t.split(": ", 1) for t in alt.removeprefix("Esquema en tres columnas. ").replace("Solo a medias:", "|Solo a medias:").replace("No se puede:", "|No se puede:").split("|")]
    cols = ""
    for (tit, lista), v in zip(trozos, ("si", "a-medias", "no")):
        ultimo = lista.strip().rstrip(".").rsplit(" y ", 1)
        cosas = [c for c in ", ".join(ultimo).split(", ")]
        cosas = [c[0].upper() + c[1:].rstrip(",") for c in cosas]
        cols += f'<div><p class="esquema-titulo"><i class="sw sw-{v}"></i>{tit}</p><ul>' + "".join(f"<li>{c}</li>" for c in cosas) + "</ul></div>"
    f1.replace_with(nodo(f'<div class="esquema" role="img" aria-label="{html.escape(alt)}"><div class="esquema-dentro" aria-hidden="true">{cols}</div></div>'))
    f2 = s.select_one('img[src$="pasos-gemini-gmail.webp"]')
    f2.replace_with(nodo(f'<div class="tira" role="img" aria-label="{html.escape(f2["alt"])}">' + "".join(f'<div><b aria-hidden="true">{i}</b>{paso_gmail(*p)}</div>' for i, p in enumerate(PASOS_GMAIL, 1)) + "</div>"))
    for img in s.select("figure img[loading]"):
        del img["loading"]  # en la muestra la foto va dentro del fichero: esperar a cargarla no ahorra nada
    for ol in s.select(".prosa > ol"):
        ol["class"] = "pasos"
    banda = s.select_one(".conversion-band")
    banda.append(nodo(mini("/recursos/", 200)))
    rel = s.select_one("#relacionados").find_parent("section")
    rel["class"] = "relacionados"
    rel.select_one("a.tarjeta").parent["class"] = "vinetas tres"
    g = next(x for x in WEB["guias"] if x["slug"] == "como-quitar-la-ia")
    pagina("articulo", g["titulo"], g["descripcion"], str(s), "/blog/", '<script type="module" src="../contenido/articulo.js"></script>')


def herramienta():
    s = contenido("herramienta")
    tablas(s)
    raiz = s.select_one(".herramienta")
    cab = raiz.find("header", recursive=False)
    cab["class"] = "herramienta-cabecera"
    maquina = vineta([{"pieza": "maquina-de-monedas", "x": 470, "y": 520, "tamano": 1.0}, {"pieza": "moneda", "x": 560, "y": 520, "nombre": "moneda", "tamano": 1.15},
                      {"pieza": "mano-pellizca", "x": 610, "y": 526, "tamano": .95}], 1000, 1000, 420)
    cab.append(nodo(f'<div class="escena maquina">{maquina}</div>'))
    form, res = s.select_one("#uso"), s.select_one("#resultado")
    mesa = nodo('<div class="mandos"></div>')
    form.insert_before(mesa)
    mesa.append(form.extract())
    mesa.append(res.extract())
    pagina("herramienta", "¿Me compensa pagar por la IA?", "Marca qué haces con la IA y cuánto. Te decimos si te basta un plan gratis o qué plan de pago conviene y por qué, en 9 asistentes.", str(s), "/herramientas/",
           '<script type="module" src="../contenido/herramienta.js"></script>')


BUSCAR_JS = """(()=>{const guias=[...document.querySelectorAll('[data-guia]')],chips=[...document.querySelectorAll('.chip[data-tema]')],buscar=document.getElementById('buscar'),mas=document.getElementById('ver-mas'),
vacio=document.getElementById('sin-resultados'),lista=document.getElementById('lista-guias'),resto=document.getElementById('lista-resto'),
liso=t=>t.normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').toLowerCase().trim();let tema=new URLSearchParams(location.search).get('tema')||'',todas=false;
function pintar(){const q=liso(buscar.value).split(/\\s+/).filter(Boolean),filtra=!!(tema||q.length);let n=0,ocultas=0;
for(const g of guias){const ok=(!tema||g.dataset.tema===tema)&&q.every(p=>g.dataset.texto.includes(p)),conDibujo=g.parentElement===lista,ver=ok&&(filtra||todas||conDibujo);g.hidden=!ver;if(ok)n++;if(ok&&!ver)ocultas++}
lista.classList.toggle('filtrada',filtra);for(const l of [lista,resto])l.hidden=!l.querySelector('[data-guia]:not([hidden])');
for(const c of chips)c.setAttribute('aria-pressed',String(c.dataset.tema===tema));vacio.hidden=n>0;mas.hidden=!ocultas;mas.textContent=`Ver ${ocultas} guías más`}
for(const c of chips)c.addEventListener('click',()=>{tema=c.dataset.tema;pintar()});buscar.addEventListener('input',pintar);mas.addEventListener('click',()=>{todas=true;pintar()});
if(location.hash==='#buscar')buscar.focus();pintar()})()"""


def guias():
    s = contenido("guias")
    lista = s.select_one("#lista-guias")
    resto = nodo('<div id="lista-resto"></div>')
    for caja in lista.select("[data-guia]"):
        if caja.img["data-portada"] not in ESCENAS:
            resto.append(caja.extract())
    # La guía «cómo quitar la IA» ya va en su sitio: el orden es el de la web
    poner_portadas(s)
    for img in resto.select("img"):
        img.decompose()
    lista.insert_after(resto)
    pilares = s.select_one('section[aria-labelledby="empieza-aqui"]').extract()
    poner_minis(pilares, ".pilares a")
    s.select_one("#ver-mas").parent["class"] = "ver-mas"
    s.select_one("#sin-resultados")["hidden"] = ""
    s.select_one("#ver-mas")["hidden"] = ""  # sin JavaScript ya están las 48 a la vista
    ultima = s.select("section")[-1]
    ultima["class"] = "aviso-recursos"
    ultima.insert_before(pilares)
    cab = s.select_one(".contenedor > header")
    cab["class"] = "guias-cabecera"
    svgviejo = cab.select_one("svg")
    svgviejo.replace_with(nodo(LUPA))
    pagina("guias", "Guías de IA práctica", "48 guías en español con fuentes oficiales: qué es cada herramienta, cuánto cuesta y cómo se usa.", str(s), "/blog/", f"<script>{BUSCAR_JS}</script>")


if __name__ == "__main__":
    portada()
    articulo()
    herramienta()
    guias()
