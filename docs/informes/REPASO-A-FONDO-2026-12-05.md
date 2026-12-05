# Repaso a fondo de decodifica.net · 5 de diciembre de 2026

Estudio completo de la web, página a página, con los datos de Google guardados en el repositorio. No cambia ningún
artículo: solo trae tres arreglos pequeños en la portada y en los textos generales de la web (abajo, «Arreglos de este
pull request»).

**De dónde salen los datos:** `data/gsc_weekly/` (informe de Search Console del 30-11-2026: 28 días del 31-10 al 27-11 y
90 días del 30-08 al 27-11; los informes semanales desde el 12-10 para la tendencia) y `latest_indexacion.json` (qué
páginas están en Google y cuándo las leyó por última vez, a 30-11). **Plausible: no hay datos** en el repositorio (no hay
clave de lectura). El informe de Google de esta semana sale el lunes 07-12: todo lo de aquí llega hasta el 27-11.

## En una página (para Jordi)

1. **La web crece de verdad.** En 28 días, Google la enseñó **7.173 veces** (antes 1.797) y trajo **55 clics** (antes 16).
   Está en Google **69 de 76** páginas. Los grupos del plan funcionan: Claude (A) pasa de 610 a 1.905 apariciones y de 6
   a 22 clics; IA en tu ordenador (B), de 101 a 3.473 apariciones y de 0 a 17 clics.
2. **Pero depende de tres páginas.** LM Studio (2.108), Claude Skills (1.288) e IA local (827) se llevan el **58 %** de
   las apariciones. Solo LM Studio es el 29 %, y casi la mitad de sus apariciones (945) son la búsqueda «lm studio» a
   secas, donde la gente pincha en la web oficial: **0,1 % de clics**.
3. **Lo que más falla: Google enseña, pero casi nadie pincha.** LM Studio 0,3 %, n8n 0,4 %, Ollama 0,2 %. En n8n y Ollama
   el problema no es el título: salen en la **posición 15,6 y 12,2** (segunda página). En LM Studio el título nuevo del
   03-12 aún no se puede medir.
4. **El motivo de fondo es la fuerza de la web, no el texto.** Las guías de Decodifica tienen lo mismo que los tres
   primeros de Google (respuesta al principio, fecha, autor, requisitos con cifras, preguntas frecuentes, pasos) y a
   veces más. Pero Decodifica tiene una **fuerza de dominio de 1,4 sobre 100** (Ahrefs); quienes salen arriba, entre 58
   (Geeknetic) y 92 (Hostinger); Xataka 82 y DataCamp 85. Sin enlaces de otras webs, las búsquedas cortas («ollama»,
   «claude skills», en la posición 76; «ia local», en la 81) no se ganan.
5. **Diez páginas cambiadas que Google aún no ha vuelto a leer.** Ejemplos: IA para presentaciones (Google la leyó el
   31-07, revisada el 20-11), organizar tareas (leída el 03-10, revisada el 20-11), IA para Excel (leída el 03-10,
   revisada el 20-10; ha caído de 65 a 5 apariciones). Pedir la indexación a mano funcionó el 09-11 (siete páginas
   dentro esa tarde).
6. **Páginas que sobran o se pisan:** 7 páginas fuera de Google, 1 sin ninguna aparición en 90 días y 5 parejas que tratan
   lo mismo (Qwen Code ×2, NotebookLM ×2, presentaciones ×2, Kimi ×2, alternativas gratis a ChatGPT y la herramienta del
   mes de diciembre). Con los datos guardados no hay canibalización medible (ninguna búsqueda reparte clics entre dos
   artículos); el riesgo es que Google vea páginas flojas duplicadas y valore peor la web entera.
7. **Técnicamente la web está bien:** 0 enlaces internos rotos, 0 enlaces externos rotos (de 439; 41 no se dejan
   comprobar por un robot), títulos y descripciones sin repetir, sitemap con las 76 páginas que deben estar, datos estructurados en
   todos los artículos (faltan en 3 herramientas: evaluador, comparador y «¿Puedo subir estos datos?»), nada se sale de la pantalla en el móvil y carga rápido (lo más grande se pinta en 0,6-0,9 s en una prueba con móvil
   lento simulado sobre la web construida). Fallo en el móvil: la «Respuesta rápida» empieza a unos 680 px de altura y **la tapa el aviso de cookies**.
8. **No sabemos cuánta gente entra.** Plausible no tiene clave de lectura y, además, solo se carga si el visitante acepta
   el aviso de cookies, así que contaría de menos. Plausible dice que no usa cookies ni necesita ese aviso (su página de
   datos), pero quitar el aviso es una decisión legal tuya.
9. **El público usa el ordenador:** el **72 %** de las apariciones y el 73 % de los clics son de ordenador (encaja con
   IA local). Por países: España 2.250 apariciones y 16 clics, México 896 y 8, Colombia 563 y 3, Chile 549 y 4.

### Las 10 mejoras con más impacto, por orden

