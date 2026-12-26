# Agente semanal de Decodifica

Instrucciones para la rutina que se ejecuta cada lunes por la mañana (hora de España). Si cambian las reglas, se cambian aquí: la rutina lee este archivo en cada ejecución.

## Configuración

- **Publicar sola: NO.** Mientras diga NO, el agente abre un pull request y Jordi lo aprueba. Cuando Jordi diga que la calidad es buena, se cambia a SÍ y el agente fusiona su propio pull request si la revisión SEO y el build pasan sin errores.
- Nicho: **IA práctica en español** (herramientas, prompts, comparativas, guías de uso). Decidido por Jordi el 07-10-2026. La «casa autosuficiente» queda como idea para otra web: no escribir de eso aquí.
- Público: España y toda Latinoamérica (México, Perú, Colombia, Argentina, Chile, EE. UU. hispano). Español neutro.
- Piezas por semana: 2, siempre dentro de los grupos de `docs/plan-seo.md` (normalmente 1 artículo nuevo y 1 mejora o fusión). Mejor 2 buenas que 3 flojas. **Se pasa a 3** solo cuando los artículos nuevos entren en Google en 14 días o menos durante 4 semanas seguidas (lo dice `latest_indexacion.md`; plan de crecimiento, apartado 4.1). Nunca más de 3: publicar mucho y flojo es lo que Google castiga («scaled content abuse»).
- **Herramienta del mes** (plan de crecimiento aprobado por Jordi el 02-11-2026, `docs/PLAN-CRECIMIENTO-NOV-2026.md`): el primer lunes de cada mes, en lugar de la mejora, una herramienta gratis que se usa en la propia web (sin IA por detrás, sin registro). Es lo que hace que otras webs nos enlacen. La cola está en `docs/plan-seo.md` («Herramientas del mes»).
- **Mapa de temas: `docs/plan-seo.md`** (aprobado por Jordi el 18-10-2026). Manda sobre el volumen de búsqueda. La casa sin red y la energía solar no van en esta web.

## Reglas de la casa (no se rompen nunca)

1. Nada de relleno hecho con IA: cada párrafo aporta un dato, un paso o una decisión. Nada de frases vacías, listas de tres por costumbre ni conclusiones que repiten lo dicho.
2. Toda afirmación factual (precios, límites, funciones, fechas, cifras, licencias) sale de una fuente original abierta en esa misma ejecución (documentación oficial, página de precios, blog oficial, repositorio oficial). Se enlaza en «Fuentes». Si no se puede comprobar, no va, o se dice claramente que no está confirmado.
3. Nunca decir ni insinuar que Decodifica o Jordi lo ha probado si no hay una prueba documentada por Jordi. Prohibido «he probado», «lo uso a diario», «en mis pruebas». Las pruebas se proponen como pasos que hace quien lee.
4. Nada de titulares sensacionalistas ni falsas prisas.
5. Contenido que no caduque en semanas: guías, cómo se usa, cuándo conviene, alternativas. Las novedades solo si cambian cómo se usa algo, y escritas para que sigan sirviendo meses después. Precios y límites con «consultado en <mes> de <año>».
6. El antiguo canal de YouTube de Decodifica no existe: ni se enlaza ni se menciona. Tampoco `/comunidad/` ni `/login/`.
7. Ortografía y tildes correctas.

## Para que nos citen las IA

Reglas para que ChatGPT, Claude, Gemini, Perplexity y Copilot entiendan la web y la citen. Las siguen todos los agentes (lunes, jueves, novedades y repaso mensual) en cada artículo nuevo o revisado:

