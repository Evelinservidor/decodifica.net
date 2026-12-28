# Plan de ampliación · del 23-12-2026 al 03-01-2027

Escrito el 22-12-2026 por encargo de Jordi. Un agente lee este plan cada mañana y hace **una pieza al día**.

- **Datos de Google:** informe del 21-12 (`data/gsc_weekly/`). 28 días: del 21-11 al 18-12. Semana: del 12 al 18-12.
- **Visitas (Cloudflare, 15 al 21-12):** las que pasó Jordi en el encargo. Aquí no se han podido volver a mirar.
- **Cómo se leen las cifras:** «405 / 1 / 9,0» son apariciones, clics y posición media.

## En una página

1. **La web depende de una moda.** «Quitar Muse de WhatsApp» hizo 60 de los 117 clics de la semana. El total diario ya baja: 3.347
   apariciones el 15-12 y 2.012 el 18-12. Estos 12 días son para que crezca lo demás.
2. **No faltan páginas: falta que entren en las que ya salen.** Diez guías salen entre 200 y 1.100 veces por semana, entre las
   posiciones 6 y 10, y casi nadie las abre: juntas, 4.621 apariciones y 28 clics. Tres de las nuestras, en posiciones parecidas, consiguen
   en 28 días un clic de cada 35 a 55 apariciones: ahí está la meta (2 %).
3. **Por eso, de las 15 piezas solo 1 es un artículo nuevo.** Entre el 21 y el 22-12 ya salieron 7 y volvió NotebookLM.
4. **LM Studio no es la gran oportunidad que parece.** Más de la mitad de sus 6.523 apariciones son de gente que escribe «lm
   studio» para ir a la web oficial. Lo que se puede ganar está en las demás.
5. **Un hallazgo de hoy:** la app de Gemini está en CarPlay desde el 11-11-2026 y nuestras dos guías del coche no lo cuentan.

---

## 1. Para el agente de cada mañana

1. `git checkout main && git pull`. Lee este plan, `docs/AGENTE-SEMANAL.md`, `docs/plan-seo.md` y la última entrada de `_ESTADO.md`.
2. **Mira los pull requests abiertos y el `git log` de los ficheros de tu pieza.** Si otro los ha tocado en las últimas 24 horas o los
   tiene en un pull request abierto, haz la siguiente pieza sin choque y dilo.
3. Haz **solo la pieza del día**. Si no da tiempo a hacerla bien, entrega menos, no peor.
4. Abre hoy cada fuente oficial. Lo que no se confirme, fuera o dicho. Nunca «lo hemos probado». Los datos de este plan son del 22-12 y dicen
   qué hay que averiguar: **no son para copiar**.
5. No cambies direcciones, no borres ni juntes páginas y no toques `robots.txt`, canónicas ni noindex.
6. **Títulos:** solo los que la ficha permite. Si tocas un apartado, conserva su `id` (Google enlaza directo a algunos).
7. `modifiedDate`, solo si has vuelto a comprobar todos los datos de la página.
8. Antes de entregar: `python3 scripts/seo_preflight.py <fichero>`, `npm run type-check`, `npm run build`, la página mirada a 390 px y en
   ordenador, y el juez de fuentes si hay datos nuevos.
9. Rama `agente/<fecha>-<pieza>` y pull request hacia `main`, **sin fusionar** mientras «Publicar sola» sea NO.
10. **El 28-12 llega el informe nuevo de Google.** Antes de empezar, mira si cambia el orden de lo que queda (apartado 6).

---

## 2. El calendario

| Día | Pieza | Página | Tipo |
|---|---|---|---|
| Mié 23-12 | **1** | Muse de Meta: qué es | Ampliar |
| Jue 24-12 | **2** | IA para Excel | Ampliar |
| **Vie 25-12** | **12** | CarPlay en dos guías y tildes | Arreglo pequeño |
| Sáb 26-12 | **8** | «Sigue con esto»: que recomiende lo que toca | Enlaces |
| Dom 27-12 | **3** | Arena AI | Ampliar |
| Lun 28-12 | **6** | Claude Skills | Ampliar |
| Mar 29-12 | **9** | Gemini y ChatGPT en CarPlay (**Jordi dijo que sí el 23-12-2026**) | Artículo nuevo |
| Mié 30-12 | **7** | LM Studio | Ampliar |
| Jue 31-12 | **11** | ChatGPT vs Claude | Mejorar |
| **Vie 01-01** | **13** | Lo que caduca con el año | Arreglo pequeño |
| Sáb 02-01 | **5** | Prompts para Claude | Ampliar |
| Dom 03-01 | **4** | Guía de Claude | Mejorar |
| Reserva | **10, 14, 15** | Claude Code con Ollama · Organizar tareas · NotebookLM vs Perplexity | — |

**La reserva se usa** si Jordi dice que no a la 9, si una pieza choca con otro agente o si sobra un día. En ese orden: 10, 14 (si no la
ha hecho el lunes) y 15.

