// Datos y cuentas de la herramienta /herramientas/cuanta-agua-gasta-la-ia/ (prototipo del 22-12-2026,
// docs/plan-enero-marzo-2027.md). Cada cifra sale de lo que publica la propia empresa o de un estudio, abierto el día
// de `consultado`. Si nadie la publica, no se calcula. La página y el navegador usan las mismas funciones de aquí.
//
// Cuándo revisarlo: cuando OpenAI, Google, Microsoft o Mistral publiquen cifras nuevas (Google suele sacar su informe
// ambiental una vez al año) o cuando otra empresa publique las suyas.

export const consultado = '2026-12-22';

/** Los dos números que da la fuente por pregunta. Si solo da uno, los dos son iguales. */
export type Rango = readonly [min: number, max: number];

export interface PorPregunta {
  /** Electricidad, en vatios hora. */
  luz?: Rango;
  /** Agua que gasta el centro de datos, en mililitros. */
  centro?: Rango;
  /** Agua que gastan las centrales que producen esa electricidad, en mililitros. */
  centrales?: Rango;
  /** Agua de todo el ciclo, sin separar (así la publica Mistral), en mililitros. */
  ciclo?: Rango;
}

export interface Ia {
  id: string;
  /** Lo que se ve en el desplegable. */
  opcion: string;
  /** Cómo se nombra dentro de una frase. */
  nombre: string;
  /** De quién es la cifra. */
  origen: string;
  normal: PorPregunta;
  /** Solo si se publica cuánto gastan las tareas largas en luz y en agua. */
  larga?: PorPregunta;
  /** La media de todas las consultas, si se publica: la suben las tareas muy largas. */
  media?: PorPregunta;
  co2: string;
  datosDe: string;
  mide: string;
  noMide: string;
  aviso: string;
  url: string;
}

const uno = (n: number): Rango => [n, n];

export const urls = {
  openai: 'https://cdn.openai.com/pdf/inference-energy-and-water-use.pdf',
  google: 'https://cloud.google.com/blog/products/infrastructure/measuring-the-environmental-impact-of-ai-inference',
  googleEstudio: 'https://arxiv.org/abs/2508.15734',
  microsoft: 'https://www.microsoft.com/en-us/microsoft-cloud/blog/2026/06/15/scaling-ai-with-8-to-20x-energy-efficiency/',
  microsoftEstudio: 'https://arxiv.org/abs/2509.20241',
  mistral: 'https://mistral.ai/news/our-contribution-to-a-global-environmental-standard-for-ai/',
  vibe: 'https://help.mistral.ai/en/articles/682992-le-chat-is-now-vibe',
  botella: 'https://arxiv.org/abs/2304.03271',
  imagenes: 'https://arxiv.org/abs/2311.16863',
  videos: 'https://arxiv.org/abs/2509.19222',
  waterlens: 'https://waterlens.ai/data/',
  miteco: 'https://www.miteco.gob.es/content/dam/miteco/es/cambio-climatico/temas/educacion-formacion-sensibilizacion-del-publico/fichas-ahorro-agua_tcm30-171552.pdf',
  eras: 'https://www.argentina.gob.ar/eras/cuidado-del-agua',
  epa: 'https://www.epa.gov/energy/greenhouse-gas-equivalencies-calculator-calculations-and-references',
} as const;

