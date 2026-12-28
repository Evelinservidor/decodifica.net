# Plan SEO de Decodifica: el mapa de temas

Aprobado por Jordi el 18-10-2026 («vamos a hacer todo lo que propones»). Lo siguen **todos los agentes** (lunes,
novedades, jueves y repaso mensual) antes de elegir qué escribir o qué mejorar. El estudio completo con los datos está en
la propuesta del 18-10-2026 (Search Console, planificador de Google Ads y 28 búsquedas reales en Google).

**Regla de oro: mejor una búsqueda pequeña que podemos ganar que una enorme que no.**

## Por qué este plan
- Google enseña poco la web (28 días hasta el 15-10-2026: 1.619 apariciones y 19 clics) y casi todo viene de tres
  páginas: Claude Skills, la portada y el generador de prompts.
- Lo que se escribió por volumen de búsqueda («claude ia», «ollama», «lm studio», «n8n») no ha entrado en Google: en
  esas búsquedas gana la web oficial.
- La mitad de la web son fichas cortas. Google valora la web entera: mejor pocos temas, a fondo y bien enlazados.

## Cómo se trabaja
- **Demanda con datos (desde el 06-12-2026, Jordi):** antes de elegir, mirar el último `docs/demanda/AAAA-MM-DD.md`
  (búsquedas al mes en España y México, de Semrush, que pone Jarvis cada mes). Dentro de un grupo, va antes lo que más se
  busca y se puede ganar; si algo de la cola casi no se busca (< 50/mes en España y México), se salta y se dice en el informe.
  Los grupos siguen mandando: el volumen solo ordena dentro de ellos.
- **Solo se escribe dentro de los grupos de abajo**, aunque fuera haya búsquedas con mucho más volumen.
- Cada grupo tiene una **guía principal** (la llamamos «pilar»: responde a lo general y enlaza a todos sus apoyos) y
  **artículos de apoyo** (cada uno responde a una pregunta concreta).
- Nunca una búsqueda de marca sola («claude ia», «ollama», «deepseek»): se eligen preguntas concretas («ollama o lm
  studio», «límites de claude gratis»).
- Antes de escribir, mirar los diez primeros de Google (España y México). Si solo salen la web oficial, medios grandes o
  quienes lo venden, y no hay nada concreto en que ganarles, pasar a la siguiente de la cola y decirlo en el informe.
- Las reglas de la casa de `docs/AGENTE-SEMANAL.md` siguen igual: fuentes originales comprobadas, nada de relleno, nunca
  «lo he probado» sin prueba de Jordi, sin sensacionalismo.

## Los enlaces entre páginas
- **Cada apoyo** enlaza a su pilar en el «En resumen» o en el primer párrafo, y otra vez en «Sigue leyendo»; y enlaza a
  1-2 apoyos hermanos del mismo grupo.
- **Cada pilar** tiene una lista «Guías de este tema» con todos sus apoyos. Al publicar un apoyo nuevo, se añade ahí.
- ✔ (26-10-2026, aprobado por Jordi) Portada y `/blog/`: un bloque «Empieza aquí» con los pilares. En el filtro de su tema, el pilar va el primero.
  La lista está en `src/lib/pilares.ts`: al publicar el pilar de un grupo nuevo (por ejemplo, el del grupo D), se añade allí.
- Desde las páginas fuertes (Claude Skills, el generador) se enlaza a su pilar: así Google llega antes a lo nuevo.

## Grupo A · Claude en español (para quien no programa) — CRECER
- **Pilar:** `/blog/claude-ia-que-es-gratis/`, que se convertirá en «Claude en español: guía completa (gratis, planes y
  cómo usarlo)». Su dirección no cambia.
  Revisado el 30-11-2026 (mejora de la semana): precios, países, Fable 5.2 sin la oferta caducada, Duet en 5 países,
  resumen mensual.
