#!/usr/bin/env python3
"""Avisa a Bing (y a los buscadores de IndexNow: Yandex, Seznam, Naver…) de las páginas nuevas o cambiadas.

15-12-2026 (Jordi: «sí al alta en Bing Webmaster Tools e IndexNow»). Lo corre deploy.yml después de publicar.
Lee el sitemap ya publicado y manda las URL con <lastmod> de los últimos DIAS días (por defecto 3).
Con --todas manda todas (solo la primera vez). La llave es pública a propósito: está en public/<llave>.txt.
"""
import json, sys, time, datetime, re, urllib.request

LLAVE = "0fcfc8821c9e7c342d04ff8b0dd94210"
HOST = "decodifica.net"
SITEMAP = f"https://{HOST}/sitemap-0.xml"
DIAS = 3
UA = {"User-Agent": "decodifica-indexnow/1.0 (+https://decodifica.net)"}  # sin esto Cloudflare da 403


def leer_sitemap():
    for intento in range(6):          # Pages tarda un poco en servir lo nuevo
        try:
            return urllib.request.urlopen(urllib.request.Request(SITEMAP, headers=UA), timeout=30).read().decode()
        except Exception as e:
            print("sitemap aún no disponible:", e)
            time.sleep(20)
    sys.exit("no he podido leer el sitemap")


def main():
    todas = "--todas" in sys.argv
    xml = leer_sitemap()
    limite = (datetime.datetime.now(datetime.timezone.utc) - datetime.timedelta(days=DIAS)).date().isoformat()
    urls = []
    for bloque in re.findall(r"<url>(.*?)</url>", xml, re.S):
        loc = re.search(r"<loc>(.*?)</loc>", bloque).group(1)
        mod = re.search(r"<lastmod>(\d{4}-\d{2}-\d{2})", bloque)
        if todas or (mod and mod.group(1) >= limite):
            urls.append(loc)
    if not urls:
        print("ninguna página nueva o cambiada en los últimos", DIAS, "días: no se avisa")
        return
    datos = {"host": HOST, "key": LLAVE, "keyLocation": f"https://{HOST}/{LLAVE}.txt", "urlList": urls[:10000]}
    req = urllib.request.Request("https://api.indexnow.org/indexnow", json.dumps(datos).encode(),
                                 {"Content-Type": "application/json; charset=utf-8", **UA})
    try:
        r = urllib.request.urlopen(req, timeout=60)
        print(f"IndexNow: {r.status} · {len(urls)} páginas avisadas")
    except urllib.error.HTTPError as e:
        print("IndexNow respondió", e.code, e.read()[:300])
        if e.code not in (200, 202):
            sys.exit(1)


if __name__ == "__main__":
    main()