1. **Pedir la indexación a mano** (Search Console → Inspección de URLs → «Solicitar indexación», unos 10 minutos) de:
   `ia-organiza-pendientes`, `ia-crea-presentaciones-completas`, `ia-mejora-excel`, `alternativas-fable-5`,
   `odysseus-pewdiepie-ia-gratis`, `2026-07-31-google-maps-gemini-paradas-ruta`, `2026-07-26-arena-ai-modelos-gratis`.
   Son páginas revisadas que Google juzga con el texto viejo.
2. **Conseguir enlaces de otras webs** con lo que ya hay: la calculadora de IA local y la herramienta del mes de
   diciembre son lo enlazable. Mover la calculadora en comunidades de IA local en español (decides tú dónde; con sus
   normas de autopromoción). Es lo único que puede subir n8n, Ollama y las búsquedas cortas.
3. **Juntar las páginas que se pisan** (lista abajo): menos páginas flojas y más fuerza en las que quedan.
4. **«Alternativas gratis a ChatGPT» → dentro de «Planes gratis de IA»** (herramienta del mes del 07-12). Los datos de
   las 7 IA son del 06-10, Google la leyó el 29-11 y no la quiso indexar, y tiene 27 enlaces internos apuntando a ella.
5. **Enlaces internos hacia n8n y Ollama** desde las páginas más vistas (Claude Skills, IA local, LM Studio): n8n tiene 7
   enlaces internos y está en la posición 15,6; con un empujón puede pasar a la primera página.
6. **Móvil: que la respuesta se vea sin bajar.** En la plantilla del artículo, poner la «Respuesta rápida» antes de la
   portada (o una portada más baja en el móvil) y un aviso de cookies que no tape el texto. Cambia todos los artículos:
   lo decides tú.
7. **Clave de Plausible** (5 minutos, paso 4 de `docs/PARA-JORDI-PASOS.md`) y consultar si el aviso de cookies hace
   falta para Plausible. Sin eso, no se sabe qué páginas retienen a la gente ni qué traen las redes.
8. **Noindex a lo que no aparece:** `2026-07-27-tencent-hy3-modelo-abierto-agentes` (0 apariciones en 90 días) y, si no
   se rehacen, `gpt-live-voz-chatgpt` y `crear-agente-voz-ia-sin-programar` (datos de octubre, 1-2 apariciones).
9. **Esperar y medir sin tocar:** LM Studio (título del 03-12), n8n (título del 19-11), Claude Skills (descripción del
   02-11), y las nuevas (Android Auto, quitar la IA, apps con Claude, Ollama o LM Studio). Cambiar antes de 3-4 semanas
   impide saber qué funcionó.
10. **El informe de Google del lunes falló dos semanas seguidas** (23-11 y 30-11; se lanzó a mano). Moverlo a otra hora o
    añadir un segundo intento evita que los agentes trabajen con datos viejos. Y que guarde todas las búsquedas, no solo
    las ~300 primeras, para poder medir canibalización de verdad (los agentes no tocan los workflows: lo decides tú).

### Fusionar, rehacer o dejar

| Decisión | Páginas |
|---|---|
| **Fusionar** (redirección permanente a la que se queda) | `qwen-code-agent-terminal` → `/herramientas/qwen-code/` (0 apariciones en 28 días frente a 92 y 4 clics) · `notebooklm-guia-2026` (fuera de Google desde octubre) → `/herramientas/notebooklm-vs-perplexity/` · `/herramientas/para-presentaciones/` (sin indexar desde julio) → `/blog/ia-crea-presentaciones-completas/` · `2026-08-05-kimi-k3-investigacion-visual` (2 apariciones; ya hay Kimi K3.1 en la guía de DeepSeek) → `deepseek-app-oficial-espanol` · `alternativas-gratis-chatgpt-2026` → la herramienta del mes «Planes gratis de IA», cuando esté |
| **Rehacer** | `/herramientas/chatgpt-vs-claude/` (grupo A, sin indexar desde septiembre; o fusionarla en la guía de Claude) · `chatgpt-work-archivos-a-entregables` (su idea principal sigue sin fuente oficial desde octubre) |
| **Noindex** | `2026-07-27-tencent-hy3-modelo-abierto-agentes` · `gpt-live-voz-chatgpt` y `crear-agente-voz-ia-sin-programar` si no se rehacen |
| **Dejar y medir** | Todo lo demás. Lo que funciona (Claude Skills, IA local, Prompts para Claude, Claude Code, generador, ficha de Qwen Code) y lo nuevo |

---

## La tabla, artículo por artículo

28 días = del 31-10 al 27-11-2026; entre paréntesis, los 28 días anteriores (03-10 al 30-10). «Últimas 4 semanas» son las
apariciones de cada semana (hasta el 06-11, 13-11, 20-11 y 27-11). «En Google» y «Último cambio» (fecha de revisión del
propio artículo; las fichas de herramientas no la tienen) son a 30-11 y 05-12. Solo artículos y herramientas con algo que
decir; las fichas con noindex y las páginas legales no salen.