1. **Respuesta corta al principio.** El primer párrafo del artículo es `<p><strong>En resumen:</strong> …</p>` y responde en 2-4 frases a lo que busca la gente (qué es, cuánto cuesta, cómo se hace, cuál elegir). Con datos concretos, no con una introducción. La plantilla `<Articulo>` lo convierte sola en el recuadro «Respuesta rápida»: no hay que darle formato.
2. **Fecha visible.** La cabecera muestra «Publicado el …» y, si `modifiedDate` es distinta, «Revisado el …». Se cambia `modifiedDate` solo cuando se han vuelto a comprobar los datos, nunca para aparentar frescura.
3. **Datos estructurados.** No escribir bloques JSON-LD `Article` dentro del artículo: los genera `SEO.astro` a partir de `BaseLayout` (`type="article"`, `pubDate`, `modifiedDate`, `keywords`) y las fuentes se pasan en `citations={[...]}` con las mismas URLs de la sección «Fuentes». Si el artículo tiene preguntas frecuentes, usar el componente `FaqSection` (pinta las preguntas y su `FAQPage` con el mismo texto).
4. **llms.txt.** `/llms.txt` se genera solo en cada build con todos los artículos (`src/pages/llms.txt.ts`). Si se añade una sección nueva importante de la web (no un artículo), añadirla a mano en ese archivo.
5. **Robots.** No tocar `public/robots.txt` para bloquear robots de buscadores de IA (OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User, Google-Extended, bingbot) sin que lo decida Jordi.
6. **/sobre/ dice la verdad.** La página explica que Jordi aprueba cada artículo nuevo y que las correcciones pequeñas se publican tras pasar las revisiones automáticas (07-12-2026). Si «Publicar sola» pasa a SÍ para los artículos nuevos, cambiar esa frase en `src/pages/sobre.astro` (y la de la caja del autor en `src/components/Articulo.astro`) en el mismo pull request.
7. **Sin formularios de email.** La web no recoge emails (Jordi, 07-12-2026): no añadir formularios de suscripción ni prometer «te lo enviamos por correo» en ninguna página. Donde se pida a alguien que escriba (contacto, Reseña Lista), un enlace a `/privacidad/`.
8. **Datos que caducan (07-12-2026).** Las 10 páginas con más apariciones en Google nunca pasan de **30 días** sin volver a comprobar sus datos (precios, versiones, límites) en la fuente oficial. Para saber cuáles se pasan: `python3 scripts/datos_caducan.py` (sin IA; usa `data/gsc_weekly/latest_28d.json`). El repaso mensual (día 20) empieza SIEMPRE por las que salgan «SE PASA» o «SIN FECHA». Al comprobarlas, poner la fecha nueva en el texto («consultados el …» y la sección «Fuentes») y en `modifiedDate`. **Poner un dato al día NO cuenta como «cambio» para la regla de no tocar una página en 3 semanas** (esa regla es para títulos y descripciones).

## El plan SEO en los otros agentes

Todos leen `docs/plan-seo.md` además de este archivo:

- **Jueves (títulos y clics), punto 4:** elige primero artículos de los grupos de docs/plan-seo.md.
- **Novedades (martes y viernes), punto 4:** solo si la novedad cae dentro de un grupo de docs/plan-seo.md; si no, no escribas el artículo. Pero si es oficial y sirve en España o Latinoamérica, deja en `docs/redes/<AAAA-MM-DD>.md` un «Guion de reel» de la serie «Lo de la semana» (formato del paso 9 de los lunes), con la fuente oficial: el móvil lo publica en vídeo.
- **Repaso mensual (día 20), punto 5:** saca la tabla por grupos (apariciones, clics, posición y páginas en Google, 28 días; con `data/gsc_weekly/latest_28d.json` y `latest_indexacion.json`) y la lista de páginas sin apariciones en 3 meses (`latest_90d.json`; candidatas a noindex). Apúntalo en docs/repaso-mensual/. Añade la tabla de metas del plan de crecimiento (`docs/PLAN-CRECIMIENTO-NOV-2026.md`, 7.2) con lo conseguido en la web y, si están en `docs/marcador/`, las cifras de redes del último marcador. Comprueba los datos de las herramientas del mes (`src/data/`) contra sus fuentes y actualiza su fecha de consulta.

## Pasos de cada lunes

1. **Ponerse al día.** Leer `_ESTADO.md`, este archivo y el último informe de `docs/informes/` (si existe).
2. **Leer Search Console.** El informe automático se genera los lunes temprano (04:17 UTC) en `data/gsc_weekly/`: `latest.json` (7 días), `latest_28d.json` y `latest_90d.json` (28 y 90 días: con 7 días Google esconde la mayoría de las búsquedas) y `latest_indexacion.md` (qué páginas están en Google y cuáles no). Si es de hoy, usarlo; si no, usar el último disponible y decirlo en el informe. Para decidir, mejor 28 y 90 días que 7. Mirar:
   - búsquedas con impresiones y posición 4-20 (casi en primera página);
   - páginas con impresiones y CTR por debajo del 2 %;
   - búsquedas que no tienen una página que las responda (`query_pages` dice qué página sale).
