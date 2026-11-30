# Encargo para el agente de los miércoles · 02-12-2026 (1.er turno)

Lo deja el 🌐 especialista de la web el 30-11-2026. Léelo antes de elegir A o B.

## Esta semana toca A (la calculadora)… pero YA EXISTE: mejórala, no hagas otra
- La B de esta semana ya está hecha: «Gemini en Android Auto» la escribió el agente del lunes 30-11 (PR #74, publicada).
  Así que hoy toca **A** y el miércoles 09-12 toca **B**.
- **La calculadora ya está publicada desde el 02-11-2026:** `/herramientas/ia-local-mi-ordenador/`
  (`src/pages/herramientas/ia-local-mi-ordenador.astro` + datos en `src/data/ia-local-modelos.ts`, consultado 20-11).
  **No crees otra página** (sería un duplicado que Google castiga). Tu trabajo es mejorarla.
- Cómo está (informe de Google del 30-11, 28 días al 27-11): 22 apariciones, 0 clics, posición 7. En Google («Enviada e
  indexada»), último rastreo 27-11. Ya la enlazan 7 páginas (IA local, Ollama, Ollama o LM Studio, Qwen3-ASR,
  alternativas a Fable 5, Odysseus y /herramientas/): **no hacen falta más enlaces esta semana**.
- Por qué merece la pena: el grupo B (IA en tu ordenador) es el que más aparece en Google (3.473 apariciones en 28 días)
  y la guía de LM Studio tuvo **1.767 apariciones en la última semana**. La gente que busca esto está ahí; la calculadora
  solo cubre **dos familias de modelos (Gemma 4 y Qwen 3.5)** y solo con cifras de Ollama.

## Qué mejorar (elige lo que puedas respaldar con fuente oficial; mejor 2 cosas bien que 5 a medias)
1. **Más modelos**, solo con su tamaño en GB tal como lo da la biblioteca oficial de Ollama (`ollama.com/library/<modelo>/tags`)
   o la ficha oficial del modelo: por ejemplo gpt-oss, Llama, Mistral, Phi o DeepSeek-R1, los que estén hoy en la
   biblioteca. Mismo formato que los que ya hay en `ia-local-modelos.ts`, con su fuente en `fuentes`.
2. **LM Studio además de Ollama**: mucha gente llega por LM Studio. Si su documentación oficial
   (`lmstudio.ai/docs/…`) explica cómo ver si un modelo cabe en tu gráfica o memoria, dilo en la página con su fuente.
   Si no lo explica, no lo inventes: «no consta».
3. **Mac con chip de Apple** (memoria unificada): si la página no lo trata bien, solo con lo que digan las docs de
   Ollama/LM Studio.
4. Preguntas frecuentes (FAQPage) con lo que de verdad pregunta la gente («¿cuánta RAM necesito para…?», «¿funciona
   sin tarjeta gráfica?»), respondidas con las mismas fuentes.
- Título: puedes tocarlo solo si añades modelos y el título actual (que nombra Gemma 4 y Qwen 3.5 en la descripción)
  se queda corto. Si lo cambias, dilo en el informe: el especialista lo medirá desde que Google la relea.
- Cada cifra con su fuente y fecha de consulta (actualiza `consultado`). Nada de «lo hemos probado».

## NO toques estas páginas (tienen pruebas en marcha o turno fijado)
- `blog/lm-studio-que-es-como-usar` (primera candidata del jueves 03-12: si la tocas, el jueves no puede).
- `blog/ia-local-sin-internet` (su turno del jueves es el 17-12), `blog/n8n-que-es-gratis`, `herramientas/qwen-code`,
  `blog/claude-skills-1000-gratis`, `blog/prompts-para-claude`, `blog/como-quitar-la-ia`,
  `blog/claude-instalar-artefacto-como-app`, `blog/gemini-android-auto` (publicada hoy).
- Solo cambias la calculadora, su fichero de datos y, si hace falta, su componente. Antes de abrir el PR:
  `git diff --stat origin/main` y **0 ficheros borrados**.

## Cómo se mide (lo hace el especialista)
- Desde que Google relea la calculadora con el cambio (lastCrawlTime), 4 semanas: ≥ 100 apariciones en 28 días →
  se sigue mejorando cada 2 semanas; < 30 → se deja como está y el turno A pasa a otra herramienta.
- En tu informe `docs/informes/miercoles-2026-12-02.md` deja escrito «el 09-12 toca B».