| Página | Grupo | Apariciones 28 d (antes) | Clics | CTR | Posición | Últimas 4 semanas (apariciones) | 90 días | En Google | Último cambio | Qué pasa | Qué hacer |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `/blog/lm-studio-que-es-como-usar/` | B | 2108 (0) | 6 | 0,3 % | 7,9 | 0 → 74 → 267 → 1767 | 2108 / 6 | Sí | 2026-11-09 | No pinchan | Dejar: título nuevo del 03-12; medir 14-12 y 21-12 |
| `/blog/claude-skills-1000-gratis/` | A | 1288 (598) | 13 | 1,0 % | 10,0 | 262 → 196 → 368 → 462 | 2177 / 24 | Sí | 2026-11-02 | Funciona | Dejar; medir la descripción del 02-11 |
| `/blog/ia-local-sin-internet/` | B | 827 (67) | 10 | 1,2 % | 10,8 | 178 → 163 → 247 → 239 | 894 / 10 | Sí | 2026-10-26 | Funciona | Dejar |
| `/blog/n8n-que-es-gratis/` | fuera | 760 (0) | 3 | 0,4 % | 15,6 | 0 → 99 → 207 → 454 | 760 / 3 | Sí | 2026-11-19 | No pinchan (posición 15,6) | Dejar el título del 19-11; subir posición con enlaces |
| `/blog/ollama-que-es-como-usar/` | B | 418 (0) | 1 | 0,2 % | 12,2 | 0 → 24 → 71 → 323 | 418 / 1 | Sí | 2026-11-23 | No pinchan (posición 12,2) | Dejar; enlaces desde páginas fuertes |
| `/` | — | 260 (147) | 0 | 0,0 % | 6,0 | 59 → 75 → 68 → 58 | 529 / 7 | Sí | — | Palabra genérica | Título y descripción nuevos (en este PR) |
| `/blog/prompts-para-claude/` | A | 227 (0) | 4 | 1,8 % | 6,3 | 0 → 0 → 51 → 176 | 227 / 4 | Sí | 2026-11-02 | Funciona | Dejar |
| `/blog/claude-code-sin-saber-programar/` | A | 172 (0) | 2 | 1,2 % | 6,0 | 0 → 0 → 57 → 115 | 172 / 2 | Sí | 2026-11-16 | Funciona | Dejar |
| `/sobre/` | — | 126 (158) | 0 | 0,0 % | 7,7 | 44 → 23 → 29 → 30 | 371 / 0 | Sí | — | Palabra genérica | Dejar |
| `/herramientas/generador-prompts/` | C | 121 (64) | 3 | 2,5 % | 17,4 | 22 → 21 → 40 → 38 | 234 / 7 | Sí | — | Funciona | Dejar |
| `/blog/claude-ia-que-es-gratis/` | A | 118 (0) | 1 | 0,8 % | 12,6 | 0 → 26 → 44 → 48 | 118 / 1 | Sí | 2026-12-04 | No pinchan (posición 12,6) | Dejar (cambiado el 04-12) |
| `/herramientas/qwen-code/` | fuera | 92 (31) | 4 | 4,3 % | 6,0 | 0 → 17 → 40 → 35 | 147 / 4 | Sí | — | Funciona (4,3 %) | Dejar; recibir el artículo de Qwen Code |
| `/blog/ia-organiza-pendientes/` | fuera | 75 (74) | 0 | 0,0 % | 7,6 | 16 → 14 → 13 → 32 | 209 / 0 | Sí | 2026-11-20 | No pinchan (posición 7,6) | Pedir indexación: Google no la lee desde el 03-10 |
| `/blog/claude-emails-sonar-humanos/` | A | 72 (0) | 0 | 0,0 % | 7,2 | 0 → 19 → 23 → 30 | 72 / 0 | Sí | 2026-11-16 | No pinchan (posición 7,2) | Título el jueves (libre desde el 07-12) |
| `/blog/odysseus-pewdiepie-ia-gratis/` | B | 72 (0) | 0 | 0,0 % | 17,4 | 0 → 22 → 16 → 34 | 72 / 0 | Sí | 2026-11-30 | No pinchan (posición 17,4) | Pedir indexación (reescrito el 30-11) |
| `/blog/ia-crea-presentaciones-completas/` | fuera | 69 (21) | 1 | 1,4 % | 9,9 | 15 → 16 → 20 → 18 | 136 / 3 | Sí | 2026-11-20 | Poco | Pedir indexación: Google no la lee desde el 31-07 |
| `/blog/deepseek-app-oficial-espanol/` | fuera | 57 (75) | 1 | 1,8 % | 7,8 | 24 → 24 → 9 → 0 | 202 / 1 | Sí | 2026-11-12 | Bajando (0 la última semana) | Dejar; vigilar |
| `/herramientas/gamma-vs-canva-ai/` | fuera | 39 (27) | 0 | 0,0 % | 6,1 | 1 → 10 → 13 → 15 | 131 / 0 | Sí | — | No pinchan (posición 6,1) | Dejar |
| `/blog/2026-07-26-arena-ai-modelos-gratis/` | fuera | 28 (13) | 1 | 3,6 % | 4,1 | 3 → 5 → 8 → 12 | 60 / 1 | No (rastreada) | 2026-10-29 | Poco; sin indexar | Pedir indexación |
| `/herramientas/notebooklm-vs-perplexity/` | fuera | 23 (25) | 1 | 4,3 % | 4,7 | 3 → 8 → 7 → 5 | 132 / 1 | Sí | — | Poco | Dejar; recibir la guía de NotebookLM |
| `/herramientas/ia-local-mi-ordenador/` | B | 22 (0) | 0 | 0,0 % | 7,0 | 0 → 0 → 7 → 15 | 22 / 0 | Sí | — | Empieza | Dejar; moverla para conseguir enlaces |
| `/blog/chatgpt-work-archivos-a-entregables/` | fuera | 19 (2) | 0 | 0,0 % | 7,0 | 0 → 4 → 10 → 5 | 35 / 0 | Sí | 2026-10-06 | Poco; dato sin comprobar | Rehacer o noindex |
| `/blog/como-elegir-herramienta-ia/` | fuera | 19 (0) | 0 | 0,0 % | 25,5 | 0 → 3 → 9 → 7 | 19 / 0 | Sí | — | Posición 25,5 | Dejar |
| `/blog/2026-07-31-google-maps-gemini-paradas-ruta/` | Prueba | 18 (25) | 0 | 0,0 % | 6,3 | 3 → 6 → 4 → 5 | 52 / 0 | Sí | 2026-10-29 | Poco | Pedir indexación |
| `/blog/2026-08-01-qwen3-asr-transcribe-espanol/` | B | 12 (0) | 0 | 0,0 % | 5,4 | 0 → 1 → 6 → 5 | 12 / 0 | Sí | 2026-11-23 | Poco | Dejar |
| `/blog/alternativas-gratis-chatgpt-2026/` | fuera | 9 (23) | 0 | 0,0 % | 5,6 | 4 → 2 → 1 → 2 | 33 / 0 | No (rastreada) | 2026-10-06 | Desfasado; sin indexar | Fusionar en «Planes gratis de IA» |
| `/blog/ia-resumir-reuniones-tareas-revisables/` | fuera | 7 (5) | 0 | 0,0 % | 11,1 | 1 → 2 → 2 → 2 | 17 / 2 | Sí | 2026-11-09 | Poco | Dejar |
| `/blog/alternativas-fable-5/` | A | 6 (4) | 0 | 0,0 % | 7,2 | 2 → 1 → 3 → 0 | 15 / 1 | No (rastreada) | 2026-11-16 | Sin indexar desde sep. | Pedir indexación |
| `/blog/2026-07-16-prompts-secretos-web/` | C | 5 (13) | 0 | 0,0 % | 6,2 | 1 → 2 → 0 → 2 | 31 / 1 | Sí | 2026-10-06 | Casi nada | Pedir indexación; si no entra, fusionar en el generador |
| `/blog/2026-07-17-hermes-agent-chino/` | B | 5 (4) | 0 | 0,0 % | 8,2 | 1 → 0 → 3 → 1 | 17 / 0 | Sí | 2026-10-26 | Casi nada | Dejar |
| `/blog/ia-mejora-excel/` | fuera | 5 (65) | 0 | 0,0 % | 5,6 | 5 → 0 → 0 → 0 | 77 / 0 | Sí | 2026-10-20 | Cae (65 → 5) | Pedir indexación: Google no la lee desde el 03-10 |
| `/herramientas/chatgpt-vs-claude/` | A | 4 (7) | 0 | 0,0 % | 9,5 | 0 → 2 → 2 → 0 | 13 / 0 | No (rastreada) | — | Sin indexar desde sep. | Rehacer (o fusionar en la guía de Claude) |
| `/blog/2026-08-05-kimi-k3-investigacion-visual/` | fuera | 2 (4) | 0 | 0,0 % | 4,0 | 2 → 0 → 0 → 0 | 10 / 1 | Sí | 2026-10-06 | Nada; desfasado | Fusionar en DeepSeek, Qwen y Kimi |
| `/blog/gpt-live-voz-chatgpt/` | fuera | 2 (2) | 0 | 0,0 % | 8,0 | 0 → 1 → 0 → 1 | 5 / 0 | Sí | 2026-10-16 | Nada; desfasado | Noindex o rehacer |
| `/blog/2026-07-25-ia-local-oculta-datos/` | B | 1 (0) | 0 | 0,0 % | 7,0 | 0 → 0 → 0 → 1 | 7 / 0 | Sí | 2026-10-06 | Nada | Dejar; enlazar con «¿Puedo subir estos datos?» |
| `/blog/crear-agente-voz-ia-sin-programar/` | fuera | 1 (0) | 0 | 0,0 % | 8,0 | 0 → 0 → 0 → 1 | 25 / 0 | Sí | 2026-10-12 | Nada; precios de octubre | Noindex o rehacer |
| `/blog/2026-07-22-nano-banana-1000-prompts/` | C | 0 (0) | 0 | — | — | 0 → 0 → 0 → 0 | 0 / 0 | No (descubierta) | 2026-11-02 | Sin indexar | Dejar fuera; fusionar si sigue fuera en enero |
| `/blog/2026-07-27-tencent-hy3-modelo-abierto-agentes/` | fuera | 0 (0) | 0 | — | — | 0 → 0 → 0 → 0 | 0 / 0 | Sí | 2026-10-06 | 0 en 90 días | Noindex |
| `/blog/claude-instalar-artefacto-como-app/` | A | 0 (0) | 0 | — | — | 0 → 0 → 0 → 0 | 0 / 0 | Sí | 2026-11-27 | Nueva (27-11) | Esperar |
| `/blog/como-quitar-la-ia/` | E | 0 (0) | 0 | — | — | 0 → 0 → 0 → 0 | 0 / 0 | Sí | 2026-11-23 | Nueva (23-11) | Esperar (prueba de 4 semanas) |
| `/blog/gemini-android-auto/` | Prueba | 0 (0) | 0 | — | — | 0 → 0 → 0 → 0 | 0 / 0 | Sí | 2026-11-30 | Nueva (30-11) | Esperar |
| `/blog/notebooklm-guia-2026/` | fuera | 0 (2) | 0 | — | — | 0 → 0 → 0 → 0 | 2 / 0 | No (rastreada) | 2026-10-06 | Sin indexar desde oct. | Fusionar en NotebookLM vs Perplexity |
| `/blog/ollama-o-lm-studio/` | B | 0 (0) | 0 | — | — | 0 → 0 → 0 → 0 | 0 / 0 | Sí | 2026-11-09 | En Google, 0 apariciones | Esperar 2 semanas; si sigue en 0, revisar título |
| `/blog/qwen-code-agent-terminal/` | fuera | 0 (2) | 0 | — | — | 0 → 0 → 0 → 0 | 9 / 0 | Sí | — | 0 en 28 días | Fusionar en la ficha de Qwen Code |
| `/herramientas/para-presentaciones/` | fuera | 0 (1) | 0 | — | — | 0 → 0 → 0 → 0 | 1 / 0 | No (rastreada) | — | Sin indexar desde julio | Fusionar en IA para presentaciones |

