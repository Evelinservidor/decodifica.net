// Datos y reglas de la herramienta /herramientas/me-compensa-pagar/ (cola del grupo A de docs/plan-seo.md, 22-12-2026).
// Todo sale de páginas oficiales abiertas el día de `consultado`. Si una empresa no publica una cifra, se dice: no se
// estima. Las reglas del final (`evaluar`, `general`) son un criterio nuestro y la página lo avisa.
// Las IA van en orden alfabético, sin favoritas. Los datos del plan gratis se cuentan más despacio en
// src/data/planes-gratis-ia.ts: si cambia un límite o un precio, hay que cambiarlo en los dos sitios.

export const consultado = '2026-12-22';

export type TareaId = 'texto' | 'archivos' | 'imagenes' | 'video' | 'voz' | 'investigacion' | 'programar' | 'office';
export type Cuanto = 'poco' | 'mucho';
export type Marcadas = Partial<Record<TareaId, Cuanto>>;

export const tareas: { id: TareaId; nombre: string; corto: string; poco: string; mucho: string }[] = [
  { id: 'texto', nombre: 'Preguntar, escribir, resumir o traducir', corto: 'el chat de texto', poco: 'Algún rato', mucho: 'Horas, casi a diario' },
  { id: 'archivos', nombre: 'Subir archivos (PDF, fotos, hojas de cálculo)', corto: 'los archivos', poco: 'Hasta 3 al día', mucho: 'Más de 3 al día' },
  { id: 'imagenes', nombre: 'Crear imágenes', corto: 'las imágenes', poco: 'Alguna suelta', mucho: 'Muchas, casi a diario' },
  { id: 'video', nombre: 'Crear vídeos', corto: 'los vídeos', poco: 'Alguno suelto', mucho: 'A menudo' },
  { id: 'voz', nombre: 'Hablarle por voz', corto: 'la voz', poco: 'Algún rato', mucho: 'Horas, casi a diario' },
  { id: 'investigacion', nombre: 'Pedirle informes de investigación a fondo, con fuentes', corto: 'los informes de investigación', poco: 'Uno al mes', mucho: 'Varios al mes' },
  { id: 'programar', nombre: 'Programar con un agente que lee y cambia tu código', corto: 'el agente para programar', poco: 'Hasta 2 sesiones al día', mucho: 'Más, casi a diario' },
  { id: 'office', nombre: 'Usarla dentro de Word, Excel o Documentos de Google', corto: 'el uso dentro de Word, Excel o Documentos', poco: 'Alguna vez', mucho: 'A menudo' },
];

/**
 * si: gratis y sin tope según la empresa · limite: gratis con límite, sin cifra publicada (o sin decir nada del límite)
 * cifra: gratis hasta una cifra publicada · no: no entra en el gratis · no-consta: la empresa no lo dice.
 */
export type Gratis = 'si' | 'limite' | 'cifra' | 'no' | 'no-consta';

export interface Celda {
  gratis: Gratis;
  /** Lo que publica la empresa del plan gratis. */
  dato: string;
  /** Primer plan de pago que lo trae o que da más. Sin plan: no hay ninguno que lo diga. */
  plan?: string;
  /** Lo que da ese plan. */
  pago?: string;
}

export interface PlanPago {
  id: string;
  nombre: string;
  /** Precio al mes en la web oficial (o en la App Store si la web no lo da). En euros, el de España. */
  mes: number;
  moneda: 'US$' | '€';
  nota?: string;
  /** El precio al mes es el de la App Store de España: su web no enseña el de pagar mes a mes. */
  soloTienda?: boolean;
  anual?: string;
  /** Lo que sale en «Compras dentro de la app» de la App Store. */
  appEs?: string;
  appMx?: string;
}

export interface Ia {
  id: string;
  nombre: string;
  planes: PlanPago[];
  /** Resumen de una línea para la tabla: el límite del plan gratis tal como lo publica. */
  limite: string;
  tareas: Record<TareaId, Celda>;
}

