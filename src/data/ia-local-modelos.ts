/**
 * Datos de la herramienta «¿Qué IA local puede mover tu ordenador?» (/herramientas/ia-local-mi-ordenador/).
 * Las cuentas (qué cabe y qué equipo pide cada modelo) están en src/lib/ia-local-calculadora.ts.
 *
 * Cada cifra sale de una fuente oficial abierta en la fecha de `consultado`. El repaso mensual (día 20) las vuelve a
 * comprobar y cambia la fecha (docs/AGENTE-SEMANAL.md). Si cambia un tamaño, se cambia aquí y la herramienta lo usa sola.
 * Después: `node scripts/comprobar_calculadora.mjs`.
 *
 * Modelos: familias conocidas de la biblioteca de Ollama, sin los tamaños de más de 100 GB (no caben en un ordenador de
 * casa). Se apuntan solo los tamaños con nombre propio («8b»), no cada variante de cuantización.
 *
 * DOS CIFRAS DISTINTAS (22-12-2026):
 * - `ollama` y `ollamaMac`: columna «Size / Usage» de la biblioteca de Ollama. Es lo que se descarga: coincide con la suma
 *   de los archivos de cada modelo en su registro. Un rango («4.6GB - 7.5GB») son dos versiones con la misma etiqueta: al
 *   abrirla (ollama.com/library/gemma4:e2b) salen en «Details» como «llamacpp» y «mlx». Ojo: la de Mac no siempre es la
 *   mayor (en Gemma 4 12b es la menor). Ollama explica en su blog que MLX es su motor para los Mac con chip Apple, pero no
 *   dice con una frase cuál baja cada equipo: en un Mac se usa la más alta de las dos, para no prometer de más.
 * - `lm`: «Minimum system memory» de la ficha de LM Studio. La ficha la enseña redondeada («7 GB»); aquí va la exacta, del
 *   archivo de configuración que enseña la misma ficha («minMemoryUsageBytes: 7400000000»).
 */

export const consultado = '2026-12-22';

export interface ModeloLocal {
  familia: string;
  autor: string;
  tamano: string; // como en la biblioteca de Ollama
  orden: string; // la orden de Ollama para descargarlo
  ollama: number; // GB de la versión normal (llama.cpp): Windows, Linux y Mac con Intel
  ollamaMac?: number; // GB de la versión MLX, si la etiqueta trae las dos
  lm?: number; // GB de memoria mínima según LM Studio; vacío si no tiene ficha de ese tamaño
  lmFicha?: string; // https://lmstudio.ai/models/<lmFicha>
  /** LM Studio lo mueve con mucha menos memoria que Ollama por un motivo que explica su ficha (hoy, solo Qwen 4). */
  soloLm?: boolean;
  /** Equipo que nombra la ficha del modelo. Si es mayor que el que sale con nuestra cuenta, manda este. */
  oficial?: { quien: string; grafica: number; mac: number };
  /** Cuantización de la versión normal (llama.cpp): «quantization», en «Details», al abrir la etiqueta en Ollama. */
  cuant: string;
  /** «Context window» de la etiqueta en la biblioteca de Ollama: el máximo de texto que admite el modelo. No es el
   * contexto con el que Ollama lo abre por defecto (eso depende de la memoria de la gráfica: docs «Context length»). */
  contexto: string;
  imagen: boolean; // también lee imágenes, según su página en la biblioteca de Ollama
  /** Modelo hecho para programar: su página en la biblioteca de Ollama lo describe así («coding», «code»). */
  programar?: boolean;
  /** Familias generales que la página propone para empezar (las mismas que recomienda la guía de IA local). */
  paraEmpezar?: boolean;
  nota?: string; // aclaración que se lee junto al modelo
}

const q4 = 'Q4_K_M';