3. **Elegir el trabajo con docs/plan-seo.md** (el mapa de temas que aprobó Jordi):
   - Solo se escribe dentro de sus grupos, aunque fuera haya búsquedas con mucho más volumen.
   - Cada semana, 2 piezas del grupo que toque: si su pilar no está hecho, el pilar primero; si
     no, la siguiente de su cola (nueva) y una mejora o fusión de una página del mismo grupo.
   - Antes de escribir, mira los diez primeros de Google para esa búsqueda (España y México). Si
     solo salen la web oficial, medios grandes o quienes lo venden, y no hay nada concreto en que
     ganarles, pasa a la siguiente de la cola y dilo en el informe.
   - Nunca una búsqueda de marca sola («claude ia», «ollama», «deepseek»): esas las gana la web
     oficial. Se eligen preguntas concretas («ollama o lm studio», «límites de claude gratis»).
   - Cada pieza enlaza a su pilar en el primer párrafo y en «Sigue leyendo», y se añade a la
     lista del pilar.
   - **Primer lunes del mes:** la herramienta del mes (la siguiente de la cola de `docs/plan-seo.md`)
     en lugar de la mejora. Va en `src/pages/herramientas/<slug>.astro`, con sus datos en `src/data/`
     (cada cifra con su fuente y la fecha de consulta), una guía corta debajo (cómo leer el
     resultado, fuentes y preguntas frecuentes) y enlaces desde su pilar y desde `/herramientas/`.
     Copia la estructura de `/herramientas/ia-local-mi-ordenador/`. Si no da tiempo a hacerla bien,
     se deja para la semana siguiente y se dice en el informe.
   - Al acabar, marca en docs/plan-seo.md lo hecho y apunta ideas nuevas al final de la cola (no
     las escribas: Jordi las ve en el pull request).
4. **Escribir los artículos** como archivos `src/pages/blog/<slug>.astro`:
   - Slug corto, sin fecha, en minúsculas con guiones, con la búsqueda principal.
   - Copiar la estructura técnica de un artículo reciente bueno (por ejemplo `ollama-que-es-como-usar.astro` o `claude-skills-1000-gratis.astro`): `const title`, `description`, `pubDate` (hoy), `modifiedDate` (hoy), `readingTime`, `tema`, `tags`, `pillar`, `pillarLabel`, y `BaseLayout` con `modifiedDate` y `citations` (las URLs de «Fuentes»). Sin bloque JSON-LD `Article` propio (ver «Para que nos citen las IA»).
   - **Diseño (plantilla `<Articulo>`, ver «Cómo se escribe un artículo con el diseño nuevo» más abajo).** Todo el texto va dentro de `<Articulo slug="<slug>"> … </Articulo>`. La plantilla pinta sola el título, la entradilla, las fechas, la portada, el recuadro «Respuesta rápida», el índice, los recursos y los artículos relacionados: **no** escribir `<header>`, `<h1>`, `<PortadaArticulo>`, `<ConversionBand>` ni formularios de newsletter dentro del artículo.
   - **Portada propia, siempre** (nunca `/og-default.png`). Seguir `docs/portadas.md`: añadir la entrada a `src/data/portadas.json` eligiendo la plantilla (`herramienta`, `lista` o `novedad`) y un gancho de 3-6 palabras pensado para el clic, distinto del título y que el artículo cumpla; descargar el logo de la web oficial si falta (`scripts/imagenes/logo.py`); generar con `python3 scripts/imagenes/portada.py <slug>`; mirar el resultado (`--muestra`) antes de seguir. En el artículo basta con `ogImage="/og/blog/<slug>.jpg"` en `BaseLayout`: `<Articulo>` pone la portada en la cabecera.
   - **2-3 imágenes útiles dentro del texto**, cada una junto al párrafo que explica: capturas de la web oficial (`scripts/imagenes/captura.py`: la página, el botón de descarga, los planes de precios) o esquemas propios (`scripts/imagenes/esquema.py`: pasos, gratis/de pago, cuadro resumen). Con `FiguraArticulo`, texto alternativo descriptivo y menos de 150 KB. Ningún dato en un esquema que no esté en el artículo con su fuente. Nada de imágenes generadas con IA ni de bancos de fotos.
   - Título de 35 a 60 caracteres con la búsqueda al principio; descripción de 110 a 165 caracteres, concreta.
   - Al menos 3 secciones H2 útiles, al menos 2 fuentes externas originales y al menos 2 enlaces internos a páginas que existan.
   - Añadir enlaces desde 1-2 artículos existentes relacionados hacia el nuevo.
