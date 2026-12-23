/**
 * Las cuentas de la calculadora de IA local. Las usan la página al construirse (tablas y textos), el navegador (el
 * formulario) y la comprobación automática (`node scripts/comprobar_calculadora.mjs`): una sola regla para todo.
 *
 * REGLA (la misma que explica /blog/ordenador-para-ia-local/): se toma la mayor entre la cifra de Ollama y el mínimo de LM
 * Studio, y se dejan libres 4 GB de RAM para el sistema o 1 GB en la gráfica. De Ollama, en un PC cuenta su versión normal
 * y en un Mac con chip Apple, la más alta de las dos que publica. Si la ficha del modelo nombra un equipo mayor, manda la
 * ficha. Los márgenes, y usar la cifra de LM Studio también para la gráfica, son de Decodifica, no de ninguna fuente.
 */
import { margenGraficaGb, margenSistemaGb, modelos, type ModeloLocal } from '../data/ia-local-modelos.ts';

export type Equipo = 'pc-sin' | 'pc-grafica' | 'mac' | 'mac-intel';
export type Uso = string; // 'todas', 'uso:general', 'uso:imagen', 'uso:programar' o el nombre de una familia
export type Estado = 'si' | 'lento' | 'solo-lm' | 'dudoso' | 'no';
/** `tarjeta`: la gráfica elegida por su nombre. Solo cambia los textos; las cuentas usan siempre `vram`. */
export interface Datos { equipo: Equipo; ram: number; vram: number; tarjeta?: { nombre: string; vram: number } }
export interface Veredicto { estado: Estado; justo: boolean; pide: number; hay: number; texto: string; porque: string }

/** Memorias habituales: los escalones del formulario y de «qué equipo necesito». */
export const escalonesRam = [8, 12, 16, 24, 32, 48, 64, 96];
export const escalonesMac = escalonesRam.filter((r) => r !== 12); // Apple no vende Mac con 12 GB
export const escalonesGrafica = [4, 6, 8, 10, 12, 16, 20, 24, 32];

/** El escalón del formulario que corresponde a la memoria de una tarjeta: el suyo o el inmediatamente menor (11 → 10). */
export const escalonDe = (vram: number) => escalonesGrafica.filter((v) => v <= vram).at(-1)!;

export const gb = (n: number) => n.toLocaleString('es-ES', { maximumFractionDigits: 1 });
export const nombre = (m: ModeloLocal) => `${m.familia} ${m.tamano}`;
/** Tamaño en miles de millones de parámetros («e4b» → 4, «35b-a3b» → 35). */
export const parametros = (m: ModeloLocal) => parseFloat(m.tamano.replace(/^e/, ''));

export const cifraOllama = (m: ModeloLocal, equipo: Equipo) => (equipo === 'mac' ? Math.max(m.ollama, m.ollamaMac ?? 0) : m.ollama);
/** LM Studio no funciona en los Mac con Intel: ahí solo cuenta Ollama. */
export const cifraLm = (m: ModeloLocal, equipo: Equipo) => (equipo === 'mac-intel' ? undefined : m.lm);
export const pide = (m: ModeloLocal, equipo: Equipo) => Math.max(cifraOllama(m, equipo), cifraLm(m, equipo) ?? 0);

export const libreRam = (ram: number) => Math.max(ram - margenSistemaGb, 0);
export const libreGrafica = (vram: number) => Math.max(vram - margenGraficaGb, 0);

const cabe = (cifra: number, hay: number) => cifra <= hay;
const vaJusto = (cifra: number, hay: number) => hay - cifra <= 1;

