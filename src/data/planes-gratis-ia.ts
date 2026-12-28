// Datos de la herramienta /herramientas/planes-gratis-ia/ (herramienta del mes de diciembre de 2026).
// Todo sale de páginas oficiales de cada empresa, abiertas el día de `consultado`. Si una página no lo dice, va como
// 'no-consta' (nunca se deduce). Lo revisa el repaso mensual del día 20 (docs/plan-seo.md, «Herramientas del mes»).
// Los precios de pago de cada plan, con los de la App Store, están en src/data/me-compensa-pagar.ts: si cambia uno, mira
// también allí. Los asistentes van en orden alfabético, para no favorecer a ninguno.

export const consultado = '2026-12-22';

export type Estado = 'si' | 'no' | 'no-consta';

export type Funcion = 'sinCuenta' | 'imagenes' | 'archivos' | 'voz' | 'investigacion' | 'noEntrena';

export const funciones: { id: Funcion; nombre: string }[] = [
  { id: 'sinCuenta', nombre: 'Usarlo sin crear cuenta' },
  { id: 'archivos', nombre: 'Subir archivos (PDF, fotos…)' },
  { id: 'imagenes', nombre: 'Crear imágenes' },
  { id: 'voz', nombre: 'Hablarle por voz' },
  { id: 'investigacion', nombre: 'Investigación a fondo (informes con fuentes)' },
  { id: 'noEntrena', nombre: 'Que no entrene con tus chats sin tocar nada' },
];

export const paises: { id: string; nombre: string }[] = [
  { id: 'es', nombre: 'España' },
  { id: 'mx', nombre: 'México' },
  { id: 'ar', nombre: 'Argentina' },
  { id: 'bo', nombre: 'Bolivia' },
  { id: 'cl', nombre: 'Chile' },
  { id: 'co', nombre: 'Colombia' },
  { id: 'cr', nombre: 'Costa Rica' },
  { id: 'cu', nombre: 'Cuba' },
  { id: 'ec', nombre: 'Ecuador' },
  { id: 'sv', nombre: 'El Salvador' },
  { id: 'us', nombre: 'Estados Unidos' },
  { id: 'gt', nombre: 'Guatemala' },
  { id: 'gq', nombre: 'Guinea Ecuatorial' },
  { id: 'hn', nombre: 'Honduras' },
  { id: 'ni', nombre: 'Nicaragua' },
  { id: 'pa', nombre: 'Panamá' },
  { id: 'py', nombre: 'Paraguay' },
  { id: 'pe', nombre: 'Perú' },
  { id: 'pr', nombre: 'Puerto Rico' },
  { id: 'do', nombre: 'República Dominicana' },
  { id: 'uy', nombre: 'Uruguay' },
  { id: 've', nombre: 'Venezuela' },
];

export interface Plan {
  id: string;
  nombre: string;
  empresa: string;
  web: string;
  resumen: string;
  limite: string;
  cuenta: string;
  entrenamiento: string;
  pago: string;
  funciones: Record<Funcion, Estado>;
  /** Lo que cambia si se usa sin cuenta (solo en los que se pueden usar sin cuenta). */
  sinCuentaFunciones?: Partial<Record<Funcion, Estado>>;
  paises: Record<string, Estado>;
  notaPaises?: string;
  fuentes: { nombre: string; url: string }[];
}

/** Todos los países con el mismo estado, salvo las excepciones. */
function todos(estado: Estado, excepciones: Record<string, Estado> = {}): Record<string, Estado> {
  return Object.fromEntries(paises.map((p) => [p.id, excepciones[p.id] ?? estado]));
}

