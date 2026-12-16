# Agente de los miércoles · 16-12-2026 (3.er turno)

**Esta semana: tarea A (la calculadora).** El 09-12 se hizo un apoyo del Grupo B por encargo (en lugar de B), y el
informe de ese día dejaba escrito «el 16-12 toca A». No había encargo del especialista para hoy.
**El miércoles 23-12 toca B** (guía del corto que mejor fue; ver abajo).

## Por qué (Search Console)

- La calculadora `/herramientas/ia-local-mi-ordenador/` (informe del 14-12, 28 días al 11-12): **194 apariciones,
  4 clics (2,1 %), posición 6,7**. El 27-11 tenía 22 apariciones y 0 clics. Última semana: 103 apariciones y 4 clics
  (la anterior, 69 y 0). Pasa de sobra la meta del especialista (≥ 100 en 28 días → seguir mejorándola).
- Google esconde casi todas sus búsquedas; la única visible es «que modelo de ia puedes correr en mi pc» (posición 5,5).
  En el grupo B salen además «ia offline para pc», «ia local pc», «ia local llama» y «ollama ps».
- Por eso hoy: que la respuesta («con tu memoria cabe esto») se lea **sin tocar el formulario** (también para Google), y
  las dos ideas que dejaron apuntadas los turnos del 02-12 y el 09-12: **modelos de programación y contexto**, solo con
  fuente.

## Qué se ha hecho

Solo se han tocado la calculadora, su archivo de datos, la tarjeta de `/herramientas/` y su línea de `llms.txt`.
Título y descripción, **sin tocar** (la descripción cambió el 02-12: menos de 3 semanas).

1. **«En resumen» arriba del todo y tabla «Qué cabe según tu memoria».** Se calculan al construir la web con los mismos
   datos y reglas de la calculadora (cifra más alta de Ollama; 4 GB de margen en la RAM y 1 GB en la gráfica): con 8,
   16, 24, 32 y 64 GB de memoria y con gráficas de 8, 12, 16 y 24 GB, el tamaño más grande de Gemma 4 y Qwen 3.5 y el
   de cada modelo de programación. Si cambia una cifra en `src/data/ia-local-modelos.ts`, el resumen cambia solo.
2. **9 tamaños nuevos de 4 familias para programar** (de 31 a 40 tamaños y de 11 a 15 familias), cada uno descrito
   como modelo para programar en su página de la biblioteca de Ollama: Qwen2.5-Coder (0.5b a 32b, 0,4-20 GB),
   Qwen3-Coder 30b (19 GB), Devstral Small 2 24b (15 GB, lee imágenes) y Qwen3-Coder-Next (52 GB). Todos se descargan
   en `Q4_K_M` por defecto (etiqueta con el mismo identificador). Se deja fuera Qwen3-Coder 480b (290 GB según Ollama).
3. **Filtro nuevo**: en «Modelos que quieres ver», «Solo los hechos para programar» y «Solo los que leen imágenes». Con el
   de programar sale un aviso: Ollama recomienda al menos 64.000 tokens de contexto para herramientas de programación y
   más contexto pide más memoria (la cifra no la incluye); Qwen2.5-Coder admite como máximo 32K.
4. **Contexto máximo de cada modelo** (de la biblioteca de Ollama: 16K en Phi-4, 1M en Qwen 4), en la tabla del
   resultado y en la tabla completa. Apartado nuevo «El contexto: cuánto texto tiene a la vez»: la tabla oficial de
   Ollama (4K con menos de 24 GiB de gráfica, 32K de 24 a 48, 256K con 48 o más), cómo subirlo y cómo verlo con
   `ollama ps` (columna «CONTEXT»).
5. **Apartado «Para programar: qué modelo y cuánta memoria»** y **2 preguntas frecuentes nuevas** (salen como FAQPage):
   «¿Qué modelo uso para programar en mi ordenador?» y «¿Qué es el contexto y cuánto pone Ollama?».
6. **Datos al día (todas las fuentes abiertas hoy):** las 31 cifras que ya había siguen igual, salvo **Qwen 4**: Ollama
   da ahora 37 GB (el 08-12 daba 36-37 GB). Requisitos de LM Studio y documentación de Ollama, sin cambios. Fecha de
   consulta: 16-12-2026.
