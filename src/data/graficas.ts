/**
 * Tarjetas gráficas por su nombre, para la calculadora de IA local (/herramientas/ia-local-mi-ordenador/): quien no sabe
 * cuánta memoria tiene su gráfica la elige aquí y la página pone los GB.
 *
 * Fuentes (consultadas el 23-12-2026): las tablas comparativas de NVIDIA («Standard Memory Config»), una para sobremesa y
 * otra para portátil; la ficha de cada Radeon de sobremesa («Max Memory Size»), y las listas de Radeon de portátil y de
 * sobremesa de AMD (el mismo dato, dentro del código de la página). Si una tarjeta se vende con dos memorias, va dos veces.
 * Fuera, a propósito: GTX 10 y anteriores y GTX 16 y RTX 20 de portátil (esas tablas de NVIDIA no dan su memoria), Radeon
 * anteriores a la serie RX 6000 (AMD solo da el máximo, y puede haber versiones con menos), Radeon RX 6300M (2 GB, menos
 * que el mínimo del formulario) e Intel Arc (su web responde 403).
 * Después de cambiar algo: `node scripts/comprobar_calculadora.mjs`.
 */
export const consultadoGraficas = '2026-12-23';

export type GrupoGrafica = 'NVIDIA de sobremesa' | 'NVIDIA de portátil' | 'AMD Radeon de sobremesa' | 'AMD Radeon de portátil';
export interface Grafica {
  id: string; // va en el enlace para compartir: no cambiarlo
  nombre: string;
  grupo: GrupoGrafica;
  vram: number; // GB
  ficha?: string; // Radeon de sobremesa: su página en amd.com
}

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');
const nvidia = (grupo: GrupoGrafica, filas: [string, ...number[]][]): Grafica[] =>
  filas.flatMap(([nombre, ...memorias]) => memorias.map((vram) => ({
    id: slug(`${nombre}${grupo === 'NVIDIA de portátil' ? ' portatil' : ''} ${vram}`), nombre, grupo, vram,
  })));
const amd = (filas: [string, number, string][]): Grafica[] =>
  filas.map(([nombre, vram, pagina]) => ({
    id: slug(`${nombre} ${vram}`), nombre, grupo: 'AMD Radeon de sobremesa', vram,
    ficha: pagina ? `https://www.amd.com/en/products/graphics/desktops/radeon/${pagina}.html` : undefined,
  }));

