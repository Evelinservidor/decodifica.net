// Enlaces de afiliado de Decodifica (07-12-2026).
// Regla: solo donde ya recomendamos la herramienta por méritos propios, siempre marcado como «enlace de afiliado»
// y con rel="sponsored". Una entrada con url vacía no hace nada: la ficha sigue enlazando a la web oficial.
// Para activar un programa basta con pegar aquí el enlace que da su panel (Jordi).

// «destinos» (opcional): enlaces personalizados del mismo programa que llevan a una página concreta (p. ej. precios).
export type Afiliado = { programa: string; url: string; destinos?: Record<string, string> };

export const afiliadosHerramientas: Record<string, Afiliado> = {
  // 09-12-2026, Jordi aceptado en Dub. Paga por cliente potencial cualificado; solo la ficha (las fuentes, enlace oficial).
  granola: { programa: 'Granola (Dub Partners)', url: 'https://go.granola.ai/jorge' },
  gamma: { programa: 'Gamma (PartnerStack)', url: '' },
  elevenlabs: {
    programa: 'ElevenLabs (PartnerStack)',
    url: 'https://try.elevenlabs.io/1hh9egbvbifa',
    // 08-12-2026, enlaces personalizados de Jordi en PartnerStack.
    destinos: {
      agentes: 'https://try.elevenlabs.io/decodifica-agentes', // → elevenlabs.io/agents (tutorial del agente de voz)
      precios: 'https://try.elevenlabs.io/decodifica-precios', // → elevenlabs.io/pricing (ficha de la herramienta)
    },
  },
};

// Con «destino», devuelve el enlace personalizado de esa página si existe; si no, el general.
export function afiliadoDe(slug: string, destino?: string): Afiliado | null {
  const a = afiliadosHerramientas[slug];
  if (!a || !a.url) return null;
  const url = (destino && a.destinos?.[destino]) || a.url;
  return { ...a, url };
}

// Amazon Afiliados (Amazon.es). Solo enlaces a búsquedas genéricas, nunca a un producto que no hayamos comprobado.
export const amazonTag = 'jorgecastaner-21';
export const amazonActivo = true;

export function amazonBusqueda(texto: string): string {
  return `https://www.amazon.es/s?k=${encodeURIComponent(texto)}&tag=${amazonTag}`;
}

export const avisoAmazon =
  'En calidad de Afiliado de Amazon, Decodifica obtiene ingresos por las compras adscritas que cumplen los requisitos aplicables.';