## Por grupos del plan SEO (28 días)

| Grupo | Apariciones (antes) | Clics (antes) | Lectura |
|---|---|---|---|
| A · Claude | 1.905 (610) | 22 (6) | Crece. Claude Skills hace el 68 % del grupo. La guía principal, 118 apariciones y posición 12,6. |
| B · IA en tu ordenador | 3.473 (101) | 17 (0) | Crece mucho, pero el 61 % es LM Studio. `ollama-o-lm-studio`, en Google desde finales de noviembre, aún sin apariciones. |
| C · Prompts | 130 (80) | 3 (4) | Quieto. «generador de prompts» sale en la posición 63,7; donde gana es en «generador de prompts sin registrar» (10,7). |
| E · Quitar la IA | 0 | 0 | En Google (leída el 30-11), sin apariciones hasta el 27-11. La prueba de 4 semanas acaba de empezar. |
| Prueba · Gemini al volante | 18 (25) | 0 | Android Auto se publicó el 30-11: sin datos aún. |
| n8n (fuera de los grupos) | 760 (0) | 3 (0) | La tercera página por apariciones. No está en ningún grupo: conviene decidir si se cuida. |
| Resto de la web | 1.021 (1.124) | 10 (6) | Baja poco a poco: las páginas antiguas pierden peso y la palabra «decodifica» aporta 220. |