**Por qué no va el orden de la tabla siguiente tal cual:** Muse va primero porque depende de una moda, y las apariciones diarias de la web
ya bajan desde el 15-12; la guía de Claude va al final porque el
agente de novedades la tiene hoy (Opus 5.6 y Sonnet 5.6), y las demás esperan a que su título se pueda tocar o a que caduquen sus datos.

## 3. Las 15 piezas, de más a menos rentables

**Cómo se ha calculado el «margen»:** apariciones de la última semana × 4 × 2 %, menos los clics que ya hace. No es una promesa: es
el techo razonable si la página llega a donde ya están Gemini en Android Auto (1.202 / 24, 2,0 %), IA local (1.370 / 25, 1,8 %) y la
calculadora (241 / 7, 2,9 %), siempre en 28 días. En la última semana las dos primeras hicieron 1,6 % y 1,9 %. En LM Studio se han quitado
las búsquedas de solo el nombre.

| Orden | Pieza | Hoy (28 días) | Última semana | Margen al mes | Trabajo |
|---|---|---|---|---|---|
| 1 | Muse de Meta: qué es | 822 / 3 / 8,4 | 619 / 2 / 8,4 | +42, pero es una moda | Corto |
| 2 | IA para Excel | 541 / 2 / 9,1 | 405 / 1 / 9,0 | +28 | Medio |
| 3 | Arena AI | 740 / 2 / 6,4 | 372 / 1 / 6,4 | +26 | Corto |
| 4 | Guía de Claude | 822 / 4 / 10,7 | 344 / 1 / 9,6 | +24 | Medio |
| 5 | Prompts para Claude | 1.687 / 9 / 7,7 | 469 / 5 / 8,4 | +18 | Medio |
| 6 | Claude Skills | 1.756 / 15 / 12,6 | 370 / 3 / 7,9 | +18 | Medio |
| 7 | LM Studio | 6.523 / 32 / 7,4 | 1.091 / 9 / 7,0 | +14 | Medio |
| 8 | «Sigue con esto» | 48 artículos | — | No se mide en clics | Corto |
| 9 | Gemini y ChatGPT en CarPlay | No existe | — | Sin cifra | Largo |
| 10 | Claude Code gratis con Ollama | 660 / 4 / 8,4 | 230 / 2 / 9,4 | +10 | Corto |
| 11 | ChatGPT vs Claude | Fuera de Google | 0 | Sin cifra | Medio |
| 12 | CarPlay y tildes | — | — | Confianza | Corto |
| 13 | Lo que caduca con el año | — | — | Confianza | Corto |
| 14 | Organizar tareas | 261 / 3 / 7,8 | 118 / 1 / 7,8 | +5 | Medio |
| 15 | NotebookLM vs Perplexity | 34 / 0 / 5,4 | 6 / 0 / 4,0 | Sin cifra | Corto |

**Fuera de la tabla a propósito:** `quitar-muse-whatsapp` (la lleva el jueves 24-12) y Ollama (margen +27, pero con título del 17-12 y
datos del 20-12: hay que dejar que Google lo lea).

**Cuándo se mide todo:** primera mirada el **18-01**; decisión el **01-02**, con 28 días completos (del 02-01 al 29-01). Las
piezas 4 y 5, que se hacen al final, el **08-02** (del 09-01 al 05-02). Siempre desde que Google haya vuelto a leer la página
(`lastCrawlTime` en `latest_indexacion.json`).

---

### Pieza 1 · Mié 23-12 · Muse de Meta: qué es

- **Página:** `/blog/muse-meta-que-es/`. **Fichero:** `src/pages/blog/muse-meta-que-es.astro`.
- **El dato:** 619 apariciones y 2 clics en una semana, posición 8,4; 20 visitas en Cloudflare. El autocompletado de hoy (España y México)
  da «muse whatsapp para que sirve», «es seguro», «es peligroso», «como activar» y «es gratis». La guía no nombra el icono de
  WhatsApp ni explica cómo se activa desde ahí.
