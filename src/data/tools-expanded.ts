import type { Tool, ToolFaq, ToolSource } from './tools';

type ExpandedSpec = {
  slug: string;
  name: string;
  useCase: string;
  summary: string;
  bestFor: string;
  avoidIf: string;
  tags: string[];
  officialUrl: string;
  price?: string;
  privacy?: string;
  difficulty?: string;
  platforms?: string[];
  idealFor: string[];
  notFor: string[];
  workflow: string[];
  alternatives: string[];
  sources: ToolSource[];
  seoTitle?: string;
  metaDescription?: string;
  language?: string;
  priceNotes?: string[];
  privacyNotes?: string[];
  faq?: ToolFaq[];
  status?: Tool['status'];
};

const specs: ExpandedSpec[] = [
  {
    slug: 'gemini', name: 'Gemini', useCase: 'Asistente general',
    summary: 'Asistente de Google para texto, imágenes, archivos y tareas conectadas con su ecosistema.',
    bestFor: 'Cuando trabajas en Google y necesitas combinar búsqueda, archivos y contenido multimodal.',
    avoidIf: 'Necesitas aislar por completo los datos de una cuenta o validar una respuesta sin abrir sus fuentes.',
    tags: ['google', 'multimodal', 'workspace', 'investigación'], officialUrl: 'https://gemini.google.com/',
    idealFor: ['Resumir y transformar archivos compatibles.', 'Preparar borradores dentro del ecosistema Google.', 'Comparar una respuesta multimodal con otro asistente.'],
    notFor: ['Aceptar información reciente sin comprobar fuentes.', 'Subir material sensible sin revisar la cuenta y el plan.', 'Automatizar decisiones importantes sin revisión.'],
    workflow: ['Define la tarea y el resultado.', 'Adjunta solo el contexto necesario.', 'Pide fuentes o supuestos.', 'Contrasta y corrige antes de reutilizar.'],
    alternatives: ['ChatGPT', 'Claude', 'Microsoft Copilot'],
    sources: [{ label: 'Gemini oficial', href: 'https://gemini.google.com/' }, { label: 'Planes Google AI', href: 'https://one.google.com/about/google-ai-plans/' }],
    priceNotes: [
      'Plan gratis con cuenta de Google: chat, imágenes, Deep Research, Gemini Live y Canvas, con límites de uso (consultado el 25-12-2026).',
      'De pago, precios de España: Google AI Plus, 4,99 € al mes (el doble de uso que gratis), y Google AI Pro, 21,99 € al mes (cuatro veces más). Por encima está Google AI Ultra.',
    ],
    privacyNotes: [
      'Hay revisores humanos que leen parte de las conversaciones, y se usan para mejorar la IA de Google. Se controla en el historial de Gemini; lo ya revisado se conserva hasta tres años aunque borres el historial.',
      'No escribas nada confidencial: lo pide la propia ayuda de Google.',
    ],
  },
  {
    slug: 'microsoft-copilot', name: 'Microsoft Copilot', useCase: 'Productividad de oficina',
    summary: 'Asistente de Microsoft para buscar, redactar y trabajar dentro del ecosistema Microsoft 365.',
    bestFor: 'Cuando Outlook, Word, Excel, PowerPoint y Teams ya forman parte de tu trabajo diario.',
    avoidIf: 'Solo buscas un chat general o no tienes claro qué permisos y datos puede consultar la cuenta.',
    tags: ['microsoft', 'office', 'excel', 'productividad'], officialUrl: 'https://www.microsoft.com/es-es/copilot',
    idealFor: ['Borradores apoyados en documentos de Microsoft 365.', 'Resumen de reuniones y comunicaciones.', 'Ayuda contextual en hojas y presentaciones.'],
    notFor: ['Equipos sin gobierno de permisos.', 'Tareas fuera del ecosistema Microsoft.', 'Resultados financieros sin verificación manual.'],
    workflow: ['Revisa permisos del espacio.', 'Empieza con un documento no sensible.', 'Pide una salida verificable.', 'Contrasta con el archivo original.'],
    alternatives: ['Gemini Workspace', 'ChatGPT', 'Claude'],
    sources: [{ label: 'Microsoft Copilot', href: 'https://www.microsoft.com/es-es/copilot' }, { label: 'Copilot para particulares: planes y precios', href: 'https://www.microsoft.com/es-es/copilot/solutions/individuals' }, { label: 'Privacidad en Microsoft Copilot (preguntas frecuentes)', href: 'https://support.microsoft.com/es-es/microsoft-copilot/privacy-faq-for-microsoft-copilot' }],
    priceNotes: [
      'Copilot se puede usar gratis, con menos uso que en los planes de pago (consultado el 25-12-2026).',
      'Para particulares viene dentro de Microsoft 365. Precios de España al mes: Personal, 10 €; Familia, 13 €; Premium, 22 €. Hay un mes de prueba.',
    ],
    privacyNotes: [
      'En la versión personal, Microsoft puede usar tus conversaciones para entrenar su IA; se puede desactivar. Las guarda 18 meses por defecto y puedes borrarlas.',
      'Las conversaciones de Microsoft 365 Copilot, el de empresa, no se usan para entrenar los modelos.',
    ],
  },
  {
    slug: 'mistral-le-chat', name: 'Mistral Vibe (antes Le Chat)', useCase: 'Asistente general',
    summary: 'Asistente de Mistral AI para chatear, buscar en la web, trabajar con documentos y programar. Le Chat se llama ahora Vibe: se entra por la misma dirección (chat.mistral.ai) y se conservan la cuenta, el plan y las conversaciones. Tiene plan gratis y, por defecto, aloja tus datos en la Unión Europea.',
    seoTitle: 'Mistral Vibe (antes Le Chat): qué es, si es gratis y precio',
    metaDescription: 'Le Chat de Mistral ahora se llama Vibe. Qué da gratis, cuánto cuesta Pro, dónde guarda tus datos (en la UE) y cómo evitar que entrene con tus chats.',
    language: 'La ficha de la app en Google Play está en español; Mistral no publica una lista de idiomas del chat',
    platforms: ['Web', 'iPhone', 'Android', 'Terminal y editor de código (Vibe Code)'],
    bestFor: 'Cuando quieres un asistente con plan gratis que aloja tus datos en la Unión Europea por defecto, o comparar sus respuestas con ChatGPT, Claude o Gemini.',
    avoidIf: 'Necesitas una integración concreta que no aparece en la documentación o vas a asumir cumplimiento por ubicación.',
    tags: ['europa', 'modelos', 'documentos', 'comparación'], officialUrl: 'https://mistral.ai/products/vibe/',
    idealFor: ['Probar redacción y resumen con tus propios textos.', 'Comparar respuestas de varios proveedores.', 'Usar un asistente gratis con los datos alojados en la Unión Europea.'],
    notFor: ['Inferir privacidad sin revisar el plan.', 'Aceptar citas o datos sin abrir fuentes.', 'Sustituir controles corporativos.'],
    workflow: ['Elige una tarea pequeña.', 'Usa el mismo input que en otro asistente.', 'Compara precisión y edición.', 'Conserva solo el flujo reproducible.'],
    alternatives: ['ChatGPT', 'Claude', 'Gemini', 'DeepSeek'],
    sources: [
      { label: 'Mistral Vibe (antes Le Chat), página oficial', href: 'https://mistral.ai/products/vibe/' },
      { label: 'Precios de Mistral', href: 'https://mistral.ai/pricing/' },
      { label: 'Le Chat is now Vibe (centro de ayuda)', href: 'https://help.mistral.ai/en/articles/682992-le-chat-is-now-vibe' },
      { label: '¿Usan mis datos para entrenar? (centro de ayuda)', href: 'https://help.mistral.ai/en/articles/347617-do-you-use-my-user-data-to-train-your-artificial-intelligence-models' },
      { label: 'Cómo desactivar el entrenamiento (centro de ayuda)', href: 'https://help.mistral.ai/en/articles/455207-can-i-opt-out-of-my-input-or-output-data-being-used-for-training' },
      { label: '¿Dónde se guardan mis datos? (centro de ayuda)', href: 'https://help.mistral.ai/en/articles/347629-where-do-you-store-my-data-or-my-organization-s-data' },
      { label: 'Vibe by Mistral en Google Play', href: 'https://play.google.com/store/apps/details?id=ai.mistral.chat' },
      { label: 'DeepSeek: app de chat gratis (página de descargas)', href: 'https://www.deepseek.com/en/download/' },
      { label: 'Política de privacidad de DeepSeek (datos en China)', href: 'https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html' },
    ],
    priceNotes: [
      'Plan Free (consultado el 25-12-2026): chat, mensajes y búsquedas web limitados, sesiones de código limitadas, generación y edición básica de imágenes y más de 100 conectores. Mistral no publica cuántos mensajes da exactamente.',
      'Pro: 14,99 $ al mes sin impuestos, sujeto a un límite de uso razonable (la página de precios muestra el precio en euros solo para los países de la Unión Europea y el Reino Unido; desde Latinoamérica, toma la cifra en dólares y súmale los impuestos de tu país). Hasta 6 veces más mensajes y 5 veces más búsquedas web que Free, hasta 40 veces más imágenes, código «todo el día» y creación de hojas de cálculo y presentaciones.',
      'Max: 74,99 $ al mes sin impuestos, con cinco veces más uso que Pro.',
      'Team: 24,99 $ por usuario al mes, con límites más altos y hasta 30 GB de almacenamiento por usuario.',
    ],
    privacyNotes: [
      'Por defecto, tus datos se alojan en la Unión Europea. Según la función que uses, pueden salir temporalmente de la UE hacia los proveedores que Mistral lista en su Trust Center.',
      'En Vibe (Free, Pro y también Team), Mistral usa tus conversaciones y los documentos que subes para entrenar sus modelos salvo que lo desactives; en Team, el administrador puede desactivarlo para toda la organización, y en Enterprise viene desactivado. En la web: panel de administración → Vibe → Privacy → desactiva «Allow your interactions to be used to train our models». En la app del móvil: Settings → Data & Account Controls → desmarca «Enable data sharing».',
      'Si valoras una respuesta con el pulgar arriba o abajo y añades un comentario, Mistral puede usar esa conversación para mejorar sus modelos aunque hayas desactivado el entrenamiento.',
    ],
    faq: [
      {
        q: '¿Qué pasó con Le Chat de Mistral?',
        a: 'Le Chat se llama ahora Mistral Vibe (lo explica su centro de ayuda desde agosto de 2026). La cuenta, el plan y las conversaciones se conservan, y se entra por la misma dirección: chat.mistral.ai. Vibe tiene tres modos: Vibe Chat (la conversación de siempre), Vibe Work (tareas de varios pasos con tus aplicaciones) y Vibe Code (para programar, en la terminal, en VS Code o en la web).',
      },
      {
        q: '¿Mistral Vibe es gratis?',
        a: 'Sí, tiene plan Free: chat, búsqueda web, imágenes básicas y sesiones de código, con límites que Mistral no detalla en cifras. Pro cuesta 14,99 $ al mes sin impuestos y da hasta 6 veces más mensajes. Precios de su web, consultados el 25-12-2026.',
      },
      {
        q: '¿Mistral Vibe funciona en español?',
        a: 'La app tiene su ficha de Google Play en español («Vibe by Mistral (ex-Le Chat)»), pero Mistral no publica una lista de idiomas del chat ni de la interfaz, así que no lo podemos confirmar con una fuente oficial. Pruébalo con una tarea tuya, escribiendo la instrucción en español, y revisa el resultado.',
      },
      {
        q: '¿Hay app de Mistral Vibe para el móvil?',
        a: 'Sí, para iPhone y Android: en Google Play aparece como «Vibe by Mistral (ex-Le Chat)», de Mistral AI. También se usa en el navegador y, para programar, en la terminal y como complemento de VS Code y JetBrains.',
      },
      {
        q: '¿Mistral usa mis conversaciones para entrenar su IA?',
        a: 'Sí, por defecto, salvo en Enterprise (allí viene desactivado). Se puede desactivar: en la web, en el panel de administración → Vibe → Privacy; en el móvil, en Settings → Data & Account Controls, desmarcando «Enable data sharing». En Team lo puede desactivar el administrador para todos. Aunque lo desactives, si valoras una respuesta con el pulgar y un comentario, pueden usar esa conversación.',
      },
      {
        q: '¿Mistral Vibe o DeepSeek?',
        a: 'Los dos tienen plan gratis. La diferencia que más pesa es dónde van tus datos: Mistral los aloja por defecto en la Unión Europea y DeepSeek, según su política de privacidad, en China. Lo contamos en <a href="/blog/deepseek-app-oficial-espanol/">DeepSeek en español: cómo usarlo gratis</a>, y tienes lo que da gratis cada asistente, con sus datos oficiales, en <a href="/herramientas/planes-gratis-ia/">Planes gratis de IA</a>.',
      },
    ],
  },
  {
    slug: 'huggingchat', name: 'HuggingChat', useCase: 'Modelos abiertos',
    summary: 'Chat de Hugging Face para usar modelos abiertos (por defecto, «Omni» elige uno solo). Funciona con créditos de Inference Providers: las cuentas gratis tienen que comprarlos; Hugging Face PRO (9 $ al mes) incluye créditos cada mes.',
    bestFor: 'Cuando quieres probar modelos abiertos sin instalar primero una infraestructura local.',
    avoidIf: 'Necesitas estabilidad contractual, soporte empresarial o una respuesta crítica y reproducible.',
    tags: ['open-source', 'modelos', 'experimentación', 'hugging-face'], officialUrl: 'https://huggingface.co/chat/',
    price: 'De pago', privacy: 'Media',
    idealFor: ['Descubrir modelos abiertos.', 'Comparar estilos de respuesta.', 'Probar prompts antes de una instalación local.'],
    notFor: ['Datos confidenciales.', 'Automatización de producción.', 'Asumir que todos los modelos se comportan igual.'],
    workflow: ['Selecciona un modelo.', 'Usa una tarea verificable.', 'Registra modelo y fecha.', 'Compara antes de decidir.'],
    alternatives: ['Ollama local', 'Mistral Vibe', 'DeepSeek'],
    sources: [{ label: 'HuggingChat', href: 'https://huggingface.co/chat/' }, { label: 'Créditos de Inference Providers (gratis y PRO)', href: 'https://huggingface.co/docs/inference-providers/pricing' }, { label: 'Planes de Hugging Face', href: 'https://huggingface.co/pricing' }],
    priceNotes: [
      'Las cuentas gratis no traen créditos: hay que comprarlos. Hugging Face PRO cuesta 9 $ al mes e incluye 2 $ de créditos cada mes (consultado el 25-12-2026).',
    ],
    privacyNotes: [
      'Hugging Face dice que no guarda lo que preguntas ni la respuesta al pasarlo al proveedor del modelo, ni lo usa para entrenar. Conserva registros técnicos hasta 30 días.',
      'La respuesta la da un proveedor externo, con sus propias condiciones: no metas datos confidenciales.',
    ],
  },
  {
    slug: 'cursor', name: 'Cursor (ahora Grok Build)', status: 'changed', useCase: 'Código',
    summary: 'Editor de código con IA para comprender repositorios, proponer cambios y trabajar con agentes supervisados. Desde el 30 de noviembre de 2026 se llama Grok Build: SpaceX compró Cursor en agosto y lo ha unido a su marca Grok.',
    platforms: ['macOS', 'Windows', 'Linux', 'Terminal (CLI)', 'Web'],
    bestFor: 'Cuando quieres IA dentro del editor y puedes revisar diffs, ejecutar tests y controlar permisos.',
    avoidIf: 'No utilizas control de versiones o vas a aceptar cambios amplios sin revisión.',
    tags: ['código', 'editor', 'agentes', 'repositorios'], officialUrl: 'https://grok.com/product/build', difficulty: 'Media',
    idealFor: ['Cambios multarchivo revisables.', 'Preguntas sobre un repositorio.', 'Refactors acompañados de tests.'],
    notFor: ['Producción sin rama.', 'Secretos dentro del prompt.', 'Cambios automáticos sin diff.'],
    workflow: ['Crea una rama.', 'Limita archivos y objetivo.', 'Revisa el plan y el diff.', 'Ejecuta tests antes de aceptar.'],
    alternatives: ['GitHub Copilot', 'Qwen Code', 'Claude Code'],
    sources: [{ label: 'Grok Build oficial (antes Cursor)', href: 'https://grok.com/product/build' }, { label: 'Cursor pasa a llamarse Grok Build (30-11-2026)', href: 'https://grok.com/news/cursor-is-now-grok-build' }, { label: 'Precios', href: 'https://grok.com/pricing' }, { label: 'Qué modelos incluye cada plan', href: 'https://docs.grok.com/build/agents-window/models-and-pricing' }, { label: 'Seguridad y Privacy Mode', href: 'https://cursor.com/security' }, { label: 'Cursor pasa a ser parte de SpaceX (blog de Cursor)', href: 'https://cursor.com/blog/joining-spacex' }, { label: 'Descargar Cursor', href: 'https://cursor.com/download' }],
    priceNotes: [
      'Gratis con uso limitado. De pago, al mes y sin impuestos: Plus 8 $, Premium 30 $, Super 100 $ y Ultra 200 $; es la misma suscripción que Grok y X (consultado el 25-12-2026).',
      'Gratis y Plus solo dan los modelos propios. Los de otras marcas (Claude, GPT, Gemini) se pueden usar desde Premium y se pagan aparte.',
      'Los planes antiguos de Cursor (Pro, Pro+, Ultra) siguen funcionando para quien ya los tenía.',
    ],
    privacyNotes: [
      'Tiene un «Privacy Mode» en los ajustes: con él activado, dicen que no entrenan con tu código. Está también en el plan gratis.',
      'No pegues claves ni contraseñas en el chat y revisa qué carpetas puede leer.',
    ],
  },
  {
    slug: 'github-copilot', name: 'GitHub Copilot', useCase: 'Código',
    summary: 'Asistente de programación de GitHub integrado en editores, repositorios y flujos de desarrollo. Tiene plan gratis (2.000 sugerencias de código al mes).',
    platforms: ['GitHub', 'VS Code', 'Visual Studio', 'JetBrains', 'Xcode', 'Neovim'],
    bestFor: 'Cuando tu equipo ya trabaja con GitHub y necesita ayuda contextual sin abandonar su flujo.',
    avoidIf: 'No puedes revisar licencias, sugerencias, permisos y cambios antes de integrarlos.',
    tags: ['github', 'código', 'editor', 'agentes'], officialUrl: 'https://github.com/features/copilot', difficulty: 'Media',
    idealFor: ['Autocompletado contextual.', 'Explicar y revisar código.', 'Preparar cambios vinculados a un repositorio.'],
    notFor: ['Aceptar código sin tests.', 'Repositorios sensibles sin política.', 'Delegar decisiones de arquitectura.'],
    workflow: ['Define el issue.', 'Trabaja en una rama.', 'Revisa cada diff.', 'Pasa tests y seguridad.'],
    alternatives: ['Cursor', 'Qwen Code', 'ChatGPT'],
    sources: [{ label: 'GitHub Copilot', href: 'https://github.com/features/copilot' }, { label: 'Planes de Copilot', href: 'https://github.com/features/copilot/plans' }],
    priceNotes: [
      'Plan gratis con 2.000 sugerencias de código al mes. De pago: Pro 10 $, Pro+ 39 $ y Max 100 $ al mes (consultado el 25-12-2026).',
    ],
    privacyNotes: [
      'En los planes personales (Free, Pro, Pro+ y Max), GitHub puede usar lo que escribes y el código que te sugiere para entrenar su IA. Se desactiva en los ajustes de Copilot: «Allow GitHub to use my data for AI model training».',
      'Con Copilot Business y Enterprise no se entrena con los datos del cliente.',
    ],
  },
  {
    slug: 'emergent', name: 'Emergent', useCase: 'Creación de aplicaciones',
    summary: 'Plataforma para convertir una descripción en una aplicación y revisar el resultado desde el navegador.',
    bestFor: 'Cuando necesitas validar rápidamente una app pequeña y puedes comprobar cada flujo generado.',
    avoidIf: 'El proyecto exige arquitectura compleja, datos sensibles o despliegue sin revisión técnica.',
    tags: ['apps', 'no-code', 'prototipos', 'agentes'], officialUrl: 'https://emergent.sh/', difficulty: 'Media',
    idealFor: ['Prototipos funcionales.', 'Validar una idea con pocas pantallas.', 'Crear una primera versión revisable.'],
    notFor: ['Sistemas críticos.', 'Bases de datos reales sin controles.', 'Aceptar seguridad generada por defecto.'],
    workflow: ['Describe usuario y resultado.', 'Limita el primer alcance.', 'Prueba cada pantalla.', 'Revisa código, datos y despliegue.'],
    alternatives: ['Replit', 'Lovable', 'Cursor'],
    sources: [{ label: 'Emergent oficial', href: 'https://emergent.sh/' }, { label: 'Precios de Emergent', href: 'https://emergent.sh/pricing' }, { label: 'Privacidad de Emergent', href: 'https://app.emergent.sh/privacy-policy' }, { label: 'Emergent y el entrenamiento de IA', href: 'https://help.emergent.sh/ai-model-training' }],
    priceNotes: [
      'Plan gratis con 10 créditos. De pago: Standard, 20 $ al mes con 100 créditos, y Pro, 200 $ al mes con 750; con pago anual bajan a 17 y 167 $ al mes (consultado el 25-12-2026).',
    ],
    privacyNotes: [
      'Emergent dice que no usa lo que escribes, tu código ni lo que subes para entrenar modelos de IA generales sin tu permiso. Sí revisa una parte, a veces con personas, para mejorar la plataforma; para quedarte fuera hay que escribir a privacy@emergent.sh.',
      'Los datos sobre cómo se usa el servicio sí pueden servir para entrenar o ajustar los modelos que lo hacen funcionar, y eso no se puede desactivar.',
      'Guarda tus proyectos hasta que los borres o cierres la cuenta. Al cerrarla, dice que borra o anonimiza tus datos en 45 días y las copias de seguridad en otros 90, salvo lo que deba conservar por ley, fraude o reclamaciones.',
    ],
  },
  {
    slug: 'manus', name: 'Manus', useCase: 'Agentes',
    summary: 'Agente general para investigar, organizar información y ejecutar tareas conectadas en varias etapas.',
    bestFor: 'Cuando una tarea necesita varios pasos y puedes revisar el plan, las fuentes y la salida.',
    avoidIf: 'Vas a conceder acceso amplio sin revisar permisos o esperas autonomía infalible.',
    tags: ['agentes', 'investigación', 'automatización', 'conectores'], officialUrl: 'https://manus.im/', difficulty: 'Media', platforms: ['Web', 'macOS', 'Windows', 'iPhone y iPad', 'Android'],
    idealFor: ['Investigaciones con entregable.', 'Tareas de varias etapas.', 'Prototipos de automatización supervisada.'],
    notFor: ['Credenciales innecesarias.', 'Acciones irreversibles.', 'Decisiones sin trazabilidad.'],
    workflow: ['Define entregable y límites.', 'Revisa el plan.', 'Concede el mínimo acceso.', 'Verifica fuentes y acciones.'],
    alternatives: ['ChatGPT Apps', 'Claude con MCP', 'Gemini Workspace'],
    sources: [{ label: 'Manus oficial', href: 'https://manus.im/' }, { label: 'Planes de Manus', href: 'https://manus.im/pricing' }, { label: 'Créditos de Manus', href: 'https://help.manus.im/en/articles/11711097-what-are-the-rules-for-credits-consumption-and-how-can-i-obtain-them' }],
    priceNotes: [
      'Plan gratis con 300 créditos al día (1.500 al mes como máximo) y el modelo Manus 2.0 Lite. Pro cuesta desde 20 $ al mes, con 4.000 créditos, y Max desde 200 $, con 40.000; con pago anual bajan a 17 y 167 $ al mes (consultado el 25-12-2026).',
      'Pro y Max tienen niveles más caros con más créditos: mira cuál tienes elegido antes de pagar.',
    ],
  },
  {
    slug: 'kimi', name: 'Kimi', useCase: 'Asistente general',
    summary: 'Asistente de Moonshot AI (fuera de China lo da su empresa de Singapur, en kimi.ai) orientado a contexto largo, búsqueda, documentos y tareas multimodales. Puede crear presentaciones, documentos y hojas de cálculo editables, y su interfaz se puede poner en español.',
    seoTitle: 'Kimi IA en español: qué es, precios y cómo usarla',
    metaDescription: 'Kimi, la IA de Moonshot AI: cómo ponerla en español, qué hace (presentaciones, documentos, investigación), cuánto cuestan sus planes y qué pasa con tus datos.',
    language: 'Interfaz en español: Ajustes → General → Idioma',
    bestFor: 'Cuando quieres comparar un asistente chino con modelos generalistas occidentales.',
    avoidIf: 'Vas a introducir datos sensibles sin revisar proveedor, región, cuenta y política aplicable.',
    tags: ['china', 'contexto-largo', 'documentos', 'modelos'], officialUrl: 'https://www.kimi.ai/',
    idealFor: ['Documentos extensos.', 'Comparación de modelos.', 'Investigación inicial con material público.'],
    notFor: ['Datos regulados.', 'Uso corporativo sin revisión.', 'Claims sin fuente.'],
    workflow: ['Usa material público.', 'Registra modelo y fecha.', 'Pide estructura y citas.', 'Contrasta con otra herramienta.'],
    alternatives: ['GLM', 'DeepSeek', 'Gemini'],
    sources: [
      { label: 'Kimi oficial (fuera de China)', href: 'https://www.kimi.ai/' },
      { label: 'Planes de Kimi', href: 'https://www.kimi.ai/membership/pricing' },
      { label: 'Kimi: qué puede hacer (centro de ayuda)', href: 'https://www.kimi.ai/help/others/capability' },
      { label: 'Kimi: qué modelo elegir (centro de ayuda)', href: 'https://www.kimi.ai/help/others/model-mode-selection' },
      { label: 'Kimi para China: uso de los datos (centro de ayuda, kimi.com)', href: 'https://www.kimi.com/help/others/data-usage' },
      { label: 'Kimi fuera de China: política de privacidad (kimi.ai)', href: 'https://www.kimi.ai/user/agreement/userPrivacy?version=v2' },
      { label: 'Kimi fuera de China: condiciones de uso (kimi.ai)', href: 'https://www.kimi.ai/user/agreement/modeluse?version=v2' },
      { label: 'Moonshot AI', href: 'https://www.moonshot.ai/' },
    ],
    priceNotes: [
      'Planes individuales en dólares (consultado el 24-12-2026): Plus 19 $/mes, Pro 39 $/mes, Max 99 $/mes y Ultra 199 $/mes; con pago anual salen a 15, 31, 79 y 159 $ al mes.',
      'Según su centro de ayuda, las funciones de pago comparten un mismo saldo mensual: si lo gastas en una (por ejemplo, agentes), te queda menos para las demás.',
      'Sin pagar: 1 tarea de agente a la vez, 2 tareas programadas y 2 proyectos (500 MB), según su página de planes.',
      'Desde el plan Pro se puede activar el modo rápido («High-Speed», que gasta más saldo) y el contexto de hasta 1 millón de tokens, según su centro de ayuda (24-12-2026).',
    ],
    privacyNotes: [
      'Depende de dónde vivas: kimi.com es el servicio para China continental y guarda los datos en China; fuera de China el servicio es kimi.ai, y su política dice que tus datos pueden guardarse fuera de tu país, sin decir dónde.',
      'Kimi puede usar tus conversaciones para entrenar sus modelos. Fuera de China, para salirte hay que escribir a membership@moonshot.ai, y solo vale de ahí en adelante.',
      'No subas documentos de clientes, datos de salud ni nada que no publicarías.',
    ],
    faq: [
      {
        q: '¿Kimi está en español?',
        a: 'Sí. La interfaz se cambia en Ajustes → General → Idioma, y el español está entre los idiomas disponibles. Consultado el 24-12-2026 en su centro de ayuda.',
      },
      {
        q: '¿Cuánto cuesta Kimi?',
        a: 'Los planes individuales cuestan 19 $ al mes (Plus), 39 $ (Pro), 99 $ (Max) y 199 $ (Ultra); pagando el año entero salen a 15, 31, 79 y 159 $ al mes. Todos incluyen agentes, Deep Research, publicar webs y Kimi Code; desde Pro se puede activar el modo rápido y el contexto de hasta 1 millón de tokens. Sin pagar puedes usarla con límites (1 tarea de agente a la vez). Consultado el 24-12-2026 en su página de planes y su centro de ayuda.',
      },
      {
        q: '¿Kimi puede hacer presentaciones?',
        a: 'Sí. En modo Agente, los modelos K3.1 Pro, K3.2 Flash y K3 crean de principio a fin archivos editables: presentaciones (.pptx), documentos (.docx), hojas de cálculo (.xlsx) y PDF. El modo «Instant», el rápido, es para preguntas cortas y contesta con texto (centro de ayuda, 24-12-2026). Si buscas otras opciones, mira la <a href="/blog/ia-crea-presentaciones-completas/">comparativa de IA para hacer presentaciones</a>.',
      },
      {
        q: '¿Kimi usa mis conversaciones para entrenar su IA?',
        a: 'Puede hacerlo. Fuera de China, sus condiciones (kimi.ai) dicen que puedes pedir que no se usen escribiendo a membership@moonshot.ai, y que solo vale para lo que hagas desde entonces. Su política de privacidad dice que tus datos pueden guardarse en servidores fuera de tu país, sin decir dónde; el servicio para China (kimi.com) los guarda en China.',
      },
    ],
  },
  {
    slug: 'glm', name: 'GLM', useCase: 'Asistente general',
    summary: 'Familia de modelos y asistente de Z.ai para razonamiento, código, documentos y agentes. El más nuevo es GLM-5.4; el chat usa GLM-5.3-Flash.',
    bestFor: 'Cuando quieres una segunda opinión de modelos chinos y una tarea fácil de verificar.',
    avoidIf: 'Necesitas garantías empresariales que no hayas confirmado en la documentación vigente.',
    tags: ['china', 'modelos', 'código', 'agentes'], officialUrl: 'https://chat.z.ai/',
    idealFor: ['Comparar razonamiento.', 'Probar tareas de código.', 'Explorar agentes con supervisión.'],
    notFor: ['Datos sensibles.', 'Producción sin pruebas.', 'Comparaciones sin mismo input.'],
    workflow: ['Define un benchmark propio.', 'Usa el mismo input.', 'Mide errores y edición.', 'Documenta la versión.'],
    alternatives: ['Kimi', 'DeepSeek', 'Qwen'],
    sources: [{ label: 'Chat de Z.ai', href: 'https://chat.z.ai/' }, { label: 'GLM-5.4 (documentación de Z.ai)', href: 'https://docs.z.ai/guides/llm/glm-5.4' }, { label: 'Política de privacidad de Z.ai', href: 'https://docs.z.ai/legal-agreement/privacy-policy' }, { label: 'GLM-5.2 (licencia MIT)', href: 'https://z.ai/blog/glm-5.2' }],
    priceNotes: [
      'El chat se puede usar como invitado, sin cuenta ni pago. Para programar, el GLM Coding Plan empieza en 18 $ al mes (consultado el 25-12-2026).',
    ],
    privacyNotes: [
      'En el chat, Z.ai puede usar lo que escribes y los archivos que subes para entrenar sus modelos, después de quitar datos que te identifiquen. Se desactiva en los ajustes o escribiendo a user_feedback@z.ai.',
      'La empresa responsable está en Singapur. No subas datos de clientes ni de salud.',
    ],
  },
  {
    slug: 'hermes-agent', name: 'Hermes Agent', useCase: 'Agentes abiertos',
    summary: 'Agente abierto (licencia MIT) de Nous Research para ejecutar tareas con herramientas. El programa es gratis, pero usa el modelo que tú elijas (Nous Portal, OpenRouter, OpenAI o uno propio): la privacidad y el coste dependen de ese modelo.',
    bestFor: 'Cuando quieres inspeccionar el código y probar un agente abierto en un entorno aislado.',
    avoidIf: 'No puedes limitar permisos, revisar comandos o recuperar el entorno tras un error.',
    tags: ['open-source', 'agentes', 'local', 'herramientas'], officialUrl: 'https://github.com/NousResearch/hermes-agent', price: 'Gratis', privacy: 'Media', difficulty: 'Alta', platforms: ['Windows', 'macOS', 'Linux'],
    idealFor: ['Experimentación local.', 'Inspeccionar un agente.', 'Pruebas con permisos limitados.'],
    notFor: ['Usuarios sin experiencia técnica.', 'Máquina principal sin aislamiento.', 'Acceso amplio a secretos.'],
    workflow: ['Lee instalación y licencia.', 'Usa un entorno aislado.', 'Limita herramientas.', 'Revisa logs y resultados.'],
    alternatives: ['Qwen Code', 'Manus', 'Claude con MCP'],
    sources: [{ label: 'Repositorio Hermes Agent', href: 'https://github.com/NousResearch/hermes-agent' }, { label: 'Licencia', href: 'https://github.com/NousResearch/hermes-agent/blob/main/LICENSE' }],
  },
  {
    slug: 'quadratic', name: 'Quadratic', useCase: 'Hojas de cálculo',
    summary: 'Hoja de cálculo que combina cuadrícula, fórmulas, Python, SQL y asistencia de IA; ahora también tiene editores de documentos y presentaciones.',
    bestFor: 'Cuando Excel se queda corto y quieres cruzar análisis, Python o SQL en una misma hoja.',
    avoidIf: 'Solo necesitas fórmulas básicas o no puedes validar cada transformación de datos.',
    tags: ['excel', 'datos', 'python', 'sql'], officialUrl: 'https://www.quadratichq.com/', difficulty: 'Media',
    idealFor: ['Análisis exploratorio.', 'Datos con código y cuadrícula.', 'Prototipos de reporting.'],
    notFor: ['Datos sensibles sin revisión.', 'Modelos financieros sin controles.', 'Usuarios que no revisan resultados.'],
    workflow: ['Trabaja con una copia.', 'Importa un conjunto pequeño.', 'Contrasta resultados conocidos.', 'Documenta fórmulas y código.'],
    alternatives: ['Excel Copilot', 'Gemini Sheets', 'Equals'],
    sources: [{ label: 'Quadratic oficial', href: 'https://www.quadratichq.com/' }, { label: 'Precios de Quadratic', href: 'https://www.quadratichq.com/pricing' }],
    priceNotes: [
      'Plan gratis con uso limitado de la IA. Con pago anual: Pro 18 $ y Business 36 $ por usuario al mes (consultado el 25-12-2026).',
    ],
    privacyNotes: [
      'Su web dice que los modelos de IA no guardan tus datos ni entrenan con ellos.',
      'Aun así, no subas datos personales o de clientes sin permiso de tu organización.',
    ],
  },
  {
    slug: 'beautiful-ai', name: 'Beautiful.ai', useCase: 'Presentaciones',
    summary: 'Editor de presentaciones con diseño automático basado en reglas y plantillas.',
    bestFor: 'Cuando ya tienes el contenido y quieres mantener alineación y jerarquía visual.',
    avoidIf: 'Necesitas control de diseño muy fino o generar toda la narrativa desde cero.',
    tags: ['presentaciones', 'diseño', 'plantillas', 'equipos'], officialUrl: 'https://www.beautiful.ai/', price: 'De pago',
    idealFor: ['Ordenar slides existentes.', 'Mantener consistencia visual.', 'Presentaciones de equipo.'],
    notFor: ['Diseño totalmente libre.', 'Datos sin verificar.', 'Contenido confidencial sin revisión.'],
    workflow: ['Cierra el guion.', 'Elige una plantilla.', 'Ajusta cada slide.', 'Revisa datos y exportación.'],
    alternatives: ['Gamma', 'Canva AI', 'PowerPoint'],
    sources: [{ label: 'Beautiful.ai', href: 'https://www.beautiful.ai/' }, { label: 'Precios de Beautiful.ai', href: 'https://www.beautiful.ai/pricing' }],
    priceNotes: [
      'Sin plan gratis: prueba de 14 días. También puedes probar 50 diapositivas gratis si lo usas desde ChatGPT o Claude (consultado el 25-12-2026).',
      'Pro, 14,50 $ al mes con pago anual. Team, 40 $ por usuario al mes con pago anual o 50 $ mes a mes.',
    ],
    privacyNotes: [
      'Su web dice que los proveedores de IA que usa tienen prohibido entrenar con los datos de los clientes.',
      'No subas material confidencial sin revisar antes su política de privacidad.',
    ],
  },
  {
    slug: 'slidesai', name: 'SlidesAI', useCase: 'Presentaciones',
    summary: 'Herramienta para convertir texto en diapositivas dentro de Google Slides o PowerPoint, desde ChatGPT o en su propia web.',
    bestFor: 'Cuando quieres seguir trabajando en Google Slides y acelerar el primer borrador.',
    avoidIf: 'Esperas una presentación final sin edición o necesitas una identidad visual compleja.',
    tags: ['presentaciones', 'google-slides', 'add-on', 'texto'], officialUrl: 'https://www.slidesai.io/', platforms: ['Web', 'Google Slides', 'PowerPoint', 'ChatGPT'],
    idealFor: ['Esquemas a diapositivas.', 'Equipos de Google Workspace.', 'Primer borrador rápido.'],
    notFor: ['Decks finales sin revisión.', 'Datos sensibles.', 'Narrativas sin estructura previa.'],
    workflow: ['Prepara un esquema.', 'Genera pocas diapositivas.', 'Edita títulos y datos.', 'Comprueba el resultado en Slides.'],
    alternatives: ['Plus AI', 'Gamma', 'Canva AI'],
    sources: [{ label: 'SlidesAI', href: 'https://www.slidesai.io/' }, { label: 'Precios de SlidesAI', href: 'https://www.slidesai.io/pricing' }],
    priceNotes: [
      'Plan gratis (Basic) con 200 créditos de IA al mes. Con pago anual: Pro 10 $ y Premium 20,83 $ por usuario al mes, sin impuestos (consultado el 25-12-2026).',
    ],
    privacyNotes: [
      'Su política dice que lo que recoge a través de su integración no se vende ni se usa para entrenar modelos de IA.',
      'No subas datos sensibles en el guion o los documentos.',
    ],
  },
  {
    slug: 'plus-ai', name: 'Plus AI', useCase: 'Presentaciones',
    summary: 'Complemento de IA para crear y editar presentaciones en Google Slides y PowerPoint.',
    bestFor: 'Cuando necesitas conservar el formato de oficina y editar el deck después de generarlo.',
    avoidIf: 'No trabajas en Slides o PowerPoint o solo buscas una pieza visual rápida para compartir.',
    tags: ['presentaciones', 'powerpoint', 'google-slides', 'add-on'], officialUrl: 'https://plusai.com/', price: 'De pago', platforms: ['Google Slides', 'PowerPoint'],
    idealFor: ['Presentaciones editables.', 'Reescritura de slides.', 'Flujos de empresa.'],
    notFor: ['Diseño libre.', 'Contenido sin revisar.', 'Información sensible sin política.'],
    workflow: ['Define audiencia y decisión.', 'Genera un esquema corto.', 'Edita dentro del deck.', 'Valida datos y exportación.'],
    alternatives: ['SlidesAI', 'Gamma', 'Beautiful.ai'],
    sources: [{ label: 'Plus AI', href: 'https://plusai.com/' }, { label: 'Precios de Plus AI', href: 'https://plusai.com/pricing' }],
    priceNotes: [
      'Sin plan gratis: prueba de 7 días. Con pago anual, por usuario y mes: Basic 10 $, Pro 20 $ y Team 30 $; mes a mes, 15, 25 y 40 $ (consultado el 25-12-2026).',
    ],
    privacyNotes: [
      'Dice que no usa los datos de Google Workspace para entrenar modelos de IA generales.',
      'No subas información sensible sin que tu organización lo permita.',
    ],
  },
  {
    slug: 'notion-ai', name: 'Notion AI', useCase: 'Organización',
    summary: 'Funciones de IA dentro de Notion para buscar, redactar, resumir y trabajar con espacios de conocimiento. En los planes Free y Plus solo hay una prueba; la IA completa empieza en Business.',
    bestFor: 'Cuando notas, proyectos y documentación ya viven dentro de Notion.',
    avoidIf: 'Tu información está en otros sistemas o no has revisado permisos del workspace.',
    tags: ['notion', 'documentos', 'proyectos', 'búsqueda'], officialUrl: 'https://www.notion.com/product/ai',
    idealFor: ['Buscar en un workspace.', 'Resumir documentación.', 'Preparar borradores desde notas.'],
    notFor: ['Workspaces desordenados.', 'Permisos amplios sin revisar.', 'Datos externos no conectados.'],
    workflow: ['Ordena el espacio.', 'Revisa permisos.', 'Pregunta por una fuente concreta.', 'Contrasta con las páginas originales.'],
    alternatives: ['ChatGPT', 'Microsoft Copilot', 'Gemini Workspace'],
    sources: [{ label: 'Notion AI', href: 'https://www.notion.com/product/ai' }, { label: 'Precios de Notion', href: 'https://www.notion.com/pricing' }],
    priceNotes: [
      'Notion tiene plan gratis, pero la IA solo viene a prueba en Free y Plus (9,50 € por persona al mes). Completa, desde Business: 19,50 € (precios que muestra su web en euros, consultados el 25-12-2026).',
    ],
    privacyNotes: [
      'Notion dice que ni ella ni sus proveedores de IA usan tus datos para entrenar modelos, por defecto.',
      'La IA lee lo que tu cuenta puede ver: revisa los permisos del espacio antes de activarla.',
    ],
  },
  {
    slug: 'reclaim', name: 'Reclaim', useCase: 'Planificación',
    summary: 'Planificador de calendario para organizar tareas, hábitos, reuniones y tiempo de concentración.',
    bestFor: 'Cuando necesitas proteger tiempo y recolocar tareas alrededor de un calendario cambiante.',
    avoidIf: 'No mantienes tareas y calendario actualizados o prefieres decidir manualmente cada bloque.',
    tags: ['calendario', 'tareas', 'hábitos', 'planificación'], officialUrl: 'https://reclaim.ai/',
    idealFor: ['Bloques de concentración.', 'Hábitos recurrentes.', 'Replanificación de tareas.'],
    notFor: ['Calendarios incompletos.', 'Compromisos sin prioridad clara.', 'Delegar decisiones personales importantes.'],
    workflow: ['Conecta un calendario de prueba.', 'Añade pocas prioridades.', 'Observa una semana.', 'Ajusta reglas antes de ampliar.'],
    alternatives: ['Motion', 'Google Calendar', 'Sunsama'],
    sources: [{ label: 'Reclaim', href: 'https://reclaim.ai/' }, { label: 'Precios de Reclaim', href: 'https://reclaim.ai/pricing' }],
    priceNotes: [
      'Plan gratis para siempre (Lite), para una persona y con una semana de planificación. De pago, desde 10 $ por persona al mes (Starter). Hay prueba de 14 días (consultado el 25-12-2026).',
    ],
    privacyNotes: [
      'Su política dice que no usa tu calendario ni tus datos para entrenar IA generativa sin tu permiso expreso.',
      'Le das acceso a tu calendario entero: revisa qué ve antes de conectar el del trabajo.',
    ],
  },
  {
    slug: 'motion', name: 'Motion', useCase: 'Planificación',
    summary: 'Gestor de tareas y calendario que reorganiza automáticamente el trabajo pendiente. Es de pago (desde 19 $ al mes con pago anual), con prueba gratis.',
    price: 'De pago', platforms: ['Web', 'Ordenador', 'iPhone', 'Android'],
    bestFor: 'Cuando tienes muchas tareas con fecha y quieres que el calendario proponga un orden.',
    avoidIf: 'Tu trabajo cambia de forma difícil de expresar o no quieres que una herramienta reprograme bloques.',
    tags: ['calendario', 'tareas', 'proyectos', 'planificación'], officialUrl: 'https://www.usemotion.com/',
    idealFor: ['Plan diario automático.', 'Tareas con plazos.', 'Coordinación de calendario y proyectos.'],
    notFor: ['Prioridades ambiguas.', 'Equipos sin disciplina de datos.', 'Aceptar el plan sin revisión.'],
    workflow: ['Importa un calendario.', 'Añade una semana de tareas.', 'Revisa conflictos.', 'Compara con tu planificación manual.'],
    alternatives: ['Reclaim', 'Sunsama', 'Notion'],
    sources: [{ label: 'Motion', href: 'https://www.usemotion.com/' }, { label: 'Precios de Motion', href: 'https://www.usemotion.com/pricing' }],
    priceNotes: [
      'Pro AI: 19 $ al mes por persona con pago anual o 29 $ mes a mes. Business AI: 29 $ y 49 $. Sin plan gratis: solo prueba (consultado el 25-12-2026).',
    ],
    privacyNotes: [
      'Motion dice que no entrena IA con tus datos y que sus proveedores tampoco.',
      'Le das acceso a tu calendario y tus tareas: revisa qué conectas.',
    ],
  },
  {
    slug: 'granola', name: 'Granola', useCase: 'Reuniones',
    summary: 'Bloc de notas con IA para reuniones: capta el audio del ordenador (sin meter un bot en la llamada), lo transcribe y completa tus apuntes con un resumen. Transcribe en español, aunque sus menús están en inglés.',
    seoTitle: 'Granola IA: qué es, si es gratis y si funciona en español',
    metaDescription: 'Granola toma notas de tus reuniones sin meter un bot en la llamada. Qué incluye el plan gratis, cuánto cuesta, si transcribe en español y en qué móviles funciona.',
    language: 'Transcribe y resume en español; la interfaz solo está en inglés',
    platforms: ['macOS', 'Windows', 'iPhone', 'Android'],
    bestFor: 'Cuando quieres tomar notas propias y completarlas después sin delegar la reunión entera.',
    avoidIf: 'No puedes grabar o procesar la conversación o necesitas una automatización empresarial completa.',
    tags: ['reuniones', 'notas', 'transcripción', 'resumen'], officialUrl: 'https://www.granola.ai/',
    idealFor: ['Entrevistas y reuniones.', 'Notas humanas enriquecidas.', 'Seguimiento de decisiones.'],
    notFor: ['Conversaciones sin consentimiento.', 'Información regulada.', 'Crear tareas sin confirmación.'],
    workflow: ['Confirma permisos.', 'Toma notas propias.', 'Genera el resumen.', 'Contrasta decisiones y responsables.'],
    alternatives: ['Fathom', 'Otter', 'NotebookLM'],
    sources: [
      { label: 'Granola', href: 'https://www.granola.ai/' },
      { label: 'Precios de Granola', href: 'https://www.granola.ai/pricing' },
      { label: 'Granola: idiomas admitidos (centro de ayuda)', href: 'https://docs.granola.ai/help-center/customising-granola/multi-language' },
      { label: 'Granola: cómo funciona la transcripción (centro de ayuda)', href: 'https://docs.granola.ai/help-center/taking-notes/transcription' },
      { label: 'Granola: modelos y entrenamiento (centro de ayuda)', href: 'https://docs.granola.ai/help-center/consent-security-privacy/model-training' },
    ],
    priceNotes: [
      'Planes en dólares, por persona y mes (consultado el 25-12-2026): Basic gratis, Business 14 $ y Enterprise 35 $.',
      'El plan gratis (Basic) incluye notas con IA, el chat sobre tus reuniones, plantillas y transcripción en varios idiomas, pero solo deja ver el historial de reuniones de los últimos 30 días.',
      'Business quita ese límite (historial ilimitado), deja elegir el modelo en el chat y añade integraciones con Notion, HubSpot o Zapier, resúmenes antes de la reunión y correos de seguimiento.',
    ],
    privacyNotes: [
      'No mete un bot en la videollamada: capta el audio de tu dispositivo, solo cuando abres la nota de la reunión, y según su web borra el audio después de transcribirlo. Aun así, avisa a los demás de que la usas.',
      'Por defecto puede usar datos anonimizados para mejorar sus modelos. Se desactiva en Settings → Preferences («Use my data to improve models for everyone»); en Android aún no está ese ajuste, pero lo que cambies en el ordenador o el iPhone vale para todo.',
      'No la uses en reuniones con datos de salud, de clientes o confidenciales sin permiso de tu organización.',
    ],
    faq: [
      {
        q: '¿Granola es gratis?',
        a: 'Tiene un plan gratis (Basic) con notas con IA, chat sobre tus reuniones y plantillas, pero solo deja ver el historial de los últimos 30 días. Para tener el historial completo hay que pasar a Business, que cuesta 14 $ por persona y mes. Precios de su web, consultados el 25-12-2026.',
      },
      {
        q: '¿Granola funciona en español?',
        a: 'Sí para transcribir y resumir: el español está entre los 31 idiomas del ordenador (Mac y Windows) y los 17 del móvil. En el ordenador, ve a Settings → Preferences → Language y pon en «Auto» el idioma de la transcripción y el del resumen para que las notas salgan en español. Los menús y botones de la aplicación, en cambio, solo están en inglés.',
      },
      {
        q: '¿Granola funciona en Windows y Android?',
        a: 'Sí. Tiene aplicación para Mac, Windows, iPhone y Android (y Apple Watch). Pero en el móvil no puede captar el audio de las aplicaciones de videollamada (Zoom, Meet, Teams): ahí sirve para reuniones en persona y llamadas. Para videollamadas, usa la aplicación de Mac o Windows. La web notes.granola.ai solo sirve para ver y editar notas.',
      },
      {
        q: '¿Granola mete un bot en la reunión?',
        a: 'No. En el ordenador capta el audio del propio equipo, así que nadie ve un participante extra en Zoom, Meet o Teams, y según su web no guarda el audio después de transcribirlo. Por eso mismo conviene decir a los demás que estás tomando notas con IA.',
      },
      {
        q: '¿Granola o Fathom?',
        a: 'Granola encaja si quieres escribir tus propias notas y que la IA las complete, sin bot en la llamada; su plan gratis deja ver 30 días de historial. <a href="/herramientas/fathom/">Fathom</a> graba la videollamada entera (con bot o, en Mac, sin él), y su plan gratis guarda grabaciones y transcripciones sin límite.',
      },
    ],
  },
  {
    slug: 'fathom', name: 'Fathom', useCase: 'Reuniones',
    summary: 'Asistente de reuniones para grabar, transcribir, resumir y compartir momentos o acciones de tus videollamadas en Zoom, Google Meet o Microsoft Teams. Transcribe en español y, en los planes de pago, da el resumen en español.',
    seoTitle: 'Fathom AI en español: qué es, si es gratis y precios',
    metaDescription: 'Fathom graba y resume tus reuniones de Zoom, Meet y Teams. Qué da gratis (grabaciones ilimitadas), cuánto cuesta, si funciona en español y qué hace con tus datos.',
    language: 'Transcribe en 38 idiomas, entre ellos el español; resúmenes en español en Premium y planes de equipo',
    platforms: ['Web (Zoom, Google Meet y Teams)', 'iPhone', 'Mac (grabar sin bot, en beta)'],
    bestFor: 'Cuando necesitas un registro revisable de videollamadas y seguimiento posterior.',
    avoidIf: 'No existe consentimiento o la política de la reunión impide grabación y procesamiento externo.',
    tags: ['reuniones', 'transcripción', 'acciones', 'videollamadas'], officialUrl: 'https://www.fathom.ai/',
    idealFor: ['Videollamadas recurrentes.', 'Resúmenes compartibles.', 'Revisión de acciones.'],
    notFor: ['Reuniones confidenciales.', 'Consentimiento ambiguo.', 'Enviar acciones sin validar.'],
    workflow: ['Confirma consentimiento.', 'Prueba una reunión no sensible.', 'Contrasta el resumen.', 'Corrige antes de compartir.'],
    alternatives: ['Granola', 'Otter', 'Fireflies'],
    sources: [
      { label: 'Fathom', href: 'https://www.fathom.ai/' },
      { label: 'Precios de Fathom', href: 'https://www.fathom.ai/pricing' },
      { label: 'Fathom: plan gratis frente a Premium (centro de ayuda)', href: 'https://help.fathom.video/en/articles/5290881' },
      { label: 'Fathom: idiomas admitidos (centro de ayuda)', href: 'https://help.fathom.video/en/articles/296192' },
      { label: 'Fathom: seguridad y uso de datos (centro de ayuda)', href: 'https://help.fathom.video/en/articles/296512' },
    ],
    priceNotes: [
      'Plan gratis para siempre: grabaciones, almacenamiento y transcripciones ilimitadas, con resúmenes avanzados y preguntas sobre la llamada («Ask Fathom») en las 5 primeras de cada mes (después, el resumen general).',
      'Premium (una persona): 20 $ al mes, o 16 $ al mes pagando el año. Añade resúmenes avanzados sin límite, tareas sacadas por la IA, correos de seguimiento y «Ask Fathom» sin límite.',
      'Para equipos (mínimo 2 personas), por persona y mes: Team 19 $ (15 $ con pago anual), Business 34 $ (25 $ con pago anual) y Enterprise 35 $ (solo anual). Precios en dólares consultados el 25-12-2026.',
    ],
    privacyNotes: [
      'Según su centro de ayuda, guarda los datos en Estados Unidos y cumple el RGPD; para la UE ofrece firmar un acuerdo de tratamiento de datos.',
      'Su web dice que Fathom «ahora es parte de Superhuman». Si te importa quién trata tus reuniones, revisa su política de privacidad antes de usarlo en el trabajo.',
      'Sus proveedores de IA (Anthropic, OpenAI y Google) no pueden entrenar con tus reuniones, pero Fathom sí usa datos anonimizados para mejorar sus propios modelos. Se desactiva en «My Settings».',
      'Pide permiso antes de grabar: el resto de participantes verá al grabador en la llamada, salvo con la grabación sin bot (en pruebas y solo en Mac).',
    ],
    faq: [
      {
        q: '¿Fathom es gratis?',
        a: 'Sí, tiene un plan gratis sin fecha de caducidad con grabaciones, almacenamiento y transcripciones ilimitadas. Lo que limita son los resúmenes avanzados: 5 llamadas al mes; después te da el resumen general. Preguntar a la IA por una llamada («Ask Fathom») también se limita a esas 5; buscar en todas tus llamadas no tiene límite. Las tareas sacadas por la IA y los correos de seguimiento son de Premium (20 $ al mes, o 16 $ al mes pagando el año). Precios consultados el 25-12-2026.',
      },
      {
        q: '¿Fathom funciona en español?',
        a: 'Sí. Transcribe en 38 idiomas, entre ellos el español, también en el plan gratis. Según su centro de ayuda, el resumen traducido es para Premium y los planes de equipo: si detecta que la reunión es en español, te da el resumen en español (también en el correo que envía al terminar), y desde cada llamada puedes cambiarlo entre español, inglés, portugués, alemán, francés, italiano y neerlandés.',
      },
      {
        q: '¿Con qué videollamadas funciona Fathom?',
        a: 'Con Zoom, Google Meet y Microsoft Teams. Normalmente entra un grabador en la llamada; en Mac hay también una grabación sin bot, todavía en pruebas. Se conecta además con Slack, HubSpot, Salesforce, Notion o Asana.',
      },
      {
        q: '¿Fathom usa mis reuniones para entrenar la IA?',
        a: 'Sus proveedores de IA (Anthropic, OpenAI y Google) no pueden hacerlo por contrato. Fathom sí usa datos anonimizados para mejorar sus propios modelos, y puedes desactivarlo cuando quieras en «My Settings». Los datos se guardan en Estados Unidos.',
      },
      {
        q: '¿Fathom o Granola?',
        a: 'Fathom graba la videollamada entera y su plan gratis no limita las grabaciones. <a href="/herramientas/granola/">Granola</a> no mete un bot en la llamada y está pensada para completar tus propias notas, pero su plan gratis solo deja ver 30 días de historial. Si quieres hacer tú el resumen con cualquier chat de IA, mira <a href="/blog/ia-resumir-reuniones-tareas-revisables/">cómo pasar una reunión a tareas revisables</a>.',
      },
    ],
  },
  {
    slug: 'zapier', name: 'Zapier', useCase: 'Automatización',
    summary: 'Plataforma para conectar aplicaciones y construir automatizaciones, flujos y agentes supervisados.',
    bestFor: 'Cuando una tarea mueve información entre aplicaciones y puede expresarse con reglas claras.',
    avoidIf: 'El flujo tiene acciones irreversibles, permisos amplios o excepciones que nadie revisará.',
    tags: ['automatización', 'integraciones', 'agentes', 'no-code'], officialUrl: 'https://zapier.com/ai', difficulty: 'Media',
    idealFor: ['Copiar datos entre apps.', 'Avisos y tareas recurrentes.', 'Prototipos de agentes con límites.'],
    notFor: ['Procesos críticos sin alertas.', 'Secretos innecesarios.', 'Flujos sin manejo de errores.'],
    workflow: ['Dibuja el proceso.', 'Empieza con modo de prueba.', 'Limita permisos.', 'Añade logs y revisión humana.'],
    alternatives: ['Make', 'n8n', 'Manus'],
    sources: [{ label: 'Zapier AI', href: 'https://zapier.com/ai' }, { label: 'Precios de Zapier', href: 'https://zapier.com/pricing' }],
    priceNotes: [
      'Plan gratis con 100 tareas al mes y automatizaciones de dos pasos. Con pago anual: Professional desde 19,99 $ y Team desde 69 $ al mes (consultado el 25-12-2026).',
    ],
    privacyNotes: [
      'Zapier puede usar datos de sus clientes para entrenar IA: en Enterprise viene desactivado y en los demás planes hay que pedirlo con un formulario.',
      'Conecta solo las aplicaciones que necesites y con los permisos mínimos.',
    ],
  },
  {
    slug: 'ollama', name: 'Ollama', useCase: 'Modelos locales',
    summary: 'Programa para descargar y ejecutar modelos abiertos en tu ordenador (aplicación, terminal o API). Usarlo en local es gratis; también vende planes para usar modelos en su nube.',
    bestFor: 'Cuando necesitas experimentar con modelos locales y puedes gestionar hardware, actualizaciones y seguridad.',
    avoidIf: 'Esperas la comodidad de un servicio gestionado o tu equipo no tiene recursos suficientes para el modelo.',
    tags: ['local', 'open-source', 'modelos', 'privacidad'], officialUrl: 'https://ollama.com/', price: 'Freemium', privacy: 'Alta', difficulty: 'Media', platforms: ['Windows', 'macOS', 'Linux'],
    idealFor: ['Pruebas locales con datos controlados.', 'Comparar modelos compatibles.', 'Integrar una API local en prototipos.'],
    notFor: ['Asumir que local equivale a seguro.', 'Modelos mayores que el hardware disponible.', 'Datos sensibles en los modelos de la nube: la privacidad «Alta» es para el uso en local.'],
    workflow: ['Comprueba requisitos.', 'Descarga un modelo pequeño.', 'Prueba una tarea no sensible.', 'Mide calidad, memoria y tiempo.'],
    alternatives: ['LM Studio', 'HuggingChat', 'Mistral Le Chat'],
    sources: [{ label: 'Ollama oficial', href: 'https://ollama.com/' }, { label: 'Documentación de Ollama', href: 'https://docs.ollama.com/' }, { label: 'Planes de Ollama (local gratis; nube de pago desde 20 $ al mes)', href: 'https://ollama.com/pricing' }, { label: 'Código de Ollama (licencia MIT)', href: 'https://github.com/ollama/ollama' }],
  },
];