export const ias: Ia[] = [
  {
    id: 'chatgpt',
    opcion: 'ChatGPT',
    nombre: 'ChatGPT',
    origen: 'OpenAI',
    // Mediana de la tabla 1. Centrales: sin contar y contando el agua que se evapora en los embalses.
    normal: { luz: uno(0.33), centro: uno(0.002), centrales: [0.55, 0.91] },
    // Percentil 90 de la misma tabla: solo una de cada diez consultas gasta más.
    larga: { luz: uno(2.7), centro: uno(1.0), centrales: [4.9, 11] },
    media: { luz: uno(2.9), centro: uno(0.97), centrales: [5.7, 11] },
    co2: '0,15 g (solo EE. UU.)',
    datosDe: 'julio de 2026',
    mide: 'Todo lo que gasta el centro de datos: servidores, refrigeración y equipos en espera. Mezcla texto, imagen y audio, de ChatGPT y de Codex.',
    noMide: 'No cuenta fabricar los servidores, construir el centro, entrenar el modelo ni tu aparato.',
    aviso: 'Son cifras de la propia OpenAI, de julio de 2026, con ChatGPT y Codex (su IA para programar) juntos. Una persona de fuera revisó el método, pero no vio los datos. El agua de las centrales solo está calculada para Estados Unidos.',
    url: urls.openai,
  },
  {
    id: 'gemini',
    opcion: 'Gemini',
    nombre: 'Gemini',
    origen: 'Google',
    normal: { luz: uno(0.24), centro: uno(0.26) },
    co2: '0,03 g',
    datosDe: 'mayo de 2025',
    mide: 'Una pregunta de texto en la aplicación de Gemini: servidores, refrigeración y equipos en espera.',
    noMide: 'No cuenta el agua de las centrales eléctricas, el entrenamiento ni tu aparato.',
    aviso: 'La cifra es de mayo de 2025 y solo de preguntas de texto. Google avisa de que nadie independiente la ha verificado.',
    url: urls.google,
  },
  {
    id: 'copilot',
    opcion: 'Copilot (solo hay una estimación de Microsoft)',
    nombre: 'una IA como las que usa Copilot',
    origen: 'Microsoft',
    // Medianas: 0,31 Wh en el estudio (arXiv) y 0,004 mL según lo cita el informe de OpenAI.
    normal: { luz: uno(0.31), centro: uno(0.004) },
    co2: 'No la da',
    datosDe: 'estimación de 2026, no una medición',
    mide: 'Un cálculo de lo que gasta una pregunta típica en modelos grandes, no una medición de Copilot. La mitad de los casos queda entre 0,16 y 0,60 Wh.',
    noMide: 'Solo da la electricidad y el agua para refrigerar; la mediana del agua la cita el informe de OpenAI.',
    aviso: 'Es una estimación de la propia Microsoft para modelos grandes. No es una medición de Copilot.',
    url: urls.microsoftEstudio,
  },
  {
    id: 'mistral',
    opcion: 'Vibe, antes Le Chat (Mistral)',
    nombre: 'Le Chat, que ahora se llama Vibe',
    origen: 'Mistral',
    normal: { ciclo: uno(45) },
    co2: '1,14 g',
    datosDe: 'publicado en julio de 2025',
    mide: 'Una respuesta de 400 tokens (unas 300 palabras, según nuestra cuenta). Mete en la misma cifra parte del agua gastada antes, por ejemplo al fabricar los servidores.',
    noMide: 'No cuenta tu aparato, no dice cuánta electricidad gasta ni separa de dónde sale el agua.',
    aviso: 'La cifra es de 2025, cuando se llamaba Le Chat; hoy Vibe hace más cosas. Mistral cuenta más partes que las demás empresas: no se pueden comparar.',
    url: urls.mistral,
  },
];

/** Los asistentes de los que no hemos encontrado ninguna cifra por pregunta. */
export const sinCifra = ['Claude', 'Grok', 'Meta AI', 'DeepSeek', 'Perplexity'];

export const periodos = [
  { id: 'dia', nombre: 'Un día', frase: 'en un día', dias: 1 },
  { id: 'semana', nombre: 'Una semana', frase: 'en una semana', dias: 7 },
  { id: 'mes', nombre: 'Un mes (30 días)', frase: 'en un mes', dias: 30 },
  { id: 'anio', nombre: 'Un año (365 días)', frase: 'en un año', dias: 365 },
] as const;

export const porDefecto = { ia: 'chatgpt', normales: 10, largas: 0, periodo: 'anio' } as const;
export const maximo = 1000;

/** Medidas de la vida diaria para comparar. */
export const comparar = {
  duchaMl: 50_000, // ducha de cinco minutos: unos 50 litros (MITECO)
  movilWh: 19, // carga completa de un móvil: 0,019 kWh (EPA)
};

