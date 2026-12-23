/**
 * El HTML del resultado de la calculadora de IA local. Lo usa la página al construirse (así el resultado de partida se lee
 * sin JavaScript) y después el navegador, cada vez que se cambia el formulario.
 */
import { margenGraficaGb, margenSistemaGb, modelosMovil, type ModeloLocal } from '../data/ia-local-modelos.ts';
import {
  cifraOllama, conMasMemoria, equipoMinimo, evaluar, filtrar, gb, nombre, paraEmpezar, pide,
  type Datos, type Uso, type Veredicto,
} from './ia-local-calculadora.ts';

export interface Resultado { titulo: string; resumen: string; html: string }

const A_LA_VISTA = 8;
const ficha = (m: ModeloLocal) => (m.lmFicha ? `https://lmstudio.ai/models/${m.lmFicha}` : '');
const fuera = (url: string, texto: string) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${texto}</a>`;
const lista = (xs: string[], fin = 'y') => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} ${fin} ${xs.at(-1)}`);
const plural = (n: number, uno: string, varios: string) => `${n} ${n === 1 ? uno : varios}`;

const copiar = (texto: string, que: string) =>
  `<span class="orden"><code>${texto}</code><button type="button" class="boton-copiar" data-copiar="${texto}" aria-label="Copiar la orden de ${que}">Copiar</button></span>`;

function fila(m: ModeloLocal, v: Veredicto, conOrden: boolean) {
  const usos = [m.autor, m.programar ? 'para programar' : '', m.imagen ? 'lee imágenes' : '', `contexto máx. ${m.contexto}`].filter(Boolean).join(' · ');
  return `<tr class="estado-${v.estado}"><th scope="row">${nombre(m)} <small>${usos}</small>${conOrden ? `<code>${m.orden}</code>` : ''}${m.nota ? `<small>${m.nota}</small>` : ''}</th>`
    + `<td>${gb(v.pide)} GB</td><td><b>${v.texto}</b>${v.porque ? `<small>${v.porque}</small>` : ''}</td></tr>`;
}
const tabla = (titulo: string, filas: string[]) =>
  `<div class="tabla"><table><caption class="solo-lector">${titulo}</caption><thead><tr><th scope="col">Modelo</th><th scope="col">Memoria que pide</th><th scope="col">¿Cabe?</th></tr></thead><tbody>${filas.join('')}</tbody></table></div>`;