const relatedBySlug: Record<string, Array<{ label: string; href: string }>> = {
  gemini: [{ label: 'ChatGPT vs Gemini', href: '/herramientas/comparativas/chatgpt-vs-gemini/' }],
  emergent: [{ label: 'Herramientas para crear aplicaciones', href: '/herramientas/casos/para-crear-apps/' }],
  'beautiful-ai': [{ label: 'Gamma vs Beautiful.ai', href: '/herramientas/comparativas/gamma-vs-beautiful-ai/' }],
  ollama: [{ label: 'AnythingLLM: chatea con tus PDF sin subirlos a internet', href: '/blog/anythingllm-chatear-con-pdf/' }],
  kimi: [
    { label: 'Kimi vs GLM', href: '/herramientas/comparativas/kimi-vs-glm/' },
    { label: 'DeepSeek en español: la app oficial', href: '/blog/deepseek-app-oficial-espanol/' },
  ],
  manus: [{ label: 'Manus vs ChatGPT: cuál es mejor', href: '/herramientas/comparativas/manus-vs-chatgpt-apps/' }],
  'mistral-le-chat': [
    { label: 'Planes gratis de IA: qué te dan hoy', href: '/herramientas/planes-gratis-ia/' },
    { label: 'DeepSeek en español: cómo usarlo gratis (y dónde guarda tus datos)', href: '/blog/deepseek-app-oficial-espanol/' },
    { label: 'IA local en español: sin internet y sin subir tus datos', href: '/blog/ia-local-sin-internet/' },
  ],
  granola: [
    { label: 'Fathom: grabar y resumir videollamadas (plan gratis)', href: '/herramientas/fathom/' },
    { label: 'Resumir una reunión con IA y sacar tareas revisables', href: '/blog/ia-resumir-reuniones-tareas-revisables/' },
    { label: 'IA local sin internet (para lo que no quieras subir a la nube)', href: '/blog/ia-local-sin-internet/' },
  ],
  fathom: [
    { label: 'Granola: notas de reuniones sin bot', href: '/herramientas/granola/' },
    { label: 'Resumir una reunión con IA y sacar tareas revisables', href: '/blog/ia-resumir-reuniones-tareas-revisables/' },
    { label: 'Prompts para Claude: resumir un documento largo', href: '/blog/prompts-para-claude/' },
  ],
};

