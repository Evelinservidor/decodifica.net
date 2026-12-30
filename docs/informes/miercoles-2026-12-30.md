# Agente de los miércoles · 30-12-2026 (5.º turno)

**Esta semana: tarea B.** El corto con más vistas de las dos últimas semanas es «¿Te salió Gemini en Chrome? Quitar el botón no basta: mira
estos permisos» (25-12): **78.270 vistas** en Facebook e Instagram; el segundo, 1.719. Su guía es `/blog/como-quitar-la-ia/`.
**El miércoles 06-01 toca A** (la calculadora).

Página nueva: ninguna. Dirección, título y descripción, sin tocar.

## Qué pasaba

- En el móvil, la primera pantalla eran el título y la foto. Chrome salía en el sexto apartado.
- El apartado decía qué permisos apagar, pero no qué hace cada uno, y usaba los nombres de España, donde esta función no existe.

## Qué se ha hecho

1. **Respuesta corta en la primera pantalla**, debajo del título: el botón solo se esconde, los permisos van aparte, la dirección donde se apagan y
   un enlace a los pasos. Se lee entera sin bajar (móvil de 390 × 844).
2. **Apartado de Chrome reescrito:** quitar el botón, apagar los permisos (qué hace cada uno), borrar lo guardado, qué hay en el móvil y
   cómo no tenerlo de ninguna forma.
3. **Nombres de la ayuda para Latinoamérica**, con los de España al lado («Dejar de fijar Gemini» / «Desfijar Gemini»).
4. **Error nuestro corregido: Android.** La guía decía que Chrome no tiene Gemini en Android. La ayuda en español lo sigue diciendo, pero la inglesa
   dice que sí, con requisitos y una lista que incluye toda Latinoamérica de habla hispana salvo Cuba. La guía cuenta la contradicción.
5. Una pregunta frecuente nueva, dos filas de la tabla al día y «Qué ha cambiado».
6. **Plantilla:** `Articulo.astro` admite un hueco opcional (`slot="arriba"`) entre la entradilla y la firma. Solo lo usa esta guía; las demás salen igual.

## Coste del cambio

El recuadro baja la «Respuesta rápida» general unos 270 píxeles en el móvil. Quien llega buscando WhatsApp la ve algo más tarde. Si
el corto deja de traer gente, se quita borrando el `slot="arriba"` de la guía.

El vigía recomendaba no tocar esta guía antes del 04-01. Se ha tocado porque el encargo de Jordi manda sobre el vigía y mantiene la tarea B.

## Juez de fuentes (una vuelta, 7 puntos, todos arreglados)

1. Android (arriba): el grave. **Arreglado**; comprobado otra vez en la ayuda en inglés.
2. «Navegar por ti» funciona en Estados Unidos y también en la India: **arreglado**.
3. En el iPhone se puede evitar que comparta la página por defecto: **arreglado**.
4. El contenido de las páginas se registra «temporalmente» y no sale en el historial: **arreglado**.
5. Faltaba enlazar la ayuda para Latinoamérica: **arreglado**.
6. La IA que Chrome descarga no está en todos los ordenadores: **arreglado**.
7. «Hay un quinto ajuste» no era exacto: **arreglado**.

Los arreglos los he comprobado yo en la fuente; no han pasado por una segunda vuelta del juez.

## Comprobaciones

- `npm run type-check`, `npm run build` (142 páginas) y `seo_preflight.py`: sin errores. `datos_caducan.py`: ninguna se pasa.
- Vista en móvil y ordenador, en claro y en oscuro: nada se sale por los lados.

## Lo que no se pudo comprobar

- **Si Gemini en Chrome ya sale en los Android de Latinoamérica.** Google se contradice y no hay anuncio con fecha.
- **Cómo se esconde en el móvil:** la ayuda no lo explica.
- **Los nombres exactos en la pantalla:** salen de la ayuda de Google, no de un Chrome abierto. No se ha probado nada.
- **Cuánta gente llegó a la guía desde el corto:** el marcador da vistas, no visitas.
- No ha hecho falta preguntar a Muse.

## Para otros agentes

- **Lunes 04-01 (directorio):** el apartado de Chrome ya está al día. No quitar el recuadro de arriba ni cambiar la dirección interna
  `#chrome-quitar-el-boton-de-gemini-y-sus-permisos`.
- **Cortos:** no decir que Gemini en Chrome «no está en Android».
- **Miércoles 06-01, calculadora:** Ollama da el peso de Qwen 4 (37 GB), no su memoria; hay que decirlo (pendiente del 28-12).

## Páginas tocadas

- `/blog/como-quitar-la-ia/`
