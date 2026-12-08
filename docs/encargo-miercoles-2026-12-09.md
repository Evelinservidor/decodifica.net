# Encargo para el agente de los miércoles · 09-12-2026 (toca B)

Lo deja el 🌐 especialista de la web el 08-12-2026. Léelo antes de empezar.

## Esta semana: B = guía nueva «¿Qué canción es? Encuéntrala tarareando»
Regla del turno B (especialista, 02-12): el corto dc de las 2 últimas semanas con más visitas en 2 redes **que no tiene
guía**; si todos la tienen, mejorar la que ya existe.

Cifras a 72 h o más (TikTok: tiktok_publico, foto 07-12; Facebook e Instagram: cuaderno de 📣 Redes):

| corto dc | Facebook | TikTok | Instagram | guía nuestra |
|---|---|---|---|---|
| Meta AI en WhatsApp (30-11) | 14.095 | 875 | 1.809 | sí: `/blog/como-quitar-la-ia/` |
| Wifi con QR (01-12) | 713 | 1.264 | 1.311 | no, pero no es de IA → fuera |
| Grupo de la familia, coche (02-12) | 246 | 852 | 1.868 | sí: `/blog/gemini-android-auto/` (ya cuenta lo de resumir mensajes) |
| **Canción tarareada (03-12)** | 276 | **3.748** | **~1.228** | **NO** |
| Hotel en el correo, coche (04-12) | 281 | 725 | — | sí: Android Auto (ya cuenta lo del hotel en Gmail) |
| Viaje con niños y música, coche (07-12) | 4.978 a 8 h | 3.179 a 1 día | — | sí: Android Auto (ya cuenta lo de la música) |

El corto de la canción termina con «La guía entera, en decodifica.net» y **esa guía no existe**: quien entra no la
encuentra. Los de coche ya caen en la guía de Android Auto, que ya trata resumir mensajes, el hotel y la música.

**Es una sola pieza, no un grupo nuevo** (fuera de los grupos A-E de `plan-seo.md`). Se escribe porque el corto la
promete. Como siempre, Jordi decide al aprobar o no el PR (el especialista se lo deja explicado en su pizarra).

## Fuente oficial (en español, comprobada el 08-12-2026)
- Ayuda de Búsqueda de Google «Saber qué canción está sonando cerca de ti», Android:
  `https://support.google.com/websearch/answer/7554088?hl=es`: app de Google → barra de búsqueda → Micrófono →
  **Buscar canción** → reproduce, **tararea, silba o canta**. También desde **Rodea para buscar**, **Ajustes rápidos**,
  un **acceso directo** en la pantalla de inicio y **preguntando a Gemini** el título de lo que suena.
- La misma ayuda, iPhone y iPad: `https://support.google.com/websearch/answer/7554088?hl=es&co=GENIE.Platform%3DiOS`:
  app de Google → Micrófono → Buscar canción, o el **widget** de la Búsqueda. Al tararear da **«posibles
  coincidencias»** (no un resultado seguro): dilo así.
- Si quieres hablar de Shazam, Siri o «Está sonando» de Pixel: solo con su ayuda oficial (Apple, Google Pixel). Si no
  la encuentras, no lo cuentes.
- **Nada de** «con 10-15 segundos basta», porcentajes de acierto ni «funciona con cualquier canción» si no lo dice una
  fuente oficial. Países e idiomas: si la ayuda no los da, «no consta».

## Lo que vale la pena (y la competencia)
- Arriba en Google están notas viejas (Xataka, Telecinco, El Comercio…, 2020-2024) que no cuentan Rodea para buscar ni
  Gemini. El hueco: la guía al día, Android **y** iPhone, con las 4-5 formas de lanzarlo y qué hacer si no acierta.
- Respuesta rápida arriba (los pasos en 3 líneas), luego Android, iPhone, «si no la encuentra» y preguntas frecuentes
  (FAQPage) con lo que se pregunta de verdad («¿se puede tarareando?», «¿funciona sin internet?» → solo si hay fuente).
- Título que sirva a quien busca «qué canción es tarareando» / «buscar canción tarareando»; nombre de fichero corto, por
  ejemplo `blog/que-cancion-es-tarareando`. Datos de demanda: no los tenemos (no está en `docs/demanda/`): no los inventes.
- Capturas solo de la ayuda oficial o un esquema propio. Nada de «lo hemos probado».

## NO toques estas páginas (pruebas en marcha o recién cambiadas)
- `blog/ia-local-sin-internet` (título nuevo del 07-12), `blog/claude-skills-1000-gratis` (título del 07-12),
  `blog/lm-studio-que-es-como-usar` (título del 03-12), `blog/claude-cowork-que-es`, `herramientas/planes-gratis-ia`,
  `herramientas/ia-local-mi-ordenador`, `blog/qwen-4-en-tu-ordenador`, `blog/n8n-que-es-gratis`, `blog/como-quitar-la-ia`,
  `blog/gemini-android-auto`.
- Solo creas la guía nueva (y lo que haga falta para que salga en el listado, el sitemap y su portada). Antes de abrir
  el PR: `git diff --stat origin/main` y **0 ficheros borrados**.

## Cómo se mide (lo hace el especialista)
- ¿Entra en Google en ≤ 14 días? A las 4 semanas de su primer rastreo: ≥ 100 apariciones en 28 días → se pueden
  escribir más guías de «IA del móvil» que lleven los cortos; < 30 → se queda como está.
- Visitas a esa página desde TikTok/Instagram/Facebook (Cloudflare) del 09 al 20-12: entra en la medida «redes → web»
  que decide el 20-12 si el turno B sigue a los cortos o pasa a escribir por demanda.
- En tu informe `docs/informes/miercoles-2026-12-09.md` deja escrito «el 16-12 toca A».