- **Qué se hace:**
  1. Una respuesta de dos frases arriba del todo: qué es Muse, qué hace en WhatsApp y si hay que hacer algo.
  2. Apartado «Muse en WhatsApp: para qué sirve y cómo se activa», con los pasos de la ayuda. Abrirla con el enlace del
     apartado 10: sin su final (`cms_platform=android`) enseña la versión de ordenador, sin los pasos del móvil. **Decir en qué países:** la ayuda
     avisa de que está en pruebas y «solo está disponible en ciertos países»; nuestra guía confirma España, la UE y México.
  3. Pregunta «¿Muse es seguro?»: qué puede ver y qué no, según esa ayuda. Sin decir que es peligroso ni que no lo es.
  4. Un enlace claro a «Cómo quitar Muse de WhatsApp» para quien quiera quitarlo.
  5. **Conector «Intereses» (Meta, 18-12):** ya está en «Publicidad» desde el 22-12 (https://muse.ai/blog/muse-interests-connector).
     Conservarlo y tenerlo en cuenta en «¿Muse es seguro?». Meta no nombra países: no decir que ya funciona en España ni en México.
- **Cuidado:** esta página se queda con «qué es, para qué sirve, precio». **«Quitar», «muñequito» y «desconectar» son de la otra guía.**
- **Título:** no (es del 10-12; libre desde el 31-12).
- **Funciona si:** pasa del 1 % de clics. Si las apariciones caen a menos de 100 por semana, la moda ha pasado: no se le dedica más tiempo.

### Pieza 2 · Jue 24-12 · IA para Excel

- **Página:** `/blog/ia-mejora-excel/`. **Fichero:** `src/pages/blog/ia-mejora-excel.astro`.
- **El dato:** de casi ninguna aparición a 136 y luego a 405 por semana, con 1 clic en cada una de las dos últimas. Los precios de Copilot,
  Gemini y Equals son del
  20-10: dos meses. El autocompletado da «ia para crear excel gratis», «para analizar excel gratis», «claude para excel es gratis»,
  «instalar» y «descargar». El texto no tiene ningún apartado para crear un Excel desde cero.
- **Qué se hace:**
  1. Volver a comprobar todos los precios y planes.
  2. Una tabla al principio: «quiero crear un Excel / analizar uno / arreglar una fórmula» → qué usar gratis y su límite.
  3. Apartado «Claude para Excel»: ahora es solo una pregunta frecuente. Instalación paso a paso. Hoy su documentación lo limita a Pro, Max,
     Team y Enterprise
     (claude.com/docs/office-agents/excel). Al lado, qué hace gratis Claude Sheets, que nuestra guía de Claude ya cuenta.
  4. Subir la respuesta a «sin registro», que ya está bien dada pero en las preguntas del final.
- **Título:** no (es del 17-12; libre desde el 07-01).
- **Aviso:** está fuera de los grupos de `plan-seo.md`; se cuida porque ya crece. No se abre nada nuevo de oficina.
- **Funciona si:** supera 15 clics en 28 días.

### Pieza 3 · Dom 27-12 · Arena AI

- **Página:** `/blog/2026-07-26-arena-ai-modelos-gratis/`. **Fichero:** el mismo nombre en `src/pages/blog/`.
- **El dato:** «arena ai es gratis» sale 299 veces en 28 días en posición 6,7 y da 1 clic. La guía es del 29-10: explica bien cómo comparar dos IA y
  qué es gratis, pero no dice nada de lo nuevo. La portada de arena.ai (abierta hoy) se presenta como «the all-in-one AI platform»: agentes,
  crear webs, imágenes y vídeo, y
  conectar aplicaciones. Dice que es gratis para empezar, sin suscripción.
- **Qué se hace:** poner al día qué es hoy; tabla «qué se puede hacer gratis y con qué límite»; apartado corto para vídeo e imágenes;
  preguntas «¿está en español?» y «¿hay app?». Repasar las condiciones y qué pasa con lo que se escribe.
- **Título:** no (es del 14-12; libre desde el 04-01).
- **Funciona si:** pasa del 1,5 % de clics.

### Pieza 4 · Dom 03-01 · Guía de Claude: más corta de leer

- **Página:** `/blog/claude-ia-que-es-gratis/`. **Fichero:** `src/pages/blog/claude-ia-que-es-gratis.astro`.
- **El dato:** es la página más larga de la web: unas 9.400 palabras y unas 64 pantallas de móvil. Lo que se busca es «claude gratis en
  español» (59 apariciones, 0 clics, posición 11,4). Cinco apartados sobre cosas concretas (Sheets y Whiteboards, Design, Duet,
  Finanzas y Apple Watch) suman unas 4.000 palabras, y Claude Design tiene guía propia desde hoy.
- **Qué se hace:**
  1. Subir lo que se busca: si es gratis, cómo ponerlo en español, cómo entrar y descargarlo, si hace falta registrarse, y límites.
  2. Resumir Claude Design en un párrafo con enlace a `/blog/claude-design-que-es/`. **Conservar los `id`.**
  3. Dejar los otros cuatro en lo esencial: qué es, si está en tu país, si es gratis. **Antes de quitar algo, comprobar que no se
     pierde un dato que solo esté aquí.**
- **Ojo:** el vigía avisó de unos límites ampliados hasta el 03-01 en planes de pago. Si novedades los puso, se quitan el lunes 04-01.
- **Título:** no (es del 14-12; libre desde el 04-01). **Funciona si:** supera 12 clics y la posición no baja de 11.

### Pieza 5 · Sáb 02-01 · Prompts para Claude

- **Página:** `/blog/prompts-para-claude/`. **Fichero:** `src/pages/blog/prompts-para-claude.astro`.
- **El dato:** sube: 0, 2 y 5 clics en las tres últimas semanas. El autocompletado pide temas que no están: aprender inglés, página
  web, marketing y Claude Design.
- **Qué se hace:** pasar de 6 a 10 prompts con esos cuatro, cada uno para copiar, con cuándo usarlo y qué revisar. Los consejos salen de la
  guía oficial de Anthropic. Un índice por tarea arriba. Nada de listas de cien.
- **Título:** solo cambiar el «6» por «10». Se puede desde el 31-12.
- **Funciona si:** llega a 25 clics en 28 días.

### Pieza 6 · Lun 28-12 · Claude Skills

- **Página:** `/blog/claude-skills-1000-gratis/`. **Fichero:** `src/pages/blog/claude-skills-1000-gratis.astro`.
- **El dato:** 1.756 apariciones y 15 clics; sus datos caducan el 06-01. El autocompletado pide «github», «library», «design»,
  «marketing» y «repositorio». La carpeta oficial tiene hoy 19 Skills y la guía nombra 10.
- **Qué se hace:** tabla con las 19: qué hace cada una en una línea (sacado de su `SKILL.md`), para quién y su enlace. Agrupadas por
  documentos, diseño, escritura y programación. Comprobar de nuevo todos los datos.
- **Título:** no, aunque ya se pueda: hoy se mide el del 07-12. **Funciona si:** supera 25 clics.

### Pieza 7 · Mié 30-12 · LM Studio

- **Página:** `/blog/lm-studio-que-es-como-usar/`. **Fichero:** `src/pages/blog/lm-studio-que-es-como-usar.astro`.
- **El dato:** 6.523 apariciones y 32 clics, pero **«lm studio» y sus variantes suman más de 3.600 de las 3.755 apariciones cuya búsqueda
  enseña Google**, y quien busca eso quiere la web oficial. El título del 03-12 no ha ido mal: 0,3 % la semana anterior y 0,8 % la
  última. El autocompletado da «lm studio bionic vs lm studio», «android» y «linux». La guía ya explica Bionic y
  los requisitos de Linux, pero no habla del móvil y cita la versión 0.4.28;
  nuestra comparativa del 21-12 ya cita la 0.4.32.
- **Qué se hace:**
  1. Subir y resumir lo que ya dice de Bionic: «Qué descargo: LM Studio o Bionic», en una tabla de dos columnas. Su documentación dice que
     Bionic es una app nueva y aparte,
     y que se pueden usar las dos.
  2. Apartado «¿Hay LM Studio para el móvil?». En la App Store figura «Locally AI de LM Studio», de Element Labs; aparte hay otras
     con nombres casi iguales, como «LM Studio: AI Chat», de otros vendedores. Decir también qué pasa en Android: Locally AI es para iPhone, iPad
     y Mac. Enlazar a `/blog/ia-movil-sin-internet/`, que ya lo cuenta.
  3. Linux en dos líneas, versión y requisitos al día. Caducan el 06-01.
- **Título:** no, si el informe del 28-12 sigue por encima del 0,5 %. **Funciona si:** supera 45 clics. No esperes 200.
- **Ojo:** el agente del miércoles hace ese día la calculadora: otro fichero.

### Pieza 8 · Sáb 26-12 · «Sigue con esto»: que recomiende lo que toca

- **Ficheros:** `src/components/Articulo.astro` y uno nuevo, `src/data/relacionados.ts`.
- **El dato:** al final de cada artículo salen las tres guías **más nuevas** de su tema, no las más parecidas. En los 48 artículos con ese
  bloque, Claude Design sale 17 veces y LM Studio, ninguna. Quien termina «Gemini en Android Auto» ve Claude Design, Claude o Gemini y
  Claude Cowork. Quien termina «IA para Excel» ve TikTok, Gemini y Muse. «Qué es Muse» recomienda n8n y no la guía para quitarlo.
- **Qué se hace:** una lista a mano de tres guías por artículo; si falta alguna, se rellena como hoy. El build falla si se nombra una
  página que no existe o que redirige. Empezar por las 20 páginas con más apariciones. Cada pareja, con sentido para quien lee.
- **Título:** ninguno. **Funciona si:** en Cloudflare suben las páginas vistas por visita (apuntar la cifra ese mismo día) y las guías
  buenas dejan de tener cero enlaces desde ese bloque.

### Pieza 9 · Mar 29-12 · Gemini y ChatGPT en CarPlay (artículo nuevo)

- **Solo con el sí de Jordi** (apartado 8). Si no contesta, ese día se hace la 10.
- **Página:** `/blog/gemini-chatgpt-carplay/`. **Ficheros:** el artículo, `src/data/portadas.json`, la portada y las imágenes, y un enlace
  desde las dos guías del coche. Tema: `chatbots`.
- **El dato:** «Gemini en Android Auto» es de lo que mejor funciona (1.202 / 24: cuatro veces más clics
  que LM Studio por cada aparición) y pasa de largo su umbral de 100. En los cortos, la música en el coche hizo 6.992 vistas. «Gemini
  carplay» y «chatgpt carplay»
  llenan las 10 sugerencias de Google en España y México, aunque casi todas en inglés. **No hay cifra de búsquedas.**
- **Lo confirmado hoy:** Google anunció el 11-11-2026 la app de Gemini en CarPlay, para todos los que usan Gemini en iPhone y en los
  idiomas de Gemini Live, poco a poco. Hay que haber usado Gemini Live en el móvil al menos una vez, y
  el resumen diario (Daily Brief) no está en el Espacio Económico Europeo, España incluida, ni para menores de 18 (blog.google). OpenAI dice
  que ChatGPT está en CarPlay en todo el mundo y con todos los planes,
  con iOS 26.4 o posterior, y que no ve mapas ni ubicación ni controla el coche (help.openai.com, 20001153).
- **Qué se cuenta:** qué necesitas, cómo se activa cada una, qué hace y qué no, y qué gasta. Tabla Gemini / ChatGPT / Siri, solo con lo que
  diga cada ayuda. Comprobar también si hay más asistentes. Aviso de seguridad con las palabras de cada empresa.
- **Título propuesto:** «Gemini y ChatGPT en CarPlay: cómo usarlos en el coche» (53).
- **Funciona si:** entra en Google en 14 días y llega a 100 apariciones en 28. Menos de 30: se queda como está y no se escribe más de CarPlay.

### Pieza 10 · Reserva · Claude Code gratis con Ollama

- **Página:** `/blog/claude-code-sin-saber-programar/`. **Fichero:** el mismo nombre en `src/pages/blog/`.
- **El dato:** 660 / 4 / 8,4. El autocompletado da «claude code gratis», «con ollama», «ilimitado» y «en español». La guía ya lo cuenta
  bien, pero escondido: un párrafo hacia el final y una pregunta frecuente. No tiene un apartado con su nombre.
- **Qué se hace:** juntar lo que ya hay en un apartado propio, más arriba, sin repetirlo: con los modelos de Claude, hay que pagar; con
  modelos abiertos y Ollama se puede usar en
  tu ordenador (`ollama launch claude`), y qué pide eso. La documentación de Ollama habla de 64.000 tokens de contexto o más.
  Añadir los dos enlaces que faltan: la calculadora y `/blog/ordenador-para-ia-local/`.
- **Título:** no (es del 10-12; libre desde el 31-12). **Funciona si:** supera 10 clics.

### Pieza 11 · Jue 31-12 · ChatGPT vs Claude

- **Página:** `/herramientas/chatgpt-vs-claude/`. **Fichero:** `src/pages/herramientas/chatgpt-vs-claude.astro`.
- **El dato:** Google la leyó por última vez el 06-09 y no la enseña («rastreada: actualmente sin indexar»). Datos del 07-07, sin fecha de
  consulta y con faltas («Es mejor ChatGPT o Claude?»). La enlazan 16 páginas nuestras. El planificador de Google (07-10) pone «chatgpt vs
  claude» en el mismo escalón que «claude vs gemini» en España: unas 500 al mes.
- **Qué se hace:** rehacerla en la misma dirección, con la estructura de `/blog/claude-o-gemini/`: por tareas, qué da gratis cada uno,
  precios, países, privacidad y preguntas. Enlazar a «¿Me compensa pagar?» si ya está publicada, y no repetir sus cuentas.
- **Título:** sí, se puede (es del 26-10): «ChatGPT vs Claude: cuál elegir según para qué» (45).
- **Funciona si:** Google la vuelve a enseñar antes del 01-02. Pedirle a Jordi la indexación a mano.

### Pieza 12 · Vie 25-12 · CarPlay en dos guías y tildes

- **CarPlay.** `src/pages/blog/gemini-android-auto.astro` y `src/pages/blog/2026-07-31-google-maps-gemini-paradas-ruta.astro`: una frase y su
  fuente. Distinguir dos cosas: **dentro de Google Maps**, la ayuda para iPhone sigue diciendo hoy que Gemini no está en CarPlay (lo que
  decimos es correcto); **la app de Gemini**, aparte, sí está desde el 11-11. Títulos y descripciones, sin tocar.
  El jueves 24-12 otro agente cambia la de Android Auto: si su pull request sigue abierto, no la toques y deja la frase escrita en el tuyo.
- **Tildes.** `src/pages/blog/como-elegir-herramienta-ia.astro` («pequena», «senales»), `src/pages/herramientas/chatgpt-vs-claude.astro` y
  `alternativas-elevenlabs.astro` («Cual es», «aun no»), `src/pages/recursos/mapa-herramientas-ia.astro` y **`src/data/tools.ts`**
  («diseno», «graficas», «aun no»), de donde salen las fichas. Solo el texto que se ve: ni direcciones, ni `id`, ni las etiquetas de `tags`.
- `modifiedDate`, igual. **Funciona si:** no queda ninguna de esas palabras en la web construida.

### Pieza 13 · Vie 01-01 · Lo que caduca con el año

- `src/pages/blog/claude-o-gemini.astro`: el plan de Google para universitarios se podía pedir hasta el 31-12-2026. Abrir su página y
  quitar el punto, o poner la fecha nueva si lo han alargado.
- `src/data/portadas.json`: la portada de `claude-instalar-artefacto-como-app` es de «novedad» y la función salió el 24-11: pasa a
  «herramienta» y se vuelve a generar. Las de Qwen 4 y Muse, cuando cumplan 30 días (02-01 y 06-01).
- `python3 scripts/datos_caducan.py --top 25`: que ninguna se pase. Sin `--top 25` solo mira diez páginas.
- **Funciona si:** nada en la web promete algo que ya acabó.

### Pieza 14 · Reserva · Organizar tareas con IA · ✔ HECHA (28-12-2026, agente del lunes)

- **Página:** `/blog/ia-organiza-pendientes/`. **Fichero:** `src/pages/blog/ia-organiza-pendientes.astro`.
- **El dato:** de 13 a 118 apariciones por semana en un mes. El autocompletado pide «gratis» y «app». La respuesta gratis está
  repartida en 5.300 palabras.
- **Qué se hace:** tabla «qué hace gratis cada una» al principio, datos de las cinco comprobados, quitar «Conclusión» y las repeticiones, y
  las preguntas con `FaqSection`.
- **Título:** se puede (es del 18-10), solo si la tabla lo cumple: «IA para organizar tareas gratis: 5 opciones comparadas» (54).
- **Funciona si:** supera 8 clics.

### Pieza 15 · Reserva · NotebookLM vs Perplexity

- **Página:** `/herramientas/notebooklm-vs-perplexity/`. **Fichero:** `src/pages/herramientas/notebooklm-vs-perplexity.astro`.
- **El dato:** Google la leyó el 17-12 y no la enseña. Su apartado «Cómo usar NotebookLM» se añadió cuando la guía redirigía aquí; la guía
  volvió el 21-12 y ahora las dos explican lo mismo.
- **Qué se hace:** dejar ese apartado en dos frases con enlace a `/blog/notebooklm-guia-2026/`, y usar el sitio para comparar por casos.
  Conservar el `id`. **No juntar ni redirigir.**
- **Funciona si:** vuelve a Google antes del 01-02.

---

## 4. Lo que enseña la revisión

### Cerca de la primera página, con pocos clics
Son las piezas 1 a 7 y 10. Aparte: `quitar-muse-whatsapp` (7.780 / 60 / 8,5), DeepSeek (444 / 5 / 9,6), Ollama (1.858 / 5 / 9,8) y
Ollama vs LM Studio (178 / 2 / 9,3; título del 21-12). Las llevan otros agentes o necesitan tiempo.

**n8n no es lo mismo:** 1.211 / 5, pero cae de la posición 14 a la 20. Un título no arregla eso.

### Páginas que compiten
- **Cómo quitar la IA y Quitar Muse:** salen las dos por «como quitar la ia de whatsapp» (128 y 95 apariciones, 0 clics). Lo arregla el
  directorio, que manda WhatsApp a la guía de Muse.
- **NotebookLM vs Perplexity y la guía de NotebookLM:** pieza 15.
- **Guía de Claude y Claude Design:** pieza 4.
- **`/blog/alternativas-gratis-chatgpt-2026/`** aún sale (62 apariciones y 1 clic) aunque redirige a Planes gratis. Es normal en un cambio
  del 07-12: no tocar.

### Páginas mal enlazadas
No hay enlaces rotos ni enlaces a redirecciones. Todas las páginas tienen al menos un enlace, pero hay fichas de herramientas con uno o
dos. El problema de verdad es el bloque «Sigue con esto» (pieza 8).

### Fuera de Google, o sin que las relea
- **Tres no salen:** ChatGPT vs Claude, NotebookLM vs Perplexity y la ficha de Qwen Code. Las tres son «rastreada: sin indexar»: Google las
  leyó y no las enseña. No hay ningún bloqueo técnico (dirección, permiso y sitemap, bien). Google no dice el motivo. En las dos primeras se
  ve qué mejorar.
- **Dos guías llevan unos diez días medidos sin salir ni una vez:** Qwen 4 y AnythingLLM. Pronto para tocarlas: mirar el 18-01.
- **La calculadora de IA local ha cambiado mucho el 02-12 y el 16-12, y Google no la lee desde el 27-11.** Está midiendo la versión
  vieja. Lo mismo, desde el 30-11, con «Cómo quitar la IA».

### Datos que caducan
| Página | Fecha | Quién |
|---|---|---|
| Gemini en Android Auto | 30-12 | Jueves 24-12 (lo pide el vigía) |
| Claude o Gemini (plan universitario) | 31-12 | Pieza 13 |
| Límites ampliados de Claude, si se han puesto | 03-01 | Lunes 04-01 |
| LM Studio y Claude Skills | 06-01 | Piezas 7 y 6 |
| Planes gratis de IA | 06-01 | Su chat de hoy |
| TikTok (términos nuevos) | 14-01 | Novedades |
| IA para Excel | Pasada: precios del 20-10 | Pieza 2 |
| Arena | Pasada: 29-10 (54 días) | Pieza 3 |
| Organizar tareas | Pasada: 20-11 (32 días) | Lunes 28-12, como mejora (pieza 14) |

### Velocidad y datos estructurados: no hace falta tocar
- Nueve páginas de la web publicada, medidas hoy a 390 px con una conexión lenta simulada (1,6 Mbps, 150 ms) y el procesador cuatro
  veces más lento: lo principal se ve entre 0,8 y 1,2 segundos, pesan entre 117 y 319 KB, nada se mueve al cargar y nada se sale por los lados.
- 80 páginas en el sitemap: un título principal cada una, sin títulos ni descripciones repetidos, y datos estructurados legibles.
- **Las preguntas frecuentes ya no dan ningún extra en Google.** Retiró ese formato en mayo de 2026. Siguen sirviendo a quien lee, pero no
  hay que añadirlas esperando más clics.

---

## 5. Los otros agentes: para no pisarse

| Día | Agente | Qué lleva | Qué pide este plan |
|---|---|---|---|
| Mié 23-12 | Miércoles | Guía del corto que mejor fue | Que mejore una guía que ya existe, no que escriba otra |
| Jue 24-12 | Jueves | Quitar Muse, DeepSeek y Android Auto | Nada: esas tres son suyas |
| Vie 25-12 | Novedades | Lo que salga | Que mejore una guía; artículo nuevo, no: el cupo está gastado |
| Lun 28-12 | Lunes | Iba Claude Design, **que ya está hecho** | Un artículo nuevo de su cola y, como mejora, la **pieza 14** (sus datos pasan de 30 días) |
| Mar 29-12 | Novedades | Lo que salga | Como mucho un artículo nuevo |
| Mié 30-12 | Miércoles | Calculadora | Nada |
| Jue 31-12 | Jueves | Lo que diga el informe del 28-12 | Que no coja ChatGPT vs Claude |
| Vie 01-01 | Novedades | Lo que salga | Artículo nuevo, solo si el martes no salió ninguno |

**Cuenta de artículos nuevos.** Del 21 al 27-12: 7 y NotebookLM; **cero más**. Del 28-12 al 03-01: 1 del lunes, 1 de novedades y la pieza 9.
Total, 3. Si ya hay 3 cuando toque la 9, se hace la 10 y CarPlay pasa a la semana siguiente. El tope de 3 es el del encargo de
Jordi para estos días; no cambia la norma del agente del lunes («Piezas por semana: 2»), que sigue pendiente de su decisión.

### Qué viene después de los otros chats de hoy
- **Calculadora:** pedir que Google la relea y medir. Después, solo las ideas que ya tienen fuente: cifras para Mac y LM Studio en más
  equipos. No crear otra.
- **Directorio «quitar la IA»:** el 28-12, mirar si Google ha vuelto a enseñarlo. «Google sin IA» sigue el 11-01 y la decisión, el 08-02.
- **Planes gratis y «¿Me compensa pagar?»:** enlazarlas desde Excel, Claude Code y la guía de Claude, donde la gente pregunta por precios.
- **Lunes 04-01:** el plan del directorio ponía ese día la tabla, y dejaba «¿Me compensa pagar?» para febrero. Según el encargo, las dos se
  hacen en los chats de hoy. **Si al llegar el lunes las dos están publicadas**, queda la última de la cola aprobada: **plantillas por
  tarea dentro del generador de prompts** (correo, estudiar, Excel, viajes). Si alguna no lo está, el lunes la termina.

## 6. Cambiar el orden con el informe del 28-12

- Una página de este plan pasa del 2 % ella sola → se salta y entra la reserva.
- Muse sigue por encima de 5.000 apariciones semanales → el jueves 31-12 repite con ella.
- LM Studio baja del 0,5 % → en la pieza 7 se puede cambiar el título («qué es» delante, como propuso el jueves).
- El informe no llega → se sigue este orden.

**Desde cuándo se puede tocar cada título** (3 semanas):

| Desde | Páginas |
|---|---|
| Ya | Android Auto, n8n, DeepSeek, Organizar tareas, Presentaciones, ChatGPT vs Claude, Odysseus |
| 24-12 | LM Studio |
| 28-12 | Claude Skills, IA local, Claude Cowork |
| 31-12 | Prompts para Claude, Claude Code, Claude para emails, Qué es Muse |
| 04-01 | Quitar Muse, guía de Claude, Arena |
| 07-01 | Ollama, IA para Excel, Google Maps |
| 10 al 12-01 | ChatGPT Work, Ollama vs LM Studio, Alternativas a Fable 5 y las guías del 21 y el 22-12 |

---

## 7. Lo que no haría, y por qué

- **Una página por móvil, aplicación o modelo.** Google llama «abuso de contenido a gran escala» a generar muchas páginas que no aportan.
- **Perseguir «lm studio», «ollama» o «claude design» a secas.** Quien las busca quiere la web oficial.
- **Cambiar otra vez el título de LM Studio.** Está mejorando.
- **Rehacer n8n o Presentaciones ahora.** Posiciones 15 a 20, fuera de los grupos del plan y mucha competencia.
- **Reescribir «Cómo quitar la IA» para recuperarla.** No se sabe por qué cayó. Primero, que Google la relea.
- **Forzar Claude Cowork.** Se busca mucho (12.100 al mes en España), pero salimos en la posición 37. Dejarla madurar.
- **Añadir preguntas frecuentes por sistema, o tocar la velocidad.** No darían más visitas.
- **Más de 3 artículos nuevos por semana.** Las ocho de esta semana son de ayer y de hoy, y Google tarda en leerlas.
- **Juntar o borrar páginas flojas.** Al redirigir NotebookLM, Bing pasó de 21-42 clics por semana a 7 (`_ESTADO.md`).
- **Contar el truco de poner una edad falsa en WhatsApp como solución.** Solo como aviso.

## 8. Lo que decide Jordi

1. **¿Escribimos la guía de Gemini y ChatGPT en CarPlay el 29-12?** Abre el grupo «IA al volante». *Recomendación: sí, solo esa, y medir.* **Contestado el 23-12-2026: sí.**
2. **¿Puedes pedir a mano que Google relea tres páginas?** Search Console › «Solicitar indexación»: `/blog/como-quitar-la-ia/` y
   `/herramientas/ia-local-mi-ordenador/` (cuando se publiquen los cambios de hoy) y `/blog/claude-instalar-artefacto-como-app/`.
   *Recomendación: sí. Son cinco minutos y Google aún mide las versiones viejas.*
3. **¿El agente del miércoles 23 se queda sin artículo nuevo?** Esta semana ya van siete. *Recomendación: sí; que mejore una guía.*
4. **¿Quieres un tema «Quitar la IA» en el blog?** Hoy WhatsApp, TikTok y Gemini salen en «Oficina», junto a Excel. *Recomendación: sí,
   en enero. La pieza 8 lo alivia sin esperar.*
5. **¿Das las gracias a Universo Abierto?** Su enlace trajo 34 visitas en una semana, más que Bing y DuckDuckGo juntos. *Recomendación: un
   correo corto tuyo, sin pedir nada a cambio.*

## 9. Lo que no se pudo confirmar

- **Las visitas de Cloudflare:** son las del encargo.
- **Búsquedas al mes de CarPlay, Arena y Excel con Claude:** sin herramienta para mirarlo hoy. El autocompletado dice qué se busca, no
  cuánto.
- **Los diez primeros de Google en España:** el buscador de esta sesión responde desde Estados Unidos.
- **Por qué cayó «Cómo quitar la IA»** y por qué Google deja fuera tres páginas: Google no lo dice.
- **La web de LM Studio** falla a ratos: a este chat no le cargó y al juez de fuentes sí (versión 0.4.32 y Bionic 1.2.7). Volver a mirarlo
  el 30-12.
- **Gemini dentro de Google Maps en CarPlay:** no hay página oficial que diga que está; la ayuda de Google dice que no. Vale la
  ayuda.
- **Velocidad en móviles reales:** lo medido es una simulación.

## 10. Fuentes, abiertas el 22-12-2026

- Repositorio: `data/gsc_weekly/` (21-12 y anteriores), `data/keyword-planner/`, `docs/demanda/2026-12-06.md`, `docs/marcador/`,
  `docs/vigia/2026-12-21.md`, `docs/informes/`, `docs/repaso-jueves/`, `docs/repaso-mensual/`, `docs/plan-directorio-ia.md` y la web construida
  (139 páginas).
- Autocompletado de Google, España y México.
- Google: [Gemini en CarPlay](https://blog.google/innovation-and-ai/products/gemini-app/gemini-on-apple-carplay/) ·
  [Gemini en Google Maps para iPhone](https://support.google.com/maps/answer/6041199?hl=es-419&co=GENIE.Platform%3DiOS) ·
  [cambios en la documentación de la Búsqueda](https://developers.google.com/search/updates?hl=en) ·
  [políticas de spam](https://developers.google.com/search/docs/essentials/spam-policies?hl=es)
- OpenAI: [ChatGPT en CarPlay](https://help.openai.com/es-es/articles/20001153-using-chatgpt-in-carplay)
- Anthropic: [Claude para Excel](https://claude.com/docs/office-agents/excel) ·
  [repositorio de Skills](https://github.com/anthropics/skills/tree/main/skills)
- WhatsApp: [Muse](https://faq.whatsapp.com/1135041965850388/?cms_platform=android&locale=es_ES)
- LM Studio: [Bionic](https://lmstudio.ai/docs-md/bionic) · [requisitos](https://lmstudio.ai/docs-md/app/system-requirements) ·
  [Locally AI en la App Store](https://apps.apple.com/mx/app/locally-ai-de-lm-studio/id6741426692)
- Ollama: [Claude Code](https://docs.ollama.com/integrations/claude-code) · Arena: [portada](https://arena.ai/)