const lista: ModeloLocal[] = [
  { familia: 'Qwen 3.5', autor: 'Alibaba', tamano: '0.8b', orden: 'ollama run qwen3.5:0.8b', ollama: 1.3, ollamaMac: 1.2, lm: 0.8, lmFicha: 'qwen/qwen3.5-0.8b', cuant: 'Q8_0', contexto: '256K', imagen: true, paraEmpezar: true },
  { familia: 'Qwen 3.5', autor: 'Alibaba', tamano: '2b', orden: 'ollama run qwen3.5:2b', ollama: 2.7, ollamaMac: 3.1, lm: 2, lmFicha: 'qwen/qwen3.5-2b', cuant: 'Q8_0', contexto: '256K', imagen: true, paraEmpezar: true },
  { familia: 'Qwen 3.5', autor: 'Alibaba', tamano: '4b', orden: 'ollama run qwen3.5:4b', ollama: 3.3, ollamaMac: 4, lm: 3.75, lmFicha: 'qwen/qwen3.5-4b', cuant: q4, contexto: '256K', imagen: true, paraEmpezar: true },
  { familia: 'Qwen 3.5', autor: 'Alibaba', tamano: '9b', orden: 'ollama run qwen3.5:9b', ollama: 6.6, ollamaMac: 7.6, lm: 7, lmFicha: 'qwen/qwen3.5-9b', cuant: q4, contexto: '256K', imagen: true, paraEmpezar: true },
  { familia: 'Qwen 3.5', autor: 'Alibaba', tamano: '27b', orden: 'ollama run qwen3.5:27b', ollama: 17, ollamaMac: 20, lm: 17, lmFicha: 'qwen/qwen3.5-27b', cuant: q4, contexto: '256K', imagen: true, paraEmpezar: true },
  { familia: 'Qwen 3.5', autor: 'Alibaba', tamano: '35b', orden: 'ollama run qwen3.5:35b', ollama: 22, ollamaMac: 22, lm: 21, lmFicha: 'qwen/qwen3.5-35b-a3b', cuant: q4, contexto: '256K', imagen: true, paraEmpezar: true },
  { familia: 'Qwen 3.5', autor: 'Alibaba', tamano: '122b', orden: 'ollama run qwen3.5:122b', ollama: 81, cuant: q4, contexto: '256K', imagen: true, paraEmpezar: true },
  { familia: 'Gemma 4', autor: 'Google', tamano: 'e2b', orden: 'ollama run gemma4:e2b', ollama: 4.6, ollamaMac: 7.5, lm: 4.2, lmFicha: 'google/gemma-4-e2b', cuant: q4, contexto: '128K', imagen: true, paraEmpezar: true },
  { familia: 'Gemma 4', autor: 'Google', tamano: 'e4b', orden: 'ollama run gemma4:e4b', ollama: 6.6, ollamaMac: 9.5, lm: 5.9, lmFicha: 'google/gemma-4-e4b', cuant: q4, contexto: '128K', imagen: true, paraEmpezar: true },
  { familia: 'Gemma 4', autor: 'Google', tamano: '12b', orden: 'ollama run gemma4:12b', ollama: 8, ollamaMac: 7.7, lm: 7.4, lmFicha: 'google/gemma-4-12b', cuant: q4, contexto: '256K', imagen: true, paraEmpezar: true },
  { familia: 'Gemma 4', autor: 'Google', tamano: '26b', orden: 'ollama run gemma4:26b', ollama: 19, ollamaMac: 16, lm: 15.6, lmFicha: 'google/gemma-4-26b-a4b', cuant: q4, contexto: '256K', imagen: true, paraEmpezar: true },
  { familia: 'Gemma 4', autor: 'Google', tamano: '31b', orden: 'ollama run gemma4:31b', ollama: 20, ollamaMac: 19, lm: 19, lmFicha: 'google/gemma-4-31b', cuant: q4, contexto: '256K', imagen: true, paraEmpezar: true },
  // Qwen 4: 37 GB en Ollama (misma cifra en la versión por defecto y en q4_K_M) y 21,5 GB de mínimo en LM Studio. El
  // archivo de LM Studio (lmstudio-community/Qwen4-35B-A3B-GGUF, Q4_K_M) pesa 36,08 GB; su ficha de familia dice que la
  // tabla de n-gramas «can be offloaded in supporting runtimes». Por eso lleva `soloLm`.
  { familia: 'Qwen 4', autor: 'Alibaba', tamano: '35b-a3b', orden: 'ollama run qwen4:35b-a3b', ollama: 37, lm: 21.5, lmFicha: 'qwen/qwen4-35b-a3b', soloLm: true, cuant: q4, contexto: '1M', imagen: true, nota: 'En LM Studio el archivo también pesa unos 36 GB, pero su ficha pide 22 GB de memoria: explica que una parte del modelo puede quedarse fuera de ella.' },
  // Añadidos el 02-12-2026 (agente de los miércoles). Cifra y cuantización: página «tags» de cada modelo en Ollama.
  { familia: 'gpt-oss', autor: 'OpenAI', tamano: '20b', orden: 'ollama run gpt-oss:20b', ollama: 14, lm: 12, lmFicha: 'openai/gpt-oss-20b', cuant: 'MXFP4', contexto: '128K', imagen: false, nota: 'Ollama y LM Studio dicen que funciona con 16 GB de memoria. Ocupa 14: quedarían 2 para todo lo demás.' },
  { familia: 'gpt-oss', autor: 'OpenAI', tamano: '120b', orden: 'ollama run gpt-oss:120b', ollama: 65, lm: 65, lmFicha: 'openai/gpt-oss-120b', cuant: 'MXFP4', contexto: '128K', imagen: false },
  { familia: 'Llama 3.2', autor: 'Meta', tamano: '1b', orden: 'ollama run llama3.2:1b', ollama: 1.3, cuant: 'Q8_0', contexto: '128K', imagen: false },
  { familia: 'Llama 3.2', autor: 'Meta', tamano: '3b', orden: 'ollama run llama3.2:3b', ollama: 2, lm: 1.8, lmFicha: 'meta/llama-3.2-3b', cuant: q4, contexto: '128K', imagen: false },
  { familia: 'Llama 3.1', autor: 'Meta', tamano: '8b', orden: 'ollama run llama3.1:8b', ollama: 4.9, cuant: q4, contexto: '128K', imagen: false },
  { familia: 'Llama 3.1', autor: 'Meta', tamano: '70b', orden: 'ollama run llama3.1:70b', ollama: 43, cuant: q4, contexto: '128K', imagen: false },
  { familia: 'DeepSeek-R1', autor: 'DeepSeek', tamano: '1.5b', orden: 'ollama run deepseek-r1:1.5b', ollama: 1.1, cuant: q4, contexto: '128K', imagen: false },
  { familia: 'DeepSeek-R1', autor: 'DeepSeek', tamano: '7b', orden: 'ollama run deepseek-r1:7b', ollama: 4.7, lm: 4.3, lmFicha: 'deepseek/deepseek-r1-distill-qwen-7b', cuant: q4, contexto: '128K', imagen: false },
  { familia: 'DeepSeek-R1', autor: 'DeepSeek', tamano: '8b', orden: 'ollama run deepseek-r1:8b', ollama: 5.2, lm: 4.3, lmFicha: 'deepseek/deepseek-r1-0528-qwen3-8b', cuant: q4, contexto: '128K', imagen: false },
  { familia: 'DeepSeek-R1', autor: 'DeepSeek', tamano: '14b', orden: 'ollama run deepseek-r1:14b', ollama: 9, lm: 8.4, lmFicha: 'deepseek/deepseek-r1-distill-qwen-14b', cuant: q4, contexto: '128K', imagen: false },
  { familia: 'DeepSeek-R1', autor: 'DeepSeek', tamano: '32b', orden: 'ollama run deepseek-r1:32b', ollama: 20, lm: 18.7, lmFicha: 'deepseek/deepseek-r1-distill-qwen-32b', cuant: q4, contexto: '128K', imagen: false },
  { familia: 'DeepSeek-R1', autor: 'DeepSeek', tamano: '70b', orden: 'ollama run deepseek-r1:70b', ollama: 43, lm: 40.3, lmFicha: 'deepseek/deepseek-r1-distill-llama-70b', cuant: q4, contexto: '128K', imagen: false },
  { familia: 'Ministral 3', autor: 'Mistral AI', tamano: '3b', orden: 'ollama run ministral-3:3b', ollama: 3, lm: 2, lmFicha: 'mistralai/ministral-3-3b', cuant: q4, contexto: '256K', imagen: true },
  { familia: 'Ministral 3', autor: 'Mistral AI', tamano: '8b', orden: 'ollama run ministral-3:8b', ollama: 6, lm: 6.5, lmFicha: 'mistralai/ministral-3-8b', cuant: q4, contexto: '256K', imagen: true },
  { familia: 'Ministral 3', autor: 'Mistral AI', tamano: '14b', orden: 'ollama run ministral-3:14b', ollama: 9.1, lm: 9.5, lmFicha: 'mistralai/ministral-3-14b', cuant: q4, contexto: '256K', imagen: true },
  { familia: 'Mistral Small 3.2', autor: 'Mistral AI', tamano: '24b', orden: 'ollama run mistral-small3.2:24b', ollama: 15, lm: 14.3, lmFicha: 'mistralai/mistral-small-3.2', cuant: q4, contexto: '128K', imagen: true },
  { familia: 'Phi-4 mini', autor: 'Microsoft', tamano: '3.8b', orden: 'ollama run phi4-mini:3.8b', ollama: 2.5, lm: 2.1, lmFicha: 'microsoft/phi-4-mini', cuant: q4, contexto: '128K', imagen: false },
  { familia: 'Phi-4', autor: 'Microsoft', tamano: '14b', orden: 'ollama run phi4:14b', ollama: 9.1, lm: 8.3, lmFicha: 'microsoft/phi-4', cuant: q4, contexto: '16K', imagen: false },
  // Modelos para programar, añadidos el 16-12-2026 (agente de los miércoles). Cifra, contexto y cuantización: página
  // «tags» de cada modelo en Ollama (la cuantización es la etiqueta con el mismo identificador que la versión por
  // defecto). Qwen2.5-Coder 0.5b da «398MB» y 1.5b «986MB»: se apuntan redondeados hacia arriba (0,4 y 1 GB).
  // Qwen3-Coder-Next no tiene etiqueta de tamaño: «80b» sale de su página («80B total parameters, 3B active»).
  { familia: 'Qwen2.5-Coder', autor: 'Alibaba', tamano: '0.5b', orden: 'ollama run qwen2.5-coder:0.5b', ollama: 0.4, cuant: q4, contexto: '32K', imagen: false, programar: true },
  { familia: 'Qwen2.5-Coder', autor: 'Alibaba', tamano: '1.5b', orden: 'ollama run qwen2.5-coder:1.5b', ollama: 1, cuant: q4, contexto: '32K', imagen: false, programar: true },
  { familia: 'Qwen2.5-Coder', autor: 'Alibaba', tamano: '3b', orden: 'ollama run qwen2.5-coder:3b', ollama: 1.9, cuant: q4, contexto: '32K', imagen: false, programar: true },
  { familia: 'Qwen2.5-Coder', autor: 'Alibaba', tamano: '7b', orden: 'ollama run qwen2.5-coder:7b', ollama: 4.7, lm: 4.3, lmFicha: 'qwen/qwen2.5-coder-7b', cuant: q4, contexto: '32K', imagen: false, programar: true },
  { familia: 'Qwen2.5-Coder', autor: 'Alibaba', tamano: '14b', orden: 'ollama run qwen2.5-coder:14b', ollama: 9, lm: 8.4, lmFicha: 'qwen/qwen2.5-coder-14b', cuant: q4, contexto: '32K', imagen: false, programar: true },
  { familia: 'Qwen2.5-Coder', autor: 'Alibaba', tamano: '32b', orden: 'ollama run qwen2.5-coder:32b', ollama: 20, lm: 18.7, lmFicha: 'qwen/qwen2.5-coder-32b', cuant: q4, contexto: '32K', imagen: false, programar: true },
  { familia: 'Qwen3-Coder', autor: 'Alibaba', tamano: '30b', orden: 'ollama run qwen3-coder:30b', ollama: 19, lm: 15, lmFicha: 'qwen/qwen3-coder-30b', cuant: q4, contexto: '256K', imagen: false, programar: true },
  { familia: 'Qwen3-Coder-Next', autor: 'Alibaba', tamano: '80b', orden: 'ollama run qwen3-coder-next', ollama: 52, lm: 42, lmFicha: 'qwen/qwen3-coder-next', cuant: q4, contexto: '256K', imagen: false, programar: true },
  { familia: 'Devstral Small 2', autor: 'Mistral AI', tamano: '24b', orden: 'ollama run devstral-small-2:24b', ollama: 15, lm: 16.3, lmFicha: 'mistralai/devstral-small-2-2512', oficial: { quien: 'LM Studio', grafica: 24, mac: 32 }, cuant: q4, contexto: '384K', imagen: true, programar: true, nota: 'LM Studio lo propone para una gráfica RTX 4090 (24 GB) o un Mac de 32 GB.' },
  // Añadidos el 22-12-2026: modelos con ficha en Ollama y, salvo LFM3, también en LM Studio.
  { familia: 'Qwen 3.8', autor: 'Alibaba', tamano: '27b', orden: 'ollama run qwen3.8:27b', ollama: 18, ollamaMac: 19, lm: 16.1, lmFicha: 'qwen/qwen3.8-27b', cuant: q4, contexto: '256K', imagen: true },
  { familia: 'Granite 4.1', autor: 'IBM', tamano: '3b', orden: 'ollama run granite4.1:3b', ollama: 2.1, lm: 2.1, lmFicha: 'ibm/granite-4.1-3b', cuant: q4, contexto: '128K', imagen: false },
  { familia: 'Granite 4.1', autor: 'IBM', tamano: '8b', orden: 'ollama run granite4.1:8b', ollama: 5.3, lm: 5.3, lmFicha: 'ibm/granite-4.1-8b', cuant: q4, contexto: '128K', imagen: false },
  { familia: 'Granite 4.1', autor: 'IBM', tamano: '30b', orden: 'ollama run granite4.1:30b', ollama: 17, lm: 17.5, lmFicha: 'ibm/granite-4.1-30b', cuant: q4, contexto: '128K', imagen: false },
  { familia: 'LFM3', autor: 'Liquid AI', tamano: '1.7b', orden: 'ollama run lfm3:1.7b', ollama: 1.1, ollamaMac: 1.7, cuant: q4, contexto: '256K', imagen: false },
  // Vista previa del 17-12-2026. La tabla de Ollama pone solo «Text», pero su texto dice «It reads text and images».
  { familia: 'Mistral 5 Nano', autor: 'Mistral AI', tamano: '95b-a7b', orden: 'ollama run mistral-5-nano:95b-a7b', ollama: 53, ollamaMac: 54, lm: 55.2, lmFicha: 'mistralai/mistral-5-nano-preview', cuant: q4, contexto: '1M', imagen: true, nota: 'Es una vista previa. La tabla de Ollama pone solo texto, pero su descripción dice que lee imágenes.' },
  // Su ficha: «Meta’s new open model for coding and agents»; «Runs on a 24 GB GPU (RTX 4090 […]) or a 32 GB Mac».
  { familia: 'Muse Glimmer 1.5', autor: 'Meta', tamano: '30b', orden: 'ollama run muse-glimmer-1.5:30b', ollama: 19, lm: 17.4, lmFicha: 'meta/muse-glimmer-1.5', oficial: { quien: 'Ollama', grafica: 24, mac: 32 }, cuant: 'Q4_K_S', contexto: '1M', imagen: true, programar: true, nota: 'Ollama dice que funciona en una gráfica de 24 GB o en un Mac de 32 GB.' },
];

