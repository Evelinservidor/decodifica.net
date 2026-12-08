/**
 * Datos de la herramienta «¿Qué IA local puede mover tu ordenador?» (/herramientas/ia-local-mi-ordenador/).
 *
 * Cada cifra sale de una fuente oficial abierta en la fecha de `consultado`. El repaso mensual (día 20) las vuelve a
 * comprobar y cambia la fecha (docs/AGENTE-SEMANAL.md). Si cambia un tamaño, se cambia aquí y la herramienta lo usa sola.
 *
 * Modelos: familias conocidas de la biblioteca de Ollama, sin los tamaños de más de 100 GB (no caben en un ordenador de
 * casa). Se apuntan solo los tamaños con nombre propio («8b»), no cada
 * variante de cuantización.
 *
 * `gb` es la cifra que da la biblioteca de Ollama en su columna «Size / Usage» (un rango cuando hay varias versiones del
 * mismo tamaño). Ollama no dice si es lo que ocupa en disco o la memoria que usa: la herramienta la toma como memoria
 * orientativa y usa siempre la cifra más alta del rango, para no prometer de más.
 */

export const consultado = '2026-12-02';

export interface ModeloLocal {
  familia: string;
  autor: string;
  tamano: string; // como en la biblioteca de Ollama
  orden: string; // la orden de Ollama para descargarlo
  gb: [number, number]; // mínimo y máximo del rango de la biblioteca de Ollama
  /** Cuantización de la versión por defecto: la etiqueta con el mismo identificador en la biblioteca de Ollama. Vacía
   * si ninguna etiqueta comparte su identificador (Gemma 4, gpt-oss y Qwen 3.5 salvo 122b). */
  cuant?: string;
  imagen: boolean; // «Text, Image input» en la biblioteca de Ollama: también lee imágenes
  /** Familias generales que la página propone para empezar (las mismas que recomienda la guía de IA local). */
  paraEmpezar?: boolean;
}

const q4 = 'Q4_K_M';

