// Esquemas de los artículos (src/data/esquemas/<artículo>/<nombre>.json). Los escribe
// scripts/imagenes/esquema.py al generar la imagen /img/blog/<artículo>/<nombre>.webp.
export type Esquema = { titulo?: string; pie?: string } & (
  | { tipo: 'pasos'; pasos: (string | [string, string])[] }
  | { tipo: 'comparativa'; columnas: { nombre: string; precio?: string; puntos: string[]; destacar?: boolean }[] }
  | { tipo: 'resumen'; filas: [string, string][] }
);

const archivos = import.meta.glob<Esquema>('/src/data/esquemas/*/*.json', { eager: true, import: 'default' });

/** El esquema que corresponde a una imagen de artículo, si la imagen es un esquema. */
export function esquemaDe(src: string): Esquema | undefined {
  return archivos[src.replace(/^\/img\/blog\//, '/src/data/esquemas/').replace(/\.webp$/, '.json')];
}