export const planes: Plan[] = [
  {
    id: 'chatgpt',
    nombre: 'ChatGPT',
    empresa: 'OpenAI',
    web: 'https://chatgpt.com/es-ES/pricing/',
    resumen:
      'Chats de texto sin tope fijo (con GPT-6 según su página de precios; su ayuda todavía dice GPT-5.6 Luna), búsqueda en internet, crear imágenes, voz, subir archivos, investigación avanzada y Codex (para programar) en la app de escritorio; todo con límites, menos el texto. Puede mostrar anuncios en algunos países.',
    limite:
      'Mensajes de texto «ilimitados», con medidas contra abusos. Hasta 3 archivos al día. Imágenes, voz e investigación: «limitadas», sin cifra publicada; al llegar al límite te dice cuándo volver.',
    cuenta: 'Se puede probar sin cuenta en los países admitidos: una sola conversación a la vez, que no se guarda, y a veces pide iniciar sesión. De archivos, imágenes o voz sin cuenta no dice nada. Desde 13 años o la edad mínima de tu país; los menores de 18, con permiso de sus padres.',
    entrenamiento:
      'Sí, viene activado. Se apaga en Configuración > Controles de datos > «Mejorar el modelo para todos»; el modo de voz tiene su propio ajuste aparte. Los chats temporales no se usan.',
    pago: 'Go: 8 US$ al mes en su web, que no da el precio en euros; en la App Store de España, 7,99 €. Más mensajes con herramientas, más archivos, imágenes, voz y memoria; puede llevar anuncios. Después, Plus: 20 US$ (22,99 € en la App Store de España), sin anuncios.',
    funciones: { sinCuenta: 'si', archivos: 'si', imagenes: 'si', voz: 'si', investigacion: 'si', noEntrena: 'no' },
    // Sus fuentes no dicen qué funciones da sin cuenta.
    sinCuentaFunciones: { archivos: 'no-consta', imagenes: 'no-consta', voz: 'no-consta', investigacion: 'no-consta' },
    paises: todos('si', { cu: 'no', ve: 'no', pr: 'no-consta' }),
    notaPaises:
      'Cuba y Venezuela no están en la lista de OpenAI. Puerto Rico no sale por su nombre (la lista incluye Estados Unidos y no habla de sus territorios).',
    fuentes: [
      { nombre: 'ChatGPT: precios (en español)', url: 'https://chatgpt.com/es-ES/pricing/' },
      { nombre: 'OpenAI: ChatGPT Free Tier FAQ', url: 'https://help.openai.com/en/articles/9275245-chatgpt-free-tier-faq' },
      { nombre: 'OpenAI: subir archivos y audio a ChatGPT', url: 'https://help.openai.com/en/articles/8555545-uploading-files-and-audio-to-chatgpt' },
      { nombre: 'OpenAI: Codex con tu plan de ChatGPT', url: 'https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan' },
      { nombre: 'OpenAI: anuncios en ChatGPT', url: 'https://help.openai.com/en/articles/20001047-ads-and-privacy-controls-in-chatgpt' },
      { nombre: 'OpenAI: What is ChatGPT? (FAQ)', url: 'https://help.openai.com/en/articles/12677804-what-is-chatgpt-faq' },
      { nombre: 'OpenAI: usar ChatGPT sin cuenta', url: 'https://help.openai.com/en/articles/9125172-the-chatgpt-home-page' },
      { nombre: 'OpenAI: controles de datos de ChatGPT', url: 'https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt' },
      { nombre: 'OpenAI: países y territorios admitidos', url: 'https://help.openai.com/en/articles/7947663-chatgpt-and-openai-api-supported-countries-and-territories' },
      { nombre: 'OpenAI: condiciones de uso (en español)', url: 'https://openai.com/es-ES/policies/terms-of-use/' },
      { nombre: 'App Store de España: ChatGPT (compras dentro de la app)', url: 'https://apps.apple.com/es/app/chatgpt/id6448311069' },
    ],
  },
  {
    id: 'claude',
    nombre: 'Claude',
    empresa: 'Anthropic',
    web: 'https://claude.com/es/pricing',
    resumen:
      'Chat con los modelos Sonnet y Haiku (desde el 21-12-2026, Sonnet 5.6), búsqueda en internet, modo de voz, memoria, conectores con tus aplicaciones, Artifacts, documentos, hojas de cálculo y presentaciones, crear archivos y ejecutar código, chats de incógnito y hasta 5 proyectos. No crea fotos ni ilustraciones (sí diagramas y gráficos). Sin Investigación, Claude Code ni tareas programadas.',
    limite: 'Uso limitado que se renueva cada 5 horas, y otro límite semanal. No publica un número de mensajes: depende del modelo, de lo larga que sea la conversación y del tamaño de los archivos.',
    cuenta: 'Hace falta cuenta con un correo electrónico. Desde 18 años.',
    entrenamiento:
      'Sí, salvo que te excluyas: Configuración > Privacidad > «Help improve our AI models». Los chats de incógnito no se usan aunque lo tengas activado.',
    pago: 'Pro: 20 $ al mes, o 17 $ al mes pagando el año (200 $ de una vez), sin impuestos. Es el precio de Estados Unidos: su ayuda dice que cambia según la región. En la App Store de España, 22 € al mes. Al menos 5 veces más uso en cada sesión de 5 horas, Claude Code, Investigación, tareas programadas y más modelos.',
    funciones: { sinCuenta: 'no', archivos: 'si', imagenes: 'no', voz: 'si', investigacion: 'no', noEntrena: 'no' },
    paises: todos('si', { cu: 'no', ve: 'no', ni: 'no-consta' }),
    notaPaises:
      'Cuba y Venezuela no están en la lista de Anthropic. Nicaragua sí está en su política de regiones (en vigor desde el 12-11-2026), pero no en la lista de su centro de ayuda (del 16-03-2026): las dos fuentes no coinciden.',
    fuentes: [
      { nombre: 'Claude: precios (en español)', url: 'https://claude.com/es/pricing' },
      { nombre: 'Anthropic: Claude Opus 5.6 y Sonnet 5.6', url: 'https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6' },
      { nombre: 'Claude: Get started with Claude', url: 'https://support.claude.com/en/articles/8114491-get-started-with-claude' },
      { nombre: 'Claude: ¿puede crear imágenes?', url: 'https://support.claude.com/en/articles/9002504-can-claude-produce-images' },
      { nombre: 'Claude: modo de voz', url: 'https://support.claude.com/en/articles/11101966-use-voice-mode' },
      { nombre: 'Claude: Upload files to Claude', url: 'https://support.claude.com/en/articles/8241126-upload-files-to-claude' },
      { nombre: 'Claude: What is the Pro plan?', url: 'https://support.claude.com/en/articles/8325606-what-is-the-pro-plan' },
      { nombre: 'Anthropic: condiciones para particulares', url: 'https://www.anthropic.com/legal/consumer-terms' },
      { nombre: 'Claude: cambiar el ajuste de entrenamiento', url: 'https://privacy.claude.com/en/articles/12109829-how-do-i-change-my-model-improvement-privacy-settings' },
      { nombre: 'Claude: chats de incógnito y entrenamiento', url: 'https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training' },
      { nombre: 'Anthropic: regiones admitidas', url: 'https://www.anthropic.com/legal/supported-regions' },
      { nombre: 'Claude: Where can I access Claude?', url: 'https://support.claude.com/en/articles/8461763-where-can-i-access-claude' },
      { nombre: 'App Store de España: Claude (compras dentro de la app)', url: 'https://apps.apple.com/es/app/claude-by-anthropic/id6473753684' },
    ],
  },
  {
    id: 'copilot',
    nombre: 'Copilot',
    empresa: 'Microsoft',
    web: 'https://www.microsoft.com/es-es/copilot/pricing/individuals',
    resumen:
      'Chat con respuestas basadas en búsquedas en internet, crear imágenes, subir archivos y voz con la sesión iniciada, con límites. Desde la app nueva (18-08-2026) ya no tiene Deep Research. Puede mostrar anuncios si no pagas Microsoft 365. Ojo si usabas la versión anterior con tu cuenta personal: entra en la nueva antes del 31-12-2026, porque Microsoft avisa de que los chats que no se hayan pasado para entonces ya no se podrán pasar. Los chats de grupo no se pasan (consultado el 28-12-2026).',
    limite: 'No publica cifras: «sujeta a la capacidad disponible y a ciertos límites». Al llegar al límite, toca pagar o volver más tarde.',
    cuenta:
      'Hace falta cuenta Microsoft según sus condiciones (desde el 18-08-2026), aunque una página de ayuda antigua aún dice que no. Desde 13 años, o más según el país.',
    entrenamiento:
      'No: Microsoft dice que, en la app nueva, tus mensajes, sus respuestas y tus archivos no se usan para entrenar sus modelos base.',
    pago: 'Microsoft 365 Personal: 10 € al mes en España. Copilot dentro de Word, Excel, PowerPoint y Outlook, más uso y 1 TB.',
    funciones: { sinCuenta: 'no', archivos: 'si', imagenes: 'si', voz: 'si', investigacion: 'no', noEntrena: 'si' },
    paises: todos('no-consta'),
    notaPaises:
      'Microsoft no publica lista de países: dice que está en más de 170 mercados, salvo China y los «mercados con embargo», que no nombra.',
    fuentes: [
      { nombre: 'Microsoft: precios de Copilot (España)', url: 'https://www.microsoft.com/es-es/copilot/pricing/individuals' },
      { nombre: 'Microsoft: cambios en la app de Copilot', url: 'https://support.microsoft.com/en-us/microsoft-365-copilot/learning/changes-microsoft-copilot-app' },
      { nombre: 'Microsoft: aviso del 31 de diciembre sobre los chats de Copilot (en español)', url: 'https://support.microsoft.com/es-es/microsoft-365-copilot/learning/changes-microsoft-copilot-app' },
      { nombre: 'Microsoft: Copilot gratis y Copilot en Microsoft 365', url: 'https://support.microsoft.com/en-us/microsoft-365-copilot/what-s-the-difference-between-microsoft-copilot-free-and-copilot-in-microsoft-365' },
      { nombre: 'Microsoft: condiciones de Copilot', url: 'https://www.microsoft.com/en-us/copilot/termsofuse' },
      { nombre: 'Microsoft: historial de actividad de Copilot', url: 'https://support.microsoft.com/en-us/privacy/microsoft-copilot/activity-history' },
      { nombre: 'Microsoft: idiomas y mercados de Copilot', url: 'https://support.microsoft.com/en-us/microsoft-365-copilot/supported-languages-for-microsoft-365-copilot' },
    ],
  },
  {
    id: 'deepseek',
    nombre: 'DeepSeek',
    empresa: 'DeepSeek',
    web: 'https://www.deepseek.com/en/download/',
    resumen:
      'Gratis («Chat with leading AI models for free», dice su página de descarga). Búsqueda en internet, subir archivos, leer enlaces y voz. En la web y en la app usa DeepSeek V4.1 Flash, en su versión del 14-12-2026.',
    limite: 'No publica límites.',
    cuenta: 'Hace falta cuenta (correo u otra cuenta). Pensado para adultos: los menores de 18 años, con permiso de su tutor.',
    entrenamiento:
      'Sí, con datos desidentificados. Se apaga con el ajuste «Improve the model for everyone»; DeepSeek no dice en qué menú está.',
    pago: 'No publica ningún plan de pago para el chat. Lo que cobra es su API, por uso.',
    funciones: { sinCuenta: 'no', archivos: 'si', imagenes: 'no-consta', voz: 'si', investigacion: 'no-consta', noEntrena: 'no' },
    paises: todos('no-consta'),
    notaPaises: 'DeepSeek no publica lista de países: sus condiciones solo excluyen los países con sanciones integrales, sin nombrarlos.',
    fuentes: [
      { nombre: 'DeepSeek: descarga de la app', url: 'https://www.deepseek.com/en/download/' },
      { nombre: 'DeepSeek: novedades', url: 'https://api-docs.deepseek.com/updates/' },
      { nombre: 'DeepSeek: condiciones de uso', url: 'https://cdn.deepseek.com/policies/en-US/deepseek-terms-of-use.html' },
      { nombre: 'DeepSeek: política de privacidad', url: 'https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html' },
    ],
  },
  {
    id: 'duckai',
    nombre: 'Duck.ai',
    empresa: 'DuckDuckGo',
    web: 'https://duck.ai/',
    resumen:
      'Chat privado con modelos de otras empresas: GPT-6 Luna y GPT-5.4 mini (OpenAI), Claude Haiku 5.5 (Anthropic), Mistral Small 4, gpt-oss-120b y Gemma 4 31B. También crea imágenes, lee archivos y tiene chat de voz.',
    limite: 'Hay un límite diario de uso, y también de imágenes y de voz, sin cifra publicada.',
    cuenta: 'No pide cuenta: abres duck.ai y escribes. Desde 18 años; los menores, con la supervisión de sus padres.',
    entrenamiento:
      'No: ni DuckDuckGo ni las empresas de los modelos entrenan con tus chats, que además les llegan sin tu dirección IP.',
    pago: 'DuckDuckGo Plus: desde 9,99 US$ al mes (9,99 € en la App Store de España), con más uso, modelos más avanzados y una VPN. La lista de países de su página de suscripción es de Europa, Estados Unidos y Canadá: no sale ninguno de Latinoamérica.',
    funciones: { sinCuenta: 'si', archivos: 'si', imagenes: 'si', voz: 'si', investigacion: 'no-consta', noEntrena: 'si' },
    paises: todos('si', { cu: 'no', ve: 'no' }),
    notaPaises: 'DuckDuckGo publica la lista de países donde Duck.ai no funciona: Cuba y Venezuela están en ella.',
    fuentes: [
      { nombre: 'Duck.ai: la web, que se abre sin cuenta', url: 'https://duck.ai/' },
      { nombre: 'Duck.ai: modelos disponibles', url: 'https://duckduckgo.com/duckduckgo-help-pages/duckai/chat-models' },
      { nombre: 'Duck.ai: límites de uso', url: 'https://duckduckgo.com/duckduckgo-help-pages/duckai/usage-limits' },
      { nombre: 'Duck.ai: privacidad', url: 'https://duckduckgo.com/duckduckgo-help-pages/duckai/ai-chat-privacy' },
      { nombre: 'Duck.ai: crear imágenes', url: 'https://duckduckgo.com/duckduckgo-help-pages/duckai/image-creation' },
      { nombre: 'Duck.ai: voz y dictado', url: 'https://duckduckgo.com/duckduckgo-help-pages/duckai/is-duckai-voice-chat-private' },
      { nombre: 'Duck.ai: países donde no funciona', url: 'https://duckduckgo.com/duckduckgo-help-pages/duckai/duckai-unsupported-regions' },
      { nombre: 'Duck.ai: condiciones de uso', url: 'https://duckduckgo.com/duckai/privacy-terms' },
      { nombre: 'DuckDuckGo: suscripción', url: 'https://duckduckgo.com/pro' },
      { nombre: 'App Store de España: DuckDuckGo (compras dentro de la app)', url: 'https://apps.apple.com/es/app/duckduckgo-optional-duck-ai/id663592361' },
    ],
  },
  {
    id: 'gemini',
    nombre: 'Gemini',
    empresa: 'Google',
    web: 'https://gemini.google/es/subscriptions/?hl=es',
    resumen:
      'Modelo automático, crear y editar imágenes (Nano Banana 3), Deep Research, Gemini Live para hablar, Canvas, música, subir hasta 10 archivos por petición y 15 GB de almacenamiento de tu cuenta de Google. La app no crea vídeos gratis.',
    limite:
      '«Límites estándar» que se renuevan cada 5 horas hasta llegar a un límite semanal, sin cifra publicada. Cada petición gasta según lo complicada que sea. En horas de mucha demanda, Deep Research puede no estar disponible en el plan gratis.',
    cuenta: 'Algunas funciones sin iniciar sesión, en la web gemini.google.com (subir archivos, no); para el resto, cuenta de Google. Desde 13 años o la edad que fije tu país.',
    entrenamiento:
      'Sí, viene activado a partir de 18 años. Se apaga en los ajustes del «Historial de Gemini». Los chats temporales no se usan para entrenar. Con el historial apagado, los chats se guardan unos dos meses.',
    pago: 'Google AI Plus: 4,99 € al mes en España. El doble de uso, creación de vídeo y 400 GB. Después, AI Pro: 21,99 €.',
    funciones: { sinCuenta: 'si', archivos: 'si', imagenes: 'si', voz: 'si', investigacion: 'si', noEntrena: 'no' },
    // Subir archivos pide iniciar sesión; del resto sin cuenta, la ayuda no dice nada concreto.
    sinCuentaFunciones: { archivos: 'no', imagenes: 'no-consta', voz: 'no-consta', investigacion: 'no-consta', noEntrena: 'no-consta' },
    paises: todos('si', { cu: 'no' }),
    notaPaises: 'Cuba no está en la lista de la web de Gemini. Google avisa de que la app del móvil puede tener otra disponibilidad.',
    fuentes: [
      { nombre: 'Google: suscripciones de Gemini (España)', url: 'https://gemini.google/es/subscriptions/?hl=es' },
      { nombre: 'Ayuda de Gemini: límites y planes', url: 'https://support.google.com/gemini/answer/16275805?hl=es' },
      { nombre: 'Ayuda de Gemini: requisitos para usarlo', url: 'https://support.google.com/gemini/answer/13278668?hl=es' },
      { nombre: 'Ayuda de Gemini: subir archivos', url: 'https://support.google.com/gemini/answer/14903178?hl=es' },
      { nombre: 'Ayuda de Gemini: centro de privacidad', url: 'https://support.google.com/gemini/answer/13594961?hl=es' },
      { nombre: 'Ayuda de Gemini: historial', url: 'https://support.google.com/gemini/answer/13278892?hl=es' },
      { nombre: 'Ayuda de Gemini: dónde se puede usar', url: 'https://support.google.com/gemini/answer/13575153?hl=es' },
      { nombre: 'Gemini: novedades (oferta para estudiantes)', url: 'https://gemini.google/release-notes/?hl=es' },
    ],
  },
  {
    id: 'grok',
    nombre: 'Grok',
    empresa: 'SpaceXSI (antes xAI)',
    web: 'https://grok.com/pricing',
    resumen:
      'Chat, crear imágenes y Grok Build (para programar), los tres «limitados». También la voz, con su propio límite. Grok lee documentos, pero no dice en qué plan. Sin crear vídeos.',
    limite: '«Limitado», sin cifra publicada. Su página de precios dice que se renueva cada semana; su ayuda, que el gratis tiene límites aparte en el chat y la voz, con su propio calendario.',
    cuenta: 'Sus condiciones hablan de usarlo sin cuenta «donde esté disponible», sin decir en qué países. Desde 13 años; de 13 a 17, con permiso de los padres.',
    entrenamiento:
      'Puede usarlos. Se apaga en Settings > Data > «Improve the model»; los chats privados («Private Chat») no se usan. Sin iniciar sesión, fuera de la UE y el Reino Unido, puede que no te deje apagarlo.',
    pago: 'Plus: 8 $ al mes, sin impuestos, con chat, imágenes y Grok Build incluidos. Los vídeos llegan con Premium, 30 $ al mes.',
    funciones: { sinCuenta: 'no-consta', archivos: 'no-consta', imagenes: 'si', voz: 'si', investigacion: 'no-consta', noEntrena: 'no' },
    paises: todos('no-consta'),
    notaPaises: 'No publica lista de países: dice que el acceso gratis y los planes dependen de dónde estés, y sus condiciones piden cumplir las leyes de sanciones.',
    fuentes: [
      { nombre: 'Grok: planes y precios', url: 'https://grok.com/pricing' },
      { nombre: 'Grok: ayuda (límites y voz)', url: 'https://docs.grok.com/grok/faq' },
      { nombre: 'Grok: preguntas frecuentes para particulares', url: 'https://x.ai/legal/faq' },
      { nombre: 'Grok: condiciones para particulares', url: 'https://x.ai/legal/terms-of-service' },
    ],
  },
  {
    id: 'mistral',
    nombre: 'Mistral Vibe',
    empresa: 'Mistral AI',
    web: 'https://mistral.ai/pricing/',
    resumen:
      'Antes se llamaba Le Chat. Mensajes y búsquedas limitados, modo de voz (también en español), imágenes básicas, más de 100 conectores, hasta 5 tareas programadas, 2 carpetas de proyecto y subida de documentos limitada.',
    limite: 'Mensajes y búsquedas «limitados», sin cifra (Pro da hasta 6 veces más mensajes). Para programar, 2 sesiones al día en la web, «donde el acceso esté activado».',
    cuenta: 'No consta si se puede usar sin cuenta. Desde 13 años (los menores, con permiso de sus padres donde haga falta), en sus condiciones de la UE y en las del resto del mundo.',
    entrenamiento:
      'Sí, viene activado. En la web: Admin panel > Vibe > Privacy; en el móvil: Settings > Data & Account Controls.',
    pago: 'Pro: 18,14 € al mes con impuestos en España (14,99 $ sin impuestos en la vista en dólares); en la App Store de España, 17,99 €. Más mensajes, búsquedas e informes de investigación, respuestas más rápidas, hojas de cálculo y presentaciones.',
    funciones: { sinCuenta: 'no-consta', archivos: 'si', imagenes: 'si', voz: 'si', investigacion: 'no-consta', noEntrena: 'no' },
    paises: todos('no-consta', { cu: 'no' }),
    notaPaises: 'Mistral no publica lista de países para Vibe, pero sus condiciones dejan fuera los que tienen sanciones o embargo y nombran a Cuba.',
    fuentes: [
      { nombre: 'Mistral: precios', url: 'https://mistral.ai/pricing/' },
      { nombre: 'Mistral: Le Chat ahora es Vibe', url: 'https://help.mistral.ai/en/articles/682992-le-chat-is-now-vibe' },
      { nombre: 'Mistral: modo de voz', url: 'https://docs.mistral.ai/vibe/work/web/voice-mode' },
      { nombre: 'Mistral: límites de Vibe para programar', url: 'https://docs.mistral.ai/vibe/code/web/limits-and-lifecycle' },
      { nombre: 'Mistral: si usan tus datos para entrenar', url: 'https://help.mistral.ai/en/articles/347617-do-you-use-my-user-data-to-train-your-artificial-intelligence-models' },
      { nombre: 'Mistral: cómo excluirte del entrenamiento', url: 'https://help.mistral.ai/en/articles/455207-can-i-opt-out-of-my-input-or-output-data-being-used-for-training' },
      { nombre: 'Mistral: condiciones para particulares (UE)', url: 'https://legal.mistral.ai/terms/eu-consumers-terms-of-service' },
      { nombre: 'Mistral: condiciones para particulares (resto del mundo)', url: 'https://legal.mistral.ai/terms/row-consumer-terms/' },
      { nombre: 'App Store de España: Vibe (compras dentro de la app)', url: 'https://apps.apple.com/es/app/vibe-by-mistral-ex-le-chat/id6740410176' },
    ],
  },
  {
    id: 'perplexity',
    nombre: 'Perplexity',
    empresa: 'Perplexity AI',
    web: 'https://www.perplexity.ai/help-center/en/articles/11187416-which-perplexity-subscription-plan-is-right-for-you',
    resumen:
      'Buscador con IA que responde con fuentes. Gratis: búsquedas básicas, unas pocas búsquedas Pro (más a fondo) y subir archivos de hasta 25 MB. No crea imágenes ni archivos, ni deja elegir modelos avanzados. El modo de voz de la web y del Mac es de pago; del de los móviles no dice el plan.',
    limite:
      'Búsquedas básicas «prácticamente ilimitadas» y 3 búsquedas Pro al día. Los archivos tienen un cupo semanal sin cifra publicada. De los informes de investigación, su tabla de planes (14-12-2026) dice 1 al mes; otra página suya solo nombra los planes de pago.',
    cuenta: 'No hemos podido comprobar en su ayuda si se puede usar sin cuenta ni la edad mínima.',
    entrenamiento: 'Sí, viene activado. Se apaga en Settings > Preferences > «AI data retention».',
    pago: 'Pro: 22 € al mes en la App Store de España; en su web solo sale el del pago anual, 17 US$ al mes. Más búsquedas Pro, informes, modelos avanzados, imágenes y vídeo.',
    funciones: { sinCuenta: 'no-consta', archivos: 'si', imagenes: 'no', voz: 'no-consta', investigacion: 'no-consta', noEntrena: 'no' },
    paises: todos('no-consta'),
    notaPaises: 'No hemos encontrado una lista de países en su centro de ayuda.',
    fuentes: [
      { nombre: 'Perplexity: qué plan elegir', url: 'https://www.perplexity.ai/help-center/en/articles/11187416-which-perplexity-subscription-plan-is-right-for-you' },
      { nombre: 'Perplexity: precios (en español)', url: 'https://www.perplexity.ai/pro' },
      { nombre: 'Perplexity: qué es Perplexity Pro', url: 'https://www.perplexity.ai/help-center/en/articles/10352901-what-is-perplexity-pro' },
      { nombre: 'Perplexity: investigación profunda (en español)', url: 'https://www.perplexity.ai/help-center/es/articles/10738684-que-es-el-modo-research' },
      { nombre: 'Perplexity: carga de archivos (en español)', url: 'https://www.perplexity.ai/help-center/es/articles/10354807-carga-de-archivos' },
      { nombre: 'Perplexity: modo de voz (en español)', url: 'https://www.perplexity.ai/help-center/es/articles/2026110501-como-usar-el-modo-de-voz-en-la-web-y-la-app-para-mac' },
      { nombre: 'Perplexity: datos y entrenamiento', url: 'https://www.perplexity.ai/help-center/en/articles/11564572-data-collection-at-perplexity' },
      { nombre: 'App Store de España: Perplexity (compras dentro de la app)', url: 'https://apps.apple.com/es/app/perplexity-b%C3%BAsqueda-con-ia/id1668000334' },
    ],
  },
];