export function evaluar(m: ModeloLocal, d: Datos): Veredicto {
  const p = pide(m, d.equipo);
  const lm = cifraLm(m, d.equipo);
  const enRam = libreRam(d.ram);
  const enGrafica = libreGrafica(d.vram);
  const conGrafica = d.equipo === 'pc-grafica';
  const hay = conGrafica ? enGrafica : enRam;
  const v = (estado: Estado, texto: string, porque = '', justo = false): Veredicto => ({ estado, justo, pide: p, hay, texto, porque });

  // La ficha del modelo nombra un equipo con más memoria que este: no se da por bueno.
  const nombra = d.equipo === 'mac' && d.ram < (m.oficial?.mac ?? 0) ? `un Mac de ${m.oficial!.mac} GB`
    : conGrafica && d.vram < (m.oficial?.grafica ?? 0) ? `una gráfica de ${m.oficial!.grafica} GB` : '';
  if (cabe(p, hay) && nombra) {
    if (conGrafica && cabe(p, enRam)) return v('lento', 'Sí, pero más lento', `No lo damos por entero en la gráfica: ${m.oficial!.quien} habla de ${nombra}.`, vaJusto(p, enRam));
    return v('dudoso', 'Dudoso', `Con nuestra cuenta entraría, pero ${m.oficial!.quien} habla de ${nombra}.`);
  }
  if (cabe(p, hay)) {
    const justo = vaJusto(p, hay);
    if (conGrafica) return v('si', justo ? 'Sí, en la gráfica, pero justo' : 'Sí, en la gráfica', '', justo);
    if (d.equipo === 'mac') return v('si', justo ? 'Sí, pero justo' : 'Sí', '', justo);
    return v('lento', justo ? 'Sí, más lento y justo' : 'Sí, pero más lento', '', justo);
  }
  const lmEntra = lm !== undefined && cabe(lm, hay);
  // La ficha de LM Studio habla de memoria del sistema: en la RAM su cifra vale tal cual. En la gráfica es extensión
  // nuestra, y se pide además que el archivo entero quepa entre la gráfica y la RAM.
  const archivoEntero = !conGrafica || cabe(p, enGrafica + enRam);
  if (lmEntra && m.soloLm && archivoEntero) {
    const conOllama = conGrafica && cabe(p, enRam);
    const justo = vaJusto(Math.ceil(lm), hay); // hacia arriba, como la enseña su ficha (22 GB): aquí manda una sola cifra
    return v('solo-lm', conOllama ? `Con LM Studio, sí${justo ? ', pero justo' : ''}; con Ollama, más lento` : justo ? 'Solo con LM Studio, y justo' : 'Solo con LM Studio',
      `LM Studio pide ${gb(lm)} GB de memoria; Ollama, ${gb(cifraOllama(m, d.equipo))}.`, justo);
  }
  if (conGrafica && cabe(p, enRam)) {
    return v('lento', 'Sí, pero más lento', `No entra entero en la gráfica: pide ${gb(p)} GB y quedan ${gb(enGrafica)}. Se reparte con la RAM.`, vaJusto(p, enRam));
  }
  if (conGrafica && m.soloLm && lm !== undefined && cabe(lm, enRam)) {
    return v('solo-lm', 'Solo con LM Studio, y más lento', `LM Studio pide ${gb(lm)} GB de memoria; Ollama, ${gb(cifraOllama(m, d.equipo))}.`);
  }
  if (lmEntra && !archivoEntero) {
    return v('dudoso', 'Dudoso', `LM Studio pide ${gb(lm)} GB, pero el archivo ocupa ${gb(p)} GB y entre la gráfica y la RAM quedan ${gb(enGrafica + enRam)}.`);
  }
  if (lmEntra || (conGrafica && lm !== undefined && cabe(lm, enRam))) {
    return v('dudoso', 'Dudoso', `Llega al mínimo de LM Studio (${gb(lm!)} GB), pero en Ollama ocupa ${gb(cifraOllama(m, d.equipo))} GB: mejor no contar con él.`);
  }
  const donde = conGrafica && enGrafica >= enRam ? 'la gráfica' : 'la RAM';
  const maximo = conGrafica ? Math.max(enGrafica, enRam) : enRam;
  return v('no', 'No cabe', `Pide ${gb(p)} GB y en ${d.equipo === 'mac' ? 'la memoria' : donde} te quedan ${gb(maximo)}.`);
}