/** Suma de las preguntas normales y las largas durante unos días. Nunca mezcla un tipo de agua con otro. */
export function calcular(ia: Ia, normales: number, largas: number, dias: number): PorPregunta {
  const total: PorPregunta = {};
  for (const clave of ['luz', 'centro', 'centrales', 'ciclo'] as const) {
    const n = ia.normal[clave];
    if (!n) continue;
    const l = ia.larga?.[clave] ?? uno(0);
    const extra = ia.larga ? largas : 0;
    total[clave] = [(n[0] * normales + l[0] * extra) * dias, (n[1] * normales + l[1] * extra) * dias];
  }
  return total;
}

/** Dos cifras significativas: las fuentes no dan más precisión que esa. */
const redondo = (n: number) => Number(n.toPrecision(2));
const texto = (n: number) => redondo(n).toLocaleString('es-ES', { maximumSignificantDigits: 2, useGrouping: 'always' } as Intl.NumberFormatOptions);

// El espacio que no se parte (\u00a0) evita que el número quede en una línea y su unidad en la siguiente.
function conUnidad([min, max]: Rango, pequena: string, grande: string): string {
  // La unidad la manda el valor más alto, para no escribir «900 mL y 1,2 L».
  const enGrande = redondo(max) >= 1000;
  const f = enGrande ? 1000 : 1;
  const unidad = enGrande ? grande : pequena;
  const a = texto(min / f);
  const b = texto(max / f);
  if (a !== b) return `${a} a ${b}\u00a0${unidad}`;
  return b === '1' && unidad === 'litros' ? '1\u00a0litro' : `${b}\u00a0${unidad}`;
}

export const textoLuz = (r: Rango) => conUnidad(r, 'Wh', 'kWh');
export const textoAgua = (r: Rango) => conUnidad(r, 'mL', 'litros');

/** El agua en una frase, con cada tipo por separado: sirve para la tabla y para copiar el resultado. */
export function textoAguas(p: PorPregunta): string {
  const partes: string[] = [];
  if (p.centro) partes.push(`${textoAgua(p.centro)} en el centro de datos`);
  if (p.centrales) partes.push(`${textoAgua(p.centrales)} en las centrales eléctricas (datos de EE. UU.)`);
  if (p.ciclo) partes.push(`${textoAgua(p.ciclo)} en todo el ciclo, sin separar`);
  return partes.join('; ');
}

/** Compara con algo conocido. Si hay dos números, usa el alto y lo dice. */
function comparado([min, max]: Rango, medida: number, una: string, varias: string): string {
  const n = max / medida;
  if (n === 0) return '';
  if (n < 0.01) return `menos del 1\u00a0% de ${una}`;
  const cual = min === max ? '' : 'con el número alto, ';
  if (n < 0.95) return `${cual}un ${texto(n * 100)}\u00a0% de ${una}`;
  return cual + (redondo(n) === 1 ? una : `${texto(n)} ${varias}`);
}

/** Lo mismo, si todas las consultas fueran como la media de la empresa. */
export function siFueraLaMedia(ia: Ia, preguntas: number, dias: number): string {
  if (!ia.media || !preguntas) return '';
  const t = calcular({ ...ia, normal: ia.media, larga: undefined }, preguntas, 0, dias);
  return `Si todas fueran como la media de ${ia.origen}, que suben mucho las tareas largas, serían ${textoLuz(t.luz!)} de electricidad y, de agua, ${textoAguas(t).replace('; ', ' y ')}.`;
}

/** «63 cargas completas de móvil» */
export const comoCargas = (r: Rango) => comparado(r, comparar.movilWh, 'una carga completa de móvil', 'cargas completas de móvil');

/** «con el número alto, un 6,6 % de una ducha de cinco minutos» */
export const comoDuchas = (r: Rango) => comparado(r, comparar.duchaMl, 'una ducha de cinco minutos', 'duchas de cinco minutos');

/** Cuántas preguntas normales hacen falta para gastar el agua de una ducha. */
export function preguntasPorDucha(mlPorPregunta: Rango): string {
  const [min, max] = mlPorPregunta;
  const pocas = texto(comparar.duchaMl / max);
  return min === max ? pocas : `de ${pocas} a ${texto(comparar.duchaMl / min)}`;
}