/** Todas las fuentes, sin repetir. */
export const fuentes = planes
  .flatMap((p) => p.fuentes)
  .filter((f, i, todas) => todas.findIndex((g) => g.url === f.url) === i);

export const faq: { q: string; a: string }[] = [
  {
    q: '¿Hay alguna IA gratis e ilimitada?',
    a: 'Del todo, ninguna de las nueve lo promete. Las que más se acercan: ChatGPT da mensajes de texto «ilimitados» en el plan gratis, con medidas contra abusos, pero limita archivos, imágenes, voz e investigación. Perplexity da búsquedas básicas «prácticamente ilimitadas» y 3 búsquedas Pro al día. DeepSeek no publica ningún límite, que no es lo mismo que decir que no lo tiene. Las demás hablan de uso limitado.',
  },
  {
    q: '¿Qué IA puedo usar gratis sin registrarme?',
    a: 'Duck.ai no pide cuenta para nada de lo que da gratis. ChatGPT se puede probar sin cuenta en los países admitidos y Gemini deja usar algunas funciones en gemini.google.com, pero no subir archivos. Grok habla de acceso sin cuenta «donde esté disponible», sin decir dónde. Claude, Copilot y DeepSeek piden cuenta.',
  },
  {
    q: '¿Qué IA gratis no usa mis chats para entrenar?',
    a: 'De las nueve, dos lo dicen: Copilot (en su app nueva, Microsoft no usa tus mensajes ni tus archivos para entrenar sus modelos base) y Duck.ai (ni DuckDuckGo ni las empresas de los modelos). ChatGPT, Claude, DeepSeek, Gemini, Grok, Mistral Vibe y Perplexity pueden usarlos en el plan gratis salvo que lo apagues; en las tarjetas está dónde, cuando la empresa lo publica. En ChatGPT, el modo de voz tiene un ajuste aparte. Los chats temporales de ChatGPT y de Gemini y los de incógnito de Claude no se usan.',
  },
  {
    q: '¿Los planes gratis llevan anuncios?',
    a: 'Dos lo dicen: ChatGPT puede mostrar anuncios en los planes Gratis y Go en algunos países (en Plus y Pro, no), y Copilot puede llevar publicidad si no pagas Microsoft 365. En las páginas de las demás que hemos consultado no hemos encontrado si los llevan o no.',
  },
  {
    q: '¿Hay algún mes gratis de los planes de pago?',
    a: 'Microsoft ofrece en España un mes de prueba de Microsoft 365 Personal, Familia y Premium, que incluyen Copilot, y DuckDuckGo, 7 días en los países donde vende su suscripción (ninguno de Latinoamérica, según su lista). Google da un año de AI Plus a universitarios que cumplan los requisitos en más de 140 países (AI Pro en Estados Unidos); esa oferta se puede pedir hasta el 31 de diciembre de 2026. Las tres se renuevan solas al precio normal si no las cancelas. En las páginas de precios de ChatGPT, Claude, Grok y Mistral no hemos visto hoy ninguna prueba gratis.',
  },
  {
    q: '¿Funcionan en Venezuela o Cuba?',
    a: 'En Cuba, ninguna de las cuatro que publican lista de países (ChatGPT, Claude, Duck.ai y Gemini) está disponible, y Mistral la deja fuera por su nombre en sus condiciones. En Venezuela, de esas cuatro, solo Gemini. De Copilot, DeepSeek, Grok y Perplexity no hemos encontrado lista: Microsoft deja fuera los «mercados con embargo», y las condiciones de DeepSeek y Grok hablan de sanciones, sin nombrar países.',
  },
  {
    q: '¿Qué pasa cuando llego al límite del plan gratis?',
    a: 'Depende de cada una. Claude y Gemini dicen que su límite se renueva cada 5 horas y que además hay otro semanal. ChatGPT te dice cuándo puedes volver a intentarlo, y los archivos tienen un tope de 3 al día. Copilot dice que puedes pasar a un plan de pago o volver más tarde. En Duck.ai el límite es diario. En Perplexity, los archivos se van liberando una semana después de subirlos. En Grok, su página de precios dice que se renueva cada semana, y su ayuda, que el gratis lleva otro calendario. DeepSeek y Mistral no publican cómo funciona.',
  },
  {
    q: '¿Cuál es la más barata si quiero pagar?',
    a: 'En España, con los precios oficiales de hoy, el primer plan de pago más barato es Google AI Plus (4,99 € al mes); el siguiente, ChatGPT Go (8 US$ en su web, 7,99 € en la App Store de España) y Grok Plus (8 $ sin impuestos). Más barato no quiere decir que te haga falta: en <a href="/herramientas/me-compensa-pagar/">¿Me compensa pagar por la IA?</a> marcas lo que haces y te dice si te basta el gratis. En otros países los precios pueden ser otros, y un plan puede no existir: míralo en la web oficial antes de pagar.',
  },
  {
    q: '¿Por qué no están Meta AI, Qwen ni HuggingChat?',
    a: 'Porque no encontramos en sus webs oficiales lo necesario para compararlas. Meta dice que Meta AI no está disponible en todas partes y no hemos encontrado qué límites tiene; Qwen dice que «es de uso gratuito», sin límites ni precios; y la política de privacidad de HuggingChat no se puede leer sin iniciar sesión. Si lo publican, se añaden.',
  },
];