export const ias: Ia[] = [
  {
    id: 'chatgpt',
    nombre: 'ChatGPT',
    planes: [
      { id: 'go', nombre: 'ChatGPT Go', mes: 8, moneda: 'US$', nota: 'puede llevar anuncios, como el gratis', appEs: '7,99 €', appMx: '129 MXN' },
      { id: 'plus', nombre: 'ChatGPT Plus', mes: 20, moneda: 'US$', nota: 'sin anuncios', appEs: '22,99 €', appMx: '399 MXN' },
    ],
    limite: 'Texto «ilimitado» con medidas contra abusos; 3 archivos al día; imágenes, voz e investigación limitadas, sin cifra.',
    tareas: {
      texto: { gratis: 'si', dato: 'Mensajes de texto «ilimitados», con medidas contra abusos.' },
      archivos: { gratis: 'cifra', dato: 'Hasta 3 archivos al día.', plan: 'go', pago: 'sin el tope de 3 al día; el general de ChatGPT es de 80 archivos cada 3 horas' },
      imagenes: { gratis: 'limite', dato: 'Limitadas, sin cifra publicada.', plan: 'go', pago: 'más imágenes, también sin cifra' },
      video: { gratis: 'no-consta', dato: 'Su página de precios no dice que cree vídeos.' },
      voz: { gratis: 'limite', dato: 'Limitada, sin cifra publicada.', plan: 'go', pago: '3 horas de voz cada 24 horas' },
      investigacion: { gratis: 'limite', dato: 'Limitada, sin cifra publicada (en Go sigue limitada).', plan: 'plus', pago: '«mayor acceso», sin cifra' },
      programar: { gratis: 'limite', dato: 'Codex limitado, en la app de escritorio (en Go sigue limitado).', plan: 'plus', pago: 'más Codex, en el escritorio, la web y el móvil' },
      office: { gratis: 'limite', dato: 'Extensiones para Word, Excel, PowerPoint y Hojas de cálculo de Google, limitadas (en Go, también).', plan: 'plus', pago: 'las mismas extensiones, sin la marca de «limitado»' },
    },
  },
  {
    id: 'claude',
    nombre: 'Claude',
    planes: [
      { id: 'pro', nombre: 'Claude Pro', mes: 20, moneda: 'US$', nota: 'precio de Estados Unidos, sin impuestos', anual: '200 US$ (17 US$ al mes)', appEs: '22,00 €', appMx: '399 MXN' },
      { id: 'max', nombre: 'Claude Max', mes: 100, moneda: 'US$', nota: 'precio de Estados Unidos, sin impuestos', appEs: '149,99 €', appMx: '2.499 MXN' },
    ],
    limite: 'Un límite cada 5 horas y otro semanal, sin cifra: depende del modelo, de la conversación y de los archivos.',
    tareas: {
      texto: { gratis: 'limite', dato: 'Límite cada 5 horas y otro semanal, sin cifra publicada.', plan: 'pro', pago: 'al menos 5 veces más uso que el gratis en cada sesión de 5 horas' },
      archivos: { gratis: 'limite', dato: 'Hasta 20 archivos por chat, dentro de tu límite de uso: cuanto más grandes, antes llegas.', plan: 'pro', pago: 'al menos 5 veces más uso que el gratis en cada sesión de 5 horas' },
      imagenes: { gratis: 'no', dato: 'No crea fotos ni ilustraciones (sí diagramas y gráficos).' },
      video: { gratis: 'no-consta', dato: 'Su página de precios no dice que cree vídeos.' },
      voz: { gratis: 'limite', dato: 'En todos los planes; cuenta para tu límite de uso.', plan: 'pro', pago: 'al menos 5 veces más uso que el gratis en cada sesión de 5 horas' },
      investigacion: { gratis: 'no', dato: 'Investigación no entra en el gratis.', plan: 'pro', pago: 'Investigación incluida' },
      programar: { gratis: 'no', dato: 'Claude Code no entra en el gratis.', plan: 'pro', pago: 'Claude Code incluido' },
      office: { gratis: 'no', dato: 'Claude para Microsoft 365 no entra en el gratis.', plan: 'pro', pago: 'Claude para Microsoft 365 incluido' },
    },
  },
  {
    id: 'copilot',
    nombre: 'Copilot',
    planes: [
      { id: 'personal', nombre: 'Microsoft 365 Personal', mes: 10, moneda: '€', anual: '99 €', appEs: '10,00 €', appMx: '184 MXN' },
      { id: 'premium', nombre: 'Microsoft 365 Premium', mes: 22, moneda: '€', anual: '219 €', appEs: '22,00 €', appMx: '375 MXN' },
    ],
    limite: '«Sujeta a la capacidad disponible y a ciertos límites», sin cifra.',
    tareas: {
      texto: { gratis: 'limite', dato: 'Con límites, sin cifra publicada.', plan: 'personal', pago: 'más chat que el gratis; no dice cuánto' },
      archivos: { gratis: 'limite', dato: 'Con límites, sin cifra publicada.', plan: 'personal', pago: 'límites más altos que el gratis; no dice cuánto' },
      imagenes: { gratis: 'limite', dato: 'Con límites, sin cifra publicada.', plan: 'personal', pago: 'más imágenes que el gratis; no dice cuántas' },
      video: { gratis: 'no-consta', dato: 'Su página de planes no dice que cree vídeos.' },
      voz: { gratis: 'limite', dato: 'Con límites, sin cifra publicada (en Personal, uso «estándar»).', plan: 'premium', pago: 'más uso de voz que Personal; no dice cuánto' },
      investigacion: { gratis: 'no', dato: 'Deep Research se retiró de la app gratis el 18-08-2026.', plan: 'premium', pago: 'el agente Researcher (en Personal no está)' },
      programar: { gratis: 'no', dato: 'Su función «Code» sale como «próximamente», y solo para Premium y Pro. GitHub Copilot es otro producto y no lo hemos mirado.' },
      office: { gratis: 'no', dato: 'Copilot dentro de Word, Excel y PowerPoint es para suscriptores.', plan: 'personal', pago: 'Copilot en Word, Excel, PowerPoint y Outlook' },
    },
  },
  {
    id: 'deepseek',
    nombre: 'DeepSeek',
    planes: [],
    limite: 'No publica límites ni ningún plan de pago para el chat.',
    tareas: {
      texto: { gratis: 'limite', dato: 'Gratis; no publica si hay límite.' },
      archivos: { gratis: 'limite', dato: 'Gratis; no publica si hay límite.' },
      imagenes: { gratis: 'no-consta', dato: 'Sus páginas no dicen que cree imágenes.' },
      video: { gratis: 'no-consta', dato: 'Sus páginas no dicen que cree vídeos.' },
      voz: { gratis: 'limite', dato: 'Gratis; no publica si hay límite.' },
      investigacion: { gratis: 'no-consta', dato: 'Busca en internet, pero no habla de informes de investigación.' },
      programar: { gratis: 'no-consta', dato: 'Tiene una app para agentes (DeepSeek Harness); no hemos encontrado si usarla es gratis.' },
      office: { gratis: 'no-consta', dato: 'No dice nada.' },
    },
  },
  {
    id: 'duckai',
    nombre: 'Duck.ai',
    planes: [
      { id: 'plus', nombre: 'DuckDuckGo Plus', mes: 9.99, moneda: 'US$', nota: 'incluye una VPN; no se vende en Latinoamérica según su lista de países', anual: '99,99 US$', appEs: '9,99 €' },
    ],
    limite: 'Un límite diario, sin cifra; también en imágenes y en voz.',
    tareas: {
      texto: { gratis: 'limite', dato: 'Límite diario, sin cifra publicada.', plan: 'plus', pago: 'límites más altos y modelos más avanzados; no dice cuánto' },
      archivos: { gratis: 'limite', dato: 'Se pueden subir; no dice cuántos.', plan: 'plus', pago: 'límites más altos; no dice cuánto' },
      imagenes: { gratis: 'limite', dato: 'Límite diario, sin cifra publicada.', plan: 'plus', pago: 'más imágenes; no dice cuántas' },
      video: { gratis: 'no-consta', dato: 'Su ayuda no dice que cree vídeos.' },
      voz: { gratis: 'limite', dato: 'Límite diario, sin cifra publicada.', plan: 'plus', pago: 'límites más altos; no dice cuánto' },
      investigacion: { gratis: 'no-consta', dato: 'Su ayuda no habla de informes de investigación.' },
      programar: { gratis: 'no-consta', dato: 'Su ayuda no habla de agentes para programar.' },
      office: { gratis: 'no-consta', dato: 'No dice nada.' },
    },
  },
  {
    id: 'gemini',
    nombre: 'Gemini',
    planes: [
      { id: 'plus', nombre: 'Google AI Plus', mes: 4.99, moneda: '€', appEs: '4,99 €', appMx: '99 MXN' },
      { id: 'pro', nombre: 'Google AI Pro', mes: 21.99, moneda: '€', appEs: '21,99 €', appMx: '395 MXN' },
    ],
    limite: '«Límites estándar» cada 5 horas y por semana, sin cifra; gasta más cuanto más complicada es la petición.',
    tareas: {
      texto: { gratis: 'limite', dato: '«Límites estándar» cada 5 horas y por semana, sin cifra.', plan: 'plus', pago: 'el doble de uso que el gratis' },
      archivos: { gratis: 'limite', dato: 'Hasta 10 por petición, dentro de tu límite de uso.', plan: 'plus', pago: 'el doble de uso que el gratis' },
      imagenes: { gratis: 'limite', dato: 'Con Nano Banana 3, dentro de tu límite de uso.', plan: 'plus', pago: 'el doble de uso que el gratis' },
      video: { gratis: 'no', dato: 'En la app de Gemini no entra en el gratis. Google Flow, su estudio para escenas, tiene acceso gratis, pero no aclara si ahí creas vídeos sin pagar.', plan: 'plus', pago: 'creación de vídeo incluida' },
      voz: { gratis: 'limite', dato: 'Gemini Live incluido, sin cifra publicada.', plan: 'plus', pago: 'el doble de uso que el gratis' },
      investigacion: { gratis: 'limite', dato: 'Deep Research incluido; gasta mucho límite y puede no estar en horas de mucha demanda.', plan: 'plus', pago: 'el doble de uso que el gratis' },
      programar: { gratis: 'no-consta', dato: 'Su página de planes nombra Google Antigravity desde AI Pro; del gratis no dice nada.', plan: 'pro', pago: 'Google Antigravity con límites «de nivel inicial»' },
      office: { gratis: 'no', dato: 'Gemini dentro de Gmail es de pago desde AI Plus; dentro de Documentos, desde AI Pro.', plan: 'pro', pago: 'Gemini en Gmail, Documentos y otras' },
    },
  },
  {
    id: 'grok',
    nombre: 'Grok',
    planes: [
      { id: 'plus', nombre: 'Grok Plus', mes: 8, moneda: 'US$', nota: 'sin impuestos' },
      { id: 'premium', nombre: 'Grok Premium', mes: 30, moneda: 'US$', nota: 'sin impuestos' },
    ],
    limite: '«Limitado», sin cifra. Su página de precios dice que se renueva cada semana; su ayuda, que el gratis tiene límites aparte en el chat y la voz.',
    tareas: {
      texto: { gratis: 'limite', dato: '«Limitado», sin cifra publicada.', plan: 'plus', pago: 'chat incluido, con uso «básico»' },
      archivos: { gratis: 'no-consta', dato: 'Dice que lee documentos, pero no en qué plan.' },
      imagenes: { gratis: 'limite', dato: '«Limitado», sin cifra publicada.', plan: 'plus', pago: 'crear imágenes incluido' },
      video: { gratis: 'no', dato: 'No entra en el gratis ni en Plus.', plan: 'premium', pago: 'crear vídeos incluido' },
      voz: { gratis: 'limite', dato: 'Su ayuda dice que el gratis tiene límite de voz, sin dar la cifra.', plan: 'plus', pago: 'la voz gasta de la bolsa de uso semanal del plan' },
      investigacion: { gratis: 'no-consta', dato: 'Su página de planes no habla de informes de investigación.' },
      programar: { gratis: 'limite', dato: 'Grok Build «limitado», sin cifra publicada.', plan: 'plus', pago: 'Grok Build incluido, con uso «básico»' },
      office: { gratis: 'no-consta', dato: 'No dice nada.' },
    },
  },
  {
    id: 'mistral',
    nombre: 'Mistral Vibe',
    planes: [
      { id: 'pro', nombre: 'Mistral Vibe Pro', mes: 18.14, moneda: '€', nota: 'con impuestos', appEs: '17,99 €', appMx: '299 MXN' },
    ],
    limite: 'Mensajes, búsquedas y documentos «limitados», sin cifra; para programar, 2 sesiones al día en la web.',
    tareas: {
      texto: { gratis: 'limite', dato: 'Mensajes y búsquedas limitados, sin cifra.', plan: 'pro', pago: 'hasta 6 veces más mensajes y 5 veces más búsquedas' },
      archivos: { gratis: 'limite', dato: 'Subida de documentos limitada, sin cifra.', plan: 'pro', pago: 'hasta 15 GB de documentos' },
      imagenes: { gratis: 'limite', dato: 'Creación de imágenes «básica», sin cifra.', plan: 'pro', pago: 'hasta 40 veces más imágenes' },
      video: { gratis: 'no-consta', dato: 'Su página de precios no dice que cree vídeos.' },
      voz: { gratis: 'limite', dato: 'En todos los planes; no publica si hay límite.' },
      investigacion: { gratis: 'no-consta', dato: 'Su página de precios dice que Pro da «más» informes de investigación; no aclara cuántos da el gratis, ni si los da.', plan: 'pro', pago: 'más informes, sin cifra' },
      programar: { gratis: 'cifra', dato: 'Hasta 2 sesiones al día en la web, «donde el acceso esté activado».', plan: 'pro', pago: 'hasta 100 sesiones al día' },
      office: { gratis: 'no-consta', dato: 'No dice que funcione dentro de Word o Documentos. Crear hojas de cálculo y presentaciones es de Pro.' },
    },
  },
  {
    id: 'perplexity',
    nombre: 'Perplexity',
    planes: [
      { id: 'pro', nombre: 'Perplexity Pro', mes: 22, moneda: '€', soloTienda: true, nota: 'su web solo enseña el precio con pago anual', anual: '17 US$ al mes', appEs: '22,00 €', appMx: '399 MXN' },
    ],
    limite: 'Búsquedas básicas «prácticamente ilimitadas»; 3 búsquedas Pro al día; archivos con cupo semanal, sin cifra.',
    tareas: {
      texto: { gratis: 'si', dato: 'Búsquedas básicas «prácticamente ilimitadas» (las Pro, más a fondo, 3 al día).' },
      archivos: { gratis: 'limite', dato: 'Hasta 25 MB por archivo, con un cupo semanal sin cifra publicada.', plan: 'pro', pago: 'más cupo, sin cifra, y hasta 50 MB por archivo' },
      imagenes: { gratis: 'no', dato: 'Crear imágenes no entra en el gratis.', plan: 'pro', pago: 'crear imágenes incluido' },
      video: { gratis: 'no', dato: 'Crear vídeos no entra en el gratis.', plan: 'pro', pago: 'acceso «limitado» a crear vídeos' },
      voz: { gratis: 'no-consta', dato: 'En la web y el Mac, la voz es de pago; de la app del móvil no dice el plan.', plan: 'pro', pago: 'modo de voz en la web y el Mac' },
      investigacion: { gratis: 'no-consta', dato: 'Su tabla de planes dice 1 informe al mes; otra página suya solo nombra los planes de pago.', plan: 'pro', pago: 'informes con un límite mensual, sin cifra' },
      programar: { gratis: 'no-consta', dato: 'Crear apps sencillas entra en Pro; de cambiar tu propio código no dice nada.' },
      office: { gratis: 'no-consta', dato: 'No hemos encontrado que lo diga.' },
    },
  },
];