const lista: ModeloLocal[] = [
  { familia: 'Qwen 3.5', autor: 'Alibaba', tamano: '0.8b', orden: 'ollama run qwen3.5:0.8b', gb: [1.2, 1.3], imagen: true, paraEmpezar: true },
  { familia: 'Qwen 3.5', autor: 'Alibaba', tamano: '2b', orden: 'ollama run qwen3.5:2b', gb: [2.7, 3.1], imagen: true, paraEmpezar: true },
  { familia: 'Qwen 3.5', autor: 'Alibaba', tamano: '4b', orden: 'ollama run qwen3.5:4b', gb: [3.3, 4.0], imagen: true, paraEmpezar: true },
  { familia: 'Qwen 3.5', autor: 'Alibaba', tamano: '9b', orden: 'ollama run qwen3.5:9b', gb: [6.6, 7.6], imagen: true, paraEmpezar: true },
  { familia: 'Qwen 3.5', autor: 'Alibaba', tamano: '27b', orden: 'ollama run qwen3.5:27b', gb: [17, 20], imagen: true, paraEmpezar: true },
  { familia: 'Qwen 3.5', autor: 'Alibaba', tamano: '35b', orden: 'ollama run qwen3.5:35b', gb: [22, 22], imagen: true, paraEmpezar: true },
  { familia: 'Qwen 3.5', autor: 'Alibaba', tamano: '122b', orden: 'ollama run qwen3.5:122b', gb: [81, 81], cuant: 'Q4_K_M', imagen: true, paraEmpezar: true },
  { familia: 'Gemma 4', autor: 'Google', tamano: 'e2b', orden: 'ollama run gemma4:e2b', gb: [4.6, 7.5], imagen: true, paraEmpezar: true },
  { familia: 'Gemma 4', autor: 'Google', tamano: 'e4b', orden: 'ollama run gemma4:e4b', gb: [6.6, 9.5], imagen: true, paraEmpezar: true },
  { familia: 'Gemma 4', autor: 'Google', tamano: '12b', orden: 'ollama run gemma4:12b', gb: [7.7, 8.0], imagen: true, paraEmpezar: true },
  { familia: 'Gemma 4', autor: 'Google', tamano: '26b', orden: 'ollama run gemma4:26b', gb: [16, 19], imagen: true, paraEmpezar: true },
  { familia: 'Gemma 4', autor: 'Google', tamano: '31b', orden: 'ollama run gemma4:31b', gb: [19, 20], imagen: true, paraEmpezar: true },
  // Añadido el 08-12-2026 (agente de novedades). Página «tags» de qwen4 en Ollama: 36-37 GB la versión por defecto.
  { familia: 'Qwen 4', autor: 'Alibaba', tamano: '35b-a3b', orden: 'ollama run qwen4:35b-a3b', gb: [36, 37], imagen: true },
  // Añadidos el 02-12-2026 (agente de los miércoles). Cifra y cuantización: página «tags» de cada modelo en Ollama.
  { familia: 'gpt-oss', autor: 'OpenAI', tamano: '20b', orden: 'ollama run gpt-oss:20b', gb: [14, 14], imagen: false },
  { familia: 'gpt-oss', autor: 'OpenAI', tamano: '120b', orden: 'ollama run gpt-oss:120b', gb: [65, 65], imagen: false },
  { familia: 'Llama 3.2', autor: 'Meta', tamano: '1b', orden: 'ollama run llama3.2:1b', gb: [1.3, 1.3], cuant: 'Q8_0', imagen: false },
  { familia: 'Llama 3.2', autor: 'Meta', tamano: '3b', orden: 'ollama run llama3.2:3b', gb: [2.0, 2.0], cuant: q4, imagen: false },
  { familia: 'Llama 3.1', autor: 'Meta', tamano: '8b', orden: 'ollama run llama3.1:8b', gb: [4.9, 4.9], cuant: q4, imagen: false },
  { familia: 'Llama 3.1', autor: 'Meta', tamano: '70b', orden: 'ollama run llama3.1:70b', gb: [43, 43], cuant: q4, imagen: false },
  { familia: 'DeepSeek-R1', autor: 'DeepSeek', tamano: '1.5b', orden: 'ollama run deepseek-r1:1.5b', gb: [1.1, 1.1], cuant: q4, imagen: false },
  { familia: 'DeepSeek-R1', autor: 'DeepSeek', tamano: '7b', orden: 'ollama run deepseek-r1:7b', gb: [4.7, 4.7], cuant: q4, imagen: false },
  { familia: 'DeepSeek-R1', autor: 'DeepSeek', tamano: '8b', orden: 'ollama run deepseek-r1:8b', gb: [5.2, 5.2], cuant: q4, imagen: false },
  { familia: 'DeepSeek-R1', autor: 'DeepSeek', tamano: '14b', orden: 'ollama run deepseek-r1:14b', gb: [9.0, 9.0], cuant: q4, imagen: false },
  { familia: 'DeepSeek-R1', autor: 'DeepSeek', tamano: '32b', orden: 'ollama run deepseek-r1:32b', gb: [20, 20], cuant: q4, imagen: false },
  { familia: 'DeepSeek-R1', autor: 'DeepSeek', tamano: '70b', orden: 'ollama run deepseek-r1:70b', gb: [43, 43], cuant: q4, imagen: false },
  { familia: 'Ministral 3', autor: 'Mistral AI', tamano: '3b', orden: 'ollama run ministral-3:3b', gb: [3.0, 3.0], cuant: q4, imagen: true },
  { familia: 'Ministral 3', autor: 'Mistral AI', tamano: '8b', orden: 'ollama run ministral-3:8b', gb: [6.0, 6.0], cuant: q4, imagen: true },
  { familia: 'Ministral 3', autor: 'Mistral AI', tamano: '14b', orden: 'ollama run ministral-3:14b', gb: [9.1, 9.1], cuant: q4, imagen: true },
  { familia: 'Mistral Small 3.2', autor: 'Mistral AI', tamano: '24b', orden: 'ollama run mistral-small3.2:24b', gb: [15, 15], cuant: q4, imagen: true },
  { familia: 'Phi-4 mini', autor: 'Microsoft', tamano: '3.8b', orden: 'ollama run phi4-mini:3.8b', gb: [2.5, 2.5], cuant: q4, imagen: false },
  { familia: 'Phi-4', autor: 'Microsoft', tamano: '14b', orden: 'ollama run phi4:14b', gb: [9.1, 9.1], cuant: q4, imagen: false },
];