- **Apoyos que ya hay:** ✔ `/blog/claude-skills-1000-gratis/` (la página más fuerte de la web; su dirección no se toca;
  revisada el 02-11-2026) · ✔ `/blog/claude-emails-sonar-humanos/` (revisado el 19-10-2026 y el 16-11-2026: conector de Gmail) ·
  ✔ `/blog/alternativas-fable-5/` (revisado el 16-11-2026; título nuevo el 21-12-2026) · ✔ `/herramientas/chatgpt-vs-claude/` ·
  ✔ `/blog/prompts-para-claude/` (02-11-2026) · ✔ `/blog/claude-code-sin-saber-programar/` (16-11-2026) ·
  ✔ `/blog/claude-instalar-artefacto-como-app/` (27-11-2026) · ✔ `/blog/claude-cowork-que-es/` (07-12-2026)
- **Cola de apoyos nuevos** (en este orden; antes de escribir, comprobar en la web oficial que la función existe hoy y
  cómo se llama):
  - [x] ✔ (19-10-2026) Pilar: rehacer `/blog/claude-ia-que-es-gratis/` como guía completa («Claude en español: guía completa, gratis y planes»)
  - [x] ✔ (02-11-2026) Prompts para Claude con ejemplos → `/blog/prompts-para-claude/` («Prompts para Claude: ejemplos y
    cómo darle instrucciones»; seis prompts, instrucciones de cuenta, Proyecto y Skill). Mejora de la semana: Claude Skills.
  - [x] ✔ (16-11-2026) Claude Code sin saber programar → `/blog/claude-code-sin-saber-programar/` («Claude Code sin saber
    programar: primeros pasos»; app de escritorio sin terminal, plan, primer proyecto, modos de permiso, Cowork y la
    terminal). Mejora de la semana: emails con Claude (conector de Gmail, tú/usted/vos, preguntas frecuentes).
  - [ ] Límites del plan gratis de Claude y cómo aprovecharlos. Nota (30-11-2026): el pilar ya tiene un apartado con
    esto y la herramienta del mes de diciembre («Planes gratis de IA») lo cubrirá en parte; antes de escribirlo, mirar si
    aporta algo más que esos dos (si no, pasar a «Proyectos de Claude»).
  - [ ] Proyectos de Claude: qué son y para qué sirven. (Iba el 07-12; Jordi, 06-12: se cambia por Claude Cowork, porque
    «proyectos de claude» se busca ~10 veces al mes en España; ver docs/demanda/2026-12-06.md.)
  - [ ] Claude vs Gemini: cuál elegir según para qué
  - [ ] Conectores de Claude explicados sin jerga
  - [ ] Crear tu primera skill paso a paso (solo si no pisa a Claude Skills; si lo pisa, va como sección dentro)
  - [ ] Idea (19-10-2026): Memoria de Claude y chats de incógnito: qué recuerda y cómo borrarlo (el centro de ayuda lo explica con detalle; hoy es solo un apartado del pilar)
  - [x] ✔ (22-12-2026, aprobada por Jordi) Claude o Gemini → `/blog/claude-o-gemini/`. **Caduca el 31-12-2026** el plan gratis para universitarios de
    Google: quitar entonces ese punto de «Para estudiar».
  - [x] ✔ (22-12-2026, aprobada por Jordi) Claude Design → `/blog/claude-design-que-es/` (NO repetirla el lunes 28-12). Idea original (02-11-2026): Claude Design, Slides y Docs: qué son y qué se puede hacer gratis (la página de precios los
    incluye en el plan Free; el autocompletado de España y México sugiere «prompts para claude design»). Antes, comprobar
    que hay ayuda oficial con pasos. (13-11-2026: Sheets y Whiteboards ya tienen ayuda oficial con pasos, pero no están
    en Free.)
    **Ojo (12-12-2026, 🌐 especialista):** según la demanda del 06-12 es la siguiente del grupo A («claude design»
    18.100/mes ES, 9.900 MX), y la web aparte **claude.ai/design cierra el 14-12-2026**: Claude Design pasa a estar
    DENTRO de Claude. Si se escribe a partir del 14-12, se explica como parte de Claude (nunca «entra en
    claude.ai/design») y con las páginas oficiales de ese día: ayuda «Move from standalone Claude Design to Claude»
    (support.claude.com/en/articles/17440474), «Get started with Claude Design» (…/14604416) y la nota de novedades
    «Claude Design has moved into Claude» (claude.com/changelog). Datos que da la ayuda el 12-12 (compruébalos):
    mover proyectos se puede en cualquier plan, también Free; chats y comentarios no se mueven; el plan Free no incluye
    los sistemas de diseño dentro de Claude. Lo que solo valga para quien ya usaba la web aparte (cómo mover
    proyectos) va como una línea con enlace a la ayuda, no como el centro del artículo: después del 14-12 ya no sirve.
  - [x] ✔ (07-12-2026) Claude Cowork → `/blog/claude-cowork-que-es/` («Claude Cowork: qué es, cuánto cuesta y para qué
    sirve»; precios, dónde se usa, modos, tareas programadas y la trampa de la carpeta, privacidad, FAQ). Nota: la ayuda
    dice «en reposo o la aplicación cerrada» y «cierra tu portátil», no «apagada»; «Requerir esta computadora» solo se
    ofrece a organizaciones con acceso al ordenador. Lo que pedía Jordi el 06-12:
    Claude Cowork: qué es, cuánto cuesta y para qué sirve sin programar.
    Demanda (Semrush, 06-12): «claude cowork» 12.100/mes en España y 4.400 en México. Incluir la novedad oficial: las
    tareas programadas de Cowork se ejecutan en la nube aunque la computadora esté apagada (centro de ayuda, 05-12), y
    «la trampa»: si la tarea usa una carpeta local, se marca «Requiere esta computadora». Fuente de partida y datos
    comprobados: el guion de ejemplo del estudio de cortos (Repaso del móvil, GUION-1-cowork-nube). Idea original (16-11): El autocompletado de
    España y México sugiere «claude cowork es gratis», «precio», «descargar», «para qué sirve», «en español» y «claude
    cowork vs claude code». Hoy es un apartado de la guía de Claude Code; el centro de ayuda tiene una guía con pasos.

