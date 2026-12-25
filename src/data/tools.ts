import { expandedTools } from './tools-expanded';
import autoPublishedToolsData from './tools-auto-published.json';
import reviewLedger from './tool-review-ledger.json';

export type ToolLink = {
  label: string;
  href: string;
};

export type ToolSource = {
  label: string;
  href: string;
};

export type ToolDetail = {
  verdict: string;
  idealFor: string[];
  notFor: string[];
  workflow: string[];
  privacyNotes: string[];
  priceNotes: string[];
  alternatives: string[];
  sources: ToolSource[];
};

export type ToolFaq = {
  q: string;
  a: string; // admite HTML sencillo (enlaces)
};

export type Tool = {
  slug: string;
  name: string;
  summary: string;
  seoTitle?: string;
  metaDescription: string;
  useCase: string;
  price: string;
  privacy: string;
  difficulty: string;
  bestFor: string;
  avoidIf: string;
  tags: string[];
  officialUrl: string;
  relatedLinks: ToolLink[];
  hasDetailPage: boolean;
  publishedAt?: string;
  verifiedAt?: string;
  nextReviewAt?: string;
  reviewCadenceDays?: number;
  reviewedFields?: string[];
  freshnessStatus?: 'current' | 'due-soon' | 'review-due';
  status?: 'active' | 'changed' | 'review' | 'archived';
  evidenceLevel?: 'official' | 'controlled-test' | 'decodifica-test';
  platforms?: string[];
  language?: string;
  faq?: ToolFaq[];
  detail?: ToolDetail;
};

