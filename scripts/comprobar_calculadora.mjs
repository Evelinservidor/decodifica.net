// Comprobación automática de la calculadora de IA local (/herramientas/ia-local-mi-ordenador/).
// Uso: node scripts/comprobar_calculadora.mjs   (Node 22.18 o posterior; sale con código 1 si algo falla)
//
// Enseña, para gráficas de 4 a 24 GB, sin gráfica y Mac, lo más grande que salía con la regla de ANTES (hasta el
// 22-12-2026: siempre la cifra más alta de Ollama, sin mirar LM Studio) y con la de AHORA, y comprueba que:
//   1. los casos que motivaron el cambio dan lo esperado;
//   2. nada sale como «sí» si pide más de lo que hay según Ollama o según LM Studio;
//   3. dice lo mismo que la tabla y los casos de la guía /blog/ordenador-para-ia-local/;
//   4. «qué equipo necesito» y «qué cabe» no se contradicen;
//   5. cada tarjeta gráfica de la lista por nombre pone una memoria que existe en el formulario y nunca mayor que la suya.
import { margenGraficaGb, margenSistemaGb, modelos } from '../src/data/ia-local-modelos.ts';
import { graficas } from '../src/data/graficas.ts';
import {
  cifraOllama, entra, equipoMinimo, escalonDe, escalonesGrafica, escalonesMac, escalonesRam, evaluar, filtrar, libreGrafica, libreRam, mayorPorFamilia,
  nombre, paraEmpezar, parametros, pide,
} from '../src/lib/ia-local-calculadora.ts';

const fallos = [];
const ok = (cond, texto) => { if (!cond) fallos.push(texto); };
const m = (n) => modelos.find((x) => nombre(x) === n) ?? fallos.push(`no existe el modelo «${n}»`);

// --- La regla de antes ---
const NUEVAS = ['Qwen 3.8', 'Granite 4.1', 'LFM3', 'Mistral 5 Nano', 'Muse Glimmer 1.5']; // no estaban
const altaAntes = (x) => Math.max(x.ollama, x.ollamaMac ?? 0);
function antes(x, d) {
  const util = Math.max(d.ram - margenSistemaGb, 0);
  if (d.equipo === 'mac') return altaAntes(x) <= util ? 'si' : 'no';
  if (d.equipo === 'pc-grafica') return altaAntes(x) <= d.vram - margenGraficaGb ? 'si' : altaAntes(x) <= util ? 'lento' : 'no';
  return altaAntes(x) <= util ? 'lento' : 'no';
}

const CASOS = [
  ...[4, 6, 8, 12, 16, 24].map((vram) => ({ titulo: `Gráfica de ${vram} GB (entero en ella)`, d: { equipo: 'pc-grafica', ram: 16, vram } })),
  ...[8, 16, 32].map((ram) => ({ titulo: `Sin gráfica, ${ram} GB de RAM`, d: { equipo: 'pc-sin', ram, vram: 0 } })),
  ...[8, 16, 24, 32].map((ram) => ({ titulo: `Mac con chip Apple, ${ram} GB`, d: { equipo: 'mac', ram, vram: 0 } })),
];
const mayores = (sirve) => {
  const r = new Map();
  for (const x of modelos) if (sirve(x) && (!r.has(x.familia) || parametros(x) > parametros(r.get(x.familia)))) r.set(x.familia, x);
  return r;
};
console.log('Lo más grande que cabe de Gemma 4, Qwen 3.5 y gpt-oss, y total de tamaños (sin contar los añadidos el 22-12)\n');
for (const { titulo, d } of CASOS) {
  const viejos = modelos.filter((x) => !NUEVAS.includes(x.familia));
  const buenoAntes = (x) => (d.equipo === 'pc-grafica' ? antes(x, d) === 'si' : antes(x, d) !== 'no');
  const buenoAhora = (x) => (d.equipo === 'pc-grafica' ? evaluar(x, d).estado === 'si' : entra(evaluar(x, d)));
  const linea = (f) => {
    const g = mayores((x) => ['Gemma 4', 'Qwen 3.5', 'gpt-oss'].includes(x.familia) && f(x));
    return `${[...g.values()].map(nombre).join(', ') || 'ninguno'} (${viejos.filter(f).length} de ${viejos.length})`;
  };
  const entran = viejos.filter((x) => buenoAhora(x) && !buenoAntes(x)).map(nombre);
  const salen = viejos.filter((x) => !buenoAhora(x) && buenoAntes(x)).map(nombre);
  console.log(`${titulo}\n  antes: ${linea(buenoAntes)}\n  ahora: ${linea(buenoAhora)}`);
  if (entran.length) console.log(`  entran: ${entran.join(', ')}`);
  if (salen.length) console.log(`  salen:  ${salen.join(', ')}`);
}