## Grupo B · IA en tu ordenador (local y privada) — CRECER
- **Pilar:** ✔ `/blog/ia-local-sin-internet/` «IA local en español: cómo usar IA en tu PC sin internet» (qué programa
  elegir según tu ordenador, qué se puede hacer y qué no, privacidad). Publicado el 26-10-2026.
- **Apoyos que ya hay:** ✔ `/blog/ollama-que-es-como-usar/` (revisada el 23-11-2026: lfm3-audio, preguntas frecuentes) · ✔ `/blog/lm-studio-que-es-como-usar/` (revisada el 09-11-2026) ·
  ✔ `/blog/ollama-o-lm-studio/` (09-11-2026; revisada el 21-12-2026) ·
  ✔ `/blog/transcribir-audio-sin-internet/` (21-12-2026) ·
  ✔ `/blog/2026-07-25-ia-local-oculta-datos/` (reescrito el 21-12-2026) · ✔ `/blog/2026-08-01-qwen3-asr-transcribe-espanol/` (reescrito el 23-11-2026) ·
  ✔ `/blog/qwen-4-en-tu-ordenador/` (novedad, 08-12-2026; corregidas la descarga y la memoria el 28-12-2026) · ✔ `/blog/anythingllm-chatear-con-pdf/` (09-12-2026) ·
  ✔ `/blog/odysseus-pewdiepie-ia-gratis/` (reescrito el 30-11-2026) · ✔ `/blog/2026-07-17-hermes-agent-chino/` (revisado el 26-10-2026)
