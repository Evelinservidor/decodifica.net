#!/usr/bin/env python3
"""Datos que caducan: ¿cuánto hace que se comprobaron los datos de las páginas que más ve Google?

Sin IA. Lee el último informe de Search Console del repositorio (data/gsc_weekly/latest_28d.json),
ordena las páginas por apariciones en Google (28 días) y, para cada una, busca en su fichero las
fechas de «consultado / revisado / comprobado» (texto en español, «12-11-2026», «2026-12-02» y la
constante `consultado = 'AAAA-MM-DD'` de los ficheros de src/data que importa la página).

Regla (07-12-2026, auditoría H35): las 10 páginas con más apariciones nunca pasan de 30 días sin
comprobar sus datos (precios, versiones, límites). Corregir un dato NO cuenta como «cambio» para la
regla de no tocar una página en 3 semanas.

Uso (desde la raíz del repositorio):
    python3 scripts/datos_caducan.py [--top 10] [--dias 30] [--informe data/gsc_weekly/latest_28d.json]
Sale con código 0 siempre; las que se pasan van marcadas «SE PASA».
"""
import argparse
import json
import re
import sys
from datetime import date, datetime
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
MESES = {m: i for i, m in enumerate(
    "enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre".split(), 1)}
CLAVE = re.compile(r"consultad|revisad|comprobad|verificad|actualizad|abiert[ao]s?\s+el|consultado\s*=", re.I)
# Fechas que se reconocen (ventana de texto tras la palabra clave)
F_TEXTO = re.compile(r"\b(\d{1,2})\s+de\s+(" + "|".join(MESES) + r")(?:\s+(?:de|del)\s+(\d{4}))?", re.I)
F_MES = re.compile(r"\ben\s+(" + "|".join(MESES) + r")\s+de\s+(\d{4})", re.I)
F_ISO = re.compile(r"\b(20\d\d)-(\d\d)-(\d\d)\b")
F_DMA = re.compile(r"\b(\d{1,2})[-/](\d{1,2})[-/](20\d\d)\b")
SIN_DATOS = {"/", "/sobre/", "/quienes-somos/", "/contacto/", "/privacidad/", "/cookies/", "/aviso-legal/",
             "/blog/", "/herramientas/", "/empieza/", "/redes/", "/resena-lista/"}


def fechas_en(texto, hoy):
    """Fechas de comprobación en un texto: solo las que van tras una palabra clave (≤140 caracteres)."""
    out = []
    for m in CLAVE.finditer(texto):
        trozo = texto[m.start(): m.end() + 140]
        for d, mes, a in F_TEXTO.findall(trozo):
            anio = int(a) if a else hoy.year
            try:
                f = date(anio, MESES[mes.lower()], int(d))
                if f > hoy and not a:  # sin año y en el futuro → es del año pasado
                    f = date(anio - 1, MESES[mes.lower()], int(d))
            except ValueError:
                continue
            out.append(f)
        for mes, a in F_MES.findall(trozo):  # «en octubre de 2026»: se cuenta el día 1 (lo prudente)
            out.append(date(int(a), MESES[mes.lower()], 1))
        for a, mm, d in F_ISO.findall(trozo):
            try:
                out.append(date(int(a), int(mm), int(d)))
            except ValueError:
                pass
        for d, mm, a in F_DMA.findall(trozo):
            try:
                out.append(date(int(a), int(mm), int(d)))
            except ValueError:
                pass
    return [f for f in out if f <= hoy]