// ---------------------------------------------------------------------------------------------------------------------
// Reglas (criterio nuestro, explicado en la página). Las usan la calculadora y las tablas, para que digan lo mismo.
// ---------------------------------------------------------------------------------------------------------------------

export type Veredicto = 'basta' | 'prueba' | 'paga' | 'duda' | 'no';

export interface Linea { tarea: TareaId; veredicto: Veredicto; celda: Celda; plan?: PlanPago }
/** `siguiente`: plan más alto que haría falta si, ya pagando `plan`, te corta un límite sin cifra publicada. */
export interface Resultado { ia: Ia; veredicto: Veredicto; plan?: PlanPago; siguiente?: PlanPago; lineas: Linea[] }

const planDe = (ia: Ia, id?: string) => ia.planes.find((p) => p.id === id);

/** Una tarea en una IA, según cuánto la haces. */
function veredictoTarea(celda: Celda, cuanto: Cuanto): Veredicto {
  if (celda.gratis === 'si') return 'basta';
  if (celda.gratis === 'limite') return cuanto === 'poco' ? 'basta' : 'prueba';
  if (celda.gratis === 'cifra') return cuanto === 'poco' ? 'basta' : 'paga';
  if (celda.gratis === 'no') return celda.plan ? 'paga' : 'no';
  return 'duda';
}