- **Cola:**
  - [x] ✔ (26-10-2026) Pilar: «IA local en español» → `/blog/ia-local-sin-internet/` (la ficha `/herramientas/anythingllm/` se puso al día el mismo día: título, datos y preguntas)
  - [x] ✔ (09-11-2026) Ollama o LM Studio: cuál elegir → `/blog/ollama-o-lm-studio/` («Ollama o LM Studio: cuál es mejor
    según tu ordenador»; por casos, tabla punto por punto, requisitos, Claude Code, privacidad, Bionic, los dos a la vez).
    Mejora de la semana: la guía de LM Studio (0.4.28, Bionic, API de Anthropic, preguntas frecuentes).
  - [x] ✔ (22-12-2026, aprobada por Jordi) → `/blog/ordenador-para-ia-local/`. Qué ordenador hace falta para la IA local (memoria y tarjeta gráfica, con las cifras oficiales de cada modelo)
  - [x] ✔ 09-12-2026 (agente de los miércoles) Chatear con tus PDF sin subirlos a internet: `/blog/anythingllm-chatear-con-pdf/`.
    La ficha `/herramientas/anythingllm/` enlaza a la guía; la redirección de la ficha a la guía queda propuesta (decide Jordi).
  - [x] ✔ (21-12-2026) Pasar audio a texto en tu ordenador → `/blog/transcribir-audio-sin-internet/` («Transcribir audio a
    texto sin internet, gratis y en tu PC»; Vibe y noScribe, iPhone, Mac, WhatsApp y Pixel, lo que no sirve, cómo repasar
    el texto). Comprobado: Ollama ya transcribe archivos WAV, pero con `gemma4:e2b` y desde la terminal (no nombra
    `lfm3-audio`); la voz de LM Studio Bionic es solo dictado, que se sepa. Mejora de la semana: Ollama vs LM Studio.
  - [ ] Modelos que funcionan bien en español en local (con datos publicados; nunca «lo hemos probado» sin prueba de Jordi)
  - [x] ✔ (22-12-2026, aprobada por Jordi) → `/blog/ia-movil-sin-internet/`. Idea (26-10-2026): IA sin internet en el móvil (Google AI Edge Gallery, AnythingLLM Mobile). El autocompletado de
    Google en España y México sugiere «ia local android», «ia sin internet apk» e «ia sin internet para celular»; hoy es
    solo una fila de la tabla del pilar.
  - [ ] Idea (26-10-2026): crear imágenes en tu ordenador. «ia local para generar imagenes» sale en el autocompletado,
    pero pide tarjeta gráfica potente y en Ollama aún es experimental y solo en Mac: mirar antes si hay algo concreto
    que contar.
  - [ ] Idea (09-11-2026): LM Studio Bionic, el agente gratis con modelos locales. «lm studio vs bionic» sale en el
    autocompletado de España y México; hoy es un apartado de la guía de LM Studio y de la comparativa. Solo si hay
    ayuda oficial con pasos (proyectos, sesiones, documentos) para contar algo más que esos apartados.

## Grupo C · Prompts y el generador — CUIDAR (mejorar lo que hay, poco nuevo)
- **Pilar:** `/herramientas/generador-prompts/` (sale en la posición 1-2 para «páginas para crear prompts»). Se mantiene
  la herramienta arriba y debajo se añade una guía corta (cómo hacer un buen prompt, 5 ejemplos, errores típicos; 600-900
  palabras con fuentes oficiales).
- **Apoyos que ya hay:** ✔ `/blog/2026-07-16-prompts-secretos-web/` · ✔ `/blog/2026-07-22-nano-banana-1000-prompts/` (revisado el
  02-11-2026 con la guía oficial de Google) ·
  ✔ `/herramientas/evaluador/`
- **Cola:**
  - [x] ✔ (26-10-2026) Pilar: la guía corta debajo del generador (cómo hacer un buen prompt, 5 ejemplos, errores típicos,
    3 preguntas frecuentes; unas 800 palabras)
  - [ ] Como mucho uno nuevo: «Cómo hacer un prompt: guía con ejemplos». Los «prompts para fotos», no (ganan las apps).
    Nota (26-10-2026): la guía del generador ya responde a esto; propuesta a Jordi de no escribirlo aparte y decidir con
    datos en diciembre.