export function pintarOrdenador(d: Datos, uso: Uso): Resultado {
  const todos = filtrar(uso).map((m) => ({ m, v: evaluar(m, d) }));
  const rango = { si: 0, 'solo-lm': 1, lento: 2, dudoso: 3, no: 4 };
  const caben = todos.filter(({ v }) => rango[v.estado] < 3)
    .sort((a, b) => rango[a.v.estado] - rango[b.v.estado] || b.v.pide - a.v.pide);
  const fueraDe = todos.filter(({ v }) => rango[v.estado] >= 3).sort((a, b) => rango[a.v.estado] - rango[b.v.estado] || a.v.pide - b.v.pide);
  const enteros = caben.filter(({ v }) => v.estado === 'si').length;
  const lentos = caben.filter(({ v }) => v.estado === 'lento').length;
  const conGrafica = d.equipo === 'pc-grafica';

  const equipo = conGrafica ? `una gráfica de ${d.vram} GB${d.tarjeta && d.tarjeta.vram === d.vram ? ` (${d.tarjeta.nombre})` : ''} y ${d.ram} GB de RAM`
    : d.equipo === 'mac' ? `un Mac de ${d.ram} GB`
    : d.equipo === 'mac-intel' ? `un Mac con Intel de ${d.ram} GB` : `${d.ram} GB de RAM y sin tarjeta gráfica`;
  const cuantos = (n: number) => (todos.length === 1 ? 'el modelo elegido' : `${n} de los ${todos.length} tamaños`);
  const van = (n: number, uno: string, varios: string) => (n === 1 || todos.length === 1 ? uno : varios);
  let resumen: string;
  if (!caben.length) resumen = `Con ${equipo} ${fueraDe.some(({ v }) => v.estado === 'dudoso') ? 'no contaríamos con' : 'no cabe'} ${todos.length === 1 ? 'el modelo elegido' : 'ninguno de los que has elegido'}. Abajo tienes por qué y qué memoria haría falta.`;
  else if (caben.every(({ v }) => v.estado === 'solo-lm')) resumen = `Con ${equipo}, solo cabe si usas LM Studio.`;
  else if (conGrafica && !enteros) resumen = `Con ${equipo}, ${cuantos(lentos)} ${van(lentos, 'funciona repartido', 'funcionan repartidos')} entre la gráfica y la RAM, más lento${van(lentos, '', 's')}. Entero en la gráfica no cabe ninguno.`;
  else if (conGrafica) resumen = `Con ${equipo}, ${cuantos(enteros)} ${van(enteros, 'cabe entero', 'caben enteros')} en la gráfica, que es como van rápido.${lentos ? ` ${lentos === 1 ? 'Otro funciona repartido con la RAM, más lento' : `Otros ${lentos} funcionan repartidos con la RAM, más lentos`}.` : ''}`;
  else if (d.equipo === 'mac') resumen = `En ${equipo} ${van(caben.length, 'cabe', 'caben')} ${cuantos(caben.length)}.`;
  else resumen = `Con ${equipo} ${van(caben.length, 'cabe', 'caben')} ${cuantos(caben.length)}, ${van(caben.length, 'más lento', 'más lentos')} que con una gráfica: todo lo hace el procesador. Empieza por uno pequeño.`;

  const partes: string[] = [];
  const inicio = paraEmpezar(d, uso);
  if (inicio) {
    const lm = d.equipo !== 'mac-intel' && inicio.lmFicha ? ` En LM Studio: ${fuera(ficha(inicio), 'su ficha')}.` : '';
    partes.push(`<div class="empieza"><p class="empieza-etiqueta">Para empezar</p><p class="empieza-modelo">${nombre(inicio)}</p>`
      + `<p>Pide ${gb(pide(inicio, d.equipo))} GB de memoria y la descarga de Ollama ocupa ${gb(cifraOllama(inicio, d.equipo))} GB de disco.${lm} Sube de tamaño solo si sus respuestas no te bastan.</p>`
      + `${copiar(inicio.orden, nombre(inicio))}</div>`);
  }
  if (caben.length) {
    const filas = caben.map(({ m, v }) => fila(m, v, true));
    partes.push('<h3>Lo que te cabe, de mayor a menor</h3>', tabla('Modelos que caben en tu equipo', filas.slice(0, A_LA_VISTA)));
    if (filas.length > A_LA_VISTA) {
      partes.push(`<details><summary>Ver ${plural(filas.length - A_LA_VISTA, 'modelo más', 'modelos más')}</summary>${tabla('Más modelos que caben en tu equipo', filas.slice(A_LA_VISTA))}</details>`);
    }
  }
  const mas = conMasMemoria(d, uso);
  if (mas) {
    const nombres = mas.nuevos.slice(0, 5).map(nombre);
    const resto = mas.nuevos.length - nombres.length;
    const entrarian = mas.nuevos.length === 1 ? (conGrafica ? 'entraría entero' : 'entraría') : conGrafica ? 'entrarían enteros' : 'entrarían';
    partes.push(`<p class="mas-memoria"><strong>¿Y con más memoria?</strong> Con ${conGrafica ? 'una gráfica de ' : ''}${mas.memoria} GB ${entrarian}${caben.length ? ' también' : ''} ${resto ? `${nombres.join(', ')} y ${resto} más` : lista(nombres)}.</p>`);
  }
  if (fueraDe.length) {
    partes.push(`<details><summary>Lo que no cabe o es dudoso, y por qué (${fueraDe.length})</summary>${tabla('Modelos que no caben en tu equipo', fueraDe.map(({ m, v }) => fila(m, v, false)))}</details>`);
  }

  const avisos: string[] = [];
  const margenes = conGrafica ? `${margenGraficaGb} GB de la gráfica y ${margenSistemaGb} GB de la RAM` : `${margenSistemaGb} GB`;
  avisos.push(`Dejamos libres ${margenes}. Es una regla prudente nuestra, no una cifra oficial, y las conversaciones muy largas piden más.`);
  if (d.equipo === 'mac-intel') avisos.push('En un Mac con Intel, Ollama funciona solo con el procesador (macOS 14 o posterior) y LM Studio no es compatible.');
  else if (d.ram < 16) avisos.push(d.equipo === 'mac' ? 'LM Studio recomienda 16 GB; con 8 GB aconseja modelos pequeños y poco contexto.' : 'LM Studio recomienda al menos 16 GB de RAM en Windows.');
  if (conGrafica && d.tarjeta && d.tarjeta.vram !== d.vram) avisos.push(`La ${d.tarjeta.nombre} tiene ${d.tarjeta.vram} GB. Contamos ${d.vram}, el tamaño inmediatamente menor de nuestra lista.`);
  if (conGrafica) avisos.push('Mira más abajo si Ollama puede usar tu gráfica. Si no, elige «sin tarjeta gráfica aparte».');
  if (conGrafica || d.equipo === 'pc-sin') avisos.push('En Windows (x64), LM Studio pide un procesador con instrucciones AVX2.');
  if (uso === 'uso:programar') avisos.push('Para agentes de programación, Ollama recomienda al menos 64.000 tokens de contexto, que piden más memoria: elige uno que te quepa con holgura. En Ollama, Qwen2.5-Coder admite como máximo 32K.');
  partes.push(`<ul class="avisos">${avisos.map((a) => `<li>${a}</li>`).join('')}</ul>`);
  return { titulo: 'Lo que cabe en tu equipo', resumen, html: partes.join('') };
}