/** Lo mínimo que hace falta para mover un modelo, en memorias que se venden. `undefined`: más de lo que ofrece la lista. */
export function equipoMinimo(m: ModeloLocal) {
  const ram = (e: Equipo) => (e === 'mac' ? escalonesMac : escalonesRam)
    .find((r) => cabe(pide(m, e), libreRam(r)) && (e !== 'mac' || r >= (m.oficial?.mac ?? 0)));
  const grafica = escalonesGrafica.find((v) => cabe(pide(m, 'pc-grafica'), libreGrafica(v)) && v >= (m.oficial?.grafica ?? 0));
  const pc = ram('pc-sin');
  const mac = ram('mac');
  const lmGrafica = m.soloLm && m.lm ? escalonesGrafica.find((v) => cabe(m.lm!, libreGrafica(v))) : undefined;
  return {
    grafica,
    pc,
    mac,
    macIntel: ram('mac-intel'),
    graficaJusta: grafica !== undefined && vaJusto(pide(m, 'pc-grafica'), libreGrafica(grafica)),
    pcJusto: pc !== undefined && vaJusto(pide(m, 'pc-sin'), libreRam(pc)),
    macJusto: mac !== undefined && vaJusto(pide(m, 'mac'), libreRam(mac)),
    // Solo para los que LM Studio mueve con menos memoria (Qwen 4). Con gráfica hace falta, además, RAM para el resto.
    lmGrafica,
    lmGraficaRam: lmGrafica && escalonesRam.find((r) => cabe(pide(m, 'pc-grafica'), libreGrafica(lmGrafica) + libreRam(r))),
    lmRam: m.soloLm && m.lm ? escalonesRam.find((r) => cabe(m.lm!, libreRam(r))) : undefined,
  };
}

/** De menor a mayor memoria, para las tablas. */
export const ordenados = [...modelos].sort((a, b) => pide(a, 'pc-sin') - pide(b, 'pc-sin'));

export const esGeneral = (m: ModeloLocal) => !m.programar;
export function filtrar(uso: Uso): ModeloLocal[] {
  if (uso === 'todas') return modelos;
  if (uso === 'uso:general') return modelos.filter(esGeneral);
  if (uso === 'uso:imagen') return modelos.filter((m) => m.imagen);
  if (uso === 'uso:programar') return modelos.filter((m) => m.programar);
  return modelos.filter((m) => m.familia === uso);
}

export const entra = (v: Veredicto) => v.estado === 'si' || v.estado === 'lento';

/** El tamaño más grande (en parámetros) de cada familia elegida que cabe. En un PC con gráfica, entero en ella. */
export function mayorPorFamilia(d: Datos, elegir: (m: ModeloLocal) => boolean): ModeloLocal[] {
  const mejor = new Map<string, ModeloLocal>();
  for (const m of modelos) {
    const v = evaluar(m, d);
    if (!elegir(m) || !(d.equipo === 'pc-grafica' ? v.estado === 'si' : entra(v))) continue;
    const actual = mejor.get(m.familia);
    if (!actual || parametros(m) > parametros(actual)) mejor.set(m.familia, m);
  }
  return [...mejor.values()];
}

/**
 * Por cuál empezar. Criterio de Decodifica, no de ninguna fuente: el primero de 3,5 GB o más que cabe (o el mayor de los
 * que caben, si no llega), entre las familias generales de la guía de IA local; si se elige otra cosa, entre lo elegido.
 */
export function paraEmpezar(d: Datos, uso: Uso): ModeloLocal | undefined {
  const lista = filtrar(uso).filter((m) => (['todas', 'uso:general', 'uso:imagen'].includes(uso) ? m.paraEmpezar : true));
  const orden = (a: ModeloLocal, b: ModeloLocal) => pide(a, d.equipo) - pide(b, d.equipo);
  // Primero, lo que va rápido; si no hay nada, lo que cabe aunque vaya lento.
  for (const estado of ['si', 'lento'] as Estado[]) {
    const caben = lista.filter((m) => evaluar(m, d).estado === estado).sort(orden);
    const elegido = caben.find((m) => pide(m, d.equipo) >= 3.5) ?? caben.at(-1);
    if (elegido) return elegido;
  }
  return undefined;
}

/** Qué entraría además con el siguiente escalón de memoria (de la gráfica, si la hay; si no, de la RAM). */
export function conMasMemoria(d: Datos, uso: Uso): { memoria: number; nuevos: ModeloLocal[] } | undefined {
  const conGrafica = d.equipo === 'pc-grafica';
  const bueno = (x: Datos) => (m: ModeloLocal) => (conGrafica ? evaluar(m, x).estado === 'si' : entra(evaluar(m, x)));
  const lista = filtrar(uso);
  for (const memoria of conGrafica ? escalonesGrafica : d.equipo === 'mac' ? escalonesMac : escalonesRam) {
    if (memoria <= (conGrafica ? d.vram : d.ram)) continue;
    const mas: Datos = conGrafica ? { ...d, vram: memoria } : { ...d, ram: memoria };
    const nuevos = lista.filter((m) => bueno(mas)(m) && !bueno(d)(m));
    if (nuevos.length) return { memoria, nuevos: nuevos.sort((a, b) => parametros(b) - parametros(a)) };
  }
  return undefined;
}