## Grupo D · IA en casa sin nube — PUENTE (después de A y B)
- Solo IA: asistente de voz, Home Assistant con IA local, avisos al móvil sin servicios de pago. **Nada de energía solar,
  baterías ni vida sin red**: eso irá, si acaso, a otra web más adelante (lo decidió Jordi el 18-10-2026).
- Solo con pruebas reales de Jordi (capturas y datos suyos): sin ellas no se escribe.
- **Cola:**
  - [ ] Pilar: «Asistente de voz con IA en casa, sin nube»
  - [ ] Home Assistant con IA local
  - [ ] Un asistente con un móvil viejo (contado con capturas y datos de Jordi)
  - [ ] Avisos de casa al móvil sin servicios de pago

## Grupo E · Quitar la IA que no pediste — PRUEBA (abierto el 14-11-2026)
- Lo abrió el 🌐 especialista el 14-11-2026 con permiso de Jordi («sí, si lo dicen vuestros datos», 13-11). Datos: el
  autocompletado de Google (12-11, España y México) llena las 10 sugerencias de «desactivar ia de google», «desactivar
  meta ai whatsapp» y «como quitar la ia de» (whatsapp, google, móvil, chrome, pinterest, instagram); en Bluesky en
  español, 4 publicaciones en 48 h pidiendo quitarla (📣 Redes, 11-11).
- **Lo que hay arriba (mirado el 14-11-2026):** medios grandes (Xataka, Hipertextual, OCU, Infobae, El Cronista, La
  Nación, Diario de Cuyo con 7 notas casi iguales) y blogs. Se contradicen: muchos titulan «cómo desactivar» Meta AI en
  WhatsApp cuando no hay forma oficial de quitarla (solo archivar o borrar el chat); en Google no hay interruptor para
  los resúmenes de IA (solo la pestaña «Web» o el parámetro udm=14); en Gmail apagar las «funciones inteligentes» quita
  también cosas viejas; Pinterest y DuckDuckGo sí tienen ajustes (verás «menos» IA; noai.duckduckgo.com).
- **En qué les ganamos:** una sola página con una tabla por aplicación —**se puede apagar / solo se puede reducir u
  ocultar / no se puede**— con el enlace a la ayuda OFICIAL de cada empresa y la fecha de consulta; sin «por qué te
  conviene hacerlo ya» (sin miedo ni sensacionalismo). La repasa el repaso del día 20 (los menús cambian).
- **Es una prueba de 1 pieza:** no quita turno a A y B. El lunes 23-11-2026 (o el siguiente lunes libre) el pilar ocupa
  el hueco del artículo nuevo; la mejora de esa semana sigue en su grupo.
- **Cómo se decide si sigue** (lo mide el 🌐 especialista con `latest_28d.json`): a las 4 semanas de entrar en Google,
  ≥ 100 apariciones en 28 días → se abren los apoyos de la cola; < 30 → se cierra el grupo y la página se queda como está.
  En medio, 4 semanas más.
- **Fuentes para el pilar:** `docs/grupo-e-fuentes.md` (15-11-2026): ayuda oficial por aplicación, punto de partida;
  comprobar cada fila el día de escribir.