// --- 1. El fallo: en un PC, la cifra de Mac descartaba modelos que sí caben ---
const pc = (vram, ram = 16) => ({ equipo: 'pc-grafica', ram, vram });
const mac = (ram) => ({ equipo: 'mac', ram, vram: 0 });
const sin = (ram) => ({ equipo: 'pc-sin', ram, vram: 0 });
const espera = (n, d, estado) => { const v = evaluar(m(n), d); ok(v.estado === estado, `${n} en ${JSON.stringify(d)}: sale «${v.estado}» y se esperaba «${estado}»`); };
ok(antes(m('Gemma 4 e4b'), pc(8)) !== 'si', 'la regla de antes debía descartar Gemma 4 e4b con 8 GB');
espera('Gemma 4 e4b', pc(8), 'si');
espera('Gemma 4 e2b', pc(6), 'si');
espera('Qwen 3.5 2b', pc(4), 'si');
espera('Gemma 4 12b', pc(8), 'lento'); // la versión de PC son 8 GB, no los 7,7 de Mac
espera('Gemma 4 e4b', mac(8), 'no');
espera('Gemma 4 e4b', mac(12), 'dudoso'); // en Mac sigue contando 9,5 GB
espera('Devstral Small 2 24b', pc(16), 'no'); // LM Studio pide 16,3 GB aunque en Ollama sean 15
// Sus fichas hablan de una gráfica de 24 GB y un Mac de 32 GB: con menos no se dan por buenos.
for (const n of ['Devstral Small 2 24b', 'Muse Glimmer 1.5 30b']) {
  espera(n, pc(20), 'dudoso'); espera(n, pc(20, 24), 'lento'); espera(n, pc(24), 'si');
  espera(n, mac(24), 'dudoso'); espera(n, mac(32), 'si');
}
// Qwen 4 en LM Studio con gráfica: el archivo entero (37 GB) tiene que caber entre la gráfica y la RAM.
espera('Qwen 4 35b-a3b', pc(24, 16), 'dudoso');
espera('Qwen 4 35b-a3b', pc(24, 24), 'solo-lm');

// --- 2. Nunca prometer de más ---
for (const x of modelos) {
  ok(x.ollama > 0 && (x.lm === undefined) === (x.lmFicha === undefined), `${nombre(x)}: datos incompletos`);
  for (const equipo of ['pc-sin', 'pc-grafica', 'mac', 'mac-intel']) for (const ram of escalonesRam) for (const vram of equipo === 'pc-grafica' ? escalonesGrafica : [0]) {
    const d = { equipo, ram, vram };
    const v = evaluar(x, d);
    const limite = equipo === 'pc-grafica' && v.estado === 'si' ? vram - 1 : ram - 4;
    if (entra(v)) ok(cifraOllama(x, equipo) <= limite && (equipo === 'mac-intel' || (x.lm ?? 0) <= limite), `${nombre(x)} promete de más en ${JSON.stringify(d)}`);
    if (v.estado === 'no' || v.estado === 'dudoso') ok(v.porque !== '', `${nombre(x)}: falta el porqué en ${JSON.stringify(d)}`);
    // Con más memoria nunca cabe menos.
    const mas = evaluar(x, { ...d, ram: ram * 2, vram: vram * 2 });
    if (entra(v)) ok(entra(mas) || mas.estado === 'solo-lm', `${nombre(x)}: cabe en ${JSON.stringify(d)} y no con el doble`);
  }
}