export const modelos: ModeloLocal[] = lista;

/** Familias en el orden del filtro de la página (primero las que se proponen para empezar; las de programar, al final). */
export const familias = [...new Set([
  ...modelos.filter((m) => m.paraEmpezar),
  ...modelos.filter((m) => !m.paraEmpezar && !m.programar),
  ...modelos.filter((m) => m.programar),
].map((m) => m.familia))];

/**
 * Margen que se deja libre para el sistema y los demás programas. NO es una cifra oficial: es la regla prudente de
 * Decodifica, y la página lo dice así. Ninguna fuente oficial da un margen exacto.
 */
export const margenSistemaGb = 4;

/**
 * Margen que se deja libre en la memoria de la gráfica, de colchón. No cubre un contexto largo (Ollama: pide más memoria).
 * Tampoco es oficial: regla prudente de Decodifica, dicha así en la página (juez de fuentes, 02-11-2026).
 */
export const margenGraficaGb = 1;

/**
 * Móvil: los mismos datos que la guía /blog/ia-movil-sin-internet/ (Google AI Edge Gallery y AnythingLLM, consultados el
 * 22-12-2026; sus fuentes están allí). Si cambia la guía, se cambia aquí. `ram`: memoria desde la que encaja.
 * `descarga`, en GB enteros: en AnythingLLM, el catálogo y los archivos no dan los mismos decimales (2,2 y 2,0; 3,8 y 3,5).
 */