- **Cola:**
  - [x] ✔ (23-11-2026) Pilar → `/blog/como-quitar-la-ia/` («Cómo quitar la IA de WhatsApp, Google y Gmail»; tabla
    se puede / solo reducir / no se puede, con la ayuda oficial de WhatsApp, Instagram, Gmail, Google, Chrome, Android,
    Pinterest y DuckDuckGo). Añadido a «Empieza aquí» (`src/lib/pilares.ts`). La prueba de 4 semanas cuenta desde que
    entre en Google.
  - [x] ✔ (14-12-2026, adelantado por el vigía con datos: el pilar ya tenía 3.040 apariciones y 8 clics en 28 días, 30
    veces el umbral de 100, a dos semanas del plazo del 28-12) Apoyo: Meta AI en WhatsApp, ampliado con Muse →
    `/blog/quitar-muse-whatsapp/` («Cómo quitar Muse de WhatsApp y qué hacer con Meta AI»; desconectar Muse y borrar su
    chat, Restablecer Muse, entrenamiento, conectores, suscripción, Meta AI en grupos, quien no usa Muse). Fuente clave: la
    ayuda de WhatsApp sobre Muse (faq.whatsapp.com/1516007700293140 y /1135041965850388, con `?cms_platform=android`).
    Mejora de la semana: el pilar (Muse en la tabla, quitar Meta AI de un grupo, Instagram al día; fuentes comprobadas
    el 14-12). Si Jordi no quería adelantar los apoyos, se para en el pull request de esta semana.
  - [x] ✔ (21-12-2026, encargo suelto aprobado por Jordi; primera pieza de `docs/plan-directorio-ia.md`) Apoyo: Gemini en el
    móvil → `/blog/quitar-gemini-movil/` («Cómo quitar Gemini del móvil Android, paso a paso»; asistente, botón de encendido
    en Samsung, Xiaomi y Motorola, «Hey Google», la app, Mensajes, qué se pierde, historial). Se queda con «desactivar /
    desinstalar / quitar gemini» en el móvil; el coche sigue en `/blog/gemini-android-auto/`. Sin páginas por marca.
  - [x] ✔ (22-12-2026, aprobada por Jordi) Apoyo: TikTok y tus vídeos para entrenar su IA → `/blog/tiktok-entrenar-ia-videos/` (términos del
    14-01-2027: repasarla ese día).
  - [ ] Apoyo: Google sin IA: buscar sin resúmenes ni modo IA en el móvil y en el ordenador. Nota (14-12-2026): el pilar
    ya sale por «como deshacer el modo ia» (32 apariciones en 28 días, posición 9,5) y «como desactivar la ia de google»
    (22, posición 7,8-8,1) sin clics.

## Prueba de 1 pieza · Gemini en Android Auto (30-11-2026)
- Encargo del 🌐 especialista con el sí de Jordi (28-11-2026), `docs/encargo-semanal-2026-11-30.md`.
- [x] ✔ (30-11-2026) `/blog/gemini-android-auto/` («Gemini en Android Auto: cómo activarlo y si se puede quitar»;
  requisitos, países con las listas oficiales de Android Auto y de la app Gemini, cómo se activa, tabla de qué se puede
  quitar, Google integrado, aviso de seguridad de Google). Enlazada desde Gemini en Google Maps y desde el pilar E.
- Cómo se decide (lo mide el especialista): a las 4 semanas de entrar en Google, ≥ 100 apariciones en 28 días → grupo
  «IA al volante»; < 30 → se queda como está.
- Ojo: la ayuda de Google se contradice sobre volver al Asistente (16938321 dice que ya no se puede; 14554984 aún da los
  pasos). Revisarlo en el repaso del día 20, también en el pilar E.

## Agente de los miércoles (desde el 02-12-2026; Jordi, 30-11)
- Alterna A (calculadora «¿Qué IA puede mover tu ordenador?») y B (guía de destino del corto dc que más se dispare).
- **La calculadora YA EXISTE** (`/herramientas/ia-local-mi-ordenador/`, 02-11-2026): A es mejorarla, nunca crear otra.
- 02-12-2026: toca A. Encargo del 🌐 especialista: `docs/encargo-miercoles-2026-12-02.md`.
- 09-12-2026: iba B (guía de la canción tarareada), pero **Jordi dijo NO el 09-12-2026: no proponerla ni escribirla**.
  Ese día el agente hace un apoyo del Grupo B: «Chatear con tus PDF sin subirlos» (`docs/encargo-miercoles-2026-12-09.md`).