7. **«Sigue leyendo»**: enlaces a la guía de Qwen 4 y a la de AnythingLLM.
8. **Otras páginas:** la tarjeta de `/herramientas/` decía «tamaños de Gemma 4 y Qwen 3.5» (pendiente desde el 02-12):
   ahora nombra también Llama, gpt-oss y los modelos para programar. La línea de la calculadora en `llms.txt`, igual.
   Las cajas de `blog/ollama-o-lm-studio` y `blog/ia-local-sin-internet` **no se han tocado** (la segunda tiene turno
   del jueves 17-12).

## Comprobaciones

- `npm run type-check` y `npm run build`: sin errores (132 páginas).
- Probada en el navegador sin pantalla (móvil): Mac de 16 GB; filtro de programar; PC con 32 GB y gráfica de 16 GB;
  filtro de imágenes; una familia de un solo tamaño (se arregló la frase «caben 1 de los 1»). Sin errores en la consola.
- `seo_preflight.py --changed` solo revisa artículos del blog: no aplica. `datos_caducan.py`: ninguna página se pasa.
- Juez de fuentes: ver abajo.

## Juez de fuentes (una vuelta)

Un subagente que no escribió la página abrió las 24 fuentes (todas abren). **Confirmó todas las cifras de los 40
tamaños** (GB, contexto, si leen imágenes y versión por defecto), la tabla de contexto de Ollama, los requisitos de LM
Studio y Ollama y los cálculos del resumen y de las tablas. Respuesta a cada punto:

1. La pregunta frecuente de `Q4_K_M` decía que todo Llama baja en `Q4_K_M` (Llama 3.2 1b baja en `Q8_0`; el cuerpo ya
   lo decía bien): **arreglado**.
2. Los enlaces de Amazon (recuadro de afiliado que ya había) van a amazon.es sin decirlo: **arreglado** («Amazon
   España» en los enlaces y en el texto).
3. En ese recuadro, «suele bastar», «en muchos ordenadores se puede añadir RAM» y «en los Mac con chip Apple no se
   puede» no salían de ninguna fuente: **quitado** (ahora: mirar el manual del equipo).
4. Qwen 4 también tiene «no consta» y no estaba en la lista que lo explica: **arreglado** (texto y comentario del
   archivo de datos).
5. El «En resumen» proponía Qwen2.5-Coder para programar sin decir que su contexto (32K) no llega a lo que Ollama pide
   para agentes: **arreglado** (lo dice en el mismo resumen).
6. «Caben … sin problema» prometía más de lo que se calcula (no incluye el contexto): **arreglado** («sin contar la
   memoria del contexto»).
7. «El de 480b pide como mínimo 250 GB» (ficha) no cuadraba con los 290 GB de su página de etiquetas: **arreglado**
   (la página usa los 290 GB, como en el resto).
8. «En Linux puede hacer falta instalar Vulkan»: la fuente dice que en la mayoría de las distribuciones hace falta:
   **arreglado**.
9. El consejo «empieza por uno pequeño» se repetía: **quitado** de la tabla nueva; se queda en la nota del resultado y
   en el apartado del contexto, donde dice por qué.

## Lo que no se pudo comprobar

- **Cuánta memoria más pide el contexto:** Ollama solo dice que más contexto pide más memoria, sin cifra. La página lo
  dice así y no lo suma.
- **Si la cifra de Ollama es lo que ocupa en disco o la memoria que usa** (columna «Size / Usage»): sigue sin aclararse.
- **Qwen3-Coder-Next** no tiene etiqueta de tamaño en Ollama («latest» y «q4_K_M»): el «80b» sale de su ficha («80B
  total parameters, 3B active per token»).
- No se ha probado ningún modelo en ningún equipo: todo sale de las fuentes.

## Para el próximo turno

- **Miércoles 23-12: toca B.** Mirar el último `docs/marcador/*.md` (tabla «Cortos de las 2 últimas semanas»).
  Recordatorio: la guía de la canción tarareada, NO (Jordi, 09-12).
- Calculadora (siguiente A, 30-12): medir desde que Google la relea. Ideas solo con fuente: LM Studio en Linux ARM64 y
  Windows ARM (su página de requisitos ya lo dice; Ollama, por comprobar) y los modelos de Ollama con versión MLX para
  Mac (Gemma 4 y Qwen 3.5 tienen etiquetas `-mlx` con otra cifra).
- Las cajas de `ollama-o-lm-studio` e `ia-local-sin-internet` siguen diciendo «tamaños de Gemma 4 y Qwen 3.5»: que lo
  cambie quien tenga su turno.

## Páginas tocadas

- `/herramientas/ia-local-mi-ordenador/`
- `/herramientas/` (solo la tarjeta de la calculadora)
- `/llms.txt` (solo la línea de la calculadora)