/** El plan más alto de la lista (los planes de cada IA van de menos a más). */
function mayor(ia: Ia, lineas: Linea[]): PlanPago | undefined {
  return ia.planes.filter((p) => lineas.some((l) => l.plan?.id === p.id)).pop();
}

export function evaluar(ia: Ia, marcadas: Marcadas): Resultado {
  const lineas: Linea[] = tareas
    .filter((t) => marcadas[t.id])
    .map((t) => {
      const celda = ia.tareas[t.id];
      return { tarea: t.id, celda, veredicto: veredictoTarea(celda, marcadas[t.id] as Cuanto), plan: planDe(ia, celda.plan) };
    });
  const con = (v: Veredicto) => lineas.filter((l) => l.veredicto === v);
  const dudas = con('duda');
  if (con('no').length) return { ia, veredicto: 'no', lineas };
  if (dudas.some((l) => !l.plan)) return { ia, veredicto: 'duda', lineas };
  // Un plan de pago cubre también las tareas que no quedan claras en el gratis, si lo dice de ese plan.
  if (con('paga').length) {
    const plan = mayor(ia, [...con('paga'), ...dudas]);
    const techo = mayor(ia, con('prueba'));
    return { ia, veredicto: 'paga', plan, siguiente: plan && techo && techo.mes > plan.mes ? techo : undefined, lineas };
  }
  if (dudas.length) return { ia, veredicto: 'duda', plan: mayor(ia, dudas), lineas };
  if (con('prueba').length) return { ia, veredicto: 'prueba', plan: mayor(ia, con('prueba')), lineas };
  return { ia, veredicto: 'basta', lineas };
}