export const graficas: Grafica[] = [
  ...nvidia('NVIDIA de sobremesa', [
    ['RTX 5090', 32], ['RTX 5080', 16], ['RTX 5070 Ti', 16], ['RTX 5070', 12], ['RTX 5060 Ti', 16, 8], ['RTX 5060', 8], ['RTX 5050', 8],
    ['RTX 4090', 24], ['RTX 4080 SUPER', 16], ['RTX 4080', 16], ['RTX 4070 Ti SUPER', 16], ['RTX 4070 Ti', 12], ['RTX 4070 SUPER', 12],
    ['RTX 4070', 12], ['RTX 4060 Ti', 16, 8], ['RTX 4060', 8],
    ['RTX 3090 Ti', 24], ['RTX 3090', 24], ['RTX 3080 Ti', 12], ['RTX 3080', 12, 10], ['RTX 3070 Ti', 8], ['RTX 3070', 8],
    ['RTX 3060 Ti', 8], ['RTX 3060', 12, 8], ['RTX 3050', 8, 6],
    ['RTX 2080 Ti', 11], ['RTX 2080 SUPER', 8], ['RTX 2080', 8], ['RTX 2070 SUPER', 8], ['RTX 2070', 8], ['RTX 2060 SUPER', 8], ['RTX 2060', 12, 6],
    ['GTX 1660 Ti', 6], ['GTX 1660 SUPER', 6], ['GTX 1660', 6], ['GTX 1650 SUPER', 4], ['GTX 1650', 4], ['GTX 1630', 4],
  ]),
  ...nvidia('NVIDIA de portátil', [
    ['RTX 5090', 24], ['RTX 5080', 16], ['RTX 5070 Ti', 12], ['RTX 5070', 12, 8], ['RTX 5060', 8], ['RTX 5050', 8],
    ['RTX 4090', 16], ['RTX 4080', 12], ['RTX 4070', 8], ['RTX 4060', 8], ['RTX 4050', 6],
    ['RTX 3080 Ti', 16], ['RTX 3080', 16, 8], ['RTX 3070 Ti', 8], ['RTX 3070', 8], ['RTX 3060', 6], ['RTX 3050 Ti', 4], ['RTX 3050', 6, 4],
  ]),
  ...amd([
    ['RX 9070 XT', 16, '9000-series/amd-radeon-rx-9070xt'], ['RX 9070', 16, '9000-series/amd-radeon-rx-9070'],
    ['RX 9070 GRE', 12, '9000-series/amd-radeon-rx-9070-gre'], ['RX 9060 XT', 16, '9000-series/amd-radeon-rx-9060xt'],
    ['RX 9060 XT', 8, '9000-series/amd-radeon-rx-9060xt-8gb'], ['RX 9060 XT LP', 16, '9000-series/amd-radeon-rx-9060xt-lp'],
    ['RX 9060', 8, '9000-series/amd-radeon-rx-9060'], ['RX 9050', 8, '9000-series/amd-radeon-rx-9050'],
    ['RX 9050', 4, '9000-series/amd-radeon-rx-9050-4gb'],
    ['RX 7900 XTX', 24, '7000-series/amd-radeon-rx-7900xtx'], ['RX 7900 XT', 20, '7000-series/amd-radeon-rx-7900xt'],
    ['RX 7900 GRE', 16, '7000-series/amd-radeon-rx-7900-gre'], ['RX 7800 XT', 16, '7000-series/amd-radeon-rx-7800-xt'],
    ['RX 7700 XT', 12, '7000-series/amd-radeon-rx-7700-xt'], ['RX 7700', 16, '7000-series/amd-radeon-rx-7700'],
    ['RX 7600 XT', 16, '7000-series/amd-radeon-rx-7600-xt'], ['RX 7600', 8, '7000-series/amd-radeon-rx-7600'],
    ['RX 7400', 8, '7000-series/amd-radeon-rx-7400'],
    ['RX 6950 XT', 16, '6000-series/amd-radeon-rx-6950-xt'], ['RX 6900 XT', 16, '6000-series/amd-radeon-rx-6900-xt'],
    ['RX 6800 XT', 16, '6000-series/amd-radeon-rx-6800-xt'], ['RX 6800', 16, '6000-series/amd-radeon-rx-6800'],
    ['RX 6750 XT', 12, '6000-series/amd-radeon-rx-6750-xt'], ['RX 6700 XT', 12, '6000-series/amd-radeon-rx-6700-xt'],
    ['RX 6700', 10, '6000-series/amd-radeon-rx-6700'], ['RX 6650 XT', 8, '6000-series/amd-radeon-rx-6650-xt'],
    ['RX 6600 XT', 8, '6000-series/amd-radeon-rx-6600-xt'], ['RX 6600', 8, '6000-series/amd-radeon-rx-6600'],
    ['RX 6500 XT', 8, '6000-series/amd-radeon-rx-6500-xt'], ['RX 6500 XT', 4, ''],
    ['RX 6400', 4, '6000-series/amd-radeon-rx-6400'],
  ]),
  ...([
    ['RX 7900M', 16], ['RX 7800M', 12], ['RX 7700S', 8], ['RX 7600M XT', 8], ['RX 7600M', 8], ['RX 7600S', 8],
    ['RX 6800M', 12], ['RX 6800S', 8], ['RX 6700M', 10], ['RX 6700S', 8], ['RX 6650M XT', 8], ['RX 6650M', 8], ['RX 6600M', 8],
    ['RX 6600S', 4], ['RX 6550M', 4], ['RX 6550S', 4], ['RX 6500M', 4], ['RX 6450M', 4],
  ] as [string, number][]).map(([nombre, vram]): Grafica => ({ id: slug(`${nombre} ${vram}`), nombre, grupo: 'AMD Radeon de portátil', vram })),
];

export const gruposGrafica = [...new Set(graficas.map((g) => g.grupo))];
/** «RTX 4060 de portátil»: el nombre solo no basta, porque la de sobremesa puede llevar otra memoria. */
export const nombreGrafica = (g: Grafica) => `${g.nombre}${g.grupo.endsWith('portátil') ? ' de portátil' : ''}`;
/** ¿Hay otra con el mismo nombre y grupo pero otra memoria? */
export const dosMemorias = (g: Grafica) => graficas.some((x) => x !== g && x.nombre === g.nombre && x.grupo === g.grupo && x.vram !== g.vram);

export const fuentesGraficas = [
  { nombre: 'NVIDIA: comparativa de gráficas GeForce de sobremesa (memoria de cada una)', url: 'https://www.nvidia.com/en-us/geforce/graphics-cards/compare/' },
  { nombre: 'NVIDIA: comparativa de gráficas GeForce de portátil, series 50 y 40', url: 'https://www.nvidia.com/en-us/geforce/laptops/compare/' },
  { nombre: 'NVIDIA: comparativa de gráficas GeForce de portátil, serie 30', url: 'https://www.nvidia.com/en-us/geforce/laptops/compare/30-series/' },
  { nombre: 'AMD: gráficas Radeon de sobremesa (cada nombre de la tabla enlaza a su ficha)', url: 'https://www.amd.com/en/products/graphics/desktops/radeon.html' },
  { nombre: 'AMD: gráficas Radeon de portátil (memoria de cada una)', url: 'https://www.amd.com/en/products/graphics/laptops/radeon.html' },
  { nombre: 'Microsoft: encontrar información sobre el dispositivo Windows (cuánta RAM tienes)', url: 'https://support.microsoft.com/es-es/windows/experience/find-information-about-your-windows-device' },
  { nombre: 'Microsoft, blog de DirectX: las gráficas en el Administrador de tareas (memoria dedicada y compartida)', url: 'https://devblogs.microsoft.com/directx/gpus-in-the-task-manager/' },
  { nombre: 'Apple: «Acerca de este Mac» (chip y memoria)', url: 'https://support.apple.com/es-es/102767' },
];
