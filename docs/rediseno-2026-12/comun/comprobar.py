"""Comprueba que una muestra no pierde nada. Uso: python3 comun/comprobar.py 1-nombre --axe /ruta/axe.min.js

Por página: textos, títulos y enlaces iguales que en la web; nada se sale a 360 px; letra de lectura de 18 px o más;
contraste AA (axe-core) en claro y en oscuro; zonas de toque de 44 px; un artículo a la vista en la primera pantalla.
Al final cuenta los «tics de plantilla» que quedan (degradados, esquinas redondas, sombras, mayúsculas).
"""
import argparse
import re
import sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

from bs4 import BeautifulSoup
from playwright.sync_api import sync_playwright

BASE = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(BASE.parents[1] / "scripts" / "imagenes"))
from comun import abrir_navegador  # noqa: E402
BLOQUES = "h1,h2,h3,h4,p,li,th,td,summary,legend,label,option,button,b,figcaption,caption,a"
# Avisos de la web de hoy que son del aspecto y cada muestra puede resolver a su manera.
PERMITIDO = re.compile(r"^(Respuesta rápida|En esta guía.*|\d+|J)$")

TOQUE = """() => [...document.querySelectorAll('a[href],button,summary,select,input:not([type=radio]):not([type=hidden])')].filter(e => {
  const r = e.getBoundingClientRect(), s = getComputedStyle(e);
  if (!r.width || !r.height || s.visibility === 'hidden' || r.width <= 1) return false;
  if (e.tagName === 'A' && e.closest('p,li,td,th,figcaption,summary') && s.display.startsWith('inline') && s.display !== 'inline-flex' && s.display !== 'inline-block'
      && !e.closest('nav,footer,header')) return false;  // enlace dentro de una frase
  return r.height < 43.5 || r.width < 43.5;
}).map(e => `${e.tagName.toLowerCase()}.${e.className || '-'} «${(e.textContent || e.ariaLabel || '').trim().slice(0, 30)}» ${Math.round(e.getBoundingClientRect().width)}x${Math.round(e.getBoundingClientRect().height)}`)"""
TICS = """() => { const r = {degradados: 0, redondas: 0, pildoras: 0, sombras: 0, mayusculas: 0, inter: 0};
  for (const e of document.querySelectorAll('body *')) { const b = e.getBoundingClientRect(); if (!b.width || !b.height) continue; const s = getComputedStyle(e);
    if (s.backgroundImage.includes('gradient')) r.degradados++; const rad = parseFloat(s.borderTopLeftRadius) || 0;
    if (rad >= 8 && b.width > 60) { if (rad >= b.height / 2) r.pildoras++; else r.redondas++; }
    if (s.boxShadow !== 'none') r.sombras++; if (s.textTransform === 'uppercase') r.mayusculas++;
    if (/^['"]?inter/i.test(s.fontFamily)) r.inter++; } return r; }"""


def normal(t):
    return re.sub(r"\W+", " ", t).strip().lower()


