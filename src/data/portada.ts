// La guía destacada de la portada y las tarjetas que la acompañan.
import { blogPostIndex } from '~/lib/blog-post-index';
import { masLeidos } from '~/lib/mas-leidos';

/**
 * PARA CAMBIAR LA GUÍA DESTACADA, CAMBIA SOLO ESTA LÍNEA: lo que va detrás de /blog/ en su dirección.
 * Vale cualquier guía publicada. Si está en `fichas`, usa ese texto y esa pantalla; si no, su título, su descripción y sus logos.
 */
export const destacada = 'quitar-muse-whatsapp';

/** Pantallas oficiales de la App Store: scripts/imagenes/pantallas/FUENTES.md */
const pantallas = {
  whatsapp: { app: 'WhatsApp', nombre: 'whatsapp', ancho: 528, alto: 810, grande: true, alt: 'Lista de chats de WhatsApp' },
  claude: { app: 'Claude', nombre: 'claude', ancho: 480, alto: 680, grande: false, alt: 'La aplicación de Claude, en inglés' },
  gemini: { app: 'Gemini', nombre: 'gemini-chat', ancho: 480, alto: 680, grande: false, alt: 'La aplicación de Gemini' },
  locally: { app: 'Locally AI', nombre: 'locally-ai', ancho: 528, alto: 789, grande: false, alt: 'Locally AI, una aplicación que funciona sin internet: le enseñan una foto y preguntan «¿Qué me puedes decir sobre este edificio?»' },
};
export type Pantalla = (typeof pantallas)[keyof typeof pantallas];

export interface Ficha {
  slug: string;
  titulo: string;
  sub: string;
  boton: string;
  pantallas: Pantalla[];
  oscura?: boolean;
}

// En orden: las dos primeras que no sean la destacada (ni repitan su pantalla) salen a su lado.
const fichas: Ficha[] = [
  { slug: 'quitar-muse-whatsapp', titulo: 'Quita Muse de WhatsApp.', sub: 'Desconecta el agente de IA de Meta y borra su chat en cuatro pasos.', boton: 'Ver los pasos', pantallas: [pantallas.whatsapp] },
  { slug: 'claude-o-gemini', titulo: '¿Claude o Gemini?', sub: 'Cuál te conviene según lo que quieras hacer.', boton: 'Comparar', pantallas: [pantallas.claude, pantallas.gemini] },
  { slug: 'ia-movil-sin-internet', titulo: 'IA sin internet.', sub: 'En tu propio móvil, sin que nada salga de él.', boton: 'Cómo se hace', pantallas: [pantallas.locally], oscura: true },
  { slug: 'como-quitar-la-ia', titulo: 'Quita la IA de WhatsApp.', sub: 'Qué se puede apagar de verdad y qué no.', boton: 'Leer la guía', pantallas: [pantallas.whatsapp] },
];

const post = blogPostIndex.find((p) => p.slug === destacada);
if (!post) throw new Error(`src/data/portada.ts: no existe la guía destacada «${destacada}»`);

export const guiaDestacada: Ficha = fichas.find((f) => f.slug === destacada) ?? {
  slug: post.slug,
  titulo: post.title,
  sub: post.description,
  boton: 'Leer la guía',
  pantallas: [],
};

/** Solo se dice si es verdad: la primera por clics en el último informe de Search Console. */
export const esLaMasLeida = masLeidos(1)[0]?.slug === destacada;

export const acompanantes = fichas
  .filter((f) => f.slug !== destacada && !f.pantallas.some((p) => guiaDestacada.pantallas.includes(p)))
  .concat(fichas.filter((f) => f.slug !== destacada))
  .filter((f, i, todas) => todas.indexOf(f) === i)
  .slice(0, 2);