// --- 3. Lo mismo que la guía /blog/ordenador-para-ia-local/ (22-12-2026) ---
const GUIA = [
  [sin(8), ['Qwen 3.5 4b', 'Qwen 3.5 2b'], ['Gemma 4 e2b']],
  [sin(16), ['Gemma 4 e4b', 'Qwen 3.5 9b', 'Gemma 4 12b'], ['gpt-oss 20b']],
  [sin(24), ['gpt-oss 20b', 'Gemma 4 26b', 'Qwen 3.5 27b', 'Gemma 4 31b'], ['Qwen 3.5 35b', 'Qwen 4 35b-a3b']],
  [sin(32), ['Qwen 3.5 35b'], []],
  [sin(48), ['Qwen 4 35b-a3b'], []],
  [pc(4, 8), ['Qwen 3.5 2b'], ['Qwen 3.5 4b', 'Gemma 4 e2b']],
  [pc(8, 8), ['Gemma 4 e4b', 'Qwen 3.5 9b'], ['Gemma 4 12b']],
  [pc(12, 8), ['Gemma 4 12b'], ['gpt-oss 20b']],
  [pc(16, 8), ['gpt-oss 20b'], ['Gemma 4 26b', 'Qwen 3.5 27b']],
  [pc(24, 8), ['Gemma 4 31b', 'Qwen 3.5 35b'], []],
];
for (const [d, si, no] of GUIA) for (const caso of d.equipo === 'pc-sin' ? [d, { ...d, equipo: 'mac' }] : [d]) {
  const vale = (n) => (caso.equipo === 'pc-grafica' ? evaluar(m(n), caso).estado === 'si' : entra(evaluar(m(n), caso)));
  for (const n of si) ok(vale(n), `la guía dice que ${n} cabe en ${JSON.stringify(caso)}`);
  for (const n of no) ok(!vale(n), `la guía dice que ${n} no cabe en ${JSON.stringify(caso)}`);
}
for (const d of [sin(32), mac(32), pc(24, 24)]) espera('Qwen 4 35b-a3b', d, 'solo-lm');
espera('gpt-oss 20b', sin(16), 'dudoso');
espera('gpt-oss 20b', mac(16), 'dudoso');

// --- 4. «Qué equipo necesito» coincide con «qué cabe» ---
for (const x of modelos) {
  const e = equipoMinimo(x);
  for (const ram of escalonesRam) {
    ok(entra(evaluar(x, sin(ram))) === (e.pc !== undefined && ram >= e.pc), `${nombre(x)}: RAM de PC, ${ram} GB`);
    if (escalonesMac.includes(ram)) ok(entra(evaluar(x, mac(ram))) === (e.mac !== undefined && ram >= e.mac), `${nombre(x)}: Mac, ${ram} GB`);
  }
  for (const vram of escalonesGrafica) ok((evaluar(x, pc(vram)).estado === 'si') === (e.grafica !== undefined && vram >= e.grafica), `${nombre(x)}: gráfica, ${vram} GB`);
}
// La tabla «Qué cabe según tu memoria» de la página vale a la vez para un PC sin gráfica y para un Mac, salvo los
// modelos cuya ficha nombra un Mac mayor, que la página marca «solo en PC».
const lista = (d) => mayorPorFamilia(d, (x) => x.paraEmpezar || x.familia === 'gpt-oss' || x.programar).filter((x) => entra(evaluar(x, { ...d, equipo: 'mac' }))).map(nombre).sort().join();
for (const ram of escalonesRam) ok(lista(sin(ram)) === lista(mac(ram)), `con ${ram} GB, la tabla de memoria no vale igual para PC y Mac`);
for (const uso of ['todas', 'uso:general', 'uso:imagen', 'uso:programar']) for (const { d } of CASOS) {
  const x = paraEmpezar(d, uso);
  if (x) ok(filtrar(uso).includes(x) && entra(evaluar(x, d)), `para empezar: ${nombre(x)} no vale en ${JSON.stringify(d)}`);
}
ok(libreRam(2) === 0 && libreGrafica(0) === 0 && pide(m('Gemma 4 e2b'), 'mac') === 7.5, 'cuentas básicas');

// --- 5. Las tarjetas por su nombre ---
ok(new Set(graficas.map((g) => g.id)).size === graficas.length, 'hay dos gráficas con el mismo id');
for (const g of graficas) {
  const e = escalonDe(g.vram);
  ok(escalonesGrafica.includes(e) && e <= g.vram && (e === g.vram || g.vram === 11), `${g.id}: ${g.vram} GB no encaja en el formulario`);
}

if (fallos.length) { console.error(`\n✗ ${fallos.length} fallos:\n- ${[...new Set(fallos)].join('\n- ')}`); process.exit(1); }
console.log(`\n✓ Todo bien: ${modelos.length} tamaños y ${graficas.length} gráficas comprobados.`);
