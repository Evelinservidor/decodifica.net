// «Sigue con esto»: las tres guías que se recomiendan al final de cada artículo, elegidas a mano.
// La primera es el paso siguiente más natural para quien acaba de leer.
//
// - Se escribe el slug (la dirección sin /blog/) de cada artículo y los de sus guías, de una a tres.
// - Si faltan guías, o el artículo no está en la lista, se rellena con las más nuevas de su tema.
// - El build falla si se nombra una guía que no existe o que redirige a otra (src/lib/relacionados.ts).
// - No se recomiendan páginas con noindex (src/data/poda-seo.json).
// - Al publicar una guía nueva: añadir su línea y ponerla en una o dos guías donde sea el paso siguiente.
export const relacionados: Record<string, readonly string[]> = {
  // Claude
  'claude-ia-que-es-gratis': ['prompts-para-claude', 'claude-o-gemini', 'claude-skills-1000-gratis'],
  'prompts-para-claude': ['claude-skills-1000-gratis', 'claude-emails-sonar-humanos', 'claude-ia-que-es-gratis'],
  'claude-skills-1000-gratis': ['prompts-para-claude', 'claude-cowork-que-es', 'claude-ia-que-es-gratis'],
  'claude-emails-sonar-humanos': ['prompts-para-claude', 'ia-organiza-pendientes', 'claude-skills-1000-gratis'],
  'claude-code-sin-saber-programar': ['claude-cowork-que-es', 'claude-instalar-artefacto-como-app', 'ollama-que-es-como-usar'],
  'claude-cowork-que-es': ['claude-code-sin-saber-programar', 'claude-skills-1000-gratis', 'ia-organiza-pendientes'],
  'claude-instalar-artefacto-como-app': ['claude-code-sin-saber-programar', 'claude-design-que-es', '2026-07-16-prompts-secretos-web'],
  'claude-design-que-es': ['claude-instalar-artefacto-como-app', 'ia-crea-presentaciones-completas', 'prompts-para-claude'],
  'claude-o-gemini': ['claude-ia-que-es-gratis', 'notebooklm-guia-2026', '2026-07-26-arena-ai-modelos-gratis'],
  'alternativas-fable-5': ['ordenador-para-ia-local', 'ollama-o-lm-studio', 'qwen-4-en-tu-ordenador'],

  // IA en tu ordenador
  'ia-local-sin-internet': ['ordenador-para-ia-local', 'lm-studio-que-es-como-usar', 'transcribir-audio-sin-internet'],
  'lm-studio-que-es-como-usar': ['ollama-o-lm-studio', 'ordenador-para-ia-local', 'anythingllm-chatear-con-pdf'],
  'ollama-que-es-como-usar': ['ollama-o-lm-studio', 'qwen-4-en-tu-ordenador', 'anythingllm-chatear-con-pdf'],
  'ollama-o-lm-studio': ['lm-studio-que-es-como-usar', 'ollama-que-es-como-usar', 'ordenador-para-ia-local'],
  'ordenador-para-ia-local': ['ollama-o-lm-studio', 'qwen-4-en-tu-ordenador', 'ia-movil-sin-internet'],
  'qwen-4-en-tu-ordenador': ['ordenador-para-ia-local', 'ollama-o-lm-studio', 'alternativas-fable-5'],
  'ia-movil-sin-internet': ['ia-local-sin-internet', 'transcribir-audio-sin-internet', 'ordenador-para-ia-local'],
  'anythingllm-chatear-con-pdf': ['notebooklm-guia-2026', '2026-07-25-ia-local-oculta-datos', 'lm-studio-que-es-como-usar'],
  'transcribir-audio-sin-internet': ['ia-resumir-reuniones-tareas-revisables', '2026-08-01-qwen3-asr-transcribe-espanol', 'ia-movil-sin-internet'],
  '2026-08-01-qwen3-asr-transcribe-espanol': ['transcribir-audio-sin-internet', 'ia-resumir-reuniones-tareas-revisables', 'ia-local-sin-internet'],
  '2026-07-25-ia-local-oculta-datos': ['anythingllm-chatear-con-pdf', 'ia-local-sin-internet', 'lm-studio-que-es-como-usar'],
  'odysseus-pewdiepie-ia-gratis': ['ollama-que-es-como-usar', '2026-07-17-hermes-agent-chino', 'ia-local-sin-internet'],

  // Quitar la IA y Muse
  'quitar-muse-whatsapp': ['como-quitar-la-ia', 'muse-meta-que-es', 'quitar-gemini-movil'],
  'muse-meta-que-es': ['quitar-muse-whatsapp', 'como-quitar-la-ia', 'chatgpt-work-archivos-a-entregables'],
  'como-quitar-la-ia': ['quitar-gemini-movil', 'quitar-muse-whatsapp', 'tiktok-entrenar-ia-videos'],
  'quitar-gemini-movil': ['como-quitar-la-ia', 'gemini-android-auto', 'quitar-muse-whatsapp'],
  'tiktok-entrenar-ia-videos': ['como-quitar-la-ia', 'quitar-muse-whatsapp', 'quitar-gemini-movil'],

  // Gemini en el coche, voz y otros chats
  'gemini-android-auto': ['2026-07-31-google-maps-gemini-paradas-ruta', 'quitar-gemini-movil', 'gpt-live-voz-chatgpt'],
  'gemini-chatgpt-carplay': ['2026-07-31-google-maps-gemini-paradas-ruta', 'gpt-live-voz-chatgpt', 'claude-o-gemini'],
  '2026-07-31-google-maps-gemini-paradas-ruta': ['gemini-android-auto', 'gemini-chatgpt-carplay', 'gpt-live-voz-chatgpt'],
  'gpt-live-voz-chatgpt': ['chatgpt-work-archivos-a-entregables', 'gemini-android-auto', 'transcribir-audio-sin-internet'],
  'chatgpt-work-archivos-a-entregables': ['ia-crea-presentaciones-completas', 'claude-cowork-que-es', 'gpt-live-voz-chatgpt'],
  '2026-07-26-arena-ai-modelos-gratis': ['claude-o-gemini', 'deepseek-app-oficial-espanol', 'como-elegir-herramienta-ia'],
  'deepseek-app-oficial-espanol': ['ia-local-sin-internet', 'qwen-4-en-tu-ordenador', '2026-07-26-arena-ai-modelos-gratis'],
  'notebooklm-guia-2026': ['anythingllm-chatear-con-pdf', 'ia-crea-presentaciones-completas', 'claude-o-gemini'],
  '2026-07-27-tencent-hy3-modelo-abierto-agentes': ['deepseek-app-oficial-espanol', 'qwen-4-en-tu-ordenador', '2026-07-17-hermes-agent-chino'],

  // Trabajo y día a día
  'ia-mejora-excel': ['ia-organiza-pendientes', 'ia-crea-presentaciones-completas', 'claude-o-gemini'],
  'ia-organiza-pendientes': ['claude-emails-sonar-humanos', 'ia-resumir-reuniones-tareas-revisables', 'n8n-que-es-gratis'],
  'ia-crea-presentaciones-completas': ['notebooklm-guia-2026', 'claude-design-que-es', 'ia-mejora-excel'],
  'ia-resumir-reuniones-tareas-revisables': ['transcribir-audio-sin-internet', 'ia-organiza-pendientes', '2026-07-25-ia-local-oculta-datos'],
  'como-elegir-herramienta-ia': ['2026-07-26-arena-ai-modelos-gratis', 'claude-o-gemini', 'ia-organiza-pendientes'],
  '5-atajos-ia-gratis': ['prompts-para-claude', 'claude-emails-sonar-humanos', 'ia-mejora-excel'],

  // Agentes y automatización
  'n8n-que-es-gratis': ['ia-organiza-pendientes', '2026-07-17-hermes-agent-chino', 'ia-resumir-reuniones-tareas-revisables'],
  '2026-07-17-hermes-agent-chino': ['ollama-que-es-como-usar', 'odysseus-pewdiepie-ia-gratis', 'n8n-que-es-gratis'],
  'crear-agente-voz-ia-sin-programar': ['gpt-live-voz-chatgpt', 'n8n-que-es-gratis', 'ia-organiza-pendientes'],
  'crear-app-web-ias-chinas-open-source': ['claude-instalar-artefacto-como-app', 'claude-code-sin-saber-programar', 'como-elegir-herramienta-ia'],

  // Imagen, vídeo y webs
  '2026-07-16-prompts-secretos-web': ['claude-design-que-es', 'claude-code-sin-saber-programar', '2026-07-22-nano-banana-1000-prompts'],
  '2026-07-22-nano-banana-1000-prompts': ['claude-design-que-es', '2026-07-16-prompts-secretos-web', 'prompts-para-claude'],
  '2026-07-28-higgsfield-davinci-plugin-ia': ['2026-07-22-nano-banana-1000-prompts', 'claude-design-que-es', 'tiktok-entrenar-ia-videos'],
};
