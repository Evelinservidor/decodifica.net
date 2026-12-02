# Agente de los miércoles · 02-12-2026 (1.er turno)

**Esta semana: tarea A (la calculadora).** La B ya la hizo el agente del lunes 30-11 («Gemini en Android Auto», PR #74),
así lo dice el encargo `docs/encargo-miercoles-2026-12-02.md`. **El miércoles 09-12 toca B.**

## Qué se ha hecho

La calculadora ya existía (`/herramientas/ia-local-mi-ordenador/`, publicada el 02-11). No se ha creado otra página: se
ha mejorado la que hay. Solo se han tocado su página y su archivo de datos.

1. **De 12 a 30 tamaños y de 2 a 10 familias.** Antes solo Gemma 4 y Qwen 3.5. Ahora también gpt-oss (OpenAI),
   Llama 3.2 y 3.1 (Meta), DeepSeek-R1, Ministral 3 y Mistral Small 3.2 (Mistral AI), Phi-4 y Phi-4 mini (Microsoft).
   Cada cifra sale de la página «tags» de cada modelo en la biblioteca oficial de Ollama (consultada hoy). Se dejan fuera
   los tamaños de más de 100 GB (Llama 3.1 405b, DeepSeek-R1 671b, Llama 4). Las cifras de Gemma 4 y Qwen 3.5 se han
   vuelto a comprobar: no han cambiado.
2. **Qué versión (cuantización) se descarga.** Para cada tamaño nuevo, la tabla dice la versión que Ollama descarga por
   defecto (`Q4_K_M` en Llama, DeepSeek-R1, Mistral, Phi y Qwen 3.5 122b; Llama 3.2 1b, `Q8_0`): es la etiqueta con el mismo identificador en su biblioteca. En
   Gemma 4, gpt-oss y el resto de Qwen 3.5 pone «no consta» (Ollama no da la etiqueta equivalente). También dice qué modelos leen
   imágenes.
3. **Filtro por familia** («Modelos que quieres ver»), para que la tabla de 30 filas no abrume. La sugerencia «para
   empezar» sigue saliendo de Gemma 4 y Qwen 3.5, como antes.
4. **Apartados nuevos con fuentes oficiales:**
   - «Qué versión elegir: qué significa Q4_K_M» (documentación de LM Studio: la «Q» es compresión, elegir 4 bits o más;
     ejemplo con cifras de Ollama: Qwen 3.5 9b ocupa 6,6 GB en q4_K_M, 10 GB en q8_0 y 19 GB en bf16).
   - «Con LM Studio: cómo saber si cabe»: LM Studio **no publica** una tabla de memoria por modelo (se dice así); sí
     explica cómo calcular la memoria sin cargar el modelo (`lms load --estimate-only`), que reparte solo el modelo
     entre gráfica y memoria, cómo forzarlo con `lms load --gpu` y que en los Mac con chip Apple usa también MLX.
   - Gráficas: además de las NVIDIA y AMD de su lista, Ollama usa otras (Intel, por ejemplo) con Vulkan en Windows y Linux.
   - Mac con chip Apple: memoria compartida; Ollama usa procesador y gráfica en los chips M (su página de macOS).
5. **Cuatro preguntas frecuentes nuevas** (salen también como FAQPage): «¿Funciona sin tarjeta gráfica?», «¿Cómo sé si
   el modelo va en la gráfica o en el procesador?» (`ollama ps`), «¿Cuánta memoria necesita gpt-oss?» y «¿Qué significa
   Q4_K_M?». La de «¿Cuánta RAM necesito?» ahora nombra los modelos pequeños de todas las familias.
6. **Descripción cambiada; título, no.** Antes: «Dinos tu memoria RAM y tu tarjeta gráfica y te decimos qué tamaños de
   Gemma 4 y Qwen 3.5 caben, con las cifras oficiales de Ollama. Gratis y sin registro.» Ahora: «Pon tu RAM y tu tarjeta
   gráfica y mira qué modelos caben: Gemma 4, Qwen 3.5, gpt-oss, Llama, DeepSeek-R1 y más, con cifras de Ollama.
   Gratis.» (141 caracteres). El título («¿Qué IA local puede mover tu ordenador? Calculadora») no nombraba modelos y
   sigue sirviendo: el especialista puede medir desde que Google relea la página.

## Por qué

- La calculadora (28 días al 27-11): 22 apariciones, 0 clics, posición 7, ya en Google. El grupo B es el que más
  aparece (3.473 apariciones en 28 días).
- En las búsquedas de esos 28 días hay preguntas que la página no respondía: «ia local llama», «qué especificaciones
  necesita una laptop para trabajar con ia local», «ia local que consuma pocos recursos».

## Comprobaciones

- `npm run type-check` y `npm run build`: sin errores (127 páginas).
- Probada en el navegador sin pantalla (móvil): Mac de 8 y 16 GB, PC con 32 GB y gráfica de 16 GB, filtro DeepSeek-R1.
  Sin errores en la consola; resultados coherentes con las cifras (por ejemplo, gpt-oss 20b cabe en una gráfica de 16 GB).
- `seo_preflight.py --changed` solo revisa artículos del blog: no aplica a esta página.
- Juez de fuentes: ver abajo.
- `git diff --stat origin/main`: 4 archivos cambiados (página, datos, este informe y `_ESTADO.md`), 0 borrados.

## Juez de fuentes (una vuelta)

Un subagente que no escribió la página abrió las 19 fuentes (todas abren). **Confirmó todas las cifras en GB, las
versiones por defecto y los requisitos de LM Studio y Ollama.** Respuesta a cada punto:

1. «Ollama solo usa las gráficas NVIDIA y AMD de su lista»: su página de hardware dice que en Windows y Linux también usa
   otras gráficas con Vulkan (Intel incluidas). **Arreglado** (texto, aviso y la opción del formulario).
2. El corte de «4 GB o menos» con 8 GB parecía de Ollama o LM Studio: **arreglado** (dice que es el margen de Decodifica).
3. El criterio de «para empezar» no se explicaba: **arreglado** (la página dice que es un criterio nuestro y cuál).
4. «En el buscador los verás marcados» (MLX/GGUF): la fuente no lo dice. **Quitado.**
5. Qwen 3.5 122b sí tiene versión por defecto (`Q4_K_M`): **arreglado.**
6. «Casi todos los modelos nuevos» se entendía al revés: **arreglado** (ahora nombra las familias).
7. Faltaba `lms load --estimate-only`, que calcula la memoria sin cargar el modelo: **añadido** (y la fuente apunta a la
   dirección actual de la página, `docs/cli/local-models/load`).
8. Ubuntu posterior a la 22 «poco probado» en LM Studio: **añadido.**
9. «4.000 tokens» por «4k / 4096»: redondeo correcto, no se cambia.
10. Preguntas frecuentes que repiten el texto: **no, porque** son las preguntas que hace la gente en Google y salen
    como FAQPage; las respuestas son cortas y remiten al mismo dato. Sí se quitó la frase «Los de 24b o más pasan de
    14 GB», que no respondía a la pregunta.

## Lo que no se pudo comprobar

- **Si la cifra de Ollama es lo que ocupa en disco o la memoria que usa**: su columna se llama «Size / Usage» y no lo
  aclara. La página lo sigue diciendo así y usa la cifra más alta.
- **Cuánta memoria pide cada modelo en LM Studio**: su documentación no lo dice; la página lo deja claro («no son cifras
  de LM Studio»).
- El índice de la documentación de LM Studio (`llms.txt`) dice que `lms get --yes` elige «la cuantización recomendada
  para tu equipo», pero la página oficial de `lms get` ya no lo dice: **no se ha puesto**.
- No se ha probado ningún modelo en ningún equipo: todo sale de las fuentes.

## Para el próximo turno

- **Miércoles 09-12: toca B** (guía de destino del corto que más se haya disparado en las últimas 2 semanas;
  `docs/redes/` y `docs/marcador/`). No repetir «Gemini en Android Auto».
- La calculadora vuelve a tocar el 16-12 (A). Ideas, solo si las respalda una fuente: un campo para el contexto
  (Ollama: 4.000 tokens con menos de 24 GB de gráfica), y modelos de programación.
- Dos textos que enlazan la calculadora dicen aún «tamaños de Gemma 4 y Qwen 3.5» (siguen siendo ciertos, pero se
  quedan cortos): la tarjeta de `/herramientas/` y la caja de `blog/ollama-o-lm-studio` y `blog/ia-local-sin-internet`.
  No se tocan hoy (el encargo solo permite la calculadora y `ia-local-sin-internet` tiene turno el 17-12): que los
  cambie quien tenga su turno.
