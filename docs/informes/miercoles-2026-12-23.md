# Agente de los miércoles · 23-12-2026 (4.º turno)

**Esta semana: tarea A (la calculadora), aunque tocaba B.** El corto con más vistas de la tabla del marcador del 21-12 es
«¿El celular en silencio y no lo encuentras?» (8.506 vistas, 08-12) y figura **«sin guía»**: el encargo dice que entonces se
hace A. El segundo (6.992) lleva a Gemini en Android Auto, que mañana tiene turno con el agente de los jueves.
**El miércoles 30-12 toca B**; si el mejor corto vuelve a no tener guía, A otra vez.

## Por qué este cambio

- La calculadora, 28 días hasta el 18-12: **241 apariciones, 7 clics (2,9 %), posición 6,9** (en los 28 días anteriores, 7 y 0).
  Última semana: 54 y 3; la anterior, 103 y 4. Google esconde sus búsquedas: no se ve ninguna.
- Ayer se amplió mucho (pull request #127), así que no se ha rehecho nada ni se han cambiado las cuentas.
- Faltaba un paso para quien no sabe de ordenadores: pedía «los GB de la gráfica», y mucha gente solo sabe que tiene «una
  RTX 4060». El vigía propone para el viernes 25 un corto («¿Ordenador nuevo?») que lleva a esta página.

## Qué se ha hecho

1. **Elegir la tarjeta gráfica por su nombre.** 114 opciones (NVIDIA y AMD Radeon, de sobremesa y de portátil); la página
   pone los GB sola. Si después se cambian los GB a mano, manda lo puesto a mano. El enlace para compartir la recuerda, y
   los enlaces de antes siguen funcionando.
2. **Tabla «Tu tarjeta gráfica, por su nombre»**, que se lee sin tocar el formulario, y el aviso de los portátiles: con el
   mismo nombre pueden llevar menos memoria (la RTX 4070, 12 GB en sobremesa y 8 en portátil).
3. **«Cómo ver la memoria de tu ordenador»** en Windows y Mac, con fuentes de Microsoft y Apple (antes no se citaban), y qué
   pasa con la gráfica integrada.
4. **Frases que se quedaron viejas al ampliar la calculadora ayer** (pendientes del #127): cuatro guías decían que solo usa
   cifras de Ollama o solo dos familias. Corregidas, sin tocar su fecha. También la tarjeta de `/herramientas/` y `llms.txt`.

Título, descripción, dirección y cuentas de la calculadora, **sin tocar**. Datos nuevos en `src/data/graficas.ts`.

## Comprobaciones

- `node scripts/comprobar_calculadora.mjs` (47 tamaños y, desde hoy, también las gráficas), `npm run type-check` y
  `npm run build`: sin errores.
- Probada en el navegador, en móvil y ordenador, en claro y en oscuro: elegir gráfica, cambiar los GB a mano, enlace nuevo y
  enlace antiguo. Sin errores y sin nada que se salga por los lados.

## Juez de fuentes

Un subagente que no escribió la página abrió las fuentes y comparó las 94 gráficas que había con un programa: **ninguna cifra
distinta** (Intel no le dejó entrar). Una vuelta, siete avisos:

1. Las Radeon de portátil y la RX 6500 XT faltaban con un motivo falso (AMD sí da su memoria): **arreglado**, añadidas 18 de
   portátil y las dos versiones de la 6500 XT. Datos leídos otra vez en la web de AMD; el juez no ha revisado estas 20.
2. No se decía que faltan las Radeon anteriores a la RX 6000: **arreglado**.
3. El motivo de las NVIDIA que faltan no era exacto: **arreglado** (son las comparativas las que no lo dan).
4. «Entran enteros hasta…» no era el máximo de todos los modelos: **arreglado** (ahora dice «de Gemma 4 y Qwen 3.5»).
5. El Administrador de tareas enseña la memoria usada y la total: **arreglado** (quedarse con el segundo número). La fuente dice
   que ahí sale la usada; el formato con dos números no sale en ella.
6. «90 gráficas» en `llms.txt` no cuadraba: **arreglado** («más de 100»).
7. Menores: Mac con Intel, «cuando la da» en Ollama o LM Studio y enlace a qué gráficas usa Ollama, **arreglados**. La
   descripción de la página aún dice «con cifras de Ollama»: **no, porque** hoy no se tocan títulos ni descripciones.

## Lo que no se pudo comprobar

- **Intel Arc:** la web de Intel devuelve un error (403) a los robots. No están en la lista, y la página lo dice.
- **GTX 10 y anteriores, y GTX 16 y RTX 20 de portátil:** las tablas de NVIDIA abiertas hoy no dan su memoria. Fuera.
- **Radeon anteriores a la serie RX 6000:** AMD solo da el máximo y puede haber versiones con menos memoria. Fuera.
- **Las cifras de los modelos** son las del 22-12 (ayer): hoy no se han vuelto a abrir.
- No se ha probado ningún modelo en ningún equipo.

## Para otros agentes

- **`/blog/qwen-4-en-tu-ordenador/`** da 21,5 GB como lo que se descarga en LM Studio. Es la memoria mínima: el archivo pesa unos
  36 GB (lo avisó el #127). Está en el texto y en una imagen; es arreglo del lunes o de novedades.
- **Mapa del sitio sin fecha en las herramientas:** Google no lee la calculadora desde el 27-11 y ha cambiado cuatro veces.
  Se arregla en `astro.config.mjs`, que los agentes no tocan (decisión 2 de `docs/repasos/2026-12-22-tecnica.md`).

## Para Jordi

- Después de publicar, **«Solicitar indexación»** de `/herramientas/ia-local-mi-ordenador/` en Search Console, si no lo ha hecho ya.

## Páginas tocadas

- `/herramientas/ia-local-mi-ordenador/`
- `/herramientas/` (solo la tarjeta de la calculadora)
- `/blog/ia-local-sin-internet/` (una frase)
- `/blog/ollama-o-lm-studio/` (una frase)
- `/blog/anythingllm-chatear-con-pdf/` (una frase)
- `/blog/qwen-4-en-tu-ordenador/` (una frase)
- `/llms.txt` (solo la línea de la calculadora)
