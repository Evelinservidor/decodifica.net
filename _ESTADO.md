# Estado del relanzamiento de Decodifica

Última actualización: 1 de enero de 2027.
Este archivo sirve para que cualquier sesión siguiente sepa qué está hecho, qué falta y qué ha decidido Jordi. Actualízalo al terminar cada bloque de trabajo.

Repositorios:
- Web: `Evelinservidor/decodifica.net` (Astro + Tailwind, GitHub Pages detrás de Cloudflare, visitas con Cloudflare Web Analytics (sin cookies, desde el 05-12-2026)).
- Estrategia y operaciones (privado, foto del 15-07-2026, solo como referencia de criterio): `Evelinservidor/decodifica-ops` (`_strategy/`, `_web/SEO-RULES.md`, `_web/scripts/seo_preflight.py`).

Reglas de la casa: nada de relleno hecho con IA, toda afirmación con fuente original comprobada, nunca decir que se ha probado algo sin haberlo probado, nada de titulares sensacionalistas ni falsas prisas. El antiguo canal de YouTube de Decodifica ya no existe: no se enlaza ni se menciona.


## 01-01-2027: novedades

- Sin página nueva. Apartado nuevo en `/blog/muse-meta-que-es/` sobre Muse y las notificaciones de Android. Nota: `docs/novedades/2027-01-01.md`.
- Pendiente para el jueves 14-01: el mismo matiz en la pregunta frecuente de `/blog/quitar-muse-whatsapp/`.

## 31-12-2026: repaso del jueves

- Títulos y descripciones nuevos en Odysseus, Crear una app con Claude y Manus vs ChatGPT. Informe: `docs/repaso-jueves/2026-12-31.md`.
  No tocar sus títulos hasta el 21-01-2027; se miden el 18-01 y el 25-01.
- Muse de WhatsApp no se ha tocado, aunque lo pedía el vigía: cambió el 23-12 y Jordi pide 3 semanas. «Muñequito» pasa, por esa
  regla, al **jueves 14-01-2027** (antes, solo si Jordi dice que sí). TikTok (22-12) también cumple las 3 semanas ese día.

## 24-12-2026: repaso del jueves

- DeepSeek (título nuevo: «sin registro»), Gemini en Android Auto (solo descripción y datos) y Gamma vs Canva (título nuevo).
  Informe: `docs/repaso-jueves/2026-12-24.md`. No tocar sus títulos hasta el 14-01-2027; se miden el 04-01 y el 11-01.
- Pendiente (fecha cambiada el 31-12, ver arriba): «muñequito», «¿por qué me sale?» y el título de `/blog/quitar-muse-whatsapp/`.
- Pendiente para el próximo repaso de datos: `/blog/quitar-gemini-movil/` (la ayuda 14554984 ya no trae los pasos para volver al
  Asistente) y la ficha de Kimi (enlaza a kimi.com, que es la web para China continental).

## 23-12-2026: diseño nuevo en toda la web (publicado)