const coreTools: Tool[] = [
  {
    slug: 'chatgpt',
    platforms: ['Web', 'iPhone', 'Android'],
    name: 'ChatGPT',
    summary: 'Asistente general para escribir, idear, resumir, programar y convertir tareas abiertas en borradores accionables.',
    metaDescription: 'Ficha práctica de ChatGPT: cuándo usarlo, cuándo evitarlo, precio por categoría, privacidad, dificultad y alternativas.',
    useCase: 'Asistente general',
    price: 'Freemium',
    privacy: 'Media',
    difficulty: 'Baja',
    bestFor: 'Cuando necesitas pensar, escribir o desbloquear una tarea sin montar un sistema complejo.',
    avoidIf: 'Vas a subir datos sensibles sin revisar ajustes, permisos o plan de empresa.',
    tags: ['escritura', 'productividad', 'código', 'análisis'],
    officialUrl: 'https://chatgpt.com/pricing/',
    relatedLinks: [
      { label: 'ChatGPT vs Claude', href: '/herramientas/chatgpt-vs-claude/' },
      { label: 'ChatGPT vs Gemini', href: '/herramientas/comparativas/chatgpt-vs-gemini/' },
      { label: 'Herramientas IA para crear contenido', href: '/herramientas/para-crear-contenido/' },
      { label: 'Herramientas IA para programar', href: '/herramientas/para-programar/' },
      { label: 'Cómo elegir una herramienta IA', href: '/blog/como-elegir-herramienta-ia/' },
      { label: 'Planes gratis de IA: qué te dan hoy', href: '/herramientas/planes-gratis-ia/' },
      { label: 'Recursos IA', href: '/recursos/' },
    ],
    hasDetailPage: true,
    detail: {
      verdict: 'ChatGPT es la opción más versátil para empezar: sirve para escribir, razonar, resumir, programar y convertir ideas sueltas en borradores. Su valor está en la amplitud, no en ser siempre la mejor herramienta especializada.',
      idealFor: [
        'Primer borrador de emails, artículos, guiones, planes o documentos.',
        'Análisis rápido de una decisión cuando aún no sabes qué herramienta concreta usar.',
        'Ayuda con código, depuración y explicación de errores.',
        'Reformular información en formatos útiles: tabla, lista, resumen ejecutivo o checklist.',
      ],
      notFor: [
        'Trabajar con datos sensibles sin revisar configuración, plan y política de privacidad.',
        'Aceptar respuestas factuales sin fuentes cuando la decisión tiene riesgo legal, médico o financiero.',
        'Automatizar procesos críticos sin supervisión humana.',
      ],
      workflow: [
        'Define la tarea en una frase y el resultado esperado.',
        'Pide una primera versión corta, no una respuesta definitiva.',
        'Añade contexto, restricciones y ejemplos reales.',
        'Usa una segunda pasada para revisar errores, omisiones y pasos accionables.',
      ],
      privacyNotes: [
        'En los planes personales (Free, Go, Plus y Pro), tus conversaciones se usan para entrenar sus modelos salvo que lo desactives: la página de planes indica que se puede.',
        'No subas información sensible sin revisar antes el plan y los ajustes de datos.',
        'Para equipos, conviene separar cuenta personal, cuenta de trabajo y datos de clientes.',
      ],
      priceNotes: [
        'Plan gratis: chat de texto sin límite fijo (sujeto a un uso razonable) y uso limitado de archivos, imágenes, voz, investigación a fondo y Codex (consultado el 25-12-2026).',
        'De pago, precios que muestra su web desde España: Go, 8 € al mes (puede llevar anuncios); Plus, 23 €; Pro, desde 103 €. En otros países cambian la moneda y la cifra.',
      ],
      alternatives: ['Claude para escritura larga', 'NotebookLM para fuentes propias', 'DeepSeek para probar modelos alternativos', 'Qwen Code para terminal'],
      sources: [
        { label: 'Planes oficiales de ChatGPT', href: 'https://chatgpt.com/pricing/' },
        { label: 'Centro de ayuda de OpenAI', href: 'https://help.openai.com/' },
      ],
    },
  },
  {
    slug: 'claude',
    name: 'Claude',
    summary: 'Modelo conversacional fuerte para documentos largos, escritura cuidada, razonamiento y trabajo con instrucciones reutilizables.',
    metaDescription: 'Ficha práctica de Claude: cuándo usarlo para documentos, escritura, prompts reutilizables y trabajo con contexto.',
    useCase: 'Escritura y documentos',
    price: 'Freemium',
    privacy: 'Media',
    difficulty: 'Baja',
    bestFor: 'Cuando necesitas transformar textos largos, preparar documentos o crear sistemas de prompts más estables.',
    avoidIf: 'Solo quieres respuestas cortas y no vas a aprovechar contexto, archivos o instrucciones.',
    tags: ['documentos', 'escritura', 'prompts', 'contexto'],
    officialUrl: 'https://claude.com/pricing',
    relatedLinks: [
      { label: 'ChatGPT vs Claude', href: '/herramientas/chatgpt-vs-claude/' },
      { label: 'Herramientas IA para crear contenido', href: '/herramientas/para-crear-contenido/' },
      { label: 'Guía de Claude Skills', href: '/blog/claude-skills-1000-gratis/' },
      { label: 'Emails con Claude sin sonar a robot', href: '/blog/claude-emails-sonar-humanos/' },
      { label: 'Planes gratis de IA: qué te dan hoy', href: '/herramientas/planes-gratis-ia/' },
    ],
    hasDetailPage: true,
    detail: {
      verdict: 'Claude destaca cuando el trabajo es textual, largo o con mucho contexto. Es buena elección para documentos, emails, instrucciones reutilizables y decisiones que requieren matiz.',
      idealFor: [
        'Reescribir documentos sin perder tono ni estructura.',
        'Preparar emails, propuestas y textos profesionales con contexto humano.',
        'Crear instrucciones reutilizables para tareas repetidas.',
        'Analizar textos largos y convertirlos en decisiones claras.',
      ],
      notFor: [
        'Tareas donde solo necesitas una respuesta corta y rápida.',
        'Flujos donde la prioridad absoluta sea integración técnica o automatización desde terminal.',
        'Subir información sensible sin revisar plan, privacidad y retención.',
      ],
      workflow: [
        'Empieza dando rol, objetivo, público y criterio de calidad.',
        'Incluye ejemplos de tono o una versión anterior que quieras mejorar.',
        'Pide primero estructura y luego redacción final.',
        'Guarda las mejores instrucciones como plantilla reutilizable.',
      ],
      privacyNotes: [
        'La sensibilidad de los datos importa más que la comodidad del chat.',
        'Para documentos de clientes, separa material anónimo de material identificable.',
      ],
      priceNotes: [
        'Tiene plan gratuito y planes de pago para uso más intensivo.',
        'La disponibilidad por región, límites y precios pueden variar.',
      ],
      alternatives: ['ChatGPT para uso general', 'NotebookLM para documentos con citas', 'Gemini para ecosistema Google'],
      sources: [
        { label: 'Planes oficiales de Claude', href: 'https://claude.com/pricing' },
        { label: 'Planes y precios de Claude', href: 'https://claude.com/pricing' },
      ],
    },
  },
  {
    slug: 'notebooklm',
    name: 'NotebookLM',
    seoTitle: 'NotebookLM (Gemini Notebook): qué es, límites y si es gratis',
    summary: 'Herramienta de Google (desde julio de 2026 se llama Gemini Notebook) para trabajar con fuentes propias: PDFs, webs, vídeos, notas y materiales de estudio.',
    metaDescription: 'NotebookLM ahora se llama Gemini Notebook. Qué hace con tus PDF y notas, cuánto da gratis (100 cuadernos y 50 fuentes) y cuándo conviene más Perplexity.',
    useCase: 'Investigación',
    price: 'Freemium',
    privacy: 'Media',
    difficulty: 'Baja',
    bestFor: 'Cuando quieres preguntar a tus propias fuentes y mantener la respuesta anclada al material que has subido.',
    avoidIf: 'Necesitas automatizar acciones fuera del cuaderno o trabajar con información muy confidencial sin revisar condiciones.',
    tags: ['fuentes', 'investigación', 'estudio', 'resumen'],
    officialUrl: 'https://notebook.google/',
    relatedLinks: [
      { label: 'NotebookLM vs Perplexity', href: '/herramientas/notebooklm-vs-perplexity/' },
      { label: 'Herramientas para investigar con fuentes', href: '/herramientas/casos/para-investigar/' },
      { label: 'Herramientas IA para estudiar', href: '/herramientas/para-estudiar/' },
      { label: 'NotebookLM: cómo usarlo y frente a Perplexity', href: '/herramientas/notebooklm-vs-perplexity/' },
      { label: 'Cómo elegir herramienta IA', href: '/blog/como-elegir-herramienta-ia/' },
    ],
    hasDetailPage: true,
    detail: {
      verdict: 'NotebookLM no es un chat generalista. Es una herramienta para trabajar con tus fuentes: documentos, notas, webs o vídeos. Gana cuando necesitas claridad, citas y menos invención.',
      idealFor: [
        'Preparar reuniones con documentos, briefs y notas previas.',
        'Estudiar materiales largos sin perder la relación con la fuente.',
        'Cruzar varias fuentes antes de escribir un artículo, guion o informe.',
        'Convertir un vídeo o documento en preguntas, resumen y puntos clave.',
      ],
      notFor: [
        'Buscar respuestas abiertas en internet sin aportar fuentes.',
        'Automatizar acciones fuera del entorno de NotebookLM.',
        'Subir material altamente confidencial sin revisar políticas y cuenta usada.',
      ],
      workflow: [
        'Crea un cuaderno por proyecto, no uno gigante para todo.',
        'Sube fuentes relevantes y elimina las que no aportan.',
        'Pregunta primero por estructura, acuerdos y contradicciones.',
        'Usa las citas para volver a la fuente antes de publicar o decidir.',
      ],
      privacyNotes: [
        'Google dice que tus datos no se usan para entrenar Gemini Notebook, salvo que envíes comentarios: entonces puede revisar esa conversación entera, con lo que hayas subido.',
        'Con una cuenta de trabajo o de estudios (Workspace), no lo ven revisores humanos ni se usa para entrenar, aunque valores la respuesta.',
        'Anonimiza documentos cuando el valor está en el contenido y no en los datos personales.',
      ],
      priceNotes: [
        'Sin plan de pago: hasta 100 cuadernos y 50 fuentes por cuaderno (ayuda de Google, consultada el 25-12-2026).',
        'Google AI Plus sube a 200 cuadernos y 100 fuentes; AI Pro, a 500 y 300 (solo en los países donde se venden esos planes). Google avisa de que los límites pueden cambiar.',
        'Las cuotas diarias se renuevan a las 24 horas y las mensuales, a los 30 días.',
      ],
      alternatives: ['Perplexity para investigar en web', 'Claude para redactar con contexto', 'ChatGPT para uso general'],
      sources: [
        { label: 'Web oficial de Gemini Notebook (antes NotebookLM)', href: 'https://notebook.google/' },
        { label: 'NotebookLM para estudiantes', href: 'https://notebook.google/students' },
        { label: 'Google: NotebookLM pasa a llamarse Gemini Notebook', href: 'https://blog.google/innovation-and-ai/products/gemini-notebook/notebooklm-gemini-notebook/' },
        { label: 'Planes y límites de Gemini Notebook', href: 'https://support.google.com/gemininotebook/answer/16213268?hl=es' },
      ],
    },
  },
  {
    slug: 'perplexity',
    name: 'Perplexity',
    summary: 'Buscador con IA para explorar temas, encontrar fuentes y arrancar una investigación sin partir de una página en blanco.',
    metaDescription: 'Ficha de Perplexity para investigar con IA, buscar fuentes y comparar información antes de decidir.',
    useCase: 'Investigación',
    price: 'Freemium',
    privacy: 'Baja',
    difficulty: 'Baja',
    bestFor: 'Cuando necesitas contexto rápido, fuentes y una primera comparación antes de decidir qué leer a fondo.',
    avoidIf: 'Vas a aceptar la respuesta sin abrir fuentes o necesitas una verificación legal, médica o financiera.',
    tags: ['búsqueda', 'fuentes', 'comparación', 'contexto'],
    officialUrl: 'https://www.perplexity.ai/pro',
    relatedLinks: [
      { label: 'NotebookLM vs Perplexity', href: '/herramientas/notebooklm-vs-perplexity/' },
      { label: 'Herramientas para investigar con fuentes', href: '/herramientas/casos/para-investigar/' },
      { label: 'Herramientas IA para estudiar', href: '/herramientas/para-estudiar/' },
      { label: 'Método de evaluación', href: '/blog/como-elegir-herramienta-ia/' },
      { label: 'Planes gratis de IA: qué te dan hoy', href: '/herramientas/planes-gratis-ia/' },
      { label: 'NotebookLM: cómo usarlo y frente a Perplexity', href: '/herramientas/notebooklm-vs-perplexity/' },
    ],
    hasDetailPage: true,
    detail: {
      verdict: 'Perplexity es útil cuando necesitas orientarte rápido, encontrar fuentes y decidir qué merece una lectura más seria. No sustituye la verificación: su valor está en acelerar la primera fase de investigación.',
      idealFor: [
        'Explorar un tema nuevo y sacar fuentes iniciales.',
        'Comparar puntos de vista antes de escribir un artículo, guion o informe.',
        'Encontrar documentos, páginas oficiales y contexto reciente.',
        'Preparar una lista de lectura antes de tomar una decisión.',
      ],
      notFor: [
        'Aceptar una respuesta sin abrir y revisar las fuentes enlazadas.',
        'Decisiones legales, médicas o financieras sin verificación experta.',
        'Trabajar con información privada cuando solo necesitas buscar en la web publica.',
      ],
      workflow: [
        'Empieza con una pregunta concreta y pide fuentes primarias cuando existan.',
        'Abre las fuentes importantes y descarta las que no validen el claim.',
        'Pide una tabla de diferencias, dudas abiertas y términos a revisar.',
        'Lleva el material final a una herramienta de escritura o a NotebookLM si vas a trabajar con fuentes propias.',
      ],
      privacyNotes: [
        'En Free, Pro y Max, tus datos pueden usarse para entrenar la IA y viene activado: se apaga en los ajustes de la cuenta («AI Data Retention»). En los planes Enterprise no se usan.',
        'Funciona como buscador con IA: evita introducir datos privados si la tarea puede resolverse con información publica.',
        'Para investigación sensible, separa búsqueda de contexto público y análisis de documentos internos.',
      ],
      priceNotes: [
        'Plan gratis con uso semanal limitado. Con pago anual: Pro, 17 $ al mes, y Max, 167 $ al mes (consultado el 25-12-2026).',
        'Los planes de empresa tienen precios por asiento y controles adicionales; revisa la página oficial antes de contratar.',
      ],
      alternatives: ['NotebookLM para fuentes propias', 'ChatGPT para sintetizar y escribir', 'Claude para documentos largos', 'Google para búsqueda manual'],
      sources: [
        { label: 'Planes oficiales de Perplexity', href: 'https://www.perplexity.ai/hub/pricing' },
        { label: 'Perplexity Pro', href: 'https://www.perplexity.ai/pro' },
        { label: 'FAQ de precios Enterprise', href: 'https://www.perplexity.ai/help-center/en/articles/10352986-enterprise-pricing-and-billing-frequently-asked-questions.html' },
        { label: 'Qué datos recoge Perplexity (centro de ayuda)', href: 'https://www.perplexity.ai/help-center/en/articles/11564572-data-collection-at-perplexity' },
      ],
    },
  },
  {
    slug: 'gamma',
    name: 'Gamma',
    summary: 'Creador de presentaciones, documentos y páginas visuales a partir de una idea o estructura inicial.',
    metaDescription: 'Ficha práctica de Gamma para crear presentaciones y documentos visuales con IA: cuándo usarla, límites, privacidad, dificultad y alternativas.',
    useCase: 'Presentaciones',
    price: 'Freemium',
    privacy: 'Media',
    difficulty: 'Baja',
    bestFor: 'Cuando necesitas un primer borrador visual rápido para ordenar una presentación o propuesta.',
    avoidIf: 'La pieza final exige identidad visual muy estricta o datos corporativos que no puedes subir a terceros.',
    tags: ['presentaciones', 'diseño', 'propuestas', 'borradores'],
    officialUrl: 'https://gamma.app/pricing',
    relatedLinks: [
      { label: 'Gamma vs Canva AI', href: '/herramientas/gamma-vs-canva-ai/' },
      { label: 'Gamma vs Beautiful.ai', href: '/herramientas/comparativas/gamma-vs-beautiful-ai/' },
      { label: 'IA para crear presentaciones', href: '/blog/ia-crea-presentaciones-completas/' },
      { label: 'IA para presentaciones', href: '/blog/ia-crea-presentaciones-completas/' },
      { label: 'Cómo elegir herramienta IA', href: '/blog/como-elegir-herramienta-ia/' },
      { label: 'Recursos IA', href: '/recursos/' },
    ],
    hasDetailPage: true,
    detail: {
      verdict: 'Gamma es buena para convertir una idea o esquema en una primera presentación visual. Su mejor uso no es reemplazar el criterio, sino desbloquear estructura, narrativa y borrador rápido.',
      idealFor: [
        'Preparar una presentación inicial para ordenar una propuesta.',
        'Transformar notas en una estructura visual que puedas revisar.',
        'Crear documentos, páginas o decks internos sin empezar desde cero.',
        'Probar varios enfoques de una misma idea antes de diseñar a mano.',
      ],
      notFor: [
        'Presentaciones finales con identidad visual muy estricta.',
        'Material corporativo sensible que no puedes subir a una herramienta externa.',
        'Decks donde cada gráfico, dato y estilo debe estar auditado manualmente.',
      ],
      workflow: [
        'Escribe primero el objetivo, público y decisión que quieres provocar.',
        'Pide un esquema antes de generar el deck completo.',
        'Edita titulares y orden de ideas antes de tocar colores o imágenes.',
        'Exporta y revisa manualmente datos, claims y consistencia visual.',
      ],
      privacyNotes: [
        'Su política de privacidad dice que puede usar datos personales para entrenar sus modelos de IA.',
        'No subas información confidencial de clientes o estrategia sin revisar plan, permisos y políticas.',
        'Para propuestas sensibles, usa datos anonimizados en el borrador y completa detalles fuera de la herramienta.',
      ],
      priceNotes: [
        'Plan gratis: 400 créditos al registrarte y hasta 10 diapositivas por petición. De pago, con pago anual y precios de España: Plus, 8 € al mes (quita la marca de Gamma); Pro, 18 €; Ultra, 77,33 € (consultado el 25-12-2026).',
        'Los límites de generación, exportación y modelos pueden cambiar según el plan.',
      ],
      alternatives: ['Canva AI para piezas visuales y marca', 'PowerPoint o Google Slides para control final', 'ChatGPT o Claude para preparar el guion'],
      sources: [
        { label: 'Precios oficiales de Gamma', href: 'https://gamma.app/pricing' },
        { label: 'Política de privacidad de Gamma', href: 'https://gamma.app/privacy' },
      ],
    },
  },
  {
    slug: 'canva-ai',
    name: 'Canva AI',
    summary: 'Suite visual con funciones de IA para crear piezas gráficas, editar diseños y producir materiales de comunicación.',
    metaDescription: 'Ficha de Canva AI para crear y editar piezas visuales con funciones de inteligencia artificial.',
    useCase: 'Diseño',
    price: 'Freemium',
    privacy: 'Media',
    difficulty: 'Baja',
    bestFor: 'Cuando necesitas publicar una pieza visual decente sin abrir una herramienta profesional de diseño.',
    avoidIf: 'Necesitas control fino de marca, trazabilidad completa o archivos de producción complejos.',
    tags: ['diseño', 'redes', 'presentaciones', 'marca'],
    officialUrl: 'https://www.canva.com/en/pricing/',
    relatedLinks: [
      { label: 'Gamma vs Canva AI', href: '/herramientas/gamma-vs-canva-ai/' },
      { label: 'IA para crear presentaciones', href: '/blog/ia-crea-presentaciones-completas/' },
      { label: 'Herramientas IA para crear contenido', href: '/herramientas/para-crear-contenido/' },
      { label: 'Recursos IA', href: '/recursos/' },
      { label: 'IA para presentaciones', href: '/blog/ia-crea-presentaciones-completas/' },
      { label: 'Cómo elegir herramienta IA', href: '/blog/como-elegir-herramienta-ia/' },
    ],
    hasDetailPage: true,
    detail: {
      verdict: 'Canva AI encaja cuando necesitas producir piezas visuales publicables con rapidez: posts, presentaciones, banners, miniaturas sencillas o materiales de marca. No sustituye a un sistema de diseño profesional cuando el control fino importa.',
      idealFor: [
        'Crear piezas de redes, presentaciones y materiales simples de comunicación.',
        'Probar variantes visuales antes de encargar o construir una versión final.',
        'Editar diseños existentes con ayuda de IA sin entrar en herramientas complejas.',
        'Trabajar con plantillas, marca y formatos frecuentes de marketing.',
      ],
      notFor: [
        'Producción visual compleja donde necesitas archivos, capas y control profesional completo.',
        'Material con datos o activos de marca que no puedes subir a terceros.',
        'Piezas donde la originalidad visual es más importante que la velocidad.',
      ],
      workflow: [
        'Empieza desde una plantilla cercana al formato final.',
        'Usa IA para generar variantes, no para cerrar la pieza sin revisión.',
        'Aplica colores, tipografía y assets de marca antes de exportar.',
        'Comprueba legibilidad en móvil y derechos de los recursos usados.',
      ],
      privacyNotes: [
        'Canva puede usar tu actividad y lo que subes para entrenar su IA; se controla en los ajustes de privacidad de la cuenta.',
        'Revisa que imágenes, logos y materiales de clientes puedan subirse a Canva.',
        'En equipos, usa espacios y permisos separados para no mezclar marcas o clientes.',
      ],
      priceNotes: [
        'Tiene plan gratis. De pago, precios que muestra su web desde España: Pro, 12 € al mes, y Business, 17 € al mes por persona; Enterprise, a consultar (consultado el 25-12-2026).',
        'Las funciones de IA usan allowances o límites según plan; confirma el plan actual antes de depender de volumen.',
      ],
      alternatives: ['Gamma para decks generados desde texto', 'Adobe Express para piezas visuales rápidas', 'Figma para diseño colaborativo con más control'],
      sources: [
        { label: 'Precios oficiales de Canva', href: 'https://www.canva.com/en/pricing/' },
        { label: 'Canva Business', href: 'https://www.canva.com/newsroom/news/introducing-canva-business/' },
        { label: 'Política de privacidad de Canva', href: 'https://www.canva.com/policies/privacy-policy/' },
      ],
    },
  },
  {
    slug: 'elevenlabs',
    name: 'ElevenLabs',
    summary: 'Herramienta de voz IA para generar locuciones, doblaje y audio sintético con control de voces e idiomas.',
    metaDescription: 'Ficha práctica de ElevenLabs para voz IA, doblaje, narración y audio sintético: cuándo usarla, privacidad, dificultad, límites y alternativas.',
    useCase: 'Audio y voz',
    price: 'Freemium',
    privacy: 'Media',
    difficulty: 'Media',
    bestFor: 'Cuando necesitas probar voces, doblajes o narraciones con calidad suficiente para piezas públicas.',
    avoidIf: 'No tienes claro el permiso de una voz, el uso comercial o la política de datos del proyecto.',
    tags: ['voz', 'audio', 'doblaje', 'vídeo'],
    officialUrl: 'https://elevenlabs.io/pricing',
    relatedLinks: [
      { label: 'Alternativas a ElevenLabs', href: '/herramientas/alternativas-elevenlabs/' },
      { label: 'Herramientas IA para crear contenido', href: '/herramientas/para-crear-contenido/' },
      { label: 'Agentes de voz IA', href: '/blog/crear-agente-voz-ia-sin-programar/' },
      { label: 'Recursos IA', href: '/recursos/' },
      { label: 'Cómo elegir herramienta IA', href: '/blog/como-elegir-herramienta-ia/' },
    ],
    hasDetailPage: true,
    detail: {
      verdict: 'ElevenLabs es una de las opciones fuertes para voz IA, locuciones y doblaje. Es potente, pero exige más cuidado que una herramienta de texto: permisos de voz, uso comercial y contexto legal importan mucho.',
      idealFor: [
        'Probar locuciones para vídeos, demos, cursos o piezas internas.',
        'Crear doblajes y versiones de audio con calidad suficiente para publicar.',
        'Experimentar con voces, idiomas y estilos antes de producir a escala.',
        'Construir prototipos de agentes de voz o productos con audio sintético.',
      ],
      notFor: [
        'Clonar o imitar voces sin permiso claro.',
        'Publicar audio comercial sin revisar licencias, términos y derechos.',
        'Producciones masivas sin calcular créditos, coste por minuto y revisión humana.',
      ],
      workflow: [
        'Define primero el uso: prueba interna, vídeo público, doblaje o API.',
        'Elige una voz con permisos adecuados y guarda el criterio de selección.',
        'Genera una muestra corta y revisa naturalidad, ritmo y pronunciación.',
        'Antes de escalar, calcula créditos, derechos y proceso de aprobación.',
      ],
      privacyNotes: [
        'ElevenLabs usa datos personales, también de voz, para entrenar sus modelos. Se puede desactivar en la cuenta, en «Terms and Privacy» → «Data use», y solo vale desde ese momento.',
        'La voz es dato sensible: no uses voces reales sin consentimiento y documentación.',
        'Evita subir guiones privados o datos personales si no son necesarios para la locución.',
      ],
      priceNotes: [
        'Plan gratis: 10.000 créditos al mes, sin licencia comercial (consultado el 25-12-2026).',
        'De pago, con pago mensual: Starter 6 $, Creator 22 $, Pro 99 $, Scale 299 $ y Business 990 $, sin impuestos. La licencia comercial empieza en Starter.',
        'El coste real depende del producto usado, modelo, volumen y posibles excedentes.',
      ],
      alternatives: ['OpenAI para voz integrada en flujos propios', 'PlayHT o Resemble AI para comparativas de voz', 'TTS local si priorizas control'],
      sources: [
        { label: 'Precios oficiales de ElevenLabs', href: 'https://elevenlabs.io/pricing' },
        { label: 'Precios API de ElevenLabs', href: 'https://elevenlabs.io/pricing/api' },
        { label: 'Política de privacidad de ElevenLabs', href: 'https://elevenlabs.io/privacy-policy' },
      ],
    },
  },
  {
    slug: 'qwen-code',
    name: 'Qwen Code',
    summary: 'Agente de programación de código abierto (licencia Apache 2.0) para trabajar desde la terminal, el editor o su app de escritorio con bases de código y tareas técnicas.',
    seoTitle: 'Qwen Code: qué es, si es gratis y cómo instalarlo',
    metaDescription: 'Qwen Code es un agente de programación de código abierto para la terminal. Cómo instalarlo, con qué modelos funciona y por qué ya no tiene plan gratis.',
    useCase: 'Código',
    price: 'Open source',
    privacy: 'Alta',
    difficulty: 'Alta',
    bestFor: 'Cuando sabes trabajar en terminal y quieres automatizar tareas técnicas dentro de un proyecto real.',
    avoidIf: 'Buscas una app visual sencilla o no puedes revisar lo que un agente cambia en tu código.',
    tags: ['código', 'terminal', 'agentes', 'open source'],
    officialUrl: 'https://qwen.ai/qwencode',
    relatedLinks: [
      { label: 'Ollama: usar modelos de IA en tu ordenador', href: '/blog/ollama-que-es-como-usar/' },
      { label: 'Hermes Agent: otro agente de código abierto', href: '/blog/2026-07-17-hermes-agent-chino/' },
      { label: 'Alternativas Fable 5', href: '/blog/alternativas-fable-5/' },
    ],
    hasDetailPage: true,
    detail: {
      verdict: 'Qwen Code tiene sentido si ya trabajas con repositorios, terminal y control de cambios. No es la mejor puerta de entrada a la IA, pero sí una pieza potente para tareas técnicas supervisadas.',
      idealFor: [
        'Explorar una base de código y pedir cambios acotados.',
        'Automatizar tareas técnicas repetitivas desde terminal.',
        'Probar agentes open source sin depender solo de herramientas cerradas.',
        'Combinar IA con git, tests y revisión humana.',
      ],
      notFor: [
        'Usuarios que buscan una interfaz visual sencilla.',
        'Cambios en producción sin pruebas, diff y control de versión.',
        'Proyectos donde no puedes revisar lo que el agente modifica.',
      ],
      workflow: [
        'Qwen Code arranca en modo Auto: una IA decide qué aprobar. Para empezar, cambia a Plan (solo analiza y propone, no edita ni ejecuta) o en Ask Permissions (pide permiso para cada edición y cada orden). Cambias de modo con Shift+Tab (Tab en Windows) o con /approval-mode.',
        'Empieza en una rama limpia o con un diff controlado.',
        'Pide una tarea pequeña y verificable.',
        'Ejecuta tests o build antes de aceptar el resultado.',
        'Revisa manualmente cambios de seguridad, datos y dependencias.',
      ],
      privacyNotes: [
        'La privacidad depende del modelo, proveedor y entorno donde lo ejecutes.',
        'No confundas open source con privado automáticamente: revisa configuración y llamadas externas.',
        'Desde la versión 0.17.0 (junio de 2026) trae Computer Use, herramientas para manejar el escritorio, activado por defecto: pide permiso la primera vez y se desactiva con tools.computerUse.enabled: false en settings.json.',
      ],
      priceNotes: [
        'El programa es gratuito y de código abierto, pero necesita un modelo detrás: el coste real depende del proveedor o la API que conectes.',
        'El acceso gratis con cuenta de Qwen se cerró el 15-04-2026. Ahora se puede volver a entrar con la cuenta de Qwen, pero con una suscripción Plus o Pro de chat.qwen.ai. También funciona con QwenCloud (Token Plan o pago por uso), el Coding Plan de Alibaba Cloud, otro proveedor con clave API o un modelo local (consultado el 25-12-2026).',
        'Si lo conectas a servicios de pago, controla consumo y límites.',
      ],
      alternatives: ['Cursor para experiencia integrada', 'Codex para flujos agenticos', 'Claude Code si priorizas ecosistema Anthropic'],
      sources: [
        { label: 'Web oficial de Qwen Code', href: 'https://qwen.ai/qwencode' },
        { label: 'Repositorio oficial Qwen Code', href: 'https://github.com/QwenLM/qwen-code' },
        { label: 'Documentación de Qwen Code', href: 'https://qwenlm.github.io/qwen-code-docs/en/users/overview/' },
        { label: 'Qwen Code: autenticación y proveedores', href: 'https://qwenlm.github.io/qwen-code-docs/en/users/configuration/auth/' },
        { label: 'Qwen Code: modos de permiso (Approval Mode)', href: 'https://qwenlm.github.io/qwen-code-docs/en/users/features/approval-mode/' },
        { label: 'Qwen Code: Skills', href: 'https://qwenlm.github.io/qwen-code-docs/en/users/features/skills/' },
        { label: 'Qwen Code: varios proveedores de modelos y /model', href: 'https://qwenlm.github.io/qwen-code-docs/en/users/configuration/model-providers/' },
        { label: 'Qwen Code: novedades del 4 de junio de 2026 (Computer Use)', href: 'https://qwenlm.github.io/qwen-code-docs/en/blog/updates/weekly-update-2026-06-04/' },
      ],
    },
    faq: [
      {
        q: '¿Qwen Code es gratis?',
        a: 'El programa sí: es de código abierto con licencia Apache 2.0 y se instala sin pagar. Lo que puede costar es el modelo que lo hace funcionar. El acceso gratis con cuenta de Qwen (Qwen OAuth) terminó el 15 de abril de 2026; ahora hay que entrar con una suscripción Plus o Pro de chat.qwen.ai o conectar QwenCloud (con Token Plan o pago por uso), el Coding Plan de Alibaba Cloud, otro proveedor con clave API (DeepSeek, Kimi, OpenRouter…) o un modelo que corra en tu ordenador. Consultado el 25-12-2026.',
      },
      {
        q: '¿Cómo se instala Qwen Code?',
        a: 'En Linux y macOS, con el instalador oficial: <code>curl -fsSL https://qwen-code-assets.oss-cn-hangzhou.aliyuncs.com/installation/install-qwen-standalone.sh | bash</code>. En Windows, desde PowerShell: <code>irm https://qwen-code-assets.oss-cn-hangzhou.aliyuncs.com/installation/install-qwen-standalone.ps1 | iex</code>. Si el instalador tiene que usar npm, hace falta Node.js 22 o posterior. Después abre la terminal en la carpeta de tu proyecto, escribe <code>qwen</code> y elige proveedor con <code>/auth</code>.',
      },
      {
        q: '¿Puedo usar Qwen Code con modelos locales?',
        a: 'Sí. Su documentación indica que admite modelos locales servidos con Ollama o vLLM, además de APIs compatibles con OpenAI, Anthropic y Gemini. Así no pagas por uso, pero la calidad y la velocidad dependen de tu ordenador. Si nunca has usado modelos locales, empieza por la <a href="/blog/ollama-que-es-como-usar/">guía de Ollama</a>.',
      },
      {
        q: '¿Qué modos de permiso tiene Qwen Code?',
        a: 'Cinco, según su documentación (consultada el 25 de diciembre de 2026): <strong>Plan</strong> solo analiza y no edita ni ejecuta nada; <strong>Ask Permissions</strong> pide tu aprobación para cada edición y cada orden; <strong>Auto-Edit</strong> edita archivos sin preguntar, pero pide permiso para las órdenes; <strong>Auto</strong>, el que viene puesto, deja que un clasificador con IA decida qué aprobar; y <strong>YOLO</strong> lo aprueba todo. Se cambia con Shift+Tab (Tab en Windows), con <code>/approval-mode</code> o con <code>tools.approvalMode</code> en settings.json. Para empezar, usa Plan o Ask Permissions y revisa cada cambio.',
      },
      {
        q: '¿Qué son las Skills de Qwen Code?',
        a: 'Carpetas con instrucciones (y, si hace falta, scripts) que el agente usa cuando encajan con lo que pides. Cada una lleva un archivo <code>SKILL.md</code> con nombre y descripción. Las tuyas van en <code>~/.qwen/skills/</code> y las de un proyecto, en <code>.qwen/skills/</code>. El modelo decide cuándo usarlas a partir de la descripción, y también puedes llamarlas con <code>/nombre-de-la-skill</code>. Sirven para no repetir el mismo prompt cada semana. Es la misma idea que las <a href="/blog/claude-skills-1000-gratis/">Skills de Claude</a>.',
      },
      {
        q: '¿Puedo cambiar de modelo dentro de Qwen Code?',
        a: 'Sí. Puedes configurar varios proveedores en <code>modelProviders</code> de settings.json y pasar de uno a otro con <code>/model</code>. Sirve para usar un modelo barato o local en tareas sencillas y uno más capaz cuando lo necesites.',
      },
      {
        q: '¿Qwen Code o Claude Code?',
        a: 'Hacen un trabajo parecido (un agente que lee tu proyecto, edita archivos y ejecuta órdenes) y Qwen Code nació de Gemini CLI. Su repositorio destaca dos cosas: que el programa y los modelos Qwen son abiertos y que acepta casi cualquier proveedor de modelos, también uno en tu ordenador. Si lo que buscas es solo el mejor resultado sin montar nada, compara ambos con la misma tarea pequeña antes de decidir.',
      },
    ],
  },
  {
    slug: 'deepseek',
    platforms: ['Web', 'iPhone', 'Android'],
    name: 'DeepSeek',
    summary: 'Asistente y modelos de IA con foco en coste bajo, razonamiento y opciones para uso por app o API.',
    metaDescription: 'Ficha práctica de DeepSeek: cuándo usarlo, privacidad, precio por categoría, API y alternativas.',
    useCase: 'Asistente general',
    price: 'Freemium',
    privacy: 'Media',
    difficulty: 'Media',
    bestFor: 'Cuando quieres comparar respuestas, probar modelos alternativos o explorar opciones de bajo coste.',
    avoidIf: 'La prioridad es cumplimiento corporativo estricto o no puedes revisar donde procesas los datos.',
    tags: ['modelos', 'asistente', 'api', 'coste'],
    officialUrl: 'https://www.deepseek.com/en/',
    relatedLinks: [
      { label: 'DeepSeek en español', href: '/blog/deepseek-app-oficial-espanol/' },
      { label: 'Herramientas IA para programar', href: '/herramientas/para-programar/' },
      { label: 'Planes gratis de IA: qué te dan hoy', href: '/herramientas/planes-gratis-ia/' },
      { label: 'Alternativas Fable 5', href: '/blog/alternativas-fable-5/' },
    ],
    hasDetailPage: true,
    detail: {
      verdict: 'DeepSeek es interesante cuando quieres comparar modelos, probar costes bajos o usar una alternativa potente para código y razonamiento. La decisión no es solo calidad: también importa privacidad, proveedor y contexto de uso.',
      idealFor: [
        'Comparar respuestas frente a ChatGPT, Claude o Gemini.',
        'Probar tareas de código, razonamiento y análisis con bajo coste.',
        'Explorar API para prototipos donde el precio importa.',
        'Tener una segunda opinión antes de cerrar una decisión.',
      ],
      notFor: [
        'Datos sensibles o regulados sin revisión legal, técnica y de privacidad.',
        'Equipos que necesitan cumplimiento corporativo muy estricto desde el primer día.',
        'Usuarios que no van a contrastar respuestas con fuentes o pruebas.',
      ],
      workflow: [
        'Úsalo como comparador, no como única fuente de verdad.',
        'Prueba una tarea real y mide calidad, coste y tiempo ahorrado.',
        'Si usas API, empieza con límites bajos y logs claros.',
        'Contrasta los resultados importantes con fuentes primarias o tests.',
      ],
      privacyNotes: [
        'Su política de privacidad dice que guarda tus datos en China y que los usa para entrenar y mejorar sus modelos.',
        'No subas datos internos, de clientes ni de salud; para eso, mejor un modelo en tu ordenador.',
      ],
      priceNotes: [
        'El chat es gratis, en la web y en la app.',
        'La API se paga por uso y cuesta la mitad fuera de las horas punta: con DeepSeek V4.1 Flash, 0,15 $ por millón de tokens de entrada y 0,60 $ de salida; en hora punta, el doble (consultado el 25-12-2026).',
        'Los precios y modelos pueden cambiar; revisa la página oficial antes de integrar.',
      ],
      alternatives: ['ChatGPT para uso general', 'Claude para texto largo', 'Qwen Code para terminal', 'Modelos locales si priorizas control'],
      sources: [
        { label: 'Web oficial de DeepSeek', href: 'https://www.deepseek.com/en/' },
        { label: 'Precios oficiales de la API DeepSeek', href: 'https://api-docs.deepseek.com/quick_start/pricing' },
        { label: 'Política de privacidad de DeepSeek', href: 'https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html' },
      ],
    },
  },
];