export const modelos: ModeloLocal[] = [...lista].sort((a, b) => a.gb[1] - b.gb[1]);

/** Familias en el orden del filtro de la página (primero las que se proponen para empezar). */
export const familias = [...new Set([...modelos.filter((m) => m.paraEmpezar), ...modelos.filter((m) => !m.paraEmpezar)].map((m) => m.familia))];

/**
 * Margen que se deja libre para el sistema y los demás programas. NO es una cifra oficial: es la regla prudente de
 * Decodifica, y la página lo dice así. Ninguna fuente oficial da un margen exacto.
 */
export const margenSistemaGb = 4;

/**
 * Margen que se deja libre en la memoria de la gráfica para el contexto (Ollama: más contexto pide más memoria).
 * Tampoco es oficial: regla prudente de Decodifica, dicha así en la página (juez de fuentes, 02-11-2026).
 */
export const margenGraficaGb = 1;

export const fuentes = [
  { nombre: 'Biblioteca de Ollama: gemma4 (tamaños y cifra en GB)', url: 'https://ollama.com/library/gemma4/tags' },
  { nombre: 'Biblioteca de Ollama: qwen3.5 (tamaños y cifra en GB)', url: 'https://ollama.com/library/qwen3.5/tags' },
  { nombre: 'Biblioteca de Ollama: qwen4 (tamaño y cifra en GB)', url: 'https://ollama.com/library/qwen4/tags' },
  { nombre: 'Biblioteca de Ollama: gpt-oss (tamaños y cifra en GB)', url: 'https://ollama.com/library/gpt-oss/tags' },
  { nombre: 'Biblioteca de Ollama: llama3.2 (tamaños, cifra y cuantización)', url: 'https://ollama.com/library/llama3.2/tags' },
  { nombre: 'Biblioteca de Ollama: llama3.1 (tamaños, cifra y cuantización)', url: 'https://ollama.com/library/llama3.1/tags' },
  { nombre: 'Biblioteca de Ollama: deepseek-r1 (tamaños, cifra, cuantización y modelo de base)', url: 'https://ollama.com/library/deepseek-r1/tags' },
  { nombre: 'Biblioteca de Ollama: ministral-3 (tamaños, cifra y cuantización)', url: 'https://ollama.com/library/ministral-3/tags' },
  { nombre: 'Biblioteca de Ollama: mistral-small3.2 (cifra y cuantización)', url: 'https://ollama.com/library/mistral-small3.2/tags' },
  { nombre: 'Biblioteca de Ollama: phi4-mini (cifra y cuantización)', url: 'https://ollama.com/library/phi4-mini/tags' },
  { nombre: 'Biblioteca de Ollama: phi4 (cifra y cuantización)', url: 'https://ollama.com/library/phi4/tags' },
  { nombre: 'LM Studio: System Requirements (memoria, procesador y gráfica recomendados)', url: 'https://lmstudio.ai/docs/app/system-requirements' },
  { nombre: 'LM Studio Docs: Download an LLM (qué significa la «Q» y qué versión elegir)', url: 'https://lmstudio.ai/docs/app/basics/download-model' },
  { nombre: 'LM Studio Docs: lms load (calcular la memoria sin cargar el modelo; reparto entre gráfica y memoria)', url: 'https://lmstudio.ai/docs/cli/local-models/load' },
  { nombre: 'LM Studio Docs: Welcome (en los Mac con chip Apple también usa MLX)', url: 'https://lmstudio.ai/docs/app' },
  { nombre: 'Ollama Docs: FAQ (cómo saber si el modelo cabe en la gráfica o pasa al procesador)', url: 'https://docs.ollama.com/faq' },
  { nombre: 'Ollama: Download (los modelos grandes van lentos sin una gráfica potente)', url: 'https://ollama.com/download' },
  { nombre: 'Ollama Docs: Context length (contexto según la memoria de la gráfica)', url: 'https://docs.ollama.com/context-length' },
  { nombre: 'Ollama Docs: macOS (requisitos; chip Apple con procesador y gráfica; Mac con Intel, solo el procesador)', url: 'https://docs.ollama.com/macos' },
  { nombre: 'Ollama Docs: Hardware support (gráficas NVIDIA y AMD compatibles; otras, con Vulkan)', url: 'https://docs.ollama.com/gpu' },
];