def ficheros_de(ruta):
    """Ficheros fuente de una URL (la página y los src/data que importa)."""
    partes = [p for p in ruta.strip("/").split("/") if p]
    cands = []
    if partes:
        cands.append(RAIZ / "src/pages" / ("/".join(partes) + ".astro"))
        cands.append(RAIZ / "src/pages" / "/".join(partes) / "index.astro")
    pag = next((c for c in cands if c.exists()), None)
    trozos = []
    if pag:
        txt = pag.read_text(encoding="utf-8")
        trozos.append((str(pag.relative_to(RAIZ)), txt))
        for imp in re.findall(r"from\s+['\"]~/data/([\w\-./]+)['\"]", txt):
            for ext in ("", ".ts", ".js", ".json"):
                f = RAIZ / "src/data" / (imp + ext)
                if f.is_file():
                    trozos.append((str(f.relative_to(RAIZ)), f.read_text(encoding="utf-8")))
                    break
    elif len(partes) == 2 and partes[0] == "herramientas":
        # Fichas de herramienta ([slug].astro): el trozo de src/data/tools*.ts de esa herramienta
        slug = partes[1]
        for f in sorted((RAIZ / "src/data").glob("tool*.ts")):
            txt = f.read_text(encoding="utf-8")
            m = re.search(r"slug:\s*['\"]" + re.escape(slug) + r"['\"]", txt)
            if m:
                fin = re.search(r"\bslug:\s*['\"]", txt[m.end():])
                trozos.append((f"{f.relative_to(RAIZ)} ({slug})", txt[m.start(): m.end() + (fin.start() if fin else 20000)]))
    return trozos


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--informe", default=str(RAIZ / "data/gsc_weekly/latest_28d.json"))
    ap.add_argument("--top", type=int, default=10)
    ap.add_argument("--dias", type=int, default=30)
    ap.add_argument("--hoy", help="AAAA-MM-DD (para pruebas)")
    a = ap.parse_args()
    hoy = datetime.strptime(a.hoy, "%Y-%m-%d").date() if a.hoy else date.today()

    inf = json.load(open(a.informe, encoding="utf-8"))
    sitio = inf["per_site"]["sc-domain:decodifica.net"]
    paginas = sorted(sitio["pages"]["current"], key=lambda p: -p["impressions"])
    print(f"# Datos que caducan · {hoy} · informe de Google del {inf.get('fetched_at', '?')} (28 días)")
    print(f"Regla: las {a.top} páginas con más apariciones, como mucho {a.dias} días sin comprobar sus datos.\n")
    print("| # | Página | Apariciones | Última comprobación | Días | Dato más viejo citado | Estado |")
    print("|---|---|---|---|---|---|---|")
    n, pasan = 0, []
    for p in paginas:
        ruta = p["page"].replace("https://decodifica.net", "").split("#")[0].split("?")[0] or "/"
        if ruta in SIN_DATOS:
            continue
        n += 1
        if n > a.top:
            break
        fs = [f for _, t in ficheros_de(ruta) for f in fechas_en(t, hoy)]
        if not ficheros_de(ruta):
            estado, ult, dias, vieja = "SIN FICHERO", "—", "—", "—"
            pasan.append((ruta, "no encuentro su fichero"))
        elif not fs:
            estado, ult, dias, vieja = "SIN FECHA", "—", "—", "—"
            pasan.append((ruta, "no dice cuándo se consultaron sus datos"))
        else:
            u = max(fs)
            dias = (hoy - u).days
            ult, vieja = u.isoformat(), min(fs).isoformat()
            estado = "SE PASA" if dias > a.dias else "bien"
            if dias > a.dias:
                pasan.append((ruta, f"{dias} días (última comprobación {ult})"))
        print(f"| {n} | {ruta} | {p['impressions']} | {ult} | {dias} | {vieja} | {estado} |")
    print()
    if pasan:
        print(f"## Se pasan ({len(pasan)}): comprobar sus datos esta semana")
        for r, por in pasan:
            print(f"- {r}: {por}")
    else:
        print("## Ninguna se pasa.")
    print("\nOjo: «Última comprobación» es la fecha más reciente que cita la página; si «Dato más viejo citado» "
          "es mucho más antiguo, puede que solo se pusiera al día una parte.")


if __name__ == "__main__":
    sys.exit(main())
