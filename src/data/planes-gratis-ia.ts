// Datos de la herramienta /herramientas/planes-gratis-ia/ (herramienta del mes de diciembre de 2026).
// Todo sale de páginas oficiales de cada empresa, abiertas el día de `consultado`. Si una página no lo dice, va como
// 'no-consta' (nunca se deduce). Lo revisa el repaso mensual del día 20 (docs/plan-seo.md, «Herramientas del mes»).

export const consultado = '2026-12-07';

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
      'Chat de texto sin tope fijo, búsqueda en internet, crear imágenes, chats de voz, subir archivos e investigación avanzada, todo con límites. El modelo: su página de precios dice GPT-6 y su ayuda, GPT-5.6 Luna. Puede mostrar anuncios en algunos países.',
    limite:
      'Mensajes de texto «ilimitados», con salvaguardas contra abusos. Hasta 3 archivos al día. Imágenes, voz e investigación: «limitados», sin cifra publicada; al llegar al límite te dice cuándo volver.',
    cuenta: 'Se puede probar sin cuenta en los países admitidos (sus fuentes no dicen qué funciones da sin cuenta). Desde 13 años o la edad mínima de tu país; los menores de 18, con permiso de sus padres.',
    entrenamiento:
      'Sí, viene activado. Se apaga en Configuración > Controles de datos > «Mejorar el modelo para todos»; el modo de voz tiene su propio ajuste aparte. Los chats temporales no se usan.',
    pago: 'Go: 8 US$ al mes (OpenAI no publica el precio en euros; su ayuda pide revisar el precio y la moneda al pagar). Más mensajes con herramientas, más archivos, imágenes, voz y memoria; puede llevar anuncios. Después, Plus: 20 US$.',
    funciones: { sinCuenta: 'si', archivos: 'si', imagenes: 'si', voz: 'si', investigacion: 'si', noEntrena: 'no' },
    // Sus fuentes no dicen qué funciones da sin cuenta.
    sinCuentaFunciones: { archivos: 'no-consta', imagenes: 'no-consta', voz: 'no-consta', investigacion: 'no-consta' },
    paises: todos('si', { cu: 'no', ve: 'no', pr: 'no-consta' }),
    notaPaises:
      'Cuba y Venezuela no están en la lista de OpenAI. Puerto Rico no sale por su nombre (la lista incluye Estados Unidos y no habla de sus territorios).',
    fuentes: [
      { nombre: 'ChatGPT: precios (en español)', url: 'https://chatgpt.com/es-ES/pricing/' },
      { nombre: 'OpenAI: ChatGPT Free Tier FAQ', url: 'https://help.openai.com/en/articles/9275245-chatgpt-free-tier-faq' },
      { nombre: 'OpenAI: GPT-6 and other models in ChatGPT', url: 'https://help.openai.com/en/articles/20001354-gpt-6-and-other-models-in-chatgpt' },
      { nombre: 'OpenAI: subir archivos y audio a ChatGPT', url: 'https://help.openai.com/en/articles/8555545-uploading-files-and-audio-to-chatgpt' },
      { nombre: 'OpenAI: What is ChatGPT? (FAQ)', url: 'https://help.openai.com/en/articles/12677804-what-is-chatgpt-faq' },
      { nombre: 'OpenAI: controles de datos de ChatGPT', url: 'https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt' },
      { nombre: 'OpenAI: países y territorios admitidos', url: 'https://help.openai.com/en/articles/7947663-chatgpt-and-openai-api-supported-countries-and-territories' },
      { nombre: 'OpenAI: condiciones de uso (en español)', url: 'https://openai.com/es-ES/policies/terms-of-use/' },
      { nombre: 'OpenAI: facturación en varias monedas', url: 'https://help.openai.com/en/articles/10421635-multicurrency-billing' },
    ],
  },
  {
    id: 'claude',
    nombre: 'Claude',
    empresa: 'Anthropic',
    web: 'https://claude.com/es/pricing',
    resumen:
      'Chat con los modelos Sonnet y Haiku, búsqueda en internet, modo de voz, memoria, conectores con tus aplicaciones, Artifacts, crear archivos y ejecutar código, Skills, chats de incógnito y hasta 5 proyectos. Sin Investigación, Claude Code ni Cowork.',
    limite: 'Uso limitado que se renueva cada 5 horas, y otro límite semanal. No hay un número fijo de mensajes: depende de la demanda y de lo largo que sea el chat.',
    cuenta: 'Hace falta cuenta con un correo electrónico. Desde 18 años.',
    entrenamiento:
      'Sí, salvo que te excluyas: Configuración > Privacidad > «Help improve our AI models». Los chats de incógnito no se usan aunque lo tengas activado.',
    pago: 'Pro: 20 $ al mes, o 17 $ al mes pagando el año (200 $ de una vez), sin impuestos; el precio en tu moneda, donde lo hay, se ve en claude.ai/upgrade o en la tienda de apps. Más uso, Claude Code, Cowork, Investigación y más modelos.',
    funciones: { sinCuenta: 'no', archivos: 'si', imagenes: 'no-consta', voz: 'si', investigacion: 'no', noEntrena: 'no' },
    paises: todos('si', { cu: 'no', ve: 'no', ni: 'no-consta' }),
    notaPaises:
      'Cuba y Venezuela no están en la lista de Anthropic. Nicaragua sí está en su política de regiones (en vigor desde el 12-11-2026), pero no en la lista de su centro de ayuda (del 16-03-2026): las dos fuentes no coinciden.',
    fuentes: [
      { nombre: 'Claude: precios (en español)', url: 'https://claude.com/es/pricing' },
      { nombre: 'Claude: Get started with Claude', url: 'https://support.claude.com/en/articles/8114491-get-started-with-claude' },
      { nombre: 'Claude: Upload files to Claude', url: 'https://support.claude.com/en/articles/8241126-upload-files-to-claude' },
      { nombre: 'Claude: What is the Pro plan?', url: 'https://support.claude.com/en/articles/8325606-what-is-the-pro-plan' },
      { nombre: 'Claude: Comienza con Claude Cowork (en español)', url: 'https://support.claude.com/es/articles/13345190-comienza-con-claude-cowork' },
      { nombre: 'Anthropic: condiciones para particulares', url: 'https://www.anthropic.com/legal/consumer-terms' },
      { nombre: 'Claude: cambiar el ajuste de entrenamiento', url: 'https://privacy.claude.com/en/articles/12109829-how-do-i-change-my-model-improvement-privacy-settings' },
      { nombre: 'Claude: chats de incógnito y entrenamiento', url: 'https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training' },
      { nombre: 'Anthropic: regiones admitidas', url: 'https://www.anthropic.com/legal/supported-regions' },
      { nombre: 'Claude: Where can I access Claude?', url: 'https://support.claude.com/en/articles/8461763-where-can-i-access-claude' },
    ],
  },
  {
    id: 'gemini',
    nombre: 'Gemini',
    empresa: 'Google',
    web: 'https://gemini.google/es/subscriptions/?hl=es',
    resumen:
      'Modelo automático, crear y editar imágenes (Nano Banana 2), Deep Research, Gemini Live para hablar, Canvas, subir hasta 10 archivos por petición y 15 GB de almacenamiento de tu cuenta de Google.',
    limite:
      '«Límites estándar» que se renuevan cada 5 horas hasta llegar a un límite semanal, sin cifra publicada. En horas de mucha demanda, Deep Research puede no estar disponible en el plan gratis.',
    cuenta: 'Algunas funciones sin iniciar sesión, en la web gemini.google.com (subir archivos, no); para el resto, cuenta de Google. Desde 13 años o la edad que fije tu país.',
    entrenamiento:
      'Sí, viene activado a partir de 18 años mientras guardes el historial. Se apaga en Configuración y ayuda > Historial; aun así, los chats se guardan unos dos meses.',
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
    ],
  },
  {
    id: 'copilot',
    nombre: 'Copilot',
    empresa: 'Microsoft',
    web: 'https://www.microsoft.com/es-es/copilot/pricing/individuals',
    resumen:
      'Chat con respuestas basadas en búsquedas en internet, crear imágenes, subir archivos y voz con la sesión iniciada, con límites. Desde la app nueva (18-08-2026) ya no tiene Deep Research. Puede mostrar anuncios si no pagas Microsoft 365.',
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
      'Gratis («Chat with leading AI models for free», dice su página de descarga). Búsqueda en internet, subir archivos, leer enlaces y voz, con DeepSeek V4.1 Flash y V4 Pro en la web y en la app.',
    limite: 'No publica límites.',
    cuenta: 'Hace falta cuenta (correo u otra cuenta). Pensado para adultos: los menores de 18 años, con permiso de su tutor.',
    entrenamiento:
      'Sí, con datos desidentificados. Se apaga con el ajuste «Improve the model for everyone»; DeepSeek no dice en qué menú está.',
    pago: 'No publica ningún plan de pago para el chat (al lanzar la app, en 2025, decía «no in-app purchases»). Lo que cobra es su API, por uso.',
    funciones: { sinCuenta: 'no', archivos: 'si', imagenes: 'no-consta', voz: 'si', investigacion: 'no-consta', noEntrena: 'no' },
    paises: todos('no-consta'),
    notaPaises: 'DeepSeek no publica lista de países: sus condiciones solo excluyen los países con sanciones integrales, sin nombrarlos.',
    fuentes: [
      { nombre: 'DeepSeek: descarga de la app', url: 'https://www.deepseek.com/en/download/' },
      { nombre: 'DeepSeek: anuncio de la app', url: 'https://www.deepseek.com/en/news/deepseek-app/' },
      { nombre: 'DeepSeek: novedades', url: 'https://api-docs.deepseek.com/updates/' },
      { nombre: 'DeepSeek: condiciones de uso', url: 'https://cdn.deepseek.com/policies/en-US/deepseek-terms-of-use.html' },
      { nombre: 'DeepSeek: política de privacidad', url: 'https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html' },
    ],
  },
  {
    id: 'mistral',
    nombre: 'Mistral Vibe',
    empresa: 'Mistral AI',
    web: 'https://mistral.ai/pricing/',
    resumen:
      'Antes se llamaba Le Chat (cambió de nombre el 12-08-2026). Mensajes y búsquedas limitados, modo de voz (también en español), imágenes básicas, más de 100 conectores, hasta 5 tareas programadas, 2 carpetas de proyecto y subida de documentos limitada.',
    limite: 'Mensajes y búsquedas «limitados», sin cifra (Pro da hasta 6 veces más mensajes). Para programar, 2 sesiones al día en la web.',
    cuenta: 'No consta si se puede usar sin cuenta. Desde 13 años (los menores, con permiso de sus padres donde haga falta), en sus condiciones de la UE y en las del resto del mundo.',
    entrenamiento:
      'Sí, viene activado. En la web: Admin panel > Manage > Vibe > Privacy; en el móvil: Settings > Account > Data & Account Controls.',
    pago: 'Pro: 18,14 € al mes con impuestos en España (14,99 $ sin impuestos en la vista en dólares). Más mensajes y búsquedas, respuestas más rápidas, hojas de cálculo y presentaciones.',
    funciones: { sinCuenta: 'no-consta', archivos: 'si', imagenes: 'si', voz: 'si', investigacion: 'no-consta', noEntrena: 'no' },
    paises: todos('no-consta'),
    notaPaises: 'Mistral no publica lista de países para Vibe: sus condiciones solo piden cumplir las leyes de sanciones.',
    fuentes: [
      { nombre: 'Mistral: precios', url: 'https://mistral.ai/pricing/' },
      { nombre: 'Mistral: Le Chat ahora es Vibe', url: 'https://help.mistral.ai/en/articles/682992-le-chat-is-now-vibe' },
      { nombre: 'Mistral: modo de voz', url: 'https://docs.mistral.ai/vibe/work/web/voice-mode' },
      { nombre: 'Mistral: límites de Vibe para programar', url: 'https://docs.mistral.ai/vibe/code/web/limits-and-lifecycle' },
      { nombre: 'Mistral: si usan tus datos para entrenar', url: 'https://help.mistral.ai/en/articles/347617-do-you-use-my-user-data-to-train-your-artificial-intelligence-models' },
      { nombre: 'Mistral: cómo excluirte del entrenamiento', url: 'https://help.mistral.ai/en/articles/455207-can-i-opt-out-of-my-input-or-output-data-being-used-for-training' },
      { nombre: 'Mistral: condiciones para particulares (UE)', url: 'https://legal.mistral.ai/terms/eu-consumers-terms-of-service' },
      { nombre: 'Mistral: condiciones para particulares (resto del mundo)', url: 'https://legal.mistral.ai/terms/row-consumer-terms/' },
    ],
  },
];

