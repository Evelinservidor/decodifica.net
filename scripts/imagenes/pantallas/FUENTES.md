# De dónde sale cada pantalla

Pantallas oficiales de las aplicaciones, bajadas el 23-12-2026 de su ficha en la App Store de España con
`scripts/imagenes/pantallas.py`. Solo se recortan, se redondean y se comprimen: no se cambia lo que se ve.
Se usan en la portada para enseñar la aplicación de la que hablan las guías.

| Archivo (`public/img/apps/`) | Aplicación | Ficha oficial | Idioma |
|---|---|---|---|
| `gemini.webp` | Google Gemini (Google LLC), pantalla 2 | https://apps.apple.com/es/app/google-gemini/id6477489729 | español |
| `gemini-chat.webp` | Google Gemini (Google LLC), pantalla 3 | https://apps.apple.com/es/app/google-gemini/id6477489729 | español |
| `whatsapp.webp` | WhatsApp, pantalla 1 | https://apps.apple.com/es/app/whatsapp/id310633997 | español |
| `claude.webp` | Claude by Anthropic (Anthropic PBC), pantalla 2 | https://apps.apple.com/es/app/claude-by-anthropic/id6473753684 | inglés (no hay en español) |
| `locally-ai.webp` | Locally AI de LM Studio (Element Labs Inc), pantalla 1 | https://apps.apple.com/es/app/locally-ai-de-lm-studio/id6741426692 | español |

Si una aplicación cambia sus pantallas, se actualiza la dirección en `pantallas.py` y se vuelve a ejecutar.