const numero = (n: number) => n.toLocaleString('es-ES', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 });
/** Los precios en euros son los de España; en otros países pueden ser otros. */
export const cifra = (p: PlanPago) => `${numero(p.mes)}\u00a0${p.moneda}`;
export const precio = (p: PlanPago) => `${cifra(p)} al mes${p.soloTienda ? ' en la App Store de España' : p.moneda === '€' ? ' en España' : ''}`;
export const alAnio = (p: PlanPago) => `${numero(p.mes * 12)}\u00a0${p.moneda}`;
export const lista = (n: string[], y = 'y') => (n.length < 2 ? n.join('') : `${n.slice(0, -1).join(', ')} ${y} ${n[n.length - 1]}`);

const orden: Record<Veredicto, number> = { basta: 0, prueba: 1, paga: 2, duda: 3, no: 4 };

/** Primero lo que menos cuesta: gratis, probar gratis, pagar (de menor a mayor cifra) y lo que no consta. */
export function general(marcadas: Marcadas): Resultado[] {
  return ias
    .map((ia) => evaluar(ia, marcadas))
    .sort((a, b) => orden[a.veredicto] - orden[b.veredicto]
      || (a.veredicto === 'paga' ? (a.plan?.mes ?? 0) - (b.plan?.mes ?? 0) : 0)
      || a.ia.nombre.localeCompare(b.ia.nombre, 'es'));
}

/** En qué IA entra gratis cada tarea marcada (para repartir entre varias). */
export function reparto(marcadas: Marcadas): { tarea: TareaId; gratis: string[]; prueba: string[] }[] {
  return tareas.filter((t) => marcadas[t.id]).map((t) => {
    const con = (v: Veredicto) => ias.filter((ia) => veredictoTarea(ia.tareas[t.id], marcadas[t.id] as Cuanto) === v).map((ia) => ia.nombre);
    return { tarea: t.id, gratis: con('basta'), prueba: con('prueba') };
  });
}

// ---------------------------------------------------------------------------------------------------------------------
// Cómo se escribe el resultado. Devuelve HTML hecho solo con los textos de este archivo: lo usan la página al
// construirse (el resultado se lee sin JavaScript) y el navegador al cambiar una respuesta.
// ---------------------------------------------------------------------------------------------------------------------

const pastilla: Record<Veredicto, string> = {
  basta: 'Te basta el gratis',
  prueba: 'Empieza por el gratis',
  paga: 'Hace falta pagar',
  duda: 'No queda claro',
  no: 'No lo cubre',
};
const marca: Record<Veredicto, string> = { basta: 'Gratis', prueba: 'Gratis, con límite', paga: 'De pago', duda: 'No consta', no: 'No lo hace' };
const nombreTarea = (id: TareaId) => tareas.find((t) => t.id === id)!.nombre;
const cortoTarea = (id: TareaId) => tareas.find((t) => t.id === id)!.corto;
const planYPrecio = (p: PlanPago) => `${p.nombre} (${precio(p)})`;

const avisoSube = (r: Resultado) => {
  const que = r.lineas.filter((l) => l.veredicto === 'prueba' && l.plan?.id === r.siguiente?.id).map((l) => cortoTarea(l.tarea));
  return `En ${r.plan!.nombre} siguen limitados, sin cifra: ${lista(que)}. Si te quedas corto, el siguiente es ${planYPrecio(r.siguiente!)}.`;
};

function ficha(r: Resultado, abierta: boolean): string {
  const resumen = r.plan ? (r.veredicto === 'prueba' ? `Si te quedas corto: ${planYPrecio(r.plan)}` : r.veredicto === 'duda' ? `Seguro, con ${planYPrecio(r.plan)}` : planYPrecio(r.plan)) : '';
  const lineas = r.lineas.map((l) => {
    const pago = l.plan && l.celda.pago && l.veredicto !== 'basta' ? ` Con ${l.plan.nombre}: ${l.celda.pago}.` : '';
    return `<li class="v-${l.veredicto}"><strong>${nombreTarea(l.tarea)}.</strong> <em>${marca[l.veredicto]}.</em> ${l.celda.dato}${pago}</li>`;
  }).join('');
  const nota = r.plan ? `<p class="coste">${r.plan.nombre}: ${precio(r.plan)}${r.plan.nota ? ` (${r.plan.nota})` : ''}. En un año, pagando mes a mes, ${alAnio(r.plan)}${r.plan.anual ? `; con el pago anual, ${r.plan.anual}` : ''}.</p>` : '';
  const sube = r.plan && r.siguiente ? `<p class="coste">${avisoSube(r)}</p>` : '';
  return `<details class="ia"${abierta ? ' open' : ''}><summary><span class="ia-nombre">${r.ia.nombre}</span> <span class="pastilla v-${r.veredicto}">${pastilla[r.veredicto]}</span>${resumen ? `<span class="ia-plan">${resumen}</span>` : ''}</summary><ul>${lineas}</ul>${nota}${sube}</details>`;
}

function bloqueReparto(marcadas: Marcadas): string {
  const filas = reparto(marcadas).map((f) => {
    const partes = [];
    if (f.gratis.length) partes.push(`te basta el gratis de ${lista(f.gratis)}`);
    if (f.prueba.length) partes.push(`${f.gratis.length ? 'y ' : ''}puedes empezar por el gratis de ${lista(f.prueba)}`);
    return `<li><strong>${nombreTarea(f.tarea)}:</strong> ${partes.length ? partes.join('; ') : 'ninguna dice que lo dé gratis'}.</li>`;
  }).join('');
  return `<h3>Antes de pagar, prueba a repartir</h3><p>Nada te obliga a usar una sola. Lo que marcaste, tarea por tarea:</p><ul class="reparto">${filas}</ul>`;
}