- Publicado el 23-12-2026 con el sí de Jordi (pull request #139). Es la muestra que aprobó ese día, llevada a todas las
  páginas. Sustituye a «Revista luminosa». Cómo es y dónde se cambia: `docs/rediseno/README.md`.
- La guía ampliada de Muse (pull request #140) se publicó después, ya con este diseño.
- No cambian direcciones, títulos, descripciones, datos estructurados ni textos de los artículos. La portada sí tiene los
  textos de la muestra. Página de error propia: `src/pages/404.astro`.
- Los esquemas de los artículos y las imágenes para compartir ya llevan el diseño nuevo. Un esquema nuevo se hace igual que
  antes, con `scripts/imagenes/esquema.py`: guarda también sus datos en `src/data/esquemas/` y la página lo escribe como texto.
- En `src/data/portadas.json` ya no hay campo `fondo` (todas las imágenes llevan el mismo fondo claro).

## 07-12-2026

- 07-12-2026: boletín eliminado del todo (decisión de Jordi). `/newsletter/` lleva a la portada; `/comunidad/`,
  `/comunidad/hilo/` y `/login/` llevan a `/blog/`. La web no recoge emails: `scripts/seo_preflight.py` da error si
  alguien vuelve a poner un formulario de suscripción.

## 22-12-2026: cinco guías nuevas

- Encargo suelto, publicadas con el sí de Jordi (22-12-2026), pull requests #121 a #125: `/blog/claude-design-que-es/`,
  `/blog/tiktok-entrenar-ia-videos/`, `/blog/ordenador-para-ia-local/`, `/blog/ia-movil-sin-internet/` y
  `/blog/claude-o-gemini/`. Enlazadas desde sus guías pilar, la calculadora de IA local y ChatGPT vs Claude. No repetirlas.
- Repasar: `claude-o-gemini` el 31-12-2026 (acaba el plan gratis de Google para universitarios) y `tiktok-entrenar-ia-videos`
  el 14-01-2027 (entran en vigor los términos).
- Calculadora: lo pendiente (memoria de LM Studio y cifra de Gemma 4 para Mac) quedó arreglado el 22-12 (pull request #127).

## 21-12-2026: guía «Cómo quitar Gemini del móvil Android»

- Encargo suelto aprobado por Jordi (21-12-2026), rama `agente/gemini-quitar-movil`: `/blog/quitar-gemini-movil/`, la primera
  pieza del directorio (`docs/plan-directorio-ia.md`, en el mismo pull request). Enlazada desde el apartado de Android de
  `/blog/como-quitar-la-ia/` y desde `/blog/gemini-android-auto/`, sin tocar sus títulos.
- Para el repaso del día 20: la ayuda de Google se contradice sobre volver al Asistente (16938321 y el anuncio de la comunidad
  396052272 dicen que no; 14554984 y 14579631 aún dan los pasos, igual que Xiaomi KA-1041691).
- Sin confirmar, y por eso fuera o dicho en la guía: pasos oficiales de Xiaomi para Redmi y POCO; en qué móviles se puede
  desinstalar la app si venía de fábrica; qué hacen el reloj y los auriculares si se elige «Ninguna».

## 21-12-2026: vuelve la guía de NotebookLM

- Encargo suelto aprobado por Jordi (21-12-2026), rama `agente/notebooklm-vuelve`. `/blog/notebooklm-guia-2026/` vuelve a
  ser página propia (era una redirección desde el pull request #84, 05-12): sin noindex, con su canónica y en el sitemap.
  Motivo: en Bing daba 21-42 clics por semana y cayó a 7 al redirigirla. **No volver a fusionarla sin mirar antes Bing**,
  no solo Google.
- Texto recuperado de `f993dcb` y datos comprobados el 21-12-2026 en la ayuda de Google. La guía explica cómo se usa y
  `/herramientas/notebooklm-vs-perplexity/` compara: un enlace en cada sentido. Las demás redirecciones, sin tocar
  (`notebooklm-google-openai` sigue yendo a la comparativa).
- Medir en Bing a las 4 semanas de publicarla.

## Plan aprobado por Jordi

1. **Fase 1 · Dejar la web impecable** — **publicada el 06-10-2026** (pull request #6 fusionado; comprobado en línea).
2. **Fase 2 · Elegir el nicho con datos** — **hecha (07-10-2026)**: Jordi elige seguir con **IA práctica**. Datos y comparación en `docs/fase-2-nichos.md`. Antes de usar Semrush/Ahrefs/OpenRush hay que preguntar a Jordi si gastan créditos o son de pago.
3. **Fase 3 · Agente semanal** — en marcha: instrucciones en `docs/AGENTE-SEMANAL.md`, revisión SEO en `scripts/seo_preflight.py`. (rutina en la nube, lunes por la mañana, hora de España) — pendiente. Al principio abre un pull request y Jordi aprueba; más adelante, publicación automática.

## Plan SEO (18-10-2026)

Jordi aprobó el plan de posicionamiento: **`docs/plan-seo.md`** es el mapa de temas (grupos A Claude en español, B IA en tu
ordenador, C prompts y generador, D IA en casa sin nube como puente; nada de energía solar ni vida sin red, que irá a otra
web más adelante). Los agentes eligen el trabajo con él (paso 3 de `docs/AGENTE-SEMANAL.md`).
- Hecho: #19 el mapa · #20 los agentes lo siguen · #21 el informe de Google guarda también 28 y 90 días y qué páginas
  están en Google (`data/gsc_weekly/latest_28d.json`, `latest_90d.json`, `latest_indexacion.md`), los lunes a las 04:17 UTC ·
  #22 enlaces internos de cada grupo (la guía de Claude es la guía principal del grupo A).
- Hecho (fusionado el 18-10): **#23 limpieza** (35 páginas finas con noindex y 3 fusionadas con redirección; lista en `src/data/poda-seo.json`).
- Los 4 artículos de octubre no salen en Google: **no hay nada técnico que lo impida** (se abren bien, `index, follow`,
  canónica correcta, están en el sitemap, robots.txt permite todo). Search Console (18-10): `lm-studio-que-es-como-usar` y
  `n8n-que-es-gratis` «descubierta: actualmente sin indexar» (Google sabe que existen y aún no las ha leído);
  `claude-ia-que-es-gratis` y `ollama-que-es-como-usar` «Google no reconoce esta URL»: Google leyó el sitemap por última vez
  el 09-10-2026, antes de publicarlas. Es prioridad baja de Google para la web (lo que ataca el plan). Desde el 19-10-2026
  el robot tiene «Acceso total» en Search Console y el sitemap se reenvía solo después de cada publicación
  (`deploy.yml`, trabajo `avisar-google`). «Solicitar indexación» no tiene API: solo se pide a mano si un artículo lleva
  más de 14 días fuera de Google.
- Pilares: A `claude-ia-que-es-gratis` (19-10), B `ia-local-sin-internet` (26-10) y C la guía debajo de `/herramientas/generador-prompts/` (26-10). Desde la semana 3 (02-11), 1 apoyo nuevo y 1 mejora por semana, alternando A y B.
- Primera comparación por grupos (28 días contra 28 días): hacia el 21-12-2026.

## Plan de crecimiento de noviembre (aprobado por Jordi el 02-11-2026)

`docs/PLAN-CRECIMIENTO-NOV-2026.md` (PR #39, fusionado): diagnóstico de web y redes desde el 18-10, investigación con
fuentes, plan por canal en 6 fases de 4 semanas (noviembre de 2026 a abril de 2027), marcador semanal con metas por mes,
dinero y riesgos. **Fase 1: del 9 al 30 de noviembre.**
- Lo que hace Jordi, paso a paso: `docs/PARA-JORDI-PASOS.md`.
- Lo que cambia Jarvis en el móvil viejo (`redes.py`, `reel.py`): `docs/redes/CAMBIOS-MOVIL-NOV-2026.md`.
- Los datos del móvil que sirvieron para el plan están en `docs/redes/entrada_01-11/`.
- Web y agentes: rama `agente/plan-nov-web` (pull request aparte, espera a Jordi). Contenido:
  - herramienta del mes de noviembre, `/herramientas/ia-local-mi-ordenador/`;
  - página `/redes/` para la bio, con noindex; la lista la escribe el móvil en `src/data/videos-redes.json`;
  - TikTok en el pie de la web; Instagram, cuando exista (`siteConfig.social.instagram`);
  - juez de fuentes (`docs/jueces/fuentes.md`);
  - preflight: aviso de «prueba propia» y error si un enlace de afiliado no lleva `sponsored`;
  - `docs/AGENTE-SEMANAL.md`: herramienta del mes, guion de reel por artículo, metas del mes y 3 piezas cuando se
    cumpla la condición.
- ~~Pendiente: `ia-resumir-reuniones-tareas-revisables` dice «Documentamos dos pruebas»~~ Hecho el 09-11-2026 (pull
  request #48): no había prueba documentada por Jordi; el apartado es ahora una práctica que hace quien lee.

## Fase 1: hecho

- Vídeos privados del canal antiguo quitados de 13 artículos (incrustados, tarjetas «ver el vídeo», párrafos y citas en JSON-LD). Se mantienen los vídeos públicos de terceros que se citan como fuente (PewDiePie, canales «IA PRACTICA» e «Inteligencia Artificial»).
- Enlaces al canal antiguo eliminados: pie de página, contacto, `sameAs` del JSON-LD, `site-config.ts`, `llms.txt`. La página `/decodifica/` (canal de YouTube) redirige a `/sobre/`.
- Comunidad y registro (Supabase ya no existe): `/comunidad/`, `/comunidad/hilo/` y `/login/` redirigen a `/blog/`; fuera del menú, del pie y de las llamadas a la acción; borrado `public/auth/` (configuración del proyecto Supabase muerto); privacidad y cookies sin cuentas ni comunidad.
- Tres páginas «sobre nosotros» → una: `/sobre/` reúne quién está detrás + método editorial; `/quienes-somos/` y `/decodifica/` redirigen allí.
- Tildes restauradas en ~950 palabras de 48 archivos (textos visibles, sin tocar código ni URLs) y en encabezados («Qué cambia», «Por qué importa»…).
- Portada: el contador de workflows dice el número real (5).
- Sitemap: lleva `lastmod` en los artículos (fecha de `modifiedDate` o, si no hay, `pubDate`) y excluye las páginas que solo redirigen.
- Quitado el bloque genérico «TL;DR / Decisión rápida» que se repetía idéntico en 14 artículos.
- Generador de prompts: título orientado a la búsqueda («Generador de prompts gratis y sin registro»). Blog: título «Guías de IA práctica en español». Quitado `<main>` anidado en 5 páginas.
- Informe semanal de Search Console: el fallo era el token OAuth caducado (error 400 en `oauth2.googleapis.com/token`). El script ya acepta una **cuenta de servicio** (`GSC_SERVICE_ACCOUNT_JSON`), que no caduca. **Falta que Jordi cree la cuenta y guarde el secreto** (guía abajo).

## Fase 1: hecho (segunda parte)

- Fusiones con redirección (la página que se queda está reescrita con fuentes oficiales consultadas el 06-10-2026):
  - Claude Skills: `claude-skills-desde-cero` → `claude-skills-1000-gratis` («Claude Skills gratis: qué son, cómo instalarlas y crearlas»). Se quitó «+1.000» del título (no verificable).
  - NotebookLM: `notebooklm-google-openai` → `notebooklm-guia-2026`. **NotebookLM se llama «Gemini Notebook» desde el 16-07-2026** (notebooklm.google redirige a notebook.google); la guía usa ambos nombres.
  - IA gratis: `ia-gratis-silicon-valley` → `alternativas-gratis-chatgpt-2026` (7 asistentes; Le Chat ahora es «Mistral Vibe», chat de Qwen ahora es «Qwen Studio»). `5-atajos-ia-gratis` y `odysseus-pewdiepie-ia-gratis` se quedan (búsquedas distintas).
  - IA china: `glm-52-kimi-coinbase` y `prompts-chinos-abiertos` → `deepseek-app-oficial-espanol` («DeepSeek, Qwen y Kimi en español: cómo usarlos gratis»).
- «emergent ia»: `crear-app-web-ias-chinas-open-source` reescrito («Emergent IA: qué es, precios y cómo crear una app»); la URL se mantiene.
- Limpieza de texto de plantilla, primera persona sin respaldo y restos de guion de vídeo en 12 artículos; descripciones nuevas (ninguna termina en «...»); `modifiedDate` 2026-10-06 en todo lo reescrito.
- `alternativas-fable-5`: la suspensión de Fable 5 (12-06-2026, directiva de exportación de EE. UU.) y su vuelta (01-07-2026) están confirmadas en anthropic.com/news; el artículo lo cuenta con esas fuentes.
- Enlaces internos apuntan directamente a las guías fusionadas. Comprobado: 0 enlaces internos rotos en la web construida.
- Quitadas las últimas referencias a «vídeos» del canal antiguo en portada y recursos.

## Portadas e imágenes (14-10-2026, rama `agente/portadas-ctr`)

- Investigación de qué imágenes traen clics y qué piden Google y las redes: `docs/portadas.md`. Clave: Google pide evitar imágenes con mucho texto en Discover/Imágenes, así que cada portada tiene una versión con gancho (redes y blog) y otra limpia (datos estructurados y cabecera del artículo).
- Sistema propio en `scripts/imagenes/` (Python + Pillow + Chromium sin pantalla, funciona en la nube): `portada.py` (3 plantillas: herramienta, lista, novedad), `logo.py` (logos de webs oficiales, fuentes en `logos/FUENTES.md`), `captura.py` (capturas de webs oficiales), `esquema.py` (pasos, comparativa, resumen). Fuentes Inter (OFL) en el repositorio. Datos de cada portada en `src/data/portadas.json`.
- 32 artículos con portada nueva; borradas las portadas negras antiguas (27 MB de PNG) y los scripts de Windows. `max-image-preview:large` en todas las páginas indexables.
- Imágenes dentro del texto en los 5 artículos con más impresiones: Claude Skills (3), DeepSeek/Qwen/Kimi (3), IA para Excel (2), organizar pendientes (2), Google Maps con Gemini (2).
- Velocidad (móvil, conexión lenta simulada): la cabecera de los artículos pasa de 0,9-1,7 MB (PNG) a 12-18 KB (WebP) y el LCP de 5-9 s a menos de 1 s en los artículos que la tenían.
- Pendiente: logos que las webs bloquean (chatgpt.com, Emergent, SlidesAI): ChatGPT usa el logo de OpenAI de su cuenta oficial de GitHub. Comparar plantillas cuando haya datos de Discover/Imágenes (repaso mensual).

## Rediseño de la web (14-10-2026, rama `agente/rediseno`, pull request #14)

- Jordi eligió entre 3 propuestas la **A, «Revista luminosa»**: fondo claro, las portadas ponen el color, con modo oscuro opcional. Maquetas, investigación, capturas y comprobaciones en `docs/rediseno/README.md`.
- Plantilla común de los artículos `src/components/Articulo.astro`: cabecera, «Respuesta rápida» (a partir del «En resumen:»), índice, fuentes, recursos, autor y relacionados con portada. Cajas `Caja.astro` (consejo, ojo y nota). Cada artículo lleva `const tema` (`src/lib/temas.ts`). «Lo más leído» sale de Search Console (`src/lib/mas-leidos.ts`).
- Se cambió `docs/AGENTE-SEMANAL.md` («Cómo se escribe un artículo con el diseño nuevo») y `scripts/seo_preflight.py` da error si falta `<Articulo>` o `tema`.
- SEO idéntico (títulos, descripciones, datos estructurados, sitemap, `llms.txt` y robots); 0 problemas de accesibilidad; LCP en el móvil por debajo de 0,75 s.
- Pendiente: que Jordi lo apruebe y se fusione (con «Publicar sola: NO» no se fusiona solo). Faltan resúmenes en 4 artículos (`2026-07-17-hermes-agent-chino`, `2026-07-22-nano-banana-1000-prompts`, `5-atajos-ia-gratis` y `gpt-live-voz-chatgpt`); que los añada el agente semanal con fuentes.

## Imágenes en todos los artículos (14-10-2026, rama `agente/imagenes-todos`)

- Los 27 artículos que eran solo texto llevan ya 2-3 imágenes dentro (73 nuevas: capturas de webs oficiales y esquemas propios). Ya las tienen todos los artículos del blog.
- Velocidad igual (LCP medio en móvil de 780 a 784 ms con el diseño nuevo). Revisión SEO y build sin errores.
- Datos que ya no coincidían con las webs oficiales y lo que no se pudo capturar: `docs/informes/2026-10-14-imagenes.md`. Lo revisa el repaso mensual (`docs/AGENTE-SEMANAL.md`, que ya no pide añadir imágenes poco a poco, sino mantener las capturas al día).

## Pendiente

- [x] Jordi aprueba publicar la Fase 1 (06-10-2026); pull request #6 fusionado (https://github.com/Evelinservidor/decodifica.net/pull/6). Al fusionar a `main` se publica solo.
- [x] Informe de Search Console arreglado (06-10-2026). La organización de Google de Jordi bloquea crear claves (`iam.disableServiceAccountKeyCreation`), así que se usa **federación de identidades de GitHub sin claves**: proyecto `decodifica-informes-510822` (número 979898982695), pool `github`, proveedor `decodifica` (solo admite el repositorio Evelinservidor/decodifica.net), robot `informe-gsc@decodifica-informes-510822.iam.gserviceaccount.com` con permiso «Restringido» en Search Console. Probado: el informe de 28 días se generó y se subió a `data/gsc_weekly/`. Los 4 blogs de Blogspot que también lista `GSC_SITE_URLS` dan error porque el robot no tiene permiso en ellos (no hace falta para Decodifica).
- [ ] El informe solo guarda las 20 consultas principales; ampliarlo para la Fase 2 y el agente semanal.
- [ ] NotebookLM → «Gemini Notebook»: revisar la ficha `/herramientas/notebooklm/` (`src/data/tools.ts`) y la comparativa `/herramientas/notebooklm-vs-perplexity/` (nombre y límites).
- [ ] `chatgpt-work-archivos-a-entregables` y `gpt-live-voz-chatgpt`: las webs de OpenAI devolvieron 403 al consultarlas; la premisa de ChatGPT Work («presenta un plan antes de ejecutar») está sin verificar. Revisar cuando se pueda abrir la fuente.
- [ ] Aviso legal sin NIF ni domicilio: obligatorio (LSSI) antes de anuncios o afiliados. **Pedírselo a Jordi cuando toque monetizar; no inventarlo.**
- [ ] Revisión de fuentes del resto de artículos antiguos no reescritos (`ia-mejora-excel`, `ia-crea-presentaciones-completas`, `ia-organiza-pendientes`, `crear-agente-voz-ia-sin-programar`, `claude-emails-sonar-humanos`, `odysseus-pewdiepie-ia-gratis`, `qwen-code-agent-terminal`, `ia-resumir-reuniones-tareas-revisables`, `2026-07-28-higgsfield-davinci-plugin-ia`, `2026-08-01-qwen3-asr-transcribe-espanol`, `como-elegir-herramienta-ia`): tarea continua del agente semanal (Fase 3).
- [ ] Fase 2 (nicho con datos): antes de usar Semrush/Ahrefs/OpenRush, preguntar a Jordi si gastan créditos. Jordi confirma que sus cuentas de Semrush, Ahrefs y OpenRush son gratuitas, sin tarjeta: se pueden usar, aceptando los límites del plan gratis. Nota: Ahrefs respondió «Insufficient plan» a la consulta de uso; OpenRush no tiene Search Console conectado.

### Decisiones técnicas tomadas

- Las fechas del nombre de archivo de 10 artículos (p. ej. `2026-07-16-prompts-secretos-web`) no cuadran con `pubDate`. El `pubDate` es el correcto (coincide con el día en que se subió). **No se renombran las URLs** porque ya tienen impresiones; a partir de ahora los artículos nuevos no llevan fecha en el nombre del archivo.
- Redirecciones: GitHub Pages no tiene redirecciones de servidor. Se usa `return Astro.redirect('/destino/', 301)` en el `.astro`, que genera una página con `meta refresh`, `noindex` y `canonical` al destino (igual que `/recursos-ia/`). El sitemap excluye automáticamente cualquier artículo que sea una redirección.
- Para que el sitemap marque un artículo como actualizado, añade en su frontmatter `const modifiedDate = "AAAA-MM-DD";` y pásalo a `BaseLayout` (`modifiedDate={modifiedDate}`).

## Guía antigua (no aplicable: la organización bloquea las claves; ver arriba la solución aplicada)

1. Entra en Google Cloud con tu cuenta de Google y crea un proyecto (o usa el que ya tenías para la app OAuth): https://console.cloud.google.com/projectcreate — nombre, por ejemplo, «decodifica-informes».
2. Activa la API de Search Console en ese proyecto: https://console.cloud.google.com/apis/library/searchconsole.googleapis.com → botón **Habilitar**.
3. Crea una cuenta de servicio: https://console.cloud.google.com/iam-admin/serviceaccounts/create → nombre «informe-gsc» → **Crear y continuar** → no hace falta darle roles → **Listo**.
4. Abre la cuenta de servicio recién creada → pestaña **Claves** → **Agregar clave** → **Crear clave nueva** → **JSON** → se descarga un archivo `.json`. Guárdalo en lugar seguro y no lo compartas. Copia también el correo de la cuenta (termina en `@...iam.gserviceaccount.com`).
5. En Search Console, añade ese correo como usuario de la propiedad de decodifica.net: https://search.google.com/search-console/users → elige la propiedad `decodifica.net` → **Añadir usuario** → pega el correo → permiso **Restringido** (basta para leer datos).
6. En GitHub, guarda el contenido del archivo como secreto: https://github.com/Evelinservidor/decodifica.net/settings/secrets/actions/new → nombre `GSC_SERVICE_ACCOUNT_JSON` → pega el contenido completo del `.json` → **Add secret**.
7. Lanza el informe a mano para comprobarlo: https://github.com/Evelinservidor/decodifica.net/actions/workflows/weekly-gsc-report.yml → **Run workflow**. Si sale en verde, a partir de ahí se ejecuta solo cada lunes a las 9:00 (hora de España).

Si en el paso 4 Google dice que la creación de claves está bloqueada por una política de la organización, la alternativa es pasar la app OAuth a «producción» (https://console.cloud.google.com/auth/audience → **Publicar app**) y regenerar `GSC_REFRESH_TOKEN`.

## Decisiones de Jordi
- (16-11-2026) La indexación del 09-11 la pidió Jordi a mano en Search Console y funcionó (siete páginas dentro esa
  tarde). Él indexa a mano `prompts-para-claude`.
- (26-10-2026) Emergent: noindex al artículo `crear-app-web-ias-chinas-open-source` (Google ya lo había sacado de su índice). Bloque «Empieza aquí» con los tres pilares en la portada y en `/blog/`: sí. Ambos en el pull request de la rama `seo/emergent-noindex-empieza-aqui`.
- (14-10-2026) Cloudflare sigue bloqueando los robots de entrenamiento (GPTBot, ClaudeBot); los de búsqueda de IA pueden entrar. El correo hola@decodifica.net funciona.
- (07-10-2026) Nicho: **opción 2, solo IA práctica**. La «casa autosuficiente» (solar aislada, baterías, domótica, IA en casa) queda como propuesta para más adelante, posiblemente en una **web nueva aparte**. Datos en `docs/fase-2-nichos.md`.
- (06-10-2026) Publicar la Fase 1: sí.
- (06-10-2026) Apellido: **Castañeira** (con ñ). Corregido en toda la web.
- (06-10-2026) Redes activas: Facebook, Bluesky y Reddit (nadie publica en ellas). TikTok fuera de la web. Idea para la Fase 3: un agente programado que proponga publicaciones para esas redes a partir de los artículos (mismo esquema: propone, Jordi aprueba).
- (06-10-2026) PDF de Claude Skills: rehacerlo. Hecho: `public/lead-magnets/claude-skills-desde-cero.pdf` (5 páginas) generado con `lead-magnets/gen_claude_skills_pdf.py` a partir de la guía verificada; enlazado desde la guía y desde /recursos/.
- (06-10-2026) Semrush, Ahrefs y OpenRush: cuentas gratuitas, sin pago.

- (06-10-2026) Aprueba el plan de tres fases. El dinero, después: afiliados y producto propio antes que anuncios.

## Fase 2: notas

- (06-10-2026) Las cuentas gratuitas no dan datos de palabras clave por API:
  - Semrush: `no_api_units` (la cuenta no tiene unidades de API).
  - Ahrefs: «Insufficient plan».
  - OpenRush: «Insufficient credits» (402).
- Fuentes gratuitas que sí sirven:
  1. **Search Console de Decodifica** (en cuanto Jordi configure la cuenta de servicio): demanda real de lo que ya cubre la web.
  2. **Planificador de palabras clave de Google Ads** (gratis con una cuenta de Google Ads, sin campañas activas): volumen por rangos y puja (CPC) por país. Necesita que Jordi lo abra con su cuenta o comparta los resultados.
  3. **Autocompletado de Google** (funciona desde aquí, sin volumen): para listar qué se busca en cada nicho y país.
  4. Revisión manual de quién ocupa los primeros resultados (competencia) y de los programas de afiliados públicos (dinero por visita).

## Para que nos citen las IA (14-10-2026)

Rama `agente/para-las-ia`. Reglas nuevas para los agentes en `docs/AGENTE-SEMANAL.md` («Para que nos citen las IA»).

- `public/robots.txt`: permiso explícito a Googlebot, bingbot, Google-Extended, OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot y Perplexity-User (nombres comprobados en las páginas oficiales de Google, OpenAI, Anthropic, Perplexity y Bing).
- **Cloudflare** devuelve 403 a GPTBot y ClaudeBot (robots que recogen textos para entrenar modelos); los robots de búsqueda de IA sí entran (comprobado con su identificador el 14-10-2026). Es un ajuste de Cloudflare, no del repositorio. Jordi decide dejarlo así (14-10-2026).
- `/llms.txt` se genera en cada build (`src/pages/llms.txt.ts`) con qué es Decodifica, para quién, cómo se hace y todos los artículos. Se borró el `public/llms.txt` antiguo (mencionaba el canal y los vídeos).
- Datos estructurados: un único `Article` por página, generado en `SEO.astro` (autor Jordi Castañeira con enlace a /sobre/, fechas de publicación y revisión, imagen, editor con logo, fuentes en `citation`). Se quitaron los bloques `Article` duplicados de 33 artículos y 5 páginas de herramientas/recursos. `Organization` y `WebSite` solo en la portada; `AboutPage` + `Person` en /sobre/. Componente `FaqSection` para preguntas frecuentes con `FAQPage` (añadido en 4 artículos). Validador de schema.org: 93 páginas, 0 errores, 0 avisos. La prueba de resultados enriquecidos de Google no se pudo pasar desde aquí.
- Cabecera de todos los artículos: «Publicado el …» y, si cambió, «Revisado el …».
- «En resumen:» añadido al principio de alternativas-fable-5, ia-resumir-reuniones, deepseek-app-oficial-espanol, kimi-k3, prompts-secretos-web y chatgpt-work; «TL;DR» → «En resumen» y «FAQ» → «Preguntas frecuentes».
- /sobre/: sección «Cómo se hace cada artículo» (fuentes oficiales, fecha de consulta, IA para borradores y Jordi aprueba, precios revisados cada mes).
- `scripts/seo_preflight.py` avisa si falta la respuesta corta, la fecha de revisión o `citations`, y da error si un artículo vuelve a meter su propio bloque `Article`.
- Pendiente: respuesta corta en `2026-07-17-hermes-agent-chino`, `2026-07-22-nano-banana-1000-prompts`, `5-atajos-ia-gratis` y `gpt-live-voz-chatgpt` (empiezan bien, pero sin «En resumen:»). `ia-organiza-pendientes` sigue con un «caso real» en primera persona sin prueba documentada (solo se quitaron las dos frases prohibidas): reescribirlo es el siguiente arreglo semanal. `2026-08-01-qwen3-asr-transcribe-espanol` dice «Probamos» en la descripción: revisar si hay prueba documentada.
- Respondido por Jordi (14-10-2026): el correo hola@decodifica.net funciona; el bloqueo de Cloudflare a GPTBot y ClaudeBot se queda como está.

## Agente semanal

- Rutina en la nube cada lunes (hora de España), después del informe de Search Console de las 9:00. Sigue `docs/AGENTE-SEMANAL.md`.
- Modo actual: **propone y Jordi aprueba** (pull request). Pasar a «Publicar sola: SÍ» cuando Jordi lo diga.
- Decisión de Jordi (07-10-2026): los arreglos pendientes de la web publicada los hace el agente, **uno por semana**.
- Cola de arreglos para el agente (el preflight los marca): ~~`claude-emails-sonar-humanos`~~ (hecho el 07-10-2026), ~~`crear-agente-voz-ia-sin-programar`~~ (hecho el 12-10-2026), `ia-organiza-pendientes` (las frases prohibidas se quitaron el 14-10-2026; falta reescribir el «caso real» en primera persona sin prueba documentada). Después: ficha `/herramientas/notebooklm/` y comparativa `/herramientas/notebooklm-vs-perplexity/` (nombre nuevo «Gemini Notebook» y límites), y la revisión de fuentes de los artículos antiguos no reescritos.

### Ejecuciones

- **07-10-2026 (prueba, miércoles):** rama `agente/2026-10-07`, pull request #10 aprobado y publicado por Jordi el 07-10-2026 (comprobado en línea). Artículos nuevos: `lm-studio-que-es-como-usar` y `n8n-que-es-gratis`. Arreglado `claude-emails-sonar-humanos`. Títulos nuevos en `/herramientas/notebooklm-vs-perplexity/` y `/herramientas/gamma-vs-canva-ai/`. Informe: `docs/informes/2026-10-07.md`; redes: `docs/redes/2026-10-07.md`.
  - Pendiente: precio mensual (no anual) de n8n sin confirmar; revisar dentro de unas semanas si «Emergent IA» y «DeepSeek, Qwen y Kimi» empiezan a recibir clics; idea para más adelante: mejorar el artículo de Nano Banana para «prompts para Gemini fotos» (mucha demanda en Latinoamérica).
- **12-10-2026:** rama `agente/2026-10-12`. Artículos nuevos: `claude-ia-que-es-gratis` y `ollama-que-es-como-usar`. Arreglado `crear-agente-voz-ia-sin-programar` (precios actualizados; título nuevo). Sin cambios de títulos por falta de datos nuevos. Informe: `docs/informes/2026-10-12.md`; redes: `docs/redes/2026-10-12.md`.
  - El informe de Search Console del lunes no se había generado a las 11:52 (retraso de las tareas programadas de GitHub). Si se repite, valorar mover la rutina del agente más tarde o lanzar el informe a mano.
  - Pendiente: precio de la API Realtime de OpenAI (openai.com da 403).
- **16-10-2026 (agente de novedades):** rama `agente/novedad-2026-10-16`. Novedad: GPT-Live-1.1 y voces en español de México en la voz de ChatGPT (15-10-2026), añadida como sección al artículo `gpt-live-voz-chatgpt` (título, descripción y portada `novedad` nuevos). Nota: `docs/novedades/2026-10-16.md`. Las páginas de ayuda de OpenAI se abren con el navegador sin pantalla (Chromium de Playwright) aunque con curl den 403. Ideas para el lunes: GPT-6 en ChatGPT gratis (07-10-2026) y Gemini 4 Argon (13-10-2026, solo Pro/Ultra).
- **19-10-2026 (semana 1 del plan SEO):** rama `agente/2026-10-19`, pull request #27 (espera a Jordi). Pilar A rehecho: `claude-ia-que-es-gratis` → «Claude en español: guía completa, gratis y planes» (países, límites, planes al día, Proyectos, memoria, conectores, cómo pedirle las cosas, FAQ; portada nueva). Mejora y artículo antiguo de la semana: `claude-emails-sonar-humanos` (resumen cortado arreglado, fuentes revisadas). Título nuevo de `/sobre/`. Informe: `docs/informes/2026-10-19.md`.
  - Pendiente: Emergent cayó de 153 apariciones a 0 en 28 días (decide Jordi). Semana que viene: pilar B (IA local en español) y guía del generador (pilar C). Sigue en la cola de arreglos `ia-organiza-pendientes`.
- **20-10-2026 (repaso mensual):** rama `agente/mensual-2026-10`. Excel rehecho sin `=COPILOT()` (retirada el 14-09-2026; ahora con el panel de Copilot); pasos de ChatGPT con Calendar y Notion en `ia-organiza-pendientes` corregidos a lo que confirma OpenAI (y quitado «mis pruebas»); precios de `ia-crea-presentaciones-completas` al día; 4 enlaces externos rotos arreglados. Informe: `docs/repaso-mensual/2026-10.md`.
  - Pendiente: tutorial de Gamma 5, resto de `ia-organiza-pendientes` (Manus, Gemini, Claude, Copilot), noindex de 3 páginas sin apariciones en 90 días (Emergent, Higgsfield, 5 atajos; aprobado por Jordi el 20-10-2026, rama `seo/noindex-sin-apariciones`).
- **22-10-2026 (agente de los jueves, primer repaso):** rama `agente/jueves-2026-10-22`, pull request #32 (espera a Jordi). Ningún artículo del blog se podía tocar (todos cambiaron título o descripción desde el 06-10; los del 06-10 se pueden tocar desde el 29-10). Títulos, descripciones, preguntas frecuentes y enlaces nuevos en tres páginas de herramientas: Manus vs ChatGPT, ficha de Kimi y ficha de Qwen Code (las plantillas de fichas y comparativas aceptan ahora título propio, preguntas, fuentes y «Sigue leyendo»). Repaso: `docs/repaso-jueves/2026-10-22.md`.
  - Medir hacia el 30-11-2026. Pendiente: ver si los títulos del 07-10 (Gamma vs Canva, NotebookLM vs Perplexity) funcionan cuando el informe de 28 días cubra solo el título nuevo.
- **23-10-2026 (agente de novedades):** rama `agente/novedad-2026-10-23`, pull request #33 (espera a Jordi). Novedad: Claude Duet (21-10-2026, solo EE. UU., Pro y Max con lista de espera), añadida como sección a la guía `claude-ia-que-es-gratis` (respuesta corta, captura, qué hace, precio, cómo probarlo, pregunta frecuente; `modifiedDate` 23-10) con enlace desde `ia-organiza-pendientes`. Nota: `docs/novedades/2026-10-23.md`. Para el lunes: dato de Agent Skills en la Agentic AI Foundation (22-10) para `claude-skills-1000-gratis`.
- **26-10-2026 (semana 2 del plan SEO):** rama `agente/2026-10-26`, pull request #34 (espera a Jordi). Pilar B nuevo: `ia-local-sin-internet` («IA local en español: cómo usar IA en tu PC sin internet»; programas, requisitos oficiales, primeros pasos, español, privacidad; portada y 3 imágenes); los apoyos del grupo B y la guía de Claude lo enlazan. Pilar C: guía corta (unas 800 palabras, 3 preguntas frecuentes) debajo del generador de prompts. Títulos: ficha de AnythingLLM (título, descripción, datos y preguntas nuevos) y tildes de ChatGPT vs Claude. Artículo antiguo: Hermes Agent al día (escritorio, Ollama, seguridad). Informe: `docs/informes/2026-10-26.md`.
  - Publicado el 26-10-2026: Jordi no veía el botón de fusionar en el móvil y el agente fusionó el #34 a petición suya; GitHub Pages terminó bien y la guía nueva responde en línea.
  - Pendiente de Jordi: «Solicitar indexación» de LM Studio, Claude, Ollama, n8n (14 días o más fuera de Google) y de la guía nueva; decidir si se escribe aparte «Cómo hacer un prompt» (propuesta: no). Emergent (noindex) y «Empieza aquí»: aprobados el 26-10-2026, rama `seo/emergent-noindex-empieza-aqui`.
  - Semana que viene (semana 3): grupo A, «Prompts para Claude con ejemplos» (centrado en Proyectos, Skills e instrucciones, para no competir con la guía del generador) y mejora de Claude Skills con el dato de la Agentic AI Foundation. OpenRush sin créditos (402): los diez primeros de Google se miran con el buscador desde EE. UU. y el autocompletado de España y México.
- **29-10-2026 (agente de los jueves):** rama `agente/jueves-2026-10-29`, pull request #37 (espera a Jordi). Títulos, descripciones, preguntas frecuentes y enlaces nuevos en NotebookLM vs Perplexity (ahora dice que se llama Gemini Notebook y qué da gratis cada uno), Arena AI (si es gratis, LMArena, cómo se hace el ranking) y Gemini en Google Maps (cómo activarlo, paradas a mano). Gamma vs Canva AI descartada: sus páginas de precios dan 403. Posible empeoramiento de los títulos del 07-10 (apariciones casi a la mitad, 0 clics antes y después). Repaso: `docs/repaso-jueves/2026-10-29.md`.
  - Medir hacia el 07-12-2026.
- **27-10-2026 (agente de novedades):** rama `agente/novedad-2026-10-27`, pull request #36 (espera a Jordi). Novedad: Ollama ya lee textos en voz alta con Phonon, con modelo en español (24-10-2026, solo Mac con chip Apple), añadida como sección a la guía `ollama-que-es-como-usar` (pasos, voces, licencia no comercial, límites, captura) con enlace desde el pilar `ia-local-sin-internet`. De paso, precios de Ollama (ahora «Pay as you go» y plan Team) y contexto por defecto corregidos; `modifiedDate` 27-10. Nota: `docs/novedades/2026-10-27.md`.
- **30-10-2026 (agente de novedades):** rama `agente/novedad-2026-10-30`, solo la nota `docs/novedades/2026-10-30.md` (sin artículo: nada oficial, para el público y dentro de los grupos del plan). Para el lunes: comprobar si Phonon ya funciona en Windows y Linux (la documentación «Speech» de Ollama ya explica cómo suena en los dos) y, si es así, quitar «solo en Mac» de la guía de Ollama y del pilar de IA local.
- **02-11-2026 (semana 3 del plan SEO, grupo A, y repaso de principio de mes):** rama `agente/2026-11-02`, pull request #42: Jordi lo aprobó el 02-11-2026 y, como en el móvil no le deja fusionar, lo fusionó el agente a petición suya. Ese mismo día aprobó también el #41 (plan de noviembre: calculadora de IA local, `/redes/`, juez de fuentes y agentes), fusionado igual justo después. Nuevo: `prompts-para-claude` («Prompts para Claude: ejemplos y cómo darle instrucciones»; seis prompts, instrucciones de cuenta, Proyecto y Skill; portada y 3 imágenes). Mejora: Claude Skills (Agentic AI Foundation, Ultra, directorio, grabar Skills, compartir en Team/Enterprise; descripción nueva, título igual). Artículo antiguo: Nano Banana (guía oficial de Google, licencia CC BY 4.0). Repaso: precios de Claude en la guía principal (Max 100 $, Ultra 200 $, límite semanal en el plan gratis, app para Linux). Informe: `docs/informes/2026-11-02.md`.
  - Guion de reel del artículo nuevo en `docs/redes/2026-11-02.md` (lo pidió Jordi tras fusionar el #41, que estrena esa regla).
  - La guía de IA local entró en Google al día siguiente de publicarse (27-10). Siguen fuera más de 14 días: Claude, Ollama, LM Studio y n8n (pedido a Jordi otra vez); Nano Banana salió de Google.
  - Pendiente: medir la descripción nueva de Claude Skills hacia el 07-12 (si no mejora, probar título con «descargar»); del informe de imágenes del 14-10 quedan alternativas a ChatGPT, NotebookLM, Qwen Code, Tencent Hy3, n8n y Odysseus (repaso del día 20). La herramienta del mes está en el PR de `agente/plan-nov-web`, que espera a Jordi.
  - Semana que viene (semana 4): grupo B, «Ollama o LM Studio: cuál elegir» y mejora de la guía de LM Studio (26 días fuera de Google; versión 0.4.25 → 0.4.28).
- **03-11-2026 (agente de novedades):** rama `agente/novedad-2026-11-03`, solo la nota `docs/novedades/2026-11-03.md` (sin artículo: nada oficial, grande y dentro de los grupos del plan entre el 30-10 y el 03-11). Comprobado que Phonon de Ollama sigue siendo solo para Mac con chip Apple (la guía está bien). Para el lunes: LM Studio Bionic 1.1.10 (29-10) ya lee en voz alta sin internet en Windows y Linux; puede ir en «Ollama o LM Studio».
- **05-11-2026 (agente de los jueves):** rama `agente/jueves-2026-11-05`, pull request #45 (espera a Jordi). Títulos, descripciones, preguntas frecuentes y enlaces nuevos en Gamma vs Canva AI (qué da gratis cada una: 400 créditos de Gamma, IA limitada de Canva; precios de Canva; idioma), ficha de Granola (gratis con 30 días de historial, español, sin bot, en el móvil no capta videollamadas) y ficha de Fathom (grabaciones ilimitadas gratis, precios, español, ahora parte de Superhuman). Las dos fichas se enlazan entre sí y desde «Resumir una reunión con IA». Juez de fuentes pasado en las tres. Repaso: `docs/repaso-jueves/2026-11-05.md`.
  - Medir hacia el 14-12-2026, pero solo si Google ha vuelto a leer las páginas: ninguna página de los jueves anteriores se había rastreado después de cambiarla (Gamma vs Canva no se leía desde el 12-08, así que su bajada no fue por el título del 07-10).
  - Pendiente: precios de Gamma (su página pide comprobación anti-robots); «Qué hemos probado» en «Resumir una reunión con IA» (aviso del preflight, regla 3); alternativas gratis a ChatGPT necesita datos al día de las 7 IA (repaso del 20-11).
- **06-11-2026 (agente de novedades):** rama `agente/novedad-2026-11-06`, pull request #46. Novedad: Finanzas personales en Claude («Personal Finance», 05-11-2026: conectar banco, tarjetas, préstamos e inversiones con acceso de solo lectura vía Plaid; beta solo en EE. UU., Pro, Max y Ultra), añadida como sección a la guía `claude-ia-que-es-gratis` (respuesta corta, captura, qué datos ve, privacidad, cómo probarlo, alternativa desde España, pregunta frecuente; `modifiedDate` 06-11). Juez de fuentes pasado (de paso, arreglados datos antiguos de la guía: Duet con Ultra, rutas de ajustes, precios sin «moneda local»). Fusionado el mismo día a petición de Jordi (publicado y comprobado en línea). Esquema `claude-en-espanol-pasos.webp` rehecho también el 06-11 con la ruta nueva de la voz (rama `agente/imagen-claude-voz-2026-11-06`, a petición de Jordi). Nota: `docs/novedades/2026-11-06.md`. Sin guion de reel (no se puede usar en España ni en Latinoamérica). Para el lunes: ChatGPT Images 2.6 con GIF en el plan gratis (04-11) podría ser un reel si se abre la fuente de OpenAI (hoy da 403).
- **09-11-2026 (semana 4 del plan SEO, grupo B):** rama `agente/2026-11-09`, pull request #48 (espera a Jordi). El informe de Search Console llegó tarde (la tarea de las 04:17 UTC corrió de 12:56 a 13:04 UTC); se usó el de hoy. Nuevo: `ollama-o-lm-studio` («Ollama o LM Studio: cuál es mejor según tu ordenador»; por casos, tabla punto por punto, requisitos, Claude Code, privacidad, Bionic, los dos a la vez; portada y 3 imágenes), enlazado desde el pilar B, Ollama y LM Studio. Mejora: guía de LM Studio (0.4.28, Bionic en español, convivencia y voz en Windows y Linux, API de Anthropic, 5 preguntas frecuentes). Artículo antiguo: `ia-resumir-reuniones-tareas-revisables` sin «Qué hemos probado» (regla 3), con práctica sobre una transcripción pública y fuentes de Fathom y Granola; descripción nueva. `ReviewMethodology` dice «Tarea que explica» en vez de «Tarea evaluada» (8 artículos). Juez de fuentes en las tres páginas. Títulos: ninguno. Informe: `docs/informes/2026-11-09.md`; reel: `docs/redes/2026-11-09.md`.
  - Google: semana 663 apariciones y 9 clics (antes 542 y 2); 28 días 2.043 y 19; 56 de 71 páginas en Google. El grupo B tiene sus primeros clics (4, guía de IA local). NotebookLM (`notebooklm-guia-2026`) ha salido de Google; Odysseus y el agente de voz han vuelto.
  - Pendiente de Jordi: «Solicitar indexación» de Claude, Ollama, LM Studio y n8n (tercera semana que se pide).
  - Pendiente: la guía de la ICO (fuente de reuniones) no abre desde aquí (Cloudflare); medir la descripción de Claude Skills hacia el 07-12.
  - Semana que viene (semana 5): grupo A, «Claude Code sin saber programar: primeros pasos» y mejora de `claude-emails-sonar-humanos` (fuera de Google). El 07-12, herramienta del mes de diciembre: «Planes gratis de IA: qué te dan hoy».
- **10-11-2026 (agente de novedades):** rama `agente/novedad-2026-11-10`, pull request #49 (espera a Jordi). Novedad: Claude Fable 5.2 (09-11-2026), añadida como sección a la guía `claude-ia-que-es-gratis` (no está en el plan gratis; en Pro, créditos de uso salvo la semana del 9 al 16-11, incluido hasta el 50 % del límite semanal; Max y Ultra, incluido hasta el 50 % y de 1 a 3 reinicios hasta el 08-03-2027; captura, esquema, pregunta frecuente; `modifiedDate` 10-11). Frase desfasada de `alternativas-fable-5` cambiada por una línea fechada con enlace. Nota: `docs/novedades/2026-11-10.md`; reel: `docs/redes/2026-11-10.md`.
  - Pendiente: desde el 17-11, pasar a pasado (o quitar) la oferta de Pro en la sección y en la pregunta frecuente.
- **12-11-2026 (agente de los jueves):** rama `agente/jueves-2026-11-12`, pull request propio, fusionado por el agente si pasa preflight y build (permiso de Jordi del 06-11-2026 para los jueves). Títulos, descripciones, preguntas frecuentes y enlaces en IA para presentaciones (nuevo título «IA para presentaciones: cuáles son gratis y cuál elegir»; plan gratis de SlidesAI cambiado a 200 créditos al mes; Gamma Plus 1.500 créditos; fuera frases de prueba propia que quedaban), DeepSeek en español (título de Jordi sin tocar; 4 preguntas frecuentes, V4.1-Flash-1017, DeepSeek Harness, Kimi K3.1 Pro; la política de Kimi para fuera de China ya no dice «China») y ficha de Mistral (ahora «Mistral Vibe (antes Le Chat)»: precios, privacidad, 6 preguntas). Juez de fuentes pasado en las tres. Repaso: `docs/repaso-jueves/2026-11-12.md`.
  - Medir hacia el 21-12-2026, solo si Google ha vuelto a leer las páginas (presentaciones no se lee desde el 31-07).
  - Posible empeoramiento: NotebookLM vs Perplexity tras el título del 07-10 (61 → 22 apariciones en 28 días). Qwen Code y Gamma vs Canva, leídas por Google el 06-11: medir desde el informe del 16-11.
  - Pendiente: reescritura de IA para presentaciones un lunes (relleno, Canva sin comprobar); revisar la ficha de Kimi (dice «servidores en China» según su ayuda; la política para fuera de China ya no lo dice).
- **13-11-2026 (agente de novedades):** rama `agente/novedad-2026-11-13`, pull request propio (espera a Jordi). Novedad: Claude Sheets y Claude Whiteboards (10-11-2026, beta en Pro, Max, Ultra, Team y Enterprise; no en Free), añadidas como sección a la guía `claude-ia-que-es-gratis` (respuesta corta, captura del anuncio, esquema «qué hace y qué todavía no», cómo probarlo, pregunta frecuente; frase sobre los conectores que se abren como aplicación completa; `modifiedDate` 13-11) con enlace desde `ia-mejora-excel`. Nota: `docs/novedades/2026-11-13.md`; reel: `docs/redes/2026-11-13.md`.
  - Sigue pendiente: desde el 17-11, pasar a pasado la oferta de Fable en Pro.
- **16-11-2026 (semana 5 del plan SEO, grupo A):** rama `agente/2026-11-16`, pull request #56, aprobado por Jordi el 16-11-2026 («me parece bien todo, haz tú el pull») y fusionado por el agente. El
  informe de Search Console llegó tarde otra vez (corrió de 12:49 a 12:58 UTC); se usó el de hoy. Nuevo:
  `claude-code-sin-saber-programar` («Claude Code sin saber programar: primeros pasos»; app de escritorio sin terminal,
  plan Pro o superior, primer proyecto de un solo archivo, modos de permiso, cómo no perder el control, Cowork y la
  terminal; portada y 3 imágenes), enlazado desde la guía de Claude (apartado nuevo «Claude Code y Cowork»), Claude Skills
  y Prompts para Claude. Mejora: `claude-emails-sonar-humanos` (conector de Gmail, tú/usted/vos, preguntas frecuentes con
  FAQPage, captura y esquema con la ruta nueva). Artículo antiguo: `alternativas-fable-5` (salió de Google; modelos al
  día y enlaces al grupo B). Guía de Claude: la oferta de Fable 5.2 en Pro (9-16 nov.) contada con fechas, ya no hay que
  tocarla el 17-11. Títulos: ninguno. Juez de fuentes en las cuatro páginas. Informe: `docs/informes/2026-11-16.md`;
  reel: `docs/redes/2026-11-16.md`.
  - Google: semana 884 apariciones y 5 clics (antes 663 y 9); 28 días 2.509 y 20; **61 de 72 páginas en Google** (meta
    de noviembre, 58, cumplida). Entraron la guía de Claude, Ollama, LM Studio, n8n, emails, Qwen3-ASR y «Cómo elegir»
    (leídas por Google el 09-11 entre las 20:30 y las 20:35 UTC); salieron `alternativas-fable-5` y
    `deepseek-app-oficial-espanol`.
  - Respuesta de Jordi (16-11): **la indexación del 09-11 la pidió él a mano** (las siete páginas entraron esa tarde: pedirla
    a mano funciona). `prompts-para-claude` la indexa él a mano. Quedan por pedir, si quiere: la calculadora de IA local
    (14 días fuera) y, ya publicados, el artículo nuevo y `alternativas-fable-5`.
  - Hecho de paso (juez de fuentes): Duet con la invitación nueva y sus reinicios de límite (hasta el 15-12), privacidad
    según la política y fechas de consulta al día en la guía de Claude.
  - Pendiente: versión nueva de Proyectos en beta, sin leer. Propuesta para el jueves 19-11: título de la guía de IA
    local con «sin internet» al principio si sigue sin clics.
  - Semana que viene (semana 6): pilar del grupo E («Cómo quitar la IA de WhatsApp, Gmail, Google, Chrome y más») en el
    hueco del artículo nuevo y mejora del grupo B (propuesta: guía de Ollama, entró en Google en la posición 25). Grupo A
    sigue el 30-11 con «Límites del plan gratis de Claude». El 07-12, herramienta del mes «Planes gratis de IA».
- **17-11-2026 (agente de novedades):** rama `agente/novedad-2026-11-17`, solo la nota `docs/novedades/2026-11-17.md`
  (sin artículo: nada oficial, para el público y dentro de los grupos del plan entre el 13-11 y el 17-11). Guion de reel
  de Gemini 4 Hydrogen (12-11; gratis en la app solo con la selección automática) en `docs/redes/2026-11-17.md`. Para el
  lunes: una línea de Bionic 1.2.1 (LM Link, 16-11) si se toca LM Studio; para el pilar del grupo E, la ayuda de Google
  sigue diciendo que los resúmenes de IA no se pueden desactivar (comprobado el 17-11).
- **19-11-2026 (agente de los jueves):** rama `agente/jueves-2026-11-19`, pull request propio, fusionado por el agente si
  pasa preflight y build (permiso de Jordi del 06-11-2026 para los jueves). Un solo artículo: n8n (99 apariciones, 1 clic,
  posición 22,1; todas de la semana en que entró en Google). Título «¿n8n es gratis o de pago? Qué es y cuánto cuesta»,
  descripción con la respuesta y las cifras, 5 preguntas frecuentes, precios comprobados de nuevo (sin cambios) y enlaces
  con Hermes Agent y organizar pendientes. Qwen Code no se toca: su título del 22-10 lleva solo una semana a la vista de
  Google. Repaso: `docs/repaso-jueves/2026-11-19.md`.
  - Medir el 30-11 y el 07-12. Jueves 03-12: primera candidata, IA local sin internet.
  - Vigilar IA para presentaciones (posición 6,8 → 18,2 en una semana; Google no la lee desde el 31-07, no es por el título).
- **20-11-2026 (agente de novedades):** rama `agente/novedad-2026-11-20`, solo la nota `docs/novedades/2026-11-20.md`
  (sin artículo: nada oficial, grande y dentro de los grupos del plan entre el 16-11 y el 20-11). Guion de reel del
  dictado en directo de ChatGPT (18-11; todos los planes, en todo el mundo, sin el límite de 10 minutos) en
  `docs/redes/2026-11-20.md`. Para el lunes (pilar del grupo E): nada oficial nuevo para apagar los resúmenes de IA de
  Google ni Meta AI en WhatsApp; si se toca la app de escritorio en la guía de Claude, una línea del canal «Stable» o
  «Latest» (17-11).
- **23-11-2026 (semana 6 del plan SEO, grupos E y B):** rama `agente/2026-11-23`, pull request #66 (espera a Jordi).
  Pilar del grupo E nuevo: `como-quitar-la-ia` («Cómo quitar la IA de WhatsApp, Google y Gmail»; tabla se puede / solo
  reducir / no se puede con la ayuda oficial; portada y 3 imágenes), añadido a «Empieza aquí» (4 pilares; el bloque pasa
  a 4 columnas / 2×2). Mejora del grupo B: guía de Ollama al día (lfm3-audio con voz en Windows y Linux, precios fuera de
  horas punta, preguntas frecuentes). Artículo antiguo: Qwen3-ASR reescrito (título de 60 caracteres). Títulos: ninguno.
  Informe: `docs/informes/2026-11-23.md`; redes: `docs/redes/2026-11-23.md`.
  - **El informe de Google del lunes no se generó** (la tarea programada no arrancó; vigilada de 12:53 a 13:53 UTC): se
    usaron los datos del 16-11. Si se lanza a mano (Actions › Weekly GSC Report › Run workflow), lo usa el jueves.
  - Pendiente: medir el grupo E a las 4 semanas de entrar en Google; comprobar si `lfm3-audio` transcribe dentro de
    Ollama antes de escribir «Pasar audio a texto en tu ordenador»; Ollama: controlador NVIDIA 570 y región de la nube
    (puntos menores del juez). Semana que viene: grupo A («Límites del plan gratis de Claude») y mejora de la guía de
    Claude; 07-12, herramienta del mes «Planes gratis de IA».
- **27-11-2026 (agente de novedades):** rama `agente/novedad-2026-11-27`, pull request propio (espera a Jordi).
  Novedad: instalar artefactos de Claude como apps de Mac o Windows (24-11-2026, beta en todos los planes, también Free).
  Artículo nuevo del grupo A: `claude-instalar-artefacto-como-app` («Crear apps con Claude para Mac y Windows, también
  gratis»; pasos, permisos, límites de la beta, 3 imágenes, portada `novedad`), enlazado desde la guía de Claude. Nota:
  `docs/novedades/2026-11-27.md`; reel: `docs/redes/2026-11-27.md`. Para el lunes: el resumen mensual («Reflect») salió
  de beta el 24-11 (Free incluido, con memoria activada): cabe una línea en la guía de Claude. Repaso mensual: si la
  función deja la beta, quitar «beta» del artículo; pasados 30 días, portada `herramienta`.
- **30-11-2026 (semana 7 del plan SEO, encargo y grupo A):** rama `agente/2026-11-30`, pull request #74: Jordi lo
  aprobó el 30-11 («haz tú el pull») y lo fusionó el agente; publicado y comprobado en línea. El informe de Google no llegó (vigilado de 12:53 a 13:53 UTC): se usó el del 23-11. Nuevo (encargo con el sí
  de Jordi, prueba de 1 pieza): `gemini-android-auto` («Gemini en Android Auto: cómo activarlo y si se puede quitar»;
  requisitos, países, activación, tabla de qué se puede quitar, aviso de seguridad; portada y 3 imágenes), enlazado
  desde Gemini en Google Maps y el pilar E. Mejora: guía de Claude (precios y países, Fable 5.2 sin la oferta caducada,
  Duet en 5 países, resumen mensual). Artículo antiguo: Odysseus reescrito (título de 51). Títulos: solo Odysseus.
  Juez de fuentes en las dos guías. Informe: `docs/informes/2026-11-30.md`; reel: `docs/redes/2026-11-30.md`.
  - Google (23-11): semana 1.669 apariciones y 17 clics; 28 días 3.758 y 33; 64 de 73 páginas en Google. Metas de
    noviembre de clics y páginas, cumplidas.
  - Por la tarde el agente lanzó el informe de Google a mano (Jordi lo pidió): 28 días 7.173 apariciones y 55 clics;
    69 de 76 páginas en Google; LM Studio, 1.767 apariciones en una semana. Anexo en el informe del 30-11.
  - Jordi pidió la indexación de `gemini-android-auto` (30-11); `ollama-o-lm-studio` ya está en Google. Grupo A del
    07-12: «Proyectos de Claude» (Jordi: «pon el que tú creas mejor»).
  - Pendiente: la ayuda de Google se contradice sobre volver al Asistente (16938321 frente a 14554984): revisar en el
    repaso del día 20 la guía nueva y el pilar E. LM Studio, primera candidata de títulos del jueves 03-12.
  - Semana que viene (07-12): herramienta del mes «Planes gratis de IA: qué te dan hoy» y pieza nueva del grupo A.
- **01-12-2026 (agente de novedades):** rama `agente/novedad-2026-12-01`, solo la nota `docs/novedades/2026-12-01.md`
  (sin artículo ni reel: nada oficial, para el público y dentro de los grupos del plan del 27-11 al 01-12). Para el
  lunes 07-12 («Proyectos de Claude»): la versión nueva de los proyectos (30-11) está en beta solo en Team y Enterprise
  y se activa sola en Team desde el 9-12; no mezclarla con los proyectos de los planes personales.
- **02-12-2026 (agente de los miércoles, 1.er turno, tarea A):** rama `agente-miercoles/2026-12-02`. Calculadora
  `/herramientas/ia-local-mi-ordenador/` mejorada (no se creó otra): de 12 a 30 tamaños y de 2 a 10 familias (gpt-oss,
  Llama 3.2 y 3.1, DeepSeek-R1, Ministral 3, Mistral Small 3.2, Phi-4 y Phi-4 mini), versión por defecto (cuantización),
  filtro por familia, apartados de cuantización y LM Studio, 4 preguntas frecuentes nuevas y descripción nueva (título
  igual). Informe: `docs/informes/miercoles-2026-12-02.md`. **El miércoles 09-12 toca B.**
- **03-12-2026 (agente de los jueves):** rama `agente/jueves-2026-12-03`, pull request propio, fusionado por el agente si
  pasa preflight y build (permiso de Jordi del 06-11-2026 para los jueves). Encargo del especialista: solo título y
  descripción de la guía de LM Studio (2.108 apariciones, 6 clics, 0,3 %, posición 7,9 en 28 días). Título nuevo «LM
  Studio en español: qué es, descarga gratis y cómo usarlo»; descripción que responde en la primera frase (gratis, Mac,
  Windows y Linux, sin internet, descarga y español; comprobado hoy en lmstudio.ai). Cuerpo, preguntas, fecha y enlaces
  sin tocar. Repaso: `docs/repaso-jueves/2026-12-03.md`.
  - Medir el 14-12 y el 21-12 desde que Google la relea (meta: más del 1 % de clics con posición parecida). Jordi:
    «Solicitar indexación» de `/blog/lm-studio-que-es-como-usar/` después de publicar.
  - n8n (título del 19-11): 454 apariciones y 1 clic en la semana 21-27 nov; aún pronto, medir el 07-12 y el 14-12.
  - Próxima revisión completa de la guía de LM Studio: la descarga ofrece ya la 0.4.29 (la guía cita la 0.4.28 del 09-11).
- **04-12-2026 (agente de novedades):** rama `agente/novedad-2026-12-04`, pull request propio (espera a Jordi).
  Novedad: Claude en Apple Watch (01-12-2026, todos los planes, también Free; watchOS 26 o posterior; voz en otros idiomas en
  beta, sin nombrar el español), añadida como sección a la guía `claude-ia-que-es-gratis` (respuesta corta, captura de la ayuda en español, qué
  hace, español, cómo probarlo, qué se guarda de la voz, pregunta frecuente; `modifiedDate` 04-12). De paso: Claude
  Design pasa dentro de Claude y claude.ai/design cierra el 14-12-2026 (línea del plan Free). Nota:
  `docs/novedades/2026-12-04.md`; reel: `docs/redes/2026-12-04.md`. Para la próxima revisión de la guía de LM Studio:
  Bionic 1.2.4 (03-12) trae conectores de Gmail, Drive y Calendar.
- **08-12-2026 (agente de novedades):** rama `agente/novedad-2026-12-08`, pull request propio (espera a Jordi).
  Novedad: Qwen 4 abierto (Qwen4-35B-A3B, 03-12-2026, Apache 2.0, en Ollama y LM Studio). Artículo nuevo
  `qwen-4-en-tu-ordenador` (grupo B: qué es, gratis, memoria en cada programa, cómo probarlo, español sin dato oficial;
  3 imágenes, portada `novedad`), enlazado desde `ia-local-sin-internet` y `ollama-o-lm-studio`. Qwen 4 añadido a la
  herramienta `ia-local-mi-ordenador`. Nota: `docs/novedades/2026-12-08.md`; reel: `docs/redes/2026-12-08.md`.
- **10-12-2026 (agente de novedades, encargo de Jordi):** rama `agente/novedad-2026-12-10-muse`, pull request propio
  (espera a Jordi). Muse, el agente personal de IA de Meta (UE y España 07-12-2026; México 05-11-2026). Artículo nuevo
  `muse-meta-que-es` (fuera de los grupos del plan, por petición de Jordi; enlazado desde `como-quitar-la-ia` y
  `chatgpt-work-archivos-a-entregables`). Precios oficiales en euros y pesos: Meta no los publica. Corea y Golfo (10-12):
  sin anuncio oficial. Nota: `docs/novedades/2026-12-10.md`; reel: `docs/redes/2026-12-10.md`.
- **11-12-2026 (agente de novedades):** rama `agente/novedad-2026-12-11`, pull request propio (espera a Jordi).
  Novedad: Claude Duet sale de la prueba (10-12-2026): sin lista de espera, Pro, Max, Ultra y Team, 153 países (México y
  casi toda Latinoamérica sí; España y el EEE, el Reino Unido y Suiza no). Apartado de Duet reescrito en
  `claude-ia-que-es-gratis` (captura nueva, pasos, pregunta frecuente; `modifiedDate` 11-12) y frase corregida en
  `ia-organiza-pendientes`. Nota: `docs/novedades/2026-12-11.md`; reel: `docs/redes/2026-12-11.md`. Para la próxima
  revisión de la guía de LM Studio: Bionic 1.2.6 (09-12).
- **05-12-2026 (repaso a fondo, encargo de Jordi):** rama `estudio/repaso-2026-12-05`, pull request propio (espera a
  Jordi; no se fusiona solo). Informe: `docs/informes/REPASO-A-FONDO-2026-12-05.md` (tabla por artículo, grupos,
  competencia, móvil y técnica; datos de Google hasta el 27-11). Arreglos: título y descripción de la portada, frase de la web en los datos estructurados y frase de reserva de los títulos sin «probada».
  Ningún artículo tocado.
  - Para Jordi: pedir indexación a mano de 7 páginas revisadas que Google no ha releído (lista en el informe); decidir
    las fusiones (Qwen Code, NotebookLM, presentaciones, Kimi K3, alternativas gratis a ChatGPT), los noindex, la
    plantilla en el móvil (la respuesta rápida queda tapada por el aviso de cookies) y la clave de Plausible.
- **05-12-2026 (juntar páginas y noindex, mejoras 3 y 8 del repaso a fondo, aprobadas por Jordi):** rama
  `juntar/2026-12-05`, pull request propio (espera a Jordi). Se queda en cada pareja la página con más apariciones en
  Google (28 y 90 días, `data/gsc_weekly/`); la otra redirige (301 de Astro: meta refresh + canonical, como las de
  octubre), sale del sitemap y de llms.txt, y sus enlaces internos apuntan ya a la que se queda (0 rotos, 0 hacia
  redirecciones en la web construida). Datos pasados, comprobados el 05-12 en la fuente oficial:
  - `/blog/qwen-code-agent-terminal/` (0 en 28 d) → `/herramientas/qwen-code/` (92, 4 clics): modos de permiso, Skills,
    `/model` y Computer Use (activado por defecto desde la 0.17.0) en la ficha (`src/data/tools.ts`), con 4 fuentes nuevas.
  - `/blog/notebooklm-guia-2026/` (sin indexar desde octubre) → `/herramientas/notebooklm-vs-perplexity/` (23): apartado
    «Cómo usar NotebookLM» (fuentes admitidas, resúmenes de audio, idiomas) y una pregunta frecuente.
    `notebooklm-google-openai` ahora va directo a la comparativa (sin cadena de redirecciones).
  - `/herramientas/para-presentaciones/` (sin indexar desde julio) → `/blog/ia-crea-presentaciones-completas/` (69):
    apartado «Cómo comprobar que el PowerPoint sigue siendo editable» (7 comprobaciones y el .pptx de prueba).
  - `/blog/2026-08-05-kimi-k3-investigacion-visual/` (2) → `/blog/deepseek-app-oficial-espanol/` (57): licencia,
    parámetros activos y motores de servidor de Kimi K3 (Hugging Face). El dato antiguo de «64 o más aceleradores» ya no
    está en la ficha oficial y no se ha pasado.
  - Noindex (`src/data/poda-seo.json`): `2026-07-27-tencent-hy3-modelo-abierto-agentes`, `gpt-live-voz-chatgpt` y
    `crear-agente-voz-ia-sin-programar`. No se rehacen: están fuera de los grupos de `docs/plan-seo.md`.
  - Las páginas que reciben contenido cambiaron en las últimas 3 semanas: solo se les ha añadido lo imprescindible y no se
    ha cambiado su `modifiedDate` (no se ha vuelto a comprobar todo su texto).
  - **No hecho:** `alternativas-gratis-chatgpt-2026` → «Planes gratis de IA», porque esa herramienta aún no existe (toca el
    lunes 07-12). Instrucciones para ese agente en `docs/plan-seo.md` («Herramientas del mes»).
  - Para Jordi: pedir indexación de las páginas que reciben contenido (lista en el pull request).
- **05-12-2026 (analítica con Cloudflare, encargo de Jordi):** rama `analitica/cloudflare-2026-12-05`, pull request #85
  (espera a Jordi). Plausible quitado de toda la web (es de pago); las visitas se miden con **Cloudflare Web Analytics**,
  que Jordi activó en Cloudflare con instalación automática (sin cookies ni almacenamiento; comprobado que Cloudflare ya
  inyecta su medición en la web). Fuera el aviso de cookies, su clave `decodifica_cookie_consent_v1`, el botón «Cambiar
  cookies» del pie y `ConversionTracker` (solo servía para mandar eventos a Plausible). Ya no tapa la «Respuesta rápida»
  en el móvil. Lo único que queda en el navegador es el modo claro/oscuro que elige la persona (exento según la guía de
  la AEPD). El vídeo de YouTube de `odysseus-pewdiepie-ia-gratis` se carga solo al pulsar «Ver el vídeo»; si se añaden
  más vídeos, usar el mismo bloque (`data-video-youtube`, el script está en `BaseLayout`). `/cookies/` y `/privacidad/`
  al día. **Reseña Lista:** los 3 botones llevan a `/resena-lista/escribir/` (noindex, fuera del sitemap), que abre el
  correo y enseña la dirección: en Cloudflare, las páginas vistas de esa ruta = gente que pulsó «escribir».
  - Ojo: Cloudflare Web Analytics no guarda las `utm` ni tiene eventos. Las visitas de cada red se ven por la web de
    procedencia. También se han quitado las llamadas `window.DecodificaTrack` que quedaban (herramientas, comparador,
    evaluador, generador de prompts, workflows y Diagnóstico): ya no hacían nada.
  - Jordi: borrar en GitHub el secreto `PUBLIC_PLAUSIBLE_DOMAIN` (ya no se usa) y, si quiere, dar de baja Plausible.
  - **Importante (comprobado el 05-12 en un navegador real):** Cloudflare sí inyecta su script en todas las páginas
    (token `6665845c…`), pero la cabecera `Content-Security-Policy`, que pone Cloudflare (no está en el repo), lo
    bloquea: no permite `static.cloudflareinsights.com`. Hasta que Jordi la cambie en Cloudflare, **no se cuenta nada**.
    Cabecera nueva (sin plausible.io; con Cloudflare en `script-src` y `connect-src`):
    `default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'self'; img-src 'self' data: https:; font-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com https://esm.sh; connect-src 'self' https://cloudflareinsights.com https://*.supabase.co https://esm.sh; frame-src https://www.youtube-nocookie.com https://www.youtube.com; form-action 'self'; upgrade-insecure-requests`
    No se ha añadido el script a mano con el token `a33a65e5…` que propuso Jarvis: la misma cabecera lo bloquearía y,
    con la inyección automática activa, habría dos medidores con tokens distintos. Si Jordi prefiere el manual, hay que
    desactivar antes la automática en Cloudflare.
- **07-12-2026 (semana 8 del plan SEO; primer lunes: herramienta del mes, grupo A y repaso mensual):** rama
  `agente/2026-12-07`, pull request #89 (espera a Jordi). El informe de Google no llegó (vigilado de 12:54 a 13:54
  UTC; tercera semana seguida con retraso): se usó el del 30-11 (datos hasta el 27-11).
  - **Herramienta del mes:** `/herramientas/planes-gratis-ia/` («Planes gratis de IA: qué te dan hoy», grupos A y C;
    datos en `src/data/planes-gratis-ia.ts`, consultados el 07-12; ChatGPT, Claude, Gemini, Copilot, DeepSeek y Mistral
    Vibe por país y función). Fusionada en ella `/blog/alternativas-gratis-chatgpt-2026/` (redirección y
    `poda-seo.json`; portada e imágenes quitadas) y `/blog/ia-gratis-silicon-valley/` va directo; enlaces internos
    cambiados. Enlazada desde `/herramientas/`, el pilar A, el generador y `llms.txt` (que también recibe la
    calculadora de IA local). Juez de fuentes: 14 puntos, todos arreglados.
  - **Nuevo (grupo A):** `claude-cowork-que-es` («Claude Cowork: qué es, cuánto cuesta y para qué sirve»; portada rosa,
    3 imágenes, reel en `docs/redes/2026-12-07.md`). Juez de fuentes: 6 puntos, todos arreglados.
  - **Títulos:** Claude Skills («descargarlas») e IA local («y offline»). **Artículo antiguo:** 5 prompts para crear tu
    web con IA (Bolt al día; título sin «copy-paste»).
  - **Repaso mensual:** Claude Skills (las de documentos ya son Apache 2.0: corregido, captura nueva), LM Studio
    (precios con las novedades de Bionic+ y Pro, captura nueva), portada de GPT-Live a «herramienta». Plantillas: sin
    datos de Discover.
  - Nicaragua: las dos fuentes oficiales de Anthropic no coinciden; la guía de Claude, la de Cowork y la herramienta lo
    dicen. Informe: `docs/informes/2026-12-07.md`.
  - Pendiente: que Jordi decida si el agente puede lanzar el informe de Google cuando no llega. Semana que viene
    (14-12): pieza del grupo B, «Pasar audio a texto en tu ordenador» (Whisper).
- **09-12-2026 (agente de los miércoles, 2.º turno; encargo: apoyo del Grupo B):** rama `agente-miercoles/2026-12-09`,
  pull request propio (espera a Jordi). La guía de la canción tarareada NO (Jordi, 09-12). Guía nueva
  `anythingllm-chatear-con-pdf` («AnythingLLM: chatea con tus PDF sin subirlos a internet»; demanda «anythingllm» 1.900
  al mes en España): adjuntar o incrustar (RAG), privacidad y cuándo sí sale el documento, requisitos (enlaza la
  calculadora), pasos en Mac, Windows y Linux, qué hacer si no encuentra la respuesta, archivos admitidos, LM Studio y
  Ollama, Pro y 6 preguntas frecuentes; portada y 3 imágenes; reel en `docs/redes/2026-12-09.md`. Enlazada solo desde la
  lista «Guías de este tema» del pilar B y desde la ficha `/herramientas/anythingllm/`. Marcada ✔ en `plan-seo.md`.
  - **Para Jordi:** la redirección de la ficha `/herramientas/anythingllm/` a la guía (una línea en `poda-seo.json`)
    queda propuesta, no aplicada (la ficha tiene apariciones y el encargo pedía no quitarla sin su visto bueno).
  - Informe: `docs/informes/miercoles-2026-12-09.md`. **El miércoles 16-12 toca A (la calculadora).**
- **10-12-2026 (agente de los jueves):** rama `agente/jueves-2026-12-10`, pull request propio, fusionado por el agente si
  pasa preflight y build (permiso de Jordi del 06-11-2026 para los jueves). Títulos, descripciones, preguntas frecuentes y
  enlaces en tres páginas del grupo A: Prompts para Claude («Prompts para Claude en español: 6 ejemplos para copiar»;
  600 apariciones y 4 clics en 28 días, 0 clics en la última semana), Claude para emails («Claude para emails: escribe
  con tu tono y responde en Gmail»; 96 y 0) y Claude Code («Claude Code para principiantes: cómo usarlo sin programar»;
  310 y 2). Datos al día en emails: el conector de Gmail ya abre adjuntos (hasta unos 12 MB) y en modo Auto puede enviar
  sin preguntar (`modifiedDate` 10-12). Enlaces nuevos desde el generador de prompts, «5 prompts para crear tu web» y
  «Ollama o LM Studio». Repaso: `docs/repaso-jueves/2026-12-10.md`.
  - Medir el 21-12 y el 28-12, desde que Google relea cada página. Ollama, primera candidata del jueves 17-12 (cambiada
    el 23-11). n8n no mejora con su título del 19-11 (0,2-0,4 %, posición 13,9): es de posición, no de título.
- **14-12-2026 (semana 9 del plan SEO; pieza del grupo E adelantada por el vigía):** rama `agente/2026-12-14`, pull
  request #108 (espera a Jordi). El informe de Google llegó a tiempo (datos hasta el 11-12): 137 clics y 20.688
  apariciones en 28 días; 70 de 71 páginas en Google (fuera solo `chatgpt-vs-claude`).
  - **Nuevo (grupo E, apoyo 1):** `quitar-muse-whatsapp` («Cómo quitar Muse de WhatsApp y qué hacer con Meta AI»; n.º 1
    del vigía; portada verde, 3 imágenes, reel en `docs/redes/2026-12-14.md`). Adelantado: el pilar E tiene 3.040
    apariciones en 28 días (umbral 100, plazo 28-12). Juez de fuentes: 11 puntos, todos arreglados (entre ellos, los
    pasos oficiales para que Meta borre su copia de Meta AI: `/reset-ai`, faq 688464770796037).
  - **Mejora:** pilar E `como-quitar-la-ia` (Muse en la tabla, Meta AI fuera de un grupo, `/reset-ai`, Instagram al
    día, esquema rehecho; todo comprobado el 14-12). Juez de fuentes: 10 puntos, 9 arreglados. Título y descripción sin
    tocar: los deja el vigía para el jueves 17-12, y **el juez pide que el título no prometa quitar lo que no se puede**
    (Meta AI y las Vistas creadas con IA): que lo tenga en cuenta el agente del jueves.
  - **Títulos:** Arena («¿Arena AI es gratis? Qué es y cómo comparar modelos») y la guía de Claude («Claude gratis en
    español: guía completa y planes»). Medir hacia el 11-01-2027. **Artículo antiguo:** `5-atajos-ia-gratis` («En
    resumen», guías oficiales de OpenAI y Anthropic, captura nueva en lugar de la de Mistral; juez de fuentes: 9 puntos, todos arreglados).
  - **Para Jordi:** grupo E adelantado (lo puede parar); la condición para pasar a 3 piezas por semana parece cumplida
    (recomendación: esperar a enero). Informe: `docs/informes/2026-12-14.md`.
  - **Semana que viene (21-12):** pieza del grupo B «Transcribir audio a texto sin internet» (cola «Pasar audio a texto»,
    n.º 2 del vigía de hoy) y primera comparación de grupos 28 contra 28 días.
- **16-12-2026 (agente de los miércoles, 3.er turno, tarea A):** rama `agente-miercoles/2026-12-16`, pull request propio
  (espera a Jordi). Calculadora `/herramientas/ia-local-mi-ordenador/` (194 apariciones y 4 clics en 28 días): «En
  resumen» y tabla «Qué cabe según tu memoria» (8 a 64 GB y gráficas de 8 a 24 GB) calculados al construir la web;
  9 tamaños para programar (Qwen2.5-Coder, Qwen3-Coder 30b, Devstral Small 2, Qwen3-Coder-Next); contexto máximo de
  cada modelo y la tabla de contexto de Ollama; filtros «para programar» y «leen imágenes»; 2 preguntas frecuentes.
  Qwen 4 pasa a 37 GB; el resto de cifras, igual (todo comprobado el 16-12). Título y descripción sin tocar. También la
  tarjeta de `/herramientas/` y su línea de `llms.txt`. Informe: `docs/informes/miercoles-2026-12-16.md`. **El miércoles
  23-12 toca B.**
- **17-12-2026 (agente de los jueves):** rama `agente/jueves-2026-12-17`, pull request propio, fusionado por el agente si
  pasa preflight y build (permiso de Jordi del 06-11-2026 para los jueves). Títulos, descripciones, preguntas frecuentes y
  enlaces en tres páginas: Ollama («Ollama: qué es, para qué sirve y cómo usarlo en tu PC»; 1.451 apariciones y 5 clics
  en 28 días), IA para Excel («IA para Excel gratis: qué opciones hay y cuál elegir»; 136 y 1) y Gemini en Google Maps
  («Gemini en Google Maps: cómo usarlo en Android e iPhone»; 67 y 0; datos al día: andando y en moto, manos libres en
  iPhone, sin CarPlay; `modifiedDate` 17-12). Enlaces nuevos desde Claude Cowork y Gemini en Android Auto. Repaso:
  `docs/repaso-jueves/2026-12-17.md`.
  - **Aviso:** LM Studio (título del 03-12) baja de 13 a 4 clics en su primera semana con el título nuevo, en la misma
    posición. Si el 21-12 se confirma, proponer volver a «qué es» delante. Cómo quitar la IA, para el jueves 07-01.
- **20-12-2026 (repaso mensual):** rama `agente/mensual-2026-12`. Datos que caducan: ninguna se pasaba; Ollama comprobada
  igual (caducaba el 23-12; el plan Team ya no está «en acceso anticipado»). ChatGPT Work rehecho tras el cambio del
  14-12 (sin pestañas Chat y Work; título y descripción nuevos, imagen vieja quitada) y la frase falsa en Muse y en
  Manus vs ChatGPT. DeepSeek al día (V4.1-Flash-1214) y ficha de Kimi en el App Store rota (404; ahora Google Play).
  Salud: `/blog/` ya no repite el título de la portada. Informe: `docs/repaso-mensual/2026-12.md`. **Próximas en
  caducar:** Gemini en Android Auto el 30-12; LM Studio y Claude Skills el 06-01. Pendiente: presentaciones, Qwen y GLM,
  y la herramienta Planes gratis de IA (datos del 07-12).
- **21-12-2026 (semana 10 del plan SEO, grupo B):** rama `agente/2026-12-21`, pull request #118 (espera a Jordi). El
  informe de Google llegó a tiempo (datos hasta el 18-12): 237 clics y 33.545 apariciones en 28 días; 69 de 72 páginas en
  Google (fuera: `chatgpt-vs-claude`, `notebooklm-vs-perplexity` y `qwen-code`). El del vigía llegó hacia las 21:00.
  - **Nuevo (grupo B):** `transcribir-audio-sin-internet` («Transcribir audio a texto sin internet, gratis y en tu PC»; n.º
    1 del vigía; Vibe, noScribe, iPhone, Mac, WhatsApp y Pixel; portada azul, 3 imágenes, reel en
    `docs/redes/2026-12-21.md`). Corregida la guía de Ollama, que decía que no se le podía pasar un audio.
  - **Mejora:** `ollama-o-lm-studio` (título y descripción nuevos, versiones y precios al día, audio a texto).
    **Artículo antiguo:** `2026-07-25-ia-local-oculta-datos` reescrito (Presidio viene en inglés: ahora trae la
    configuración en español). Juez de fuentes en los cuatro artículos con datos nuevos.
  - **Títulos:** «Ollama vs LM Studio: cuál es mejor según tu ordenador» y «Alternativas a Claude Fable 5 gratis y en tu
    ordenador». Medir hacia el 18-01-2027.
  - **Primera comparación de grupos (28 contra 28 días):** A 5.302 apariciones y 32 clics (antes 1.287 y 12); B 10.368 y 73
    (1.158 y 7); C 414 y 7 (108 y 4); E 10.825 y 68, casi todo de la guía de Muse; Gemini al volante 1.313 y 25.
  - **Para Jordi:** pedir a mano la indexación de `como-quitar-la-ia` (de 1.757 apariciones a 5) y de
    `claude-instalar-artefacto-como-app`; decidir hacia el 28-12 el grupo «IA al volante» (umbral superado); 3 piezas por
    semana, sigue pendiente (recomendación: enero). Informe: `docs/informes/2026-12-21.md`.
  - **Semana que viene (28-12):** grupo A, «Claude Design: qué es, si es gratis y cómo se usa» (n.º 2 del vigía).
- **22-12-2026 (novedades):** rama `agente/novedad-2026-12-22` (espera a Jordi). Guía de Claude: apartado nuevo de Opus 5.6 y
  Sonnet 5.6 (21-12). **Quitar el 04-01-2027** la caja del doble de uso de Navidad, el
  párrafo del reinicio que va debajo y su fuente. Susto: ninguno confirmado en España o Latinoamérica. **Para la pieza de Muse (23-12):** desde el
  18-12 Meta anuncia el conector «Intereses» (resumen de lo que hablas con Muse, para anuncios no antes del 31-03; no dice
  países); la frase «Publicidad» de `muse-meta-que-es` se queda corta. Datos y fuente en `docs/novedades/2026-12-22.md`.
- **23-12-2026 (agente de los miércoles, 4.º turno, tarea A):** rama `agente-miercoles/2026-12-23`, pull request propio (espera
  a Jordi). Tocaba B, pero el corto con más vistas («El celular en silencio», 8.506) no tiene guía. Calculadora
  `/herramientas/ia-local-mi-ordenador/` (241 apariciones y 7 clics en 28 días): se puede elegir la gráfica por su nombre (114
  opciones NVIDIA y AMD, `src/data/graficas.ts`), tabla de gráficas por memoria, aviso de los portátiles y cómo ver la memoria
  del ordenador, con fuentes. Cuentas, título y descripción, sin tocar. Una frase puesta al día en cuatro guías del grupo B.
  Pendiente: `qwen-4-en-tu-ordenador` da 21,5 GB como descarga de LM Studio y es la memoria mínima (el archivo pesa 36 GB).
  (Hecho el 28-12.)
  Informe: `docs/informes/miercoles-2026-12-23.md`. **El miércoles 30-12 toca B.**
- **25-12-2026 (novedades):** rama `agente/novedad-2026-12-25`, pull request propio (espera a Jordi). Susto: «Gemini puede leer la
  pantalla del móvil». Apartado nuevo en `/blog/quitar-gemini-movil/` (título y descripción, sin tocar) y enlace desde
  `/blog/como-quitar-la-ia/`. Para vigilar: Gemini buscando en Mensajes de Google (hoy, solo EE. UU. según la prensa) y el interruptor
  de Adobe para apagar la IA (sin comprobar). Datos en `docs/novedades/2026-12-25.md`.
- **28-12-2026 (semana 11 del plan SEO, sin página nueva):** rama `agente/2026-12-28`, pull request #163 (espera a Jordi). El vigía
  no encontró ninguna pregunta que cumpliera la regla del 27-12 («sin guías generales nuevas»). Google, con datos hasta el 25-12: 274
  clics y 35.640 apariciones en 28 días; 80 de 82 páginas (fuera: `notebooklm-guia-2026` y `chatgpt-vs-claude`). La semana baja a 6.052
  y 61 (la anterior, 14.526 y 117): coincide con el final de la actualización de Google (18-12) y con Navidad; causa sin demostrar.
  - **Mejora:** `ia-organiza-pendientes` reescrita (pieza 14 del plan de ampliación). Título nuevo: «IA para organizar tareas gratis: 5
    opciones comparadas». Corregido: Gemini apunta tareas gratis, y ChatGPT no entrena directamente con los datos de las aplicaciones de
    Google. Medir hacia el 25-01 (meta: más de 8 clics en 28 días). No tocar ese título antes.
  - **Artículo antiguo:** `qwen-4-en-tu-ordenador`: la descarga pesa unos 37 GB en los dos programas; los 21,5 GB de LM Studio son la
    memoria, y Ollama no publica la suya. Con nota de corrección en la página. **Pendiente (agente de los miércoles):** la calculadora y
    `ordenador-para-ia-local` cuentan 37 GB de memoria para Ollama; es la regla prudente declarada, pero conviene matizarlo.
  - **Grupos (28 contra 28 días):** A 4.726 apariciones y 26 clics (antes 1.898 y 20); B 9.342 y 78 (3.473 y 17); C 450 y 6 (130 y 3);
    E 14.525 y 110; Gemini al volante 1.391 y 25.
  - **Para Jordi:** pedir a mano la indexación de `notebooklm-guia-2026`; esperar al informe del 11-01 para decidir «IA al volante».
  - **Miércoles 30-12:** la pieza 7 del plan de ampliación (LM Studio) no se hace; en su lugar, la 10.
  - **Semana que viene (04-01):** solo el directorio «quitar la IA» en `/blog/como-quitar-la-ia/`, y quitar la caja de Navidad de la
    guía de Claude. Informe: `docs/informes/2026-12-28.md`.
- **30-12-2026 (agente de los miércoles, 5.º turno, tarea B):** rama `agente-miercoles/2026-12-30`, pull request propio (espera a Jordi).
  Corto «¿Te salió Gemini en Chrome?» (78.270 vistas): su guía, `/blog/como-quitar-la-ia/`, lo contesta ahora en la primera pantalla
  (`slot="arriba"`, hueco opcional nuevo en `Articulo.astro`) y tiene el apartado de Chrome reescrito. Corregido: según la ayuda en inglés,
  Gemini en Chrome también llega a Android; la española aún dice que no. Título, descripción y dirección, sin tocar.
  Informe: `docs/informes/miercoles-2026-12-30.md`. **El miércoles 06-01 toca A (la calculadora).**