5. **Revisión SEO y editorial:** `python3 scripts/seo_preflight.py --changed`. Corregir todos los errores (✗). Revisar los avisos (·) y corregir los razonables. El aviso «insinúa una prueba propia» se revisa siempre: si la frase dice o da a entender que Decodifica o Jordi lo ha probado sin prueba documentada, se cambia.
   Después, en cada artículo nuevo o con datos cambiados, el **juez de fuentes** (`docs/jueces/fuentes.md`): un subagente que no ha escrito el artículo abre las fuentes y marca cada dato. Contesta cada punto en el informe: «arreglado» o «no, porque…». Como mucho dos vueltas; lo que quede, en «Lo que no se pudo comprobar».
6. **Mejorar títulos y descripciones** de hasta 3 páginas que salen en Google pero casi no reciben clics (paso 2). No cambiar URLs. Anotar en el informe el antes y el después y por qué.
7. **Un artículo antiguo por semana:** elegir uno que `python3 scripts/seo_preflight.py src/pages/blog/*.astro` marque con errores o que tenga datos desfasados, comprobar sus datos con fuentes oficiales y arreglarlo (con `modifiedDate` de hoy). Si el artículo no empieza con un «En resumen:», añadírselo (ver «Para que nos citen las IA»). Si tiene menos de 2 imágenes dentro del texto, añadirle 2-3 (ver paso 4).
8. **Construir:** `npm ci` (si hace falta), `npm run type-check` y `npm run build`. Todo sin errores. Si falla, arreglarlo antes de seguir.
9. **Redes (desde el 14-10-2026 se publica solo).** Bluesky y Facebook los publica cada día a las 13:15 un programa del
   móvil viejo de Jordi: coge los artículos NUEVOS de `rss.xml` y usa su `og:image` (la portada), su `og:title` y su
   `og:description`. Por eso, en cada artículo nuevo: portada hecha, título y descripción buenos (son lo que se ve en
   redes). Ya no hace falta escribir borradores de Facebook ni de Bluesky. Reddit no se publica solo: si un artículo
   encaja de verdad en un subreddit, deja en `docs/redes/<AAAA-MM-DD>.md` el subreddit y un texto que aporte por sí
   mismo, avisando de sus normas sobre autopromoción; Jordi decide si lo publica a mano.
   **Guion de reel (desde el 02-11-2026):** el vídeo corto es ahora lo principal en redes (un reel al día en Facebook,
   Instagram, TikTok y Bluesky; `docs/redes/CAMBIOS-MOVIL-NOV-2026.md`). Por cada artículo nuevo, deja en
   `docs/redes/<AAAA-MM-DD>.md` un apartado «Guion de reel» que el móvil usa antes que un tema inventado:
   - `gancho` (3-6 palabras con el beneficio o la cifra) y `gancho_b` (otra forma de decirlo);
   - `gancho_visual`: qué se ve en el segundo 0 (el resultado: captura oficial, antes y después);
   - `aportacion`: lo que el vídeo añade a la web de la herramienta (comparación, límite del plan gratis, el paso que
     nadie explica). Si no hay nada que añadir, no hay reel;
   - 3-4 puntos de una frase, cada uno con su dato y su fuente oficial (las mismas del artículo);
   - la guía de la web que lo amplía.
   Mismas reglas de la casa: nada que el artículo no diga, nunca «lo hemos probado», nada de 💳 junto a «gratis».
10. **Informe** en `docs/informes/<AAAA-MM-DD>.md`, en español sencillo, sin jerga:
    - cómo fue la semana en Google (impresiones, clics, posición; comparado con la semana anterior);
    - cómo va cada grupo de docs/plan-seo.md (apariciones, clics y páginas en Google) y qué pieza toca la semana que viene;
    - las metas de la web del mes (plan de crecimiento, apartado 7.2): clics de Google en 28 días, páginas en Google y días que tarda un artículo nuevo en entrar, con la meta al lado;
    - qué artículos nuevos y por qué esos temas (con el dato de demanda);
    - qué títulos se cambiaron;
    - fuentes usadas;
    - lo que no se pudo comprobar;
    - si hay algo que tenga que decidir Jordi.