/** El titular y su explicación. */
export function consejo(marcadas: Marcadas, elegida = ''): { titular: string; texto: string } {
  const todas = general(marcadas);
  const de = (v: Veredicto) => todas.filter((r) => r.veredicto === v);
  const nombres = (l: Resultado[]) => lista(l.map((r) => r.ia.nombre));
  if (!Object.keys(marcadas).length) return { titular: 'Marca al menos una cosa que hagas con la IA', texto: 'El resultado cambia solo, según marcas.' };

  // Un «te basta» con límite sin publicar es una suposición nuestra: se dice.
  const supuesto = (l: Resultado[]) => (l.some((x) => x.lineas.some((y) => y.celda.gratis === 'limite')) ? ' Donde hay un límite y no publican la cifra, damos por hecho que para un uso suelto llega.' : '');

  const r = todas.find((x) => x.ia.id === elegida);
  if (r) {
    const que = (...v: Veredicto[]) => lista(r.lineas.filter((l) => v.includes(l.veredicto)).map((l) => cortoTarea(l.tarea)));
    const n = r.ia.nombre;
    if (r.veredicto === 'basta') return { titular: `Con ${n}, te basta el plan gratis`, texto: `Lo que marcas entra en su plan gratis, según lo que publica.${supuesto([r])}` };
    if (r.veredicto === 'prueba') {
      return {
        titular: `Con ${n}, empieza por el gratis: todavía no pagues`,
        texto: `El gratis trae todo lo que marcas, pero ${n} no publica cuánto te deja usar: ${que('prueba')}. Úsalo un par de semanas. ${r.plan ? `Si el límite te corta a menudo, el siguiente paso es ${planYPrecio(r.plan)}.` : 'No publica ningún plan de pago al que pasar.'}`,
      };
    }
    if (r.veredicto === 'paga' && r.plan) return { titular: `Con ${n}, para eso te hace falta ${r.plan.nombre}`, texto: `Cuesta ${precio(r.plan)}. El gratis no llega para ${que('paga', 'duda')}. ${r.siguiente ? `${avisoSube(r)} ` : ''}Antes de pagar, mira abajo si otra IA te lo da gratis.` };
    if (r.veredicto === 'duda') return { titular: `Con ${n}, no se puede asegurar`, texto: `Sus páginas oficiales no dejan claro si el gratis incluye ${que('duda')}. ${r.plan ? `Con ${planYPrecio(r.plan)}, sí.` : 'Compruébalo en el gratis antes de pagar nada.'}` };
    return { titular: `${n} no cubre todo lo que marcas, ni pagando`, texto: `En los planes que hemos mirado falta esto: ${que('no')}. Mira las demás.` };
  }

  if (de('basta').length) return { titular: 'No te hace falta pagar', texto: `Según lo que publica cada empresa, para lo que marcas te basta el plan gratis de ${nombres(de('basta'))}.${supuesto(de('basta'))}` };
  if (de('prueba').length) return { titular: 'Empieza gratis: todavía no pagues', texto: `El plan gratis de ${nombres(de('prueba'))} trae todo lo que marcas, pero ${de('prueba').length > 1 ? 'esas empresas no publican cuánto te dejan' : 'la empresa no publica cuánto te deja'} hacer. Úsalo un par de semanas y paga solo si el límite te corta a menudo.` };
  const pagar = de('paga');
  if (pagar.length) {
    const primera = pagar[0];
    const repartible = reparto(marcadas).every((f) => f.gratis.length || f.prueba.length);
    const resto = pagar.slice(1).map((x) => `${x.plan!.nombre}, ${precio(x.plan!)}`);
    return {
      titular: repartible ? 'Con una sola IA, hace falta pagar; repartiendo, quizá no' : 'Por lo que publican, para eso hace falta pagar',
      texto: `El plan con la cifra más baja que incluye todo lo que marcas es ${planYPrecio(primera.plan!)}. ${primera.siguiente ? `${avisoSube(primera)} ` : ''}${resto.length ? `También lo incluyen: ${resto.join('; ')}. ` : ''}Ojo: los planes de pago también tienen límites.${de('duda').length ? ` De ${nombres(de('duda'))}, sus páginas no lo aclaran.` : ''}`,
    };
  }
  if (de('duda').some((x) => x.plan)) {
    const con = de('duda').filter((x) => x.plan);
    return { titular: 'No queda claro si te basta el gratis', texto: `Lo que seguro lo cubre, según lo que publican: ${lista(con.map((x) => planYPrecio(x.plan!)), 'o')}.` };
  }
  return { titular: 'Ninguna dice que cubra todo eso', texto: 'Según lo que publican, no hay un solo plan que lo tenga todo claro. Reparte las tareas o quita alguna.' };
}

/** Las fichas de cada IA y, si no hay una gratis que lo cubra todo, cómo repartir. */
export function detalle(marcadas: Marcadas, elegida = ''): string {
  if (!Object.keys(marcadas).length) return '';
  const todas = general(marcadas);
  const suya = todas.find((r) => r.ia.id === elegida);
  const resto = todas.filter((r) => r !== suya);
  const repartir = !todas.some((r) => r.veredicto === 'basta') && Object.keys(marcadas).length > 1;
  return (suya ? ficha(suya, true) : '')
    + (repartir ? bloqueReparto(marcadas) : '')
    + `<h3>${suya ? 'Y en las demás' : 'IA por IA'}</h3><p class="pequeno">Abre cada una para ver el porqué.</p>`
    + resto.map((r) => ficha(r, false)).join('');
}