export const faq: { q: string; a: string }[] = [
  {
    q: '¿Por qué ChatGPT gasta agua?',
    a: 'Por dos motivos. Los servidores se calientan y algunos centros de datos los enfrían evaporando agua. Además, producir electricidad también gasta agua: en las centrales térmicas y nucleares, para el vapor y para enfriar, y en las hidroeléctricas, porque se evapora en los embalses. Hay centros con circuito cerrado que casi no gastan agua en el día a día, pero pueden necesitar más electricidad.',
  },
  {
    q: '¿Qué gasta más agua, ChatGPT o Gemini?',
    a: 'Con lo publicado no se puede saber. En el centro de datos, OpenAI da 0,002 mL por pregunta típica y Google 0,26 mL, pero no miden lo mismo ni en la misma fecha: Google cuenta solo texto y sus datos son de mayo de 2025; OpenAI mezcla texto, imagen y audio y sus datos son de julio de 2026. La propia OpenAI dice que sus resultados no se pueden comparar directamente con los de Google.',
  },
  {
    q: '¿Cuánta agua gasta ChatGPT en total al día?',
    a: 'OpenAI no lo dice en su informe: da el gasto por pregunta, no el total. Las cifras de litros al día que circulan son multiplicaciones hechas por otros. Desconfía si no explican qué gasto por pregunta usan y cuántas preguntas suponen.',
  },
  {
    q: '¿La IA contamina?',
    a: 'Sí, sobre todo por la electricidad. OpenAI calcula 0,15 gramos de CO₂ equivalente por pregunta típica en los centros de Estados Unidos que usa, Google 0,03 gramos por pregunta de texto y Mistral 1,14 gramos por respuesta. No se pueden comparar: Google descuenta la energía renovable que compra y OpenAI no; y Google y Mistral suman parte de la fabricación de los equipos y OpenAI no.',
  },
  {
    q: '¿Estas cifras valen si vivo en España o en Latinoamérica?',
    a: 'Son cifras generales de cada empresa, no de tu país: tu pregunta puede resolverse en un centro de datos de otro lugar. El agua de las centrales eléctricas y el CO₂ de OpenAI solo se han calculado para los centros de Estados Unidos que usa, y en otro país pueden ser distintos.',
  },
];

export const fuentes: { nombre: string; url: string }[] = [
  { nombre: 'OpenAI: Inference Water and Energy Use, informe técnico del 9 de diciembre de 2026 (en inglés, PDF)', url: urls.openai },
  { nombre: 'Google: cuánto gasta una pregunta de texto en Gemini, 21 de agosto de 2025 (en inglés)', url: urls.google },
  { nombre: 'Google: el estudio técnico completo, con lo que cuenta y lo que no (en inglés)', url: urls.googleEstudio },
  { nombre: 'Microsoft: resumen de su estudio en la revista Joule, 15 de junio de 2026 (en inglés)', url: urls.microsoft },
  { nombre: 'Microsoft: el estudio completo, en abierto (en inglés)', url: urls.microsoftEstudio },
  { nombre: 'Mistral: análisis de ciclo de vida con Carbone 4 y ADEME, 22 de julio de 2025 (en inglés)', url: urls.mistral },
  { nombre: 'Mistral: Le Chat ahora es Vibe (en inglés)', url: urls.vibe },
  { nombre: 'Li y otros: Making AI Less «Thirsty», el estudio de la botella de agua (en inglés)', url: urls.botella },
  { nombre: 'Luccioni y otros: Power Hungry Processing, gasto de crear textos e imágenes (en inglés)', url: urls.imagenes },
  { nombre: 'Delavande y otros: Video Killed the Energy Budget, gasto de crear vídeos (en inglés)', url: urls.videos },
  { nombre: 'WaterLens: qué publica cada empresa de IA sobre su agua y su energía (en inglés)', url: urls.waterlens },
  { nombre: 'Ministerio para la Transición Ecológica (España): fichas de ahorro de agua (PDF)', url: urls.miteco },
  { nombre: 'ERAS (Argentina): cuánta agua gastamos en casa', url: urls.eras },
  { nombre: 'EPA (Estados Unidos): cuánto gasta cargar un móvil (en inglés)', url: urls.epa },
];