export interface ModeloMovil { modelo: string; ram: number; descarga: number; app: string; nota: string }
export const modelosMovil: ModeloMovil[] = [
  { modelo: 'Qwen 3.5 0.8B («Ligero»)', ram: 4, descarga: 1, app: 'AnythingLLM', nota: 'Va justo: tareas muy simples.' },
  { modelo: 'Qwen 3.5 2B («Equilibrado»)', ram: 6, descarga: 2, app: 'AnythingLLM', nota: 'También cabe Gemma 4 E2B, en su versión comprimida.' },
  { modelo: 'Gemma 4 E2B', ram: 8, descarga: 3, app: 'Google AI Edge Gallery', nota: 'Mínimo de memoria fijado por Google.' },
  { modelo: 'Qwen 3.5 4B («Potente»)', ram: 8, descarga: 4, app: 'AnythingLLM', nota: 'El mayor de los tres que ofrece la aplicación.' },
  { modelo: 'Gemma 4 E4B', ram: 12, descarga: 4, app: 'Google AI Edge Gallery', nota: 'Mínimo de memoria fijado por Google.' },
];

export const fuentes = [
  { nombre: 'Biblioteca de Ollama: gemma4 (tamaños y cifra en GB)', url: 'https://ollama.com/library/gemma4/tags' },
  { nombre: 'Biblioteca de Ollama: qwen3.5 (tamaños y cifra en GB)', url: 'https://ollama.com/library/qwen3.5/tags' },
  { nombre: 'Biblioteca de Ollama: qwen4 (tamaño y cifra en GB)', url: 'https://ollama.com/library/qwen4/tags' },
  { nombre: 'Biblioteca de Ollama: gpt-oss (tamaños, cifra en GB y memoria en la que funciona)', url: 'https://ollama.com/library/gpt-oss' },
  { nombre: 'Biblioteca de Ollama: llama3.2 (tamaños, cifra y cuantización)', url: 'https://ollama.com/library/llama3.2/tags' },
  { nombre: 'Biblioteca de Ollama: llama3.1 (tamaños, cifra y cuantización)', url: 'https://ollama.com/library/llama3.1/tags' },
  { nombre: 'Biblioteca de Ollama: deepseek-r1 (tamaños, cifra, cuantización y modelo de base)', url: 'https://ollama.com/library/deepseek-r1/tags' },
  { nombre: 'Biblioteca de Ollama: ministral-3 (tamaños, cifra y cuantización)', url: 'https://ollama.com/library/ministral-3/tags' },
  { nombre: 'Biblioteca de Ollama: mistral-small3.2 (cifra y cuantización)', url: 'https://ollama.com/library/mistral-small3.2/tags' },
  { nombre: 'Biblioteca de Ollama: phi4-mini (cifra y cuantización)', url: 'https://ollama.com/library/phi4-mini/tags' },
  { nombre: 'Biblioteca de Ollama: phi4 (cifra y cuantización)', url: 'https://ollama.com/library/phi4/tags' },
  { nombre: 'Biblioteca de Ollama: qwen2.5-coder (tamaños, cifra, contexto y cuantización)', url: 'https://ollama.com/library/qwen2.5-coder/tags' },
  { nombre: 'Biblioteca de Ollama: qwen3-coder (cifra, contexto y parámetros)', url: 'https://ollama.com/library/qwen3-coder' },
  { nombre: 'Biblioteca de Ollama: qwen3-coder-next (cifra, contexto, cuantización y 80.000 millones de parámetros)', url: 'https://ollama.com/library/qwen3-coder-next' },
  { nombre: 'Biblioteca de Ollama: devstral-small-2 (cifra, contexto, lectura de imágenes y versión de Ollama que pide)', url: 'https://ollama.com/library/devstral-small-2' },
  { nombre: 'Biblioteca de Ollama: qwen3.8 (cifra y contexto)', url: 'https://ollama.com/library/qwen3.8/tags' },
  { nombre: 'Biblioteca de Ollama: muse-glimmer-1.5 (cifra, contexto y equipo que nombra)', url: 'https://ollama.com/library/muse-glimmer-1.5' },
  { nombre: 'Biblioteca de Ollama: mistral-5-nano (cifra, contexto y vista previa)', url: 'https://ollama.com/library/mistral-5-nano' },
  { nombre: 'Biblioteca de Ollama: granite4.1 (tamaños, cifra, cuantización e idiomas)', url: 'https://ollama.com/library/granite4.1' },
  { nombre: 'Biblioteca de Ollama: lfm3 (cifra, contexto e idiomas)', url: 'https://ollama.com/library/lfm3' },
  { nombre: 'Biblioteca de Ollama: gemma4:e2b (las dos versiones de una misma etiqueta: «mlx» y «llamacpp»)', url: 'https://ollama.com/library/gemma4:e2b' },
  { nombre: 'Blog de Ollama: MLX en los Mac con chip Apple', url: 'https://ollama.com/blog/mlx-performance' },
  { nombre: 'Blog de Ollama: llama.cpp, que se suma a MLX y abarca más equipos', url: 'https://ollama.com/blog/improved-performance-and-model-support-with-gguf' },
  { nombre: 'Fichas de modelos de LM Studio («Minimum system memory»; cada cifra de la tabla enlaza a la suya)', url: 'https://lmstudio.ai/models' },
  { nombre: 'LM Studio: Qwen4 (por qué pide menos memoria de lo que pesa)', url: 'https://lmstudio.ai/models/qwen4' },
  { nombre: 'Archivos de Qwen 4 para LM Studio en Hugging Face (36 GB en Q4_K_M)', url: 'https://huggingface.co/lmstudio-community/Qwen4-35B-A3B-GGUF/tree/main' },
  { nombre: 'LM Studio: System Requirements (memoria, procesador y gráfica recomendados)', url: 'https://lmstudio.ai/docs/app/system-requirements' },
  { nombre: 'LM Studio Docs: Download an LLM (qué significa la «Q» y qué versión elegir)', url: 'https://lmstudio.ai/docs/app/basics/download-model' },
  { nombre: 'LM Studio Docs: lms load (calcular la memoria sin cargar el modelo; reparto entre gráfica y memoria)', url: 'https://lmstudio.ai/docs/cli/local-models/load' },
  { nombre: 'LM Studio Docs: Welcome (en los Mac con chip Apple también usa MLX)', url: 'https://lmstudio.ai/docs/app' },
  { nombre: 'Ollama Docs: FAQ (cómo saber si el modelo cabe en la gráfica o pasa al procesador)', url: 'https://docs.ollama.com/faq' },
  { nombre: 'Ollama: Download (los modelos grandes van lentos sin una gráfica potente)', url: 'https://ollama.com/download' },
  { nombre: 'Ollama Docs: Context length (contexto por defecto según la memoria de la gráfica; 64.000 para programar)', url: 'https://docs.ollama.com/context-length' },
  { nombre: 'Ollama Docs: macOS (requisitos; chip Apple con procesador y gráfica; Mac con Intel, solo el procesador)', url: 'https://docs.ollama.com/macos' },
  { nombre: 'Ollama Docs: Windows (controlador, espacio en disco y cómo cambiar dónde se guardan los modelos)', url: 'https://docs.ollama.com/windows' },
  { nombre: 'Ollama Docs: CLI (las órdenes para ver y borrar modelos)', url: 'https://docs.ollama.com/cli' },
  { nombre: 'Ollama Docs: Hardware support (gráficas NVIDIA y AMD compatibles; otras, con Vulkan)', url: 'https://docs.ollama.com/gpu' },
];
