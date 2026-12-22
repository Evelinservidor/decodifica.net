# 1 · Cartel

**La idea.** Decodifica contesta, y la respuesta se lee desde la otra acera. La web es una pared empapelada con carteles de imprenta de pueblo: cada línea se ensancha o se estrecha hasta llenar el papel de lado a lado. No hay dibujos: el dibujo es la respuesta. El artículo es papel blanco para leer, y su cartel es «En resumen».

## Letras
- **Anybody** (carteles, veredictos y titulares): de la más estrecha a la más ancha hay el triple, y se usa su propio eje de anchura; nunca se estira. `cartel.woff2`, 21 KB: solo mayúsculas, cifras y signos, con los acentos, las comas y el rabo de la Q recogidos para poder pegar las líneas. Como está modificada, se llama «Decodifica Cartel».
- **Atkinson Hyperlegible Next** (todo lo que se lee): hecha para gente con poca vista. `lectura.woff2`, 21 KB.
- Las dos con licencia SIL OFL 1.1; el texto está en `fuentes/`.

## Colores: el papel dice de qué va la guía
| Papel | Tema | Segunda tinta |
|---|---|---|
| Amarillo `#FFCE1F` | Chatbots y asistentes | rojo `#C81E12` |
| Verde `#62CB8C` | IA en tu ordenador | verde botella `#0B4A35` |
| Naranja `#FF8B3D` | Agentes y automatización | granate `#7A1208` |
| Rosa `#FF9DB8` | Trabajo y día a día | carmín `#B00F2B` |
| Azul `#7CC6F0` | Imagen, vídeo y webs | azul tinta `#123C8C` |

Tinta casi negra `#17120F`. Blanco, solo para leer. El rojo de los veredictos quiere decir «No» o «hace falta pagar». En oscuro el papel de leer es `#211C19` y los carteles bajan de luz.

## Hacer una portada nueva
Se añade una ficha a `portadas.json` y se lanza `python3 portadas.py <slug>`. El tipo de cartel sale de los campos que rellenes:

| Lo que cuenta la guía | Campos |
|---|---|
| Una pregunta con respuesta | `pregunta`, `respuesta` |
| Dos cosas frente a frente | `uno`, `otro` |
| Un número | `cifra`, `junto`, `texto` |
| Una fecha | `antes`, `dia`, `mes`, `anio`, `texto` |
| Un error que comete la gente | `aviso`, `remate` |
| Varias cosas, cada una con su respuesta | `cabecera`, `filas` |
| Una frase | `lineas` |

Siempre: `slug`, `una_palabra` (la imagen para Google), `logos` y `de_donde_sale` (frases copiadas de la guía; si no están en el `.astro`, no imprime). Un logotipo entra como palabra: `{whatsapp}`. « / » obliga a partir la línea. El color, los cortes y las anchuras los pone el programa, y avisa si dos guías seguidas salen con el mismo tipo. `--mural` las junta todas en `portadas/_mural.webp`.

Salen la de la web en tres proporciones (SVG), la de redes (menos de 100 KB) y la de Google. De 0,3 a 5 segundos por guía; las diez, unos 20. Hace falta `pip install fonttools brotli uharfbuzz`.

## Las 38 que faltan
Probado con un borrador automático de las 38, hecho con el gancho de la portada actual: salen todas sin error en 40 segundos, pero **no valdría publicarlas así**: 31 son una frase suelta y se parecen entre sí.
- **Se rellena solo:** `slug`, color, logotipos (34 de 38 ya los tienen apuntados) y `cifra` en las 7 que ya llevan un número en la portada actual.
- **Hay que pensarlo una a una:** cuál es la respuesta y, con ella, el tipo de cartel; `una_palabra`; y la frase de `de_donde_sale`. Ejemplos por decidir leyendo la guía: «¿n8n es gratis?», Ollama frente a LM Studio, «¿Qwen 4 cabe en tu PC?».
- **Antes:** conseguir sin fondo los logotipos que hoy traen un cuadro blanco (OpenAI, n8n, AnythingLLM). Sobre papel de color se ven como una pegatina.

## Para montarla en la web
`fuentes.py` hace las letras, `logo.py` el logotipo, `montar.py` las cuatro páginas. Los titulares se miden al montar, así que se ven bien sin JavaScript. Solo el resultado de la calculadora se mide en el navegador (`ajuste.js`, con las mismas reglas que `imprenta.py`: si cambia una, cambia la otra).