Las metas del plan a 12 semanas (A y B juntos: más de 1.000 apariciones y 25 clics en 28 días) ya se han pasado: 5.378 y
39.

## Los cuatro tipos de páginas

**Funcionan** (clics y CTR del 1 % o más, creciendo): Claude Skills (1.288 / 13 clics, 1,0 %), IA local (827 / 10, 1,2 %),
Prompts para Claude (227 / 4, 1,8 %, posición 6,3), Claude Code sin programar (172 / 2, 1,2 %), generador de prompts
(121 / 3, 2,5 %), ficha de Qwen Code (92 / 4, 4,3 %) y el PDF de Claude Skills (14 / 2).

**Google las enseña, pero no se pinchan** (50 apariciones o más y menos del 0,5 %):
- LM Studio (2.108, 0,3 %, posición 7,9). Título nuevo el 03-12: medir.
- n8n (760, 0,4 %, posición 15,6). Es de posición: «n8n es gratis» va en la 10,7; «n8n españa», 66,6.
- Ollama (418, 0,2 %, posición 12,2). «ollama» a secas, 16,3; «que es ollama», 23,6.
- Portada (260, 0 clics) y /sobre/ (126, 0): sobre todo «decodifica», que es una palabra corriente (descodificar en
  italiano y portugués, y en informática); en una búsqueda de prueba solo salen diccionarios y herramientas de
  descodificar. No es una búsqueda de la marca: no hay nada que arreglar ahí más allá de un título claro.
