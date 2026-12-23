import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';
import datos from '~/data/portadas.json';

// Los logos y capturas oficiales de cada artículo (los mismos con los que se hacen las portadas para redes)
// se enseñan en las tarjetas y en la cabecera. Al publicar un artículo nuevo salen solos de portadas.json.
const logos = import.meta.glob<ImageMetadata>('../../scripts/imagenes/logos/*.png', { eager: true, import: 'default' });
const capturas = import.meta.glob<ImageMetadata>('../../scripts/imagenes/capturas/*.webp', { eager: true, import: 'default' });

type Entrada = { logos?: string[]; captura?: string };
const entradas = datos as Record<string, Entrada | string>;

const entrada = (slug: string): Entrada => {
  const d = entradas[slug];
  return d && typeof d !== 'string' ? d : {};
};

/** Logos del artículo, en WebP y al tamaño justo (el doble de `lado`, para pantallas finas). */
export async function logosDe(slug: string, lado: number, maximo = 5): Promise<string[]> {
  const imagenes = (entrada(slug).logos ?? [])
    .map((nombre) => logos[`../../scripts/imagenes/logos/${nombre}.png`])
    .filter(Boolean)
    .slice(0, maximo);
  return Promise.all(
    imagenes.map(async (src) => (await getImage({ src, width: Math.min(lado * 2, src.width), format: 'webp' })).src),
  );
}

/** Captura de la web oficial, si el artículo la tiene. */
export async function capturaDe(slug: string): Promise<{ src: string; width: number; height: number } | null> {
  const src = capturas[`../../scripts/imagenes/capturas/${entrada(slug).captura}`];
  if (!src) return null;
  const img = await getImage({ src, width: Math.min(1120, src.width), format: 'webp', quality: 72 });
  return { src: img.src, width: Number(img.attributes.width), height: Number(img.attributes.height) };
}