def revisar(tarea):
    muestra, pagina, axe = tarea
    fallos = []
    ruta = BASE / muestra / f"{pagina}.html"
    if not ruta.exists():
        return pagina, [f"no existe {ruta.name}"], {}
    sopa = BeautifulSoup(ruta.read_text(encoding="utf-8"), "lxml")
    if pagina != "guias":
        original = BeautifulSoup((BASE / "contenido" / f"{pagina}.main.html").read_text(encoding="utf-8"), "lxml")
        tengo = {normal(e.get_text(" ")) for e in sopa.select(BLOQUES + ",span,div,strong")}
        todo = " " + normal(sopa.body.get_text(" ")) + " "
        faltan = [t for t in dict.fromkeys(normal(e.get_text(" ")) for e in original.select(BLOQUES))
                  if t and t not in tengo and f" {t} " not in todo and not PERMITIDO.match(t.capitalize())]
        if faltan:
            fallos.append(f"faltan {len(faltan)} textos de la web: " + " | ".join(t[:70] for t in faltan[:6]))
        hay = {a.get("data-web") or a.get("href") for a in sopa.find_all("a")}
        sin = [a["href"] for a in original.find_all("a") if a["href"] not in hay]
        if sin:
            fallos.append(f"faltan {len(sin)} enlaces: {sin[:6]}")
        for h in ("h1", "h2", "h3"):
            a, b = [[normal(e.get_text(" ")) for e in s.select(h)] for s in (original, sopa.main or sopa)]
            perdidos = [x for x in a if x not in b]
            if perdidos:
                fallos.append(f"{h} que ya no son {h}: {perdidos[:4]}")
        ids = [e["id"] for e in original.select("[id]") if not sopa.find(id=e["id"])]
        if ids:
            fallos.append(f"faltan ids (los usan los enlaces y el programa): {ids[:6]}")
    datos = {}
    with sync_playwright() as p:
        nav = abrir_navegador(p)
        ctx = nav.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True, reduced_motion="reduce")
        pag = ctx.new_page()
        errores = []
        pag.on("pageerror", lambda e: errores.append(str(e)[:150]))
        pag.goto(ruta.as_uri())
        pag.evaluate("document.fonts.ready.then(() => 1)")
        for ancho in (360, 390):
            pag.set_viewport_size({"width": ancho, "height": 844})
            if (sobra := pag.evaluate("document.documentElement.scrollWidth - innerWidth")) > 0:
                culpable = pag.evaluate("""() => [...document.querySelectorAll('body *')].filter(e => { const r = e.getBoundingClientRect(); if (r.right <= innerWidth + 1 || !r.width) return false;
                    for (let p = e.parentElement; p; p = p.parentElement) if (/auto|scroll|hidden|clip/.test(getComputedStyle(p).overflowX) && p !== document.body && p !== document.documentElement) return false; return true; }).slice(0, 3).map(e => e.tagName + '.' + e.className)""")
                fallos.append(f"se sale {sobra} px a {ancho} px de ancho: {culpable}")
        toque = pag.evaluate(TOQUE)
        if toque:
            fallos.append(f"{len(toque)} zonas de toque de menos de 44 px: {toque[:6]}")
        if pagina == "articulo":
            letra = pag.evaluate("(() => { const ps = [...document.querySelectorAll('.prosa > p')]; return Math.min(...ps.slice(0, 40).filter(p => p.textContent.length > 140).map(p => parseFloat(getComputedStyle(p).fontSize))) })()")
            datos["letra"] = letra
            if letra < 18:
                fallos.append(f"la letra de lectura es de {letra} px (mínimo 18)")
        if pagina in ("portada", "guias"):
            ver = pag.evaluate("""() => [...document.querySelectorAll('a[data-web^="/blog/"], a[href*="/blog/"]')].some(a => { const w = a.dataset.web || a.getAttribute('href');
                if (!/\\/blog\\/[^/?#]+\\//.test(w)) return false; const h = a.querySelector('h2,h3') || (a.closest('article') || a).querySelector('h2,h3'); if (!h) return false; const r = h.getBoundingClientRect(); return r.top > 0 && r.bottom <= 844 && r.width > 0; })""")
            datos["articulo_a_la_vista"] = ver
            if not ver:
                fallos.append("en la primera pantalla (390x844) no se lee entero el título de ningún artículo")
        pag.add_script_tag(path=axe)
        for tema in ("light", "dark"):
            pag.evaluate("t => { document.documentElement.dataset.theme = t }", tema)
            pag.wait_for_timeout(300)
            r = pag.evaluate("""() => axe.run(document, {runOnly: ['wcag2a', 'wcag2aa'], resultTypes: ['violations'], elementRef: false}).then(r => r.violations.map(v =>
                `${v.id} x${v.nodes.length}: ` + v.nodes.slice(0, 3).map(n => n.target.join(' ') + ' ' + ((n.any[0] || {}).data ? `${n.any[0].data.contrastRatio || ''} ${n.any[0].data.fgColor || ''}/${n.any[0].data.bgColor || ''}` : '')).join(' ; ')))""")
            fallos += [f"accesibilidad ({'oscuro' if tema == 'dark' else 'claro'}) {x}" for x in r]
        pag.evaluate("document.documentElement.dataset.theme = 'light'")
        datos["tics"] = pag.evaluate(TICS)
        if errores:
            fallos.append(f"errores de JavaScript: {errores[:3]}")
        nav.close()
    datos["alto_kb"] = ruta.stat().st_size // 1024
    return pagina, fallos, datos


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("muestra")
    ap.add_argument("paginas", nargs="*")
    ap.add_argument("--axe", required=True, help="axe.min.js (npm pack axe-core)")
    a = ap.parse_args()
    paginas = a.paginas or ["portada", "articulo", "herramienta", "guias"]
    mal = 0
    with ProcessPoolExecutor(4) as grupo:
        for pagina, fallos, datos in grupo.map(revisar, [(a.muestra.strip("/"), x, a.axe) for x in paginas]):
            print(("✗" if fallos else "✓"), pagina, datos)
            for f in fallos:
                print("   -", f[:700])
            mal += len(fallos)
    raise SystemExit(1 if mal else 0)