- Guía de Claude (118, 0,8 %, posición 12,6), organizar tareas (75, 0 %, 7,6), emails con Claude (72, 0 %, 7,2), Odysseus
  (72, 0 %, 17,4), Gamma vs Canva (39, 0 %, 6,1).

**Google no las enseña** (0-10 apariciones en 28 días): Ollama o LM Studio, Quitar la IA, Android Auto y Apps con Claude
(nuevas: esperar); Tencent Hy3 (0 en 90 días), Qwen Code en el blog (0), Kimi K3 (2), GPT-Live (2), agente de voz (1),
ocultar datos con Presidio (1), prompts para tu web (5), Hermes Agent (5), Excel (5, antes 65), Nano Banana (fuera de
Google) y siete páginas «rastreada» o «descubierta: sin indexar» (lista en `latest_indexacion.md`).

**Se pisan entre sí.** Con las búsquedas guardadas no hay ninguna que reparta clics entre dos artículos; solo «decodifica»
sale en 12 páginas, y es la palabra corriente. Los solapes son de tema, y en cada pareja una página gana claramente:
- Qwen Code: la ficha (92 apariciones, 4 clics) frente al artículo de julio (0 en 28 días).
- NotebookLM: la comparativa con Perplexity (23) frente a la guía (fuera de Google desde octubre).
- Presentaciones: el artículo (69) frente a `/herramientas/para-presentaciones/` (fuera de Google desde julio).
- Kimi: la guía de DeepSeek, Qwen y Kimi (57; ya cuenta Kimi K3.1) frente a Kimi K3 (2).
- Planes gratis: `alternativas-gratis-chatgpt-2026` (9, fuera de Google) frente a la herramienta del mes que sale el 07-12.
- Vigilar: la guía de LM Studio podría estar llevándose las búsquedas de comparación que quería `ollama-o-lm-studio`; no hay
  datos para afirmarlo (en 90 días solo aparece «como usar o lm studio», 1 vez, en LM Studio).

**Desfasados** (datos con fecha de consulta de hace 6 semanas o más, en temas que cambian):
- `alternativas-gratis-chatgpt-2026`: planes de 7 IA consultados el 06-10.
- `chatgpt-work-archivos-a-entregables`: la idea principal («presenta un plan antes de ejecutar») sigue sin fuente
  oficial desde octubre (`_ESTADO.md`).
- `gpt-live-voz-chatgpt` (16-10), `2026-08-05-kimi-k3-investigacion-visual` (06-10; ya existe Kimi K3.1 según la guía de
  DeepSeek), `2026-07-27-tencent-hy3-modelo-abierto-agentes` (06-10), `crear-agente-voz-ia-sin-programar` (precios del
  12-10), `ia-mejora-excel` (20-10).
- LM Studio cita la versión 0.4.28 y la descarga ofrece la 0.4.29 (nota del jueves 03-12). No se toca: cambió el 03-12.

## Cómo se ve en el móvil y fallos técnicos

Revisado sobre la web construida hoy (`npm run build`: 128 páginas, sin errores) con un Pixel 7 simulado (Chromium de
Playwright) en la portada, el blog, el generador y las 7 guías con más apariciones.

- **Primera pantalla de un artículo:** ruta (Guías › tema), título, entradilla, autor y fechas, y la portada grande. La
  entradilla sí responde (en LM Studio: «aplicación gratis para Mac, Windows y Linux… también sin internet»). El recuadro
  «Respuesta rápida» empieza a 650-683 px, en el borde de la pantalla (839 px), y en la primera visita **lo tapa el aviso
  de cookies**. La portada ocupa casi un cuarto de la primera pantalla.
- **Portada:** título «Guías de IA práctica en español», «Empieza aquí» con los 4 pilares, lo último, lo más leído y las
  herramientas. Bien ordenada.
- **Velocidad** (móvil lento simulado: 1,6 Mb/s, 150 ms y procesador 4 veces más lento, sobre la copia local): lo más
  grande se pinta en 0,38-0,92 s; la portada pesa unos 372 KB y los artículos 150-180 KB; un solo archivo de JavaScript;
  movimiento de la página casi nulo (0,05 en la portada, 0 en los artículos). No incluye el tiempo de Cloudflare.
- **Nada se sale por los lados** en las 10 páginas revisadas.
- **Enlaces:** 0 internos rotos. Externos: 439 revisados el 05-12, ninguno da 404; 33 dan 403 (OpenAI, Canva, Gamma,
  GitHub… bloquean robots), 6 dan 400 (reels de Facebook, piden sesión) y 2 dan 202.