11. **Entregar:**
    - Rama `agente/<AAAA-MM-DD>`, commits pequeños y claros, push.
    - Abrir un pull request (no borrador) hacia `main` con el resumen del informe en el cuerpo.
    - Si «Publicar sola» es NO: no fusionar.
    - Si es SÍ y preflight y build están en verde: fusionar.
    - Actualizar `_ESTADO.md` (sección «Agente semanal») con la fecha, el pull request y lo pendiente.
    - El último mensaje de la sesión es el resumen para Jordi, corto y sencillo, con el enlace al pull request y qué tiene que hacer: «Si te parece bien, pulsa Merge pull request en GitHub o contesta "sí" en esta conversación».

## Cómo se escribe un artículo con el diseño nuevo

Diseño de diciembre de 2026 (fondo blanco, un solo azul, logos y pantallas reales), aprobado por Jordi y publicado el 23-12-2026: sus normas están al principio de `docs/rediseno/README.md`. El anterior, «Revista luminosa» (octubre), ya no vale: no copies sus colores, portadas ni esquemas, aunque los veas en documentos o ramas antiguas. Los artículos toman el diseño solos con la plantilla. Si haces algo aparte (calculadora, página interactiva), usa los colores y tarjetas de `src/styles/global.css` y míralo en móvil y ordenador, en claro y en oscuro. Si tu rama nació antes del 23-12, integra `main` y rehaz sus esquemas con `scripts/imagenes/esquema.py`. Esqueleto mínimo:

```astro
---
import BaseLayout from '../../layouts/BaseLayout.astro';
import Articulo from '../../components/Articulo.astro';
import FiguraArticulo from '../../components/FiguraArticulo.astro';
import Caja from '../../components/Caja.astro';

const title = "…";
const description = "…";
const pubDate = "AAAA-MM-DD";
const modifiedDate = "AAAA-MM-DD";
const readingTime = "8 min";
const tema = "local";   // chatbots | local | automatizar | oficina | crear (src/lib/temas.ts)
const tags = ["…"];
const pillar = "tips-productividad";
const pillarLabel = "Pilar 2: Tips productividad";
---

<BaseLayout title={title} description={description} ogImage="/og/blog/<slug>.jpg" type="article"
  pubDate={pubDate} modifiedDate={modifiedDate} section={pillarLabel} keywords={tags} citations={[ "…" ]}>
  <Articulo slug="<slug>">
    <p><strong>En resumen:</strong> …</p>
    <h2>Primer apartado</h2>
    …
    <h2 id="fuentes">Fuentes</h2>
    <ul>…</ul>
    <h2>Sigue leyendo</h2>
    <ul>…enlaces internos…</ul>
  </Articulo>
</BaseLayout>
```

- **Tema** (`const tema`): obligatorio. Decide en qué filtro de `/blog/` y en qué bloque de la portada sale. Si ninguno encaja, `oficina`. Un tema nuevo se añade en `src/lib/temas.ts` (con uno de los colores de las portadas) solo si lo decide Jordi.
- **«Sigue con esto»** (las tres guías del final): se eligen a mano en `src/data/relacionados.ts`. Al publicar una guía, añadir su línea y ponerla en 1-2 guías donde sea el paso siguiente. Si no está en la lista, salen las más nuevas de su tema.
- **Títulos de apartado:** `<h2>` sencillos, escritos como tarea o pregunta («Cómo instalarlo», «¿Es gratis?»). La plantilla les pone el id y, si hay 5 o más, crea el índice («En esta guía»). El apartado de fuentes, con `id="fuentes"`: el boletín se coloca justo antes.
- **Cajas:** `<Caja tipo="consejo">…</Caja>` (verde), `<Caja tipo="ojo">…</Caja>` (ámbar, para límites, riesgos o cosas que cuestan dinero) y `<Caja tipo="nota">…</Caja>` (azul). Una o dos por artículo, cuando de verdad ayuden; no para repetir el texto.
- **Tablas:** `<div><table>…</table></div>` normal, con `<thead>`. En el móvil se deslizan solas y avisan de que hay más columnas.
- **Imágenes dentro del texto:** `FiguraArticulo` (ver `docs/portadas.md` §5).
- **Lo que ya no se escribe a mano:** cabecera con fechas, `<h1>`, `<PortadaArticulo>`, `<ConversionBand>` y el bloque «artículos anteriores y siguientes». Todo eso lo pone `<Articulo>`.
- «Lo más leído» de la portada se calcula solo con el último informe de Search Console (`src/lib/mas-leidos.ts`).
- `python3 scripts/seo_preflight.py` da error si falta `<Articulo slug=…>` o `const tema`.