export const expandedTools: Tool[] = specs.map((spec) => ({
  slug: spec.slug,
  name: spec.name,
  summary: spec.summary,
  seoTitle: spec.seoTitle,
  metaDescription: spec.metaDescription ?? `${spec.name}: cuándo usarla, cuándo evitarla, privacidad, dificultad, alternativas y fuentes oficiales.`,
  useCase: spec.useCase,
  price: spec.price ?? 'Freemium',
  privacy: spec.privacy ?? 'Media',
  difficulty: spec.difficulty ?? 'Baja',
  bestFor: spec.bestFor,
  avoidIf: spec.avoidIf,
  tags: spec.tags,
  officialUrl: spec.officialUrl,
  relatedLinks: [
    ...(relatedBySlug[spec.slug] ?? []),
    { label: 'Comparador de herramientas', href: '/herramientas/comparador/' },
    { label: 'Elegir por tarea', href: '/empieza/' },
  ],
  hasDetailPage: true,
  verifiedAt: '2026-07-14',
  status: spec.status ?? 'active',
  evidenceLevel: 'official',
  platforms: spec.platforms ?? ['Web'],
  language: spec.language ?? 'Comprobar disponibilidad en español en la cuenta y región',
  faq: spec.faq,
  detail: {
    verdict: `${spec.name} tiene sentido ${spec.bestFor.charAt(0).toLowerCase()}${spec.bestFor.slice(1)} No es una recomendación universal: conviene probarla con una tarea pequeña y revisar el resultado antes de incorporarla a un proceso.`,
    idealFor: spec.idealFor,
    notFor: spec.notFor,
    workflow: spec.workflow,
    privacyNotes: spec.privacyNotes ?? [spec.avoidIf, 'Antes de usar datos internos, revisa cuenta, permisos, retención y condiciones oficiales vigentes.'],
    priceNotes: spec.priceNotes ?? ['La categoría de precio es orientativa y puede cambiar.', 'Comprueba el plan oficial antes de pagar o diseñar un flujo dependiente de límites.'],
    alternatives: spec.alternatives,
    sources: spec.sources,
  },
}));