export const porDefecto: Marcadas = { texto: 'poco' };

export const fuentes: { nombre: string; url: string }[] = [
  { nombre: 'ChatGPT: precios (en español)', url: 'https://chatgpt.com/es-ES/pricing/' },
  { nombre: 'OpenAI: ChatGPT Free Tier FAQ', url: 'https://help.openai.com/en/articles/9275245-chatgpt-free-tier-faq' },
  { nombre: 'OpenAI: qué es ChatGPT Go', url: 'https://help.openai.com/en/articles/11989085-what-is-chatgpt-go' },
  { nombre: 'OpenAI: qué es ChatGPT Plus', url: 'https://help.openai.com/en/articles/6950777-what-is-chatgpt-plus' },
  { nombre: 'OpenAI: límites de uso de ChatGPT y Codex', url: 'https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-shared-usage-limits' },
  { nombre: 'OpenAI: subir archivos y audio a ChatGPT', url: 'https://help.openai.com/en/articles/8555545-uploading-files-and-audio-to-chatgpt' },
  { nombre: 'OpenAI: ChatGPT Voice y sus límites', url: 'https://help.openai.com/en/articles/20001274-chatgpt-voice' },
  { nombre: 'OpenAI: Codex con tu plan de ChatGPT', url: 'https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan' },
  { nombre: 'OpenAI: anuncios en ChatGPT', url: 'https://help.openai.com/en/articles/20001047-ads-and-privacy-controls-in-chatgpt' },
  { nombre: 'Claude: precios (en español)', url: 'https://claude.com/es/pricing' },
  { nombre: 'Claude: qué es el plan Pro', url: 'https://support.claude.com/en/articles/8325606-what-is-the-pro-plan' },
  { nombre: 'Claude: subir archivos', url: 'https://support.claude.com/en/articles/8241126-upload-files-to-claude' },
  { nombre: 'Claude: ¿puede crear imágenes?', url: 'https://support.claude.com/en/articles/9002504-can-claude-produce-images' },
  { nombre: 'Claude: modo de voz', url: 'https://support.claude.com/en/articles/11101966-use-voice-mode' },
  { nombre: 'Claude: Investigación', url: 'https://support.claude.com/en/articles/11088861-use-research-on-claude' },
  { nombre: 'Microsoft: precios de Copilot (España)', url: 'https://www.microsoft.com/es-es/copilot/pricing/individuals' },
  { nombre: 'Microsoft: límites de Copilot en cada plan de Microsoft 365', url: 'https://support.microsoft.com/en-us/microsoft-365-copilot/ai-credits-and-limits-for-microsoft-365-subscriptions' },
  { nombre: 'Microsoft: cambios en la app de Copilot', url: 'https://support.microsoft.com/en-us/microsoft-365-copilot/learning/changes-microsoft-copilot-app' },
  { nombre: 'Microsoft: Copilot gratis y Copilot en Microsoft 365', url: 'https://support.microsoft.com/en-us/microsoft-365-copilot/what-s-the-difference-between-microsoft-copilot-free-and-copilot-in-microsoft-365' },
  { nombre: 'DeepSeek: descarga de la app', url: 'https://www.deepseek.com/en/download/' },
  { nombre: 'DeepSeek: novedades', url: 'https://api-docs.deepseek.com/updates/' },
  { nombre: 'Duck.ai: límites de uso', url: 'https://duckduckgo.com/duckduckgo-help-pages/duckai/usage-limits' },
  { nombre: 'Duck.ai: modelos disponibles', url: 'https://duckduckgo.com/duckduckgo-help-pages/duckai/chat-models' },
  { nombre: 'Duck.ai: crear imágenes', url: 'https://duckduckgo.com/duckduckgo-help-pages/duckai/image-creation' },
  { nombre: 'Duck.ai: voz y dictado', url: 'https://duckduckgo.com/duckduckgo-help-pages/duckai/is-duckai-voice-chat-private' },
  { nombre: 'Duck.ai: privacidad (y archivos)', url: 'https://duckduckgo.com/duckduckgo-help-pages/duckai/ai-chat-privacy' },
  { nombre: 'DuckDuckGo: suscripción', url: 'https://duckduckgo.com/pro' },
  { nombre: 'Google: suscripciones de Gemini (España)', url: 'https://gemini.google/es/subscriptions/?hl=es' },
  { nombre: 'Ayuda de Gemini: límites y planes', url: 'https://support.google.com/gemini/answer/16275805?hl=es' },
  { nombre: 'Ayuda de Gemini: subir archivos', url: 'https://support.google.com/gemini/answer/14903178?hl=es' },
  { nombre: 'Grok: planes y precios', url: 'https://grok.com/pricing' },
  { nombre: 'Grok: ayuda (límites y voz)', url: 'https://docs.grok.com/grok/faq' },
  { nombre: 'Grok: preguntas frecuentes para particulares', url: 'https://x.ai/legal/faq' },
  { nombre: 'App Store de España: Grok', url: 'https://apps.apple.com/es/app/grok/id6670324846' },
  { nombre: 'Mistral: precios', url: 'https://mistral.ai/pricing/' },
  { nombre: 'Mistral: límites de Vibe para programar', url: 'https://docs.mistral.ai/vibe/code/web/limits-and-lifecycle' },
  { nombre: 'Perplexity: qué plan elegir', url: 'https://www.perplexity.ai/help-center/en/articles/11187416-which-perplexity-subscription-plan-is-right-for-you' },
  { nombre: 'Perplexity: precios (en español)', url: 'https://www.perplexity.ai/pro' },
  { nombre: 'Perplexity: qué es Perplexity Pro', url: 'https://www.perplexity.ai/help-center/en/articles/10352901-what-is-perplexity-pro' },
  { nombre: 'Perplexity: investigación profunda (en español)', url: 'https://www.perplexity.ai/help-center/es/articles/10738684-que-es-el-modo-research' },
  { nombre: 'Perplexity: carga de archivos (en español)', url: 'https://www.perplexity.ai/help-center/es/articles/10354807-carga-de-archivos' },
  { nombre: 'Perplexity: modo de voz (en español)', url: 'https://www.perplexity.ai/help-center/es/articles/2026110501-como-usar-el-modo-de-voz-en-la-web-y-la-app-para-mac' },
  { nombre: 'App Store de España: ChatGPT', url: 'https://apps.apple.com/es/app/chatgpt/id6448311069' },
  { nombre: 'App Store de España: Claude', url: 'https://apps.apple.com/es/app/claude-by-anthropic/id6473753684' },
  { nombre: 'App Store de España: Microsoft Copilot', url: 'https://apps.apple.com/es/app/microsoft-copilot/id541164041' },
  { nombre: 'App Store de España: DuckDuckGo', url: 'https://apps.apple.com/es/app/duckduckgo-optional-duck-ai/id663592361' },
  { nombre: 'App Store de España: Google Gemini', url: 'https://apps.apple.com/es/app/google-gemini/id6477489729' },
  { nombre: 'App Store de España: Vibe, de Mistral', url: 'https://apps.apple.com/es/app/vibe-by-mistral-ex-le-chat/id6740410176' },
  { nombre: 'App Store de España: Perplexity', url: 'https://apps.apple.com/es/app/perplexity-b%C3%BAsqueda-con-ia/id1668000334' },
  { nombre: 'App Store de México: ChatGPT', url: 'https://apps.apple.com/mx/app/chatgpt/id6448311069' },
  { nombre: 'App Store de México: Claude', url: 'https://apps.apple.com/mx/app/claude-by-anthropic/id6473753684' },
  { nombre: 'App Store de México: Microsoft Copilot', url: 'https://apps.apple.com/mx/app/microsoft-copilot/id541164041' },
  { nombre: 'App Store de México: Google Gemini', url: 'https://apps.apple.com/mx/app/google-gemini/id6477489729' },
  { nombre: 'App Store de México: Vibe, de Mistral', url: 'https://apps.apple.com/mx/app/vibe-by-mistral-ex-le-chat/id6740410176' },
  { nombre: 'App Store de México: Perplexity', url: 'https://apps.apple.com/mx/app/perplexity-b%C3%BAsqueda-con-ia/id1668000334' },
];