/** Todas las fuentes, sin repetir. */
export const fuentes = planes
  .flatMap((p) => p.fuentes)
  .filter((f, i, todas) => todas.findIndex((g) => g.url === f.url) === i);

export const faq: { q: string; a: string }[] = [
  {
    q: '¿Qué IA gratis no usa mis chats para entrenar?',
    a: 'De las seis, solo Microsoft dice que la app nueva de Copilot no usa tus mensajes ni tus archivos para entrenar sus modelos base. ChatGPT, Claude, Gemini, DeepSeek y Mistral Vibe sí los usan en el plan gratis salvo que lo apagues; en las tarjetas está dónde, cuando la empresa lo publica (DeepSeek solo da el nombre del ajuste). En ChatGPT, el modo de voz tiene un ajuste aparte. Los chats temporales de ChatGPT y los de incógnito de Claude no se usan.',
  },
  {
    q: '¿Funcionan en Venezuela o Cuba?',
    a: 'En Cuba, ninguna de las tres que publican lista de países (ChatGPT, Claude y Gemini) está disponible. En Venezuela, solo Gemini aparece en su lista. Copilot, DeepSeek y Mistral no publican lista: sus condiciones excluyen los países con sanciones o embargo, sin nombrarlos.',
  },
  {
    q: '¿Qué pasa cuando llego al límite del plan gratis?',
    a: 'Depende de cada una. Claude y Gemini dicen que su límite se renueva cada 5 horas y que además hay otro semanal. ChatGPT te dice cuándo puedes volver a intentarlo, y los archivos tienen un tope de 3 al día. Copilot dice que puedes pasar a un plan de pago o volver más tarde. DeepSeek y Mistral no publican cómo funciona.',
  },
  {
    q: '¿Cuál es la más barata si quiero pagar?',
    a: 'En España, con los precios oficiales de hoy, el primer plan de pago más barato es Google AI Plus (4,99 € al mes). ChatGPT Go cuesta 8 US$ al mes y OpenAI no publica su precio en euros. En otros países los precios pueden ser otros, y un plan puede no existir: mira el precio en la web oficial desde tu país antes de pagar.',
  },
  {
    q: '¿Por qué no están Qwen ni HuggingChat?',
    a: 'Porque no encontramos en sus webs oficiales lo necesario para compararlos: en la de Qwen no encontramos qué da su plan gratis ni sus precios, y la política de privacidad de HuggingChat no se puede leer sin iniciar sesión. Si lo publican, se añaden.',
  },
];
