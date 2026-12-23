import type { APIRoute } from 'astro';
import { blogPostIndex } from '~/lib/blog-post-index';
import { siteConfig } from '~/lib/site-config';
import { esNoindex } from '~/lib/poda-seo';

// llms.txt (https://llmstxt.org/): resumen de la web para asistentes de IA.
// La lista de artículos se genera en cada build a partir de src/pages/blog/.
export const prerender = true;

const SITE_URL = siteConfig.url;

const link = (title: string, path: string, note: string) => `- [${title}](${SITE_URL}${path}): ${note}`;

export const GET: APIRoute = () => {
  // Las páginas con noindex (src/data/poda-seo.json) no se anuncian.
  const articles = blogPostIndex.filter((post) => !esNoindex(`/blog/${post.slug}/`)).map((post) =>
    link(post.title, `/blog/${post.slug}/`, `${post.description} (actualizado el ${post.modifiedDate})`),
  );

  // Flujos de trabajo: mientras lleven noindex (src/data/poda-seo.json), tampoco se anuncian.
  const flujos = [
    { title: 'Investigar un tema sin perder las fuentes', path: '/workflows/investigar-con-fuentes/', note: 'separar búsqueda, fuentes, análisis y redacción.' },
    { title: 'Verificar una fórmula de hoja de cálculo', path: '/workflows/verificar-formula-hoja-calculo/', note: 'comprobar una fórmula generada por IA antes de usarla.' },
  ].filter(({ path }) => !esNoindex(path));

  const body = [
    '# Decodifica',
    '',
    '> Decodifica es una web en español sobre inteligencia artificial práctica: guías, comparativas y flujos de trabajo para elegir y usar herramientas de IA (asistentes, modelos abiertos, automatización y productividad) sin perderse en el ruido.',
    '',
    'Para quién es: personas y pequeños equipos de España, Latinoamérica y la comunidad hispanohablante de Estados Unidos que quieren usar la IA en tareas reales sin conocimientos técnicos avanzados. Está escrita en español neutro.',
    '',
    'Cómo se hace: cada dato (precios, límites, funciones, fechas) se comprueba en la fuente oficial (documentación, página de precios, blog o repositorio oficial) y se enlaza al final del artículo en «Fuentes». Los precios indican la fecha en que se consultaron; las páginas más leídas se comprueban como mucho cada 30 días y las demás, por turnos en un repaso mensual. Cada artículo muestra su fecha de publicación y la de su última revisión. Decodifica no afirma haber probado una herramienta si no hay una prueba documentada. Más detalles en https://decodifica.net/sobre/.',
    '',
    '## Artículos',
    '',
    ...articles,
    '',
    '## Herramientas y comparativas',
    '',
    link('Catálogo de herramientas de IA', '/herramientas/', 'fichas de herramientas con precio, privacidad, dificultad y plataformas.'),
    link('Comparador de herramientas de IA', '/herramientas/comparador/', 'compara hasta tres herramientas por tarea, precio, privacidad y dificultad.'),
    link('ChatGPT vs Claude', '/herramientas/chatgpt-vs-claude/', 'diferencias de uso para escritura, análisis, archivos y privacidad.'),
    link('NotebookLM vs Perplexity', '/herramientas/notebooklm-vs-perplexity/', 'trabajar con documentos propios frente a buscar en la web.'),
    link('Gamma vs Canva AI', '/herramientas/gamma-vs-canva-ai/', 'presentaciones con IA: estructura frente a diseño visual.'),
    link('Generador de prompts', '/herramientas/generador-prompts/', 'ayuda a escribir prompts por tarea, contexto y resultado esperado, sin enviar datos a ninguna API.'),
    link('Planes gratis de IA', '/herramientas/planes-gratis-ia/', 'qué da hoy el plan gratis de ChatGPT, Claude, Gemini, Copilot, DeepSeek y Mistral según tu país: límites, cuenta, entrenamiento y primer plan de pago, con fuentes oficiales.'),
    link('¿Me compensa pagar por la IA?', '/herramientas/me-compensa-pagar/', 'según lo que haces, si te basta el plan gratis de nueve asistentes o qué plan de pago lo cubre, con precios de España y México y fuentes oficiales.'),
    link('¿Qué IA local puede mover tu ordenador?', '/herramientas/ia-local-mi-ordenador/', 'calculadora: según tu memoria y tu tarjeta gráfica (se puede elegir por su nombre, como RTX 4060), qué modelos abiertos caben (Gemma 4, Qwen 3.5, gpt-oss, Llama, modelos para programar y más), con su contexto máximo y cifras de Ollama y LM Studio. Incluye la memoria de más de 100 gráficas NVIDIA y AMD.'),
    '',
    ...(flujos.length ? ['## Flujos de trabajo', '', ...flujos.map(({ title, path, note }) => link(title, path, note)), ''] : []),
    '## Sobre Decodifica',
    '',
    link('Quiénes somos y cómo trabajamos', '/sobre/', 'quién está detrás, cómo se comprueban los datos y cómo pedir una corrección.'),
    link('Contacto', '/contacto/', `correcciones y consultas: ${siteConfig.author.publicEmailLabel}.`),
    '',
    '## Optional',
    '',
    link('Mapa del sitio', '/sitemap-index.xml', 'lista completa de URLs públicas, regenerada en cada publicación.'),
    link('RSS', '/rss.xml', 'últimos artículos.'),
    '',
  ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