const GUIA_MOVIL = '<a href="/blog/ia-movil-sin-internet/">guía de IA sin internet en el móvil</a>';

export function pintarMovil(sistema: 'android' | 'iphone', ram: number): Resultado {
  if (sistema === 'iphone') {
    return {
      titulo: 'En un iPhone',
      resumen: 'En iPhone no podemos decirte qué cabe: no hay cifras oficiales de memoria para los modelos actuales.',
      html: `<p>Lo que sí se puede hacer: instala <strong>Locally AI</strong> (gratis, en español, con iOS 18.1 o posterior), descarga el modelo más pequeño y sube si va bien. Si la aplicación se cierra sola, el modelo es demasiado grande. Los pasos están en la ${GUIA_MOVIL}.</p>`,
    };
  }
  const caben = modelosMovil.filter((m) => m.ram <= ram);
  const mejor = caben.filter((m) => m.ram === Math.max(...caben.map((x) => x.ram)));
  const siguiente = modelosMovil.find((m) => m.ram > ram);
  return {
    titulo: 'Lo que cabe en tu Android',
    resumen: `Con ${ram} GB de RAM${ram === 12 ? ' o más' : ''}, lo que mejor encaja es ${lista(mejor.map((m) => m.modelo), 'o')}.`,
    html: `<div class="tabla"><table><caption class="solo-lector">Modelos que caben en tu Android</caption><thead><tr><th scope="col">Modelo</th><th scope="col">Descarga</th></tr></thead><tbody>${
      [...caben].reverse().map((m) => `<tr><th scope="row">${m.modelo} <small>Con la aplicación ${m.app}. ${m.nota}</small></th><td>${m.descarga === 1 ? 'cerca de' : 'unos'} ${m.descarga} GB</td></tr>`).join('')}</tbody></table></div>`
      + (siguiente ? `<p class="mas-memoria"><strong>¿Y con más memoria?</strong> Con ${siguiente.ram} GB entraría también ${siguiente.modelo}.</p>` : '')
      + `<p>Cómo instalarlo paso a paso, qué no hace bien y por qué no hace falta ningún APK: ${GUIA_MOVIL}.</p>`,
  };
}

/** «Quiero usar este modelo: ¿qué equipo necesito?» */
export function pintarModelo(m: ModeloLocal): string {
  const e = equipoMinimo(m);
  const gr = (n?: number) => (n ? `${n} GB` : 'más de 32 GB');
  const ram = (n?: number) => (n ? `${n} GB` : 'más de 96 GB');
  const lmRam = e.lmRam ? ` Con LM Studio, ${e.lmRam} GB.` : '';
  const enGrafica = e.lmGrafica ? `Con LM Studio, ${e.lmGrafica} GB y ${e.lmGraficaRam} GB de RAM.` : !e.grafica ? `Repartido con la RAM funciona, más lento, si tienes ${ram(e.pc)} de RAM.`
    : e.graficaJusta ? 'Va rápido, pero justo de memoria.' : 'Entero en la gráfica: va rápido.';
  const datos: [string, string, string][] = [
    ['PC con tarjeta gráfica', `${gr(e.grafica)} de gráfica`, enGrafica],
    ['PC sin tarjeta gráfica', `${ram(e.pc)} de RAM`, `Funciona, más lento${e.pcJusto ? ' y justo de memoria' : ''}.${lmRam}`],
    ['Mac con chip Apple', `${ram(e.mac)} de memoria`, lmRam.trim() || (e.macJusto ? 'Cabe, pero justo de memoria.' : 'La memoria es la misma para todo.')],
    ['Espacio en disco', `${gb(m.ollama)} GB`, m.ollamaMac && m.ollamaMac !== m.ollama ? `En Mac, ${gb(m.ollamaMac)} GB (descarga de Ollama).` : 'La descarga de Ollama.'],
  ];
  const cifras = [`Ollama, ${gb(m.ollama)} GB${m.ollamaMac && m.ollamaMac !== m.ollama ? ` (${gb(m.ollamaMac)} en su versión para Mac)` : ''}`,
    m.lm ? `LM Studio, un mínimo de ${gb(m.lm)} GB de memoria (${fuera(ficha(m), 'ficha')})` : 'LM Studio no tiene ficha de este tamaño'];
  return `<dl class="necesitas">${datos.map(([t, v, n]) => `<div><dt>${t}</dt><dd><b>${v}</b><small>${n}</small></dd></div>`).join('')}</dl>`
    + `<p>Las cifras de ${nombre(m)}: ${cifras.join('; ')}.${m.nota ? ` ${m.nota}` : ''}</p>${copiar(m.orden, nombre(m))}`;
}