export const faq: { q: string; a: string }[] = [
  {
    q: '¿Merece la pena pagar ChatGPT Plus?',
    a: 'Para escribir y preguntar, no hace falta: OpenAI dice que los mensajes de texto son ilimitados en todos los planes, con medidas contra abusos. Plus (20 US$ al mes) añade modelos de razonamiento avanzado, más archivos, más investigación avanzada, más Codex y ningún anuncio (el gratis y Go pueden llevarlos). También admite mensajes más largos: con el modelo rápido (Instant), unas 40 páginas, frente a unas 12 en el gratis. Si nada de eso te falta, no pagues.',
  },
  {
    q: '¿ChatGPT Go o ChatGPT Plus?',
    a: 'Go (8 US$ al mes) amplía lo del gratis: quita el tope de 3 archivos al día (el general de ChatGPT es de 80 cada 3 horas), da 3 horas de voz cada 24 horas y más imágenes. Pero sigue con la investigación avanzada y Codex «limitados», no trae los modelos avanzados y puede llevar anuncios, igual que el gratis. Eso es lo que cambia Plus (20 US$ al mes).',
  },
  {
    q: '¿Compensa pagar Claude Pro?',
    a: 'Si necesitas Claude Code, Investigación o usar Claude dentro de Microsoft 365, sí: no entran en el gratis. Si solo quieres más mensajes, Anthropic dice que Pro da al menos 5 veces más uso que el gratis en cada sesión de 5 horas, pero no publica cuántos mensajes son. Mira cada cuánto te corta el gratis. Pro cuesta 20 US$ al mes en Estados Unidos, sin impuestos.',
  },
  {
    q: '¿Cuál es el plan de pago de IA más barato?',
    a: 'En España, de las nueve IA de esta página, Google AI Plus: 4,99 € al mes. Después van ChatGPT Go (8 US$ en su web, 7,99 € en la App Store) y Grok Plus (8 US$ sin impuestos).',
  },
  {
    q: '¿Sale mejor pagar en la web o en la app?',
    a: 'Compara las dos antes de pagar, porque puede cambiar mucho. Claude Max cuesta 100 US$ al mes en la web, sin impuestos, y 149,99 € en la App Store de España. En otros la diferencia es de céntimos: Mistral Vibe Pro, 18,14 € con impuestos en la web y 17,99 € en la App Store.',
  },
  {
    q: '¿Puedo pagar solo un mes?',
    a: 'Sí, en las que cobran al mes, pero se renuevan solas: cancela si no vas a seguir. La ayuda de ChatGPT dice que no hay pago anual y que se puede cancelar en cualquier momento. Google dice «cancela cuando quieras», sin devolver el dinero de un mes a medias. Grok pide cancelar al menos 24 horas antes de la renovación. Microsoft 365 se renueva salvo que lo canceles en tu cuenta.',
  },
  {
    q: '¿Por qué a veces dice «no consta»?',
    a: 'Porque la empresa no lo publica en las páginas que hemos abierto, o porque dos páginas suyas dicen cosas distintas. En ese caso no ponemos una cifra inventada ni damos por hecho que lo tenga. Lo mejor es probarlo en el plan gratis antes de pagar.',
  },
];
