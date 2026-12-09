# Agente de los miércoles · 09-12-2026 (2.º turno)

**Esta semana: un apoyo del Grupo B, por encargo** (`docs/encargo-miercoles-2026-12-09.md`). Tocaba B (guía del corto
que más se disparó), pero Jordi dijo NO a la guía de la canción tarareada y el especialista la cambió por «Chatear con
tus PDF sin subirlos a internet». No se ha escrito nada sobre la canción. **El 16-12 toca A (la calculadora).**

## Qué se ha hecho

1. **Guía nueva:** `/blog/anythingllm-chatear-con-pdf/`, «AnythingLLM: chatea con tus PDF sin subirlos a internet»
   (título de 55 caracteres; descripción de 155). Qué es chatear con tus documentos, las dos formas que tiene
   AnythingLLM (adjuntar el texto entero o incrustarlo con RAG), si el PDF sale de tu ordenador (y cuándo sí: si
   conectas un modelo en la nube), qué ordenador hace falta (enlaza la calculadora), los pasos en Mac, Windows y Linux,
   qué hacer si no encuentra la respuesta, qué archivos admite, LM Studio y Ollama como alternativa, si es gratis y 6
   preguntas frecuentes (FAQPage). Portada propia y 3 imágenes (captura oficial de la página de descarga y dos esquemas
   propios).
2. **Enlaces:**
   - Pilar `/blog/ia-local-sin-internet/`: **solo** una línea nueva en su lista «Guías de este tema» (el hueco
     existía). Título, descripción y texto sin tocar.
   - Ficha `/herramientas/anythingllm/`: su primer enlace relacionado lleva ahora a la guía.
3. **`docs/plan-seo.md`:** la pieza marcada con ✔ y la fecha (el agente del lunes 14-12 no debe repetirla).
4. **Guion de reel** en `docs/redes/2026-12-09.md`.

## Para que decida Jordi: la ficha de AnythingLLM

El encargo pedía fusionar la ficha `/herramientas/anythingllm/` con la guía nueva. Hoy las dos páginas responden a lo
mismo («AnythingLLM… cómo usarlo con tus PDF») y pueden competir en Google. **La fusión limpia es una redirección**: una
línea en `src/data/poda-seo.json` (apartado `redirigir`):

    "/herramientas/anythingllm/": "/blog/anythingllm-chatear-con-pdf/"

Así se hizo ya con la ficha de Ollama. Pero eso quita la ficha de la web (deja de generarse) y la ficha tiene
apariciones en Google (6 en los últimos 28 días, posición 5,7; 20 en los 28 anteriores). Como el encargo dice que no se
borre ni se mueva, **no se ha aplicado**: la ficha sigue igual y enlaza a la guía. Si Jordi dice «sí a la redirección»,
el siguiente agente añade esa línea (los enlaces internos se actualizan solos).

## Por qué este tema (demanda)

- `docs/demanda/2026-12-06.md` (Semrush): «anythingllm» **1.900 búsquedas al mes en España** (México sin dato);
  «chatear con pdf» solo 10. Por eso el título empieza por «AnythingLLM» y no por «chatear con PDF».
- En Google (búsqueda en español), los primeros resultados son DataCamp (instalación con Docker), webs de fichas de
  herramientas y una guía para Windows 11. Ninguno explica en sencillo la versión de escritorio actual (1.20.0, con su
  motor propio) ni qué tocar cuando no encuentra la respuesta: ahí está el hueco.

## Comprobaciones

- `seo_preflight.py` con la guía: OK, sin errores ni avisos.
- `npm run type-check` y `npm run build`: sin errores (131 páginas). Enlaces internos de la guía: todos existen.
- `git diff --stat origin/main`: 0 ficheros borrados.
- Juez de fuentes: ver abajo.

## Juez de fuentes (una vuelta)

Un subagente que no escribió la guía abrió las 22 fuentes (todas abren) y el código del repositorio oficial (formatos,
OCR y traducción al español). **Confirmó todo lo demás**: versión 1.20.0, sistemas, sin cuenta, adjuntar por defecto,
umbral del 20 %, 16 GB de RAM y 8 núcleos, gráficas, 16.384 tokens, 25 MB del incrustador, privacidad, borrar desde «Mis
documentos», instalación en los tres sistemas, Pro sin precio, Android, licencia MIT, formatos (.doc no), LM Studio y
Ollama. Sin relleno, sin «lo hemos probado», nada que valga solo en un país. Respuesta a cada punto:

1. Los espacios nuevos empiezan en modo «Agente», no «Chat»: **arreglado** (lo dice y explica dónde está «Consulta»).
2. «Sin internet»: faltaban otras descargas de la primera vez (reordenador de resultados y datos de idioma del OCR):
   **arreglado** en el texto y en la pregunta frecuente.
3. El incrustador no «trocea» los documentos (los convierte para poder buscar): **arreglado** en los 5 sitios.
4. Pro no «solo» quita los límites (también trae funciones futuras) y la frase de lo gratis no era literal:
   **arreglado** («gratis para el 99 % de sus funciones; lo que hoy es gratis lo seguirá siendo»).
5. «AVX2 lo tienen casi todos los procesadores recientes» no lo dice la fuente: **quitado**.
6. «Ampliar el contexto pide más memoria» lo dice Ollama, no AnythingLLM: **quitado** de la parte de AnythingLLM.
7. «Las cifras de Ollama sirven para cualquier programa» no tiene fuente: **arreglado** («son de Ollama, no de
   AnythingLLM: solo como orientación»).

## Lo que no se pudo comprobar

- **No se ha probado AnythingLLM en ningún equipo:** todo sale de su web, su documentación y su repositorio.
- **Los nombres de los menús en español** salen del archivo de traducción del repositorio oficial
  (`frontend/src/locales/es/common.js`); la documentación solo los da en inglés. La guía avisa de que pueden variar.
- **El precio de Pro** no aparece en su documentación.
- **El OCR de PDF escaneados** está en el código (inglés por defecto), no en la documentación; no se sabe si la versión
  de escritorio deja cambiar el idioma desde los menús.

## Para el próximo turno

- **Miércoles 16-12: toca A (la calculadora).** Ideas que ya apuntó el turno del 02-12: campo para el contexto y
  modelos de programación, solo con fuente. Nota de hoy: AnythingLLM da por defecto 16.384 tokens de contexto a su motor
  propio, y recomienda 16 GB de RAM; si la calculadora añade otros programas, ya hay fuente.
- Los textos que enlazan la calculadora con «tamaños de Gemma 4 y Qwen 3.5» siguen igual (ver informe del 02-12).