- **Títulos y descripciones:** ninguno repetido. Al añadir « | Decodifica» (13 caracteres), 29 títulos pasan de 65
  caracteres y Google corta el final; casi siempre se pierde solo la marca. Descripciones cortas (menos de 110): la
  portada (arreglada aquí), `/empieza/` y 7 fichas de herramientas (cambiadas el 20-11: no se tocan).
- **Datos estructurados:** `Article` en todos los artículos, `FAQPage` en 22 y `Organization` y `WebSite` en la portada.
  Sin datos estructurados: evaluador, comparador y «¿Puedo subir estos datos?».
- **Sitemap y robots:** 76 páginas en el sitemap, las mismas que son indexables; las 41 con noindex y las 14 redirecciones,
  fuera. Google leyó el sitemap el 30-11 sin errores.
- **Enlaces internos:** los pilares reciben muchos (guía de Claude 23, IA local 19, Ollama 18). Pocos: Tencent (1),
  ChatGPT Work (2), Arena AI (3), Qwen3-ASR (3), Odysseus (4), prompts para tu web (4), n8n (7).
- **Revisión SEO del repositorio** (`seo_preflight.py` en los 44 artículos): sin errores; 2 avisos en páginas con noindex
  (Higgsfield con 1 enlace interno, 5 atajos sin «En resumen»).
