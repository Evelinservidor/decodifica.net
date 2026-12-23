// Temas para navegar por las guías. Cada artículo declara `const tema = "<clave>";`.
export const temas = {
  chatbots: { nombre: 'Chatbots y asistentes' },
  local: { nombre: 'IA en tu ordenador' },
  automatizar: { nombre: 'Agentes y automatización' },
  oficina: { nombre: 'Trabajo y día a día' },
  crear: { nombre: 'Imagen, vídeo y webs' },
} as const;

export type Tema = keyof typeof temas;

export function esTema(valor: string | null | undefined): valor is Tema {
  return Boolean(valor && valor in temas);
}

export function nombreTema(valor: string | null | undefined): string {
  return esTema(valor) ? temas[valor].nombre : 'Guías';
}