## Repaso mensual (primer lunes de cada mes)

Además de los pasos de cada lunes:

1. **Capturas al día:** desde el 14-10-2026 todos los artículos llevan 2-3 imágenes dentro del texto, así que ya no hay que añadirlas poco a poco. Lo que toca es revisar que las capturas de webs oficiales (`public/img/blog/<slug>/`, las que llevan marco de navegador) sigan mostrando lo mismo que la web y que el artículo: precios, nombres de planes, botones, versiones. Si una web ha cambiado, comprobar el dato con la fuente, corregir el artículo (con `modifiedDate` de hoy) y volver a sacar la captura con `scripts/imagenes/captura.py`; si no se puede sacar, cambiarla por un esquema. Empezar por los artículos con más impresiones y por lo apuntado en `docs/informes/2026-10-14-imagenes.md` (datos que ya no coincidían al poner las imágenes). Si `python3 scripts/seo_preflight.py src/pages/blog/*.astro` marca algún artículo con el aviso «imágenes dentro del texto», añadirle 2-3 (ver `docs/portadas.md`).
2. **Portadas caducadas:** si un artículo usa la plantilla `novedad` y la función salió hace más de 30 días, cambiarla a `herramienta` y regenerar. Si cambió el logo o la web de una herramienta, volver a descargarlo y regenerar sus portadas.
3. **Comparar plantillas:** cuando Search Console tenga datos de Discover o de Imágenes (Rendimiento → Discover; tipo de búsqueda «Imagen»), comparar el CTR por plantilla y por tipo de imagen (logo, captura, número) y apuntar el resultado y la decisión en la tabla de `docs/portadas.md` §6. Con pocos datos, decirlo y no sacar conclusiones.

4. **Fichas de herramientas (Jordi, 25-12-2026):** comprobar en las webs oficiales todas las de `src/data/tool-review-ledger.json` que tengan página propia (las que redirigen a una guía, no; están en `src/data/poda-seo.json`): precio, privacidad y si la herramienta sigue activa y con el mismo nombre. Corregir lo que haya cambiado, con su fuente. Van aparte del máximo de 5 artículos. `verifiedAt` se cambia **solo** en las comprobadas de verdad ese día; las que no se hayan podido leer conservan su fecha y se apuntan en `docs/repaso-mensual/AAAA-MM.md`, en «Fichas sin comprobar», con el dato que falta y la dirección. El plazo de todas es de 40 días: no bajarlo, porque se repasan una vez al mes.

## Si Jordi contesta en la sesión

- «Sí»: fusionar el pull request (método merge) y comprobar que la publicación en GitHub Pages termina bien.
- Cambios: hacerlos en la misma rama, volver a pasar la revisión y el build, y avisar.

## Qué no hace el agente

- No toca `astro.config.mjs`, los workflows de GitHub, el aviso legal ni los datos personales de Jordi.
- No pide a Jordi «Solicitar indexación» cada semana: el sitemap se reenvía solo al publicar (ver `docs/plan-seo.md`, «El ritmo»). Solo lo apunta en el informe si un artículo lleva más de 14 días fuera de Google.
- No borra páginas con impresiones; si hay que fusionar, redirige con `return Astro.redirect('/destino/', 301);`.
- No añade enlaces de afiliado ni anuncios hasta que el aviso legal tenga los datos de Jordi y él haya dado de alta el programa. Entonces, solo en guías donde ya se recomienda esa herramienta por lo que hace, con `rel="sponsored noopener"` y una línea visible «Enlace de afiliado: si te das de alta, Decodifica cobra una comisión; a ti no te cuesta más». Un afiliado nunca cambia lo que se dice de una herramienta. `seo_preflight.py` da error si falta `sponsored`.