- 16-12-2026: A hecha: resumen «qué cabe según tu memoria» visible sin el formulario, 9 tamaños para programar
  (Qwen2.5-Coder, Qwen3-Coder, Devstral Small 2, Qwen3-Coder-Next), contexto máximo de cada modelo y filtros nuevos
  (`docs/informes/miercoles-2026-12-16.md`).
- 23-12-2026: tocaba B, pero el corto que mejor fue no tiene guía: A hecha. La calculadora deja elegir la gráfica por su
  nombre (`src/data/graficas.ts`; `docs/informes/miercoles-2026-12-23.md`). 30-12-2026: B.

## Fuera de los grupos (no se escribe nada nuevo)
- Oficina (Excel, presentaciones, reuniones, pendientes): ganan los que venden. Solo lo cuida el agente de los jueves.
  - ✔ (28-12-2026) `/blog/ia-organiza-pendientes/` reescrita por el agente del lunes, que esa semana no tenía página nueva (título nuevo;
    medir hacia el 25-01-2027).
- IA china, «IA gratis», crear apps, novedades sueltas: caducan en semanas. Se cuida lo que ya tiene apariciones.
- Emergent: Google lo sacó de su índice (informe del 26-10-2026). Jordi decide el 26-10-2026: noindex al artículo
  `/blog/crear-app-web-ias-chinas-open-source/` (también en `src/data/poda-seo.json`).
- Las novedades (martes y viernes) solo si caen dentro de un grupo; si no, no se escriben.

## El ritmo
- **Semana 1** (desde el 19-10-2026): este mapa, el pilar A y la limpieza de páginas finas (un pull request aparte
  que aprueba Jordi).
- **Semana 2:** el pilar B y la guía del generador (pilar C).
- **Semanas 3-12:** **2 piezas por semana**, siempre dentro de los grupos: normalmente **1 apoyo nuevo y 1 mejora o
  fusión** de una página del mismo grupo, alternando A y B (D cuando A y B tengan su pilar).
- Al acabar cada pieza, marcarla aquí con ✔ (y la fecha). Las ideas nuevas van al final de su cola, sin escribirlas:
  Jordi las ve en el pull request.
- Avisar a Google: desde el 19-10-2026 el sitemap se reenvía solo a Search Console después de cada publicación
  (`deploy.yml` → `scripts/gsc_enviar_sitemap.py`; el robot tiene «Acceso total»). El botón «Solicitar indexación» no
  tiene API: no se le pide a Jordi cada semana. Solo si un artículo lleva más de 14 días fuera de Google (lo dice
  `latest_indexacion.md`), el informe lo apunta y Jordi (o Jarvis con el navegador compartido) lo pide a mano.

## Cómo se mide
Siempre **28 días contra 28 días**, **por grupos y por páginas** (no por búsquedas sueltas: Google esconde la mayoría).
El informe de los lunes guarda `data/gsc_weekly/latest_28d.json`, `latest_90d.json` y `latest_indexacion.json` (qué
páginas están en Google).

**Qué se mide de cada grupo:** apariciones, clics, posición media, cuántas de sus páginas tienen al menos una aparición y
cuántas están en Google. Y de toda la web: páginas en Google y páginas «rastreada: actualmente sin indexar».

**Punto de partida** (28 días del 18-09 al 15-10-2026; en Google, a 18-10-2026):

| Grupo | Apariciones | Clics | Posición | Páginas con apariciones | En Google |
|---|---|---|---|---|---|
| A · Claude | 393 | 8 | 7,7 | 4 de 6 | 4 de 6 |
| B · IA en tu ordenador | 29 | 0 | 8,1 | 5 de 9 | 5 de 9 |
| C · Prompts | 83 | 3 | 4,0 | 3 de 4 | 3 de 4 |
| Toda la web | 1.619 | 19 | — | — | 92 de 110 (6 «rastreada sin indexar») |

Para medir, cada grupo cuenta sus páginas de arriba (pilar y apoyos, ✔ o nuevos) y, mientras existan, sus fichas:
A `/herramientas/claude/`; B `/herramientas/ollama/`, `/herramientas/anythingllm/`, `/herramientas/casos/para-ia-local-abierta/`.