// Cómo se enseña «status» a quien lee (el valor interno se queda en inglés: lo usa /api/tools-catalog.json).
export const statusLabels: Record<NonNullable<Tool['status']>, string> = {
  active: 'activo',
  changed: 'activo, con cambios importantes',
  review: 'en revisión',
  archived: 'ya no disponible',
};

const defaultReviewedFields = ['status', 'officialUrl', 'price', 'privacy', 'platforms', 'bestFor', 'avoidIf'];

function addDays(date: string, days: number): string {
  const value = new Date(`${date}T00:00:00Z`);
  value.setUTCDate(value.getUTCDate() + days);
  return value.toISOString().slice(0, 10);
}

function freshnessStatus(nextReviewAt: string): Tool['freshnessStatus'] {
  const today = new Date().toISOString().slice(0, 10);
  if (nextReviewAt <= today) return 'review-due';
  const dueSoon = addDays(today, 7);
  return nextReviewAt <= dueSoon ? 'due-soon' : 'current';
}

const autoPublishedTools = autoPublishedToolsData as Tool[];

export const tools: Tool[] = [...coreTools, ...expandedTools, ...autoPublishedTools].map((tool) => {
  const review = reviewLedger[tool.slug as keyof typeof reviewLedger];
  const verifiedAt = review?.verifiedAt ?? tool.verifiedAt ?? '2026-07-14';
  const reviewCadenceDays = review?.reviewCadenceDays ?? tool.reviewCadenceDays ?? 30;
  const nextReviewAt = addDays(verifiedAt, reviewCadenceDays);
  return {
    status: tool.status ?? 'active',
    evidenceLevel: tool.evidenceLevel ?? 'official',
    platforms: tool.platforms ?? ['Web'],
    language: tool.language ?? 'Español disponible',
    ...tool,
    verifiedAt,
    reviewCadenceDays,
    nextReviewAt,
    reviewedFields: tool.reviewedFields ?? defaultReviewedFields,
    freshnessStatus: freshnessStatus(nextReviewAt),
  };
});

export const detailedTools = tools.filter((tool) => tool.hasDetailPage && tool.detail);

export function getToolBySlug(slug: string): Tool | undefined {
  return tools.find((tool) => tool.slug === slug);
}
