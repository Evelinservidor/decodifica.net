/**
 * Site configuration
 * Single source of truth for site-wide constants.
 */
export const siteConfig = {
  name: 'Decodifica',
  tagline: 'Guías de IA práctica en español',
  description:
    'Guías de IA práctica en español: qué es cada herramienta, cuánto cuesta y cómo se usa. Con fuentes oficiales y sin relleno.',
  url: 'https://decodifica.net',
  ogImage: '/og-default.png',
  author: {
    name: 'Jordi Castañeira',
    email: 'hola@decodifica.net',
    publicEmailLabel: 'hola@decodifica.net',
    collaborationsEmail: 'colaboraciones@decodifica.net',
  },
  social: {
    facebook: 'https://www.facebook.com/Decodificaia',
    bluesky: 'https://bsky.app/profile/jc-ia.bsky.social',
    // 02-11-2026: plan de crecimiento aprobado por Jordi (el vídeo corto, en Facebook, Instagram y TikTok).
    tiktok: 'https://www.tiktok.com/@decodificalaia',
    // Instagram: se rellena cuando Jordi cree la cuenta (docs/PARA-JORDI-PASOS.md, paso 2). Vacío = no sale en la web.
    instagram: '',
    // 14-10-2026 (Jordi): sin Reddit en el pie: el enlace llevaba a la cuenta de otro proyecto (Pergaminos Prohibidos).
    reddit: '',
  },
  newsletter: {
    url: 'https://buttondown.email/decodifica',
    username: 'decodifica',
  },
  pillars: [
    {
      id: 'apps-web',
      title: 'Herramientas y modelos que puedes probar',
      description:
        'Apps web, modelos abiertos, alternativas gratuitas y productos nuevos con utilidad real.',
      icon: 'apps',
    },
    {
      id: 'tips-productividad',
      title: 'Productividad práctica con IA',
      description:
        'Prompts, workflows y decisiones para ahorrar tiempo en tareas reales.',
      icon: 'lightning',
    },
  ],
  antiTopics: [
    'Cortometrajes IA / vídeo artístico',
    'Wearables / Ray-Ban Meta',
    'Geopolítica IA como tema central',
    'Tutorial técnico profundo sin utilidad inmediata',
    'Comparativa genérica sin prueba ni decisión',
  ],
} as const;

export type SiteConfig = typeof siteConfig;