- **Textos que no cuadraban con lo decidido** (arreglados aquí): la portada prometía «Una guía útil cada sábado… una por
  semana», pero el 25-11 se quitó la promesa del correo semanal en el resto de la web (pull request #70); y la frase de
  la web en los datos estructurados decía «Cada semana filtramos…». La frase de reserva de los títulos decía «IA útil,
  **probada** y explicada», contra la regla 3 de la casa.

## Qué tienen los primeros de Google que Decodifica no tiene

Búsquedas hechas el 05-12-2026 con el buscador web (resultados desde EE. UU., en español) y lectura de las páginas de
arriba (7 de 8 se pudieron abrir; la de precios de n8n de thedigitalprojectmanager da 403).

| Búsqueda | Quién sale arriba | Qué tienen ellos | Qué tiene Decodifica |
|---|---|---|---|
| lm studio qué es / cómo usar | DataCamp, Google (documentación de Gemma), MuyComputer | DataCamp: tabla de RAM por tamaño de modelo, tabla frente a Ollama, ejemplo de código con la API, 5 preguntas. MuyComputer es de marzo de 2024 | Requisitos con cifras, API (puerto 1234, Claude Code), 5 preguntas, 3 imágenes, revisión de noviembre de 2026. Falta una tabla «RAM → tamaño de modelo» (existe en la calculadora: enlazarla arriba) |
| ollama qué es | Xataka (29-01-2025), Hostinger, Geeknetic (11-11-2024) | Geeknetic: tabla de modelos con su comando y RAM por tamaño; comandos de la sesión (`/bye`, `ollama rm`) | 19 bloques de código, 2 tablas, precios de la nube y voz, revisada el 23-11. Las de arriba están más desfasadas, pero tienen mucha más fuerza de dominio |
| n8n es gratis o de pago | Páginas en portugués (horadecodar), SSD Nodes, thedigitalprojectmanager, Xataka (15-04-2026) | Xataka: precios en euros por plan (Starter 24 €/mes, Pro 50 €) y comparación con Make y Zapier | Respuesta en la primera frase, precios en euros, 5 preguntas. Falta la comparación con Make y Zapier |
| claude skills qué son | Ayuda oficial de Claude en español (30-10-2026), blog de Claude, documentación de Claude Code, Snyk, Platzi, eesel | La ayuda oficial responde en una frase y dice en qué planes están; eesel tiene tabla de pros y contras y 6 preguntas | Guía más completa (instalar, crear, compartir, PDF). Aquí manda la web oficial: Decodifica gana en las preguntas concretas («las skills de claude son gratis», posición 7,2) |
| ia local sin internet para pc | Enter.co, Notebookcheck, Xataka (lista de apps), aicad, apps de la App Store | Guía paso a paso con un programa concreto (LM Studio) y listas de apps para el móvil | Pilar más completo y calculadora propia. Falta la parte del móvil (ya está en la cola del grupo B) |
| generador de prompts gratis sin registro | QuillBot, Undetectable, findskill, CodeItBro, Jotform | Herramientas de empresas grandes con IA por detrás | Herramienta sin IA ni registro + guía. Se gana en las búsquedas largas («sin registrar», posición 10,7) |

**Lo que se repite en los de arriba:** fecha visible, autor con nombre, respuesta en las primeras frases, enlace a la web
oficial, capturas y enlaces a otros artículos suyos. **Decodifica ya lo tiene todo.** Ninguno lleva vídeo. La diferencia
real es la fuerza de dominio (Ahrefs, gratis, 05-12-2026): decodifica.net **1,4**; Geeknetic 58, MuyComputer 66, eesel
76, Xataka 82, DataCamp 85, Hostinger 92.

## Arreglos de este pull request

Solo archivos que no se han tocado en las últimas 3 semanas (`src/pages/index.astro` y `src/lib/site-config.ts`):

| Dónde | Antes | Después | Por qué |
|---|---|---|---|
| Título de la portada | «IA práctica para trabajo real» | «Guías de IA práctica en español» | Es lo que dice el H1 y lo que es la web hoy. El anterior era del posicionamiento de «workflows» |
| Descripción de la portada (96 caracteres) | «Convierte una tarea repetitiva en un workflow de IA que puedas revisar y reutilizar cada semana.» | «Guías en español para usar la IA sin complicarte: qué es cada herramienta, si es gratis, cuánto cuesta y cómo se usa, con fuentes oficiales y fecha de revisión.» (160) | Dentro de 110-165 y describe lo que hay |
| Bloque del boletín en la portada | «Una guía útil cada sábado» / «… Una por semana, en español.» | «Recibe las guías nuevas» / «Solo cuando haya algo útil: …» | Igual que el resto de la web desde el pull request #70 (25-11) |
| Frase de la web en los datos estructurados (`Organization` y `WebSite`) | «Cada semana filtramos herramientas…» | «Guías de IA práctica en español: qué es cada herramienta, cuánto cuesta y cómo se usa. Con fuentes oficiales y sin relleno.» | Misma razón; es el subtítulo de la portada |
| Frase de reserva de los títulos | «IA útil, probada y explicada en español.» | «Guías de IA práctica en español» | Regla 3: no decir «probada» sin prueba documentada. Hoy ninguna página la usa |

Comprobado: `npm run type-check` y `npm run build` sin errores (128 páginas); la portada sale con el título y la
descripción nuevos y ya no aparecen los textos antiguos en la web construida.

**No se ha tocado** ningún artículo (los más visitados cambiaron en las últimas 3 semanas, y el resto necesita comprobar
datos con fuentes: eso es trabajo de los agentes de cada semana), ni la plantilla de los artículos, ni el aviso de
cookies, ni los workflows.

## Lo que no se pudo comprobar

- **Visitas reales** (Plausible): sin datos en el repositorio.
- **Datos posteriores al 27-11:** el informe de Google de esta semana llega el lunes 07-12.
- **Canibalización fina:** el informe guarda unas 300 búsquedas por periodo; Google esconde además las búsquedas raras.
- **Resultados de Google en España y México:** el buscador usado da resultados desde EE. UU.; las posiciones de Search
  Console sí son las reales de cada país.
- **Velocidad en la web publicada:** medida sobre la copia local construida, sin Cloudflare.
- La página de precios de n8n de thedigitalprojectmanager (403).
- Nada de este informe se ha probado en un programa: todo sale de los datos de Google, de la web construida y de las
  páginas citadas.

## Fuentes

- Search Console de decodifica.net: `data/gsc_weekly/latest_28d.json`, `latest_90d.json`, `latest_indexacion.json` y
  `2026-10-26` a `2026-11-30_gsc_weekly.json` (informe del 30-11-2026).
- Ahrefs, Domain Rating gratis (consultado el 05-12-2026): decodifica.net, xataka.com, datacamp.com, geeknetic.es,
  muycomputer.com, eesel.ai, hostinger.com.
- Páginas de la competencia leídas el 05-12-2026:
  [DataCamp, LM Studio](https://www.datacamp.com/es/tutorial/lm-studio) ·
  [MuyComputer, LM Studio](https://www.muycomputer.com/2024/03/12/lleva-la-inteligencia-artificial-a-tu-pc-con-lm-studio/) ·
  [Xataka, Ollama](https://www.xataka.com/basics/que-ollama-como-usarlo-para-instalar-tu-ordenador-modelos-inteligencia-artificial-como-llama-deepseek) ·
  [Geeknetic, Ollama](https://www.geeknetic.es/Guia/2957/Ollama-Como-usar-LLM-de-IA-locales-desde-Windows.html) ·
  [Xataka, n8n](https://www.xataka.com/basics/que-n8n-que-flujos-trabajo-puedes-hacer-conectando-aplicaciones-esta-plataforma-cual-su-precio) ·
  [Ayuda de Claude, «¿Qué son las habilidades?»](https://support.claude.com/es/articles/12512176-que-son-las-skills) ·
  [eesel, Claude Skills](https://www.eesel.ai/es/blog/claude-skills).
- Plausible, política de datos (sin cookies ni aviso de cookies, según la propia empresa):
  [plausible.io/data-policy](https://plausible.io/data-policy).
- Web construida (`dist/`), `scripts/seo_preflight.py`, `src/data/poda-seo.json`, `_ESTADO.md`, `docs/plan-seo.md` y los
  informes de `docs/informes/`, `docs/repaso-jueves/` y `docs/repaso-mensual/`.