**Cuándo se compara:**
- Antes: 28-09 → 25-10-2026.
- **Primera comparación: hacia el 21-12-2026** (los 28 días que acaban 8 semanas después de empezar). Antes no se nota:
  las páginas nuevas tardan en entrar.
- Revisión grande: a las 12 semanas (~18-01-2027). Ojo con Navidad: esos días se busca menos.

**Objetivos a 12 semanas:**
- grupos A y B juntos: de ~420 a **más de 1.000 apariciones en 28 días**, y de ~8 a **25 clics o más**;
- todo artículo nuevo, en Google en **14 días como mucho**;
- menos de 5 páginas «rastreada: actualmente sin indexar».

**Cada cuánto se mira:**
- cada lunes, una línea por grupo en el informe del agente (sin sacar conclusiones con una semana);
- cada mes (día 20), la tabla por grupos en `docs/repaso-mensual/` y la lista de páginas sin apariciones en 3 meses;
- a las 12 semanas decide Jordi: el grupo que no haya doblado sus apariciones se cambia; si va bien, se sube el ritmo.

## Herramientas del mes (plan de crecimiento, 02-11-2026)
Una al mes, el primer lunes, en lugar de la mejora de esa semana (`docs/AGENTE-SEMANAL.md`, paso 3). Son herramientas que
se usan en la propia web, gratis, sin registro y sin IA por detrás, con datos oficiales y la fecha de consulta.
- [x] ✔ (02-11-2026) Grupo B: «¿Qué IA local puede mover tu ordenador?» → `/herramientas/ia-local-mi-ordenador/`
  (datos en `src/data/ia-local-modelos.ts`; enlazada desde el pilar B y desde `/herramientas/`).
- [x] ✔ (07-12-2026) Grupos A y C: «Planes gratis de IA: qué te dan hoy» → `/herramientas/planes-gratis-ia/` (datos en
  `src/data/planes-gratis-ia.ts`; enlazada desde `/herramientas/`, el pilar A y el generador de prompts). Hecha la
  fusión: `/blog/alternativas-gratis-chatgpt-2026/` y `/blog/ia-gratis-silicon-valley/` redirigen a ella y sus enlaces
  internos apuntan a la herramienta. Lo que se pedía: Tabla viva de los planes gratis de ChatGPT, Claude, Gemini,
  Copilot, DeepSeek y Mistral, con límites, precio en euros y disponibilidad en cada país hispanohablante. La revisa el
  repaso del día 20.
  **Al publicarla (aprobado por Jordi el 05-12-2026, mejora 3 del repaso a fondo):** juntar en ella
  `/blog/alternativas-gratis-chatgpt-2026/` (9 apariciones en 28 días, «rastreada: sin indexar», datos del 06-10). Pasar
  lo que siga siendo cierto, comprobado de nuevo con su fuente; redirigir con `"/blog/alternativas-gratis-chatgpt-2026/":
  "/herramientas/<slug>/"` en `src/data/poda-seo.json` (y dejar el `.astro` como `return Astro.redirect(...)`, igual que
  `qwen-code-agent-terminal`); cambiar también `ia-gratis-silicon-valley.astro`, que hoy redirige a ella, para que vaya
  directo a la herramienta; y cambiar sus ~27 enlaces internos. No se hizo el 05-12 porque la herramienta aún no existía.
- [ ] Grupo A: «¿Me compensa pagar?». Dices qué haces y cuánto, y te dice si basta el plan gratis o qué plan conviene,
  según los límites oficiales.
- [ ] Grupo C: plantillas por tarea dentro del generador de prompts (correo, estudiar, Excel, viajes). Van dentro de la
  herramienta, no como páginas sueltas.

## Ideas para más adelante (no escribir sin que entren en un grupo)
- ~~Idea «quitar la IA que no pediste» (12-11-2026)~~ → es el **Grupo E** desde el 14-11-2026.
