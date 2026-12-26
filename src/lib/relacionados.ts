// Guías de «Sigue con esto»: las elegidas a mano (src/data/relacionados.ts) y, si faltan, las más nuevas del mismo tema.
import { relacionados } from '~/data/relacionados';
import { blogPostIndex, type BlogPostIndexEntry } from '~/lib/blog-post-index';
import { estaRedirigida } from '~/lib/poda-seo';

const CUANTAS = 3;

function buscar(slug: string, donde: string): BlogPostIndexEntry {
  // Los artículos que solo redirigen no tienen título ni fecha: tampoco están en el índice.
  const post = blogPostIndex.find((p) => p.slug === slug);
  if (!post || estaRedirigida(`/blog/${slug}/`)) {
    throw new Error(`src/data/relacionados.ts: «${slug}» (${donde}) no existe en el blog o redirige a otra página.`);
  }
  return post;
}

// Se revisa la lista entera una vez: un nombre mal escrito para el build aunque su artículo no se pinte.
const elegidas = new Map(
  Object.entries(relacionados).map(([slug, guias]) => {
    buscar(slug, 'artículo');
    if (guias.length > CUANTAS) throw new Error(`src/data/relacionados.ts: «${slug}» tiene más de ${CUANTAS} guías.`);
    if (guias.includes(slug)) throw new Error(`src/data/relacionados.ts: «${slug}» se recomienda a sí mismo.`);
    if (new Set(guias).size !== guias.length) throw new Error(`src/data/relacionados.ts: «${slug}» repite una guía.`);
    return [slug, guias.map((guia) => buscar(guia, `en «${slug}»`))] as const;
  }),
);

export function relacionadosDe(post: BlogPostIndexEntry): BlogPostIndexEntry[] {
  const aMano = elegidas.get(post.slug) ?? [];
  const otros = blogPostIndex.filter((p) => p.slug !== post.slug && !aMano.includes(p));
  const mismoTema = otros.filter((p) => p.tema && p.tema === post.tema);
  const resto = otros.filter((p) => !mismoTema.includes(p));
  return [...aMano, ...mismoTema, ...resto].slice(0, CUANTAS);
}
