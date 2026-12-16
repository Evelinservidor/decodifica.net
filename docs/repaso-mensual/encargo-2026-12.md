# Encargo del especialista de la web para el repaso mensual del 20-12-2026

Lo deja el 🌐 especialista el 16-12-2026, con el informe de Google del lunes 14-12 (`data/gsc_weekly/latest_28d.json`,
28 días al 11-12) y `scripts/datos_caducan.py` de hoy. Es una lista de partida: mandan las normas de siempre (como
máximo 5 artículos, solo datos comprobados en fuentes oficiales). Si una no tiene nada desfasado, no la toques y dilo.

## 1. Primero: lo que ya sabemos que está mal o caduca

| # | Página | Apariciones / clics / posición (28 d) | Qué hacer |
|---|---|---|---|
| 1 | `/blog/chatgpt-work-archivos-a-entregables/` | 32 / 0 / 7 | **Desfasada desde el 14-12**: ChatGPT quitó las pestañas Chat y Work (todo en una conversación; ChatGPT y Codex comparten límite de uso en Plus, Pro y Business, poco a poco). Lo avisó `docs/novedades/2026-12-15.md`. Rehacer lo que diga «elige la pestaña Work / Chat o Work» con la nota oficial de OpenAI (release notes de ChatGPT del 14-12) y su ayuda; si una función ya no existe, decirlo claro. La imagen `chat-o-work-cuando-usar-cada-uno.webp` también queda vieja: quitarla o rehacerla. Revisada por última vez el 06-10. |
| 2 | `/blog/ollama-que-es-como-usar/` | 1.451 / 5 / 10,2 | Regla de los 30 días (H35): datos comprobados por última vez el 23-11 → se pasa el **23-12**. Comprobar versiones, requisitos y modelos contra docs.ollama.com y ollama.com/library; fecha nueva en el texto, «Fuentes» y `modifiedDate`. Poner datos al día NO es un cambio de título: no toques título ni descripción (el jueves la tiene en la lista). |

## 2. NO tocar este mes (pruebas abiertas o cambiadas hace menos de 3 semanas)

| Página | Por qué |
|---|---|
| `/blog/como-quitar-la-ia/`, `/blog/quitar-muse-whatsapp/`, `/blog/muse-meta-que-es/` | Pilar E y Muse, cambiados el 10 y el 14-12. |
| `/blog/claude-ia-que-es-gratis/` | Título nuevo el 14-12 y Claude Design el 15-12. |
| `/blog/lm-studio-que-es-como-usar/` | Prueba de título del 03-12: se mide el 21-12. |
| `/blog/claude-skills-1000-gratis/` y `/blog/ia-local-sin-internet/` | Títulos del 07-12: se miden el 21 y el 28-12. |
| `/blog/prompts-para-claude/`, `/blog/claude-code-sin-saber-programar/` y la de Claude para emails | Títulos del jueves 10-12. |
| `/blog/n8n-que-es-gratis/` | Datos comprobados el 15-12 (PR #110). |
| `/herramientas/ia-local-mi-ordenador/` | La mejora el agente del miércoles 16-12 (PR #112). |
| `/blog/2026-07-26-arena-ai-modelos-gratis/` | Título del 14-12. |

Solo si encuentras un dato FALSO en alguna de estas, corrígelo y explícalo en el repaso.

## 3. Después, a tu elección (con apariciones y sin tocar hace tiempo)
`/blog/ia-crea-presentaciones-completas/` (201 / 1 / 17,7), `/blog/ia-organiza-pendientes/` (156 / 2 / 7,8),
`/blog/ia-mejora-excel/` (136 / 1 / 9,4), `/blog/deepseek-app-oficial-espanol/` (210 / 2 / 9,5). Mira antes su último
commit (`git log -1 -- <fichero>`): si cambió hace menos de 3 semanas, sáltala.
