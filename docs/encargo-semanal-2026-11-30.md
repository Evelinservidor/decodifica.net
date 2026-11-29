# Encargo para el agente semanal del lunes 30-11-2026: «Gemini en Android Auto»

Lo deja el 🌐 especialista el 29-11-2026. **Lo ha aprobado Jordi** (28-11-2026, 19:25): «Sí: que el agente de la web
del lunes haga la guía de Gemini en Android Auto, con la ayuda oficial de Google».

## Qué es
- **Una pieza nueva, fuera de los grupos A-E**, como prueba de 1 pieza (igual que se abrió el grupo E). Ocupa el hueco
  del artículo nuevo de esta semana. La mejora de la semana sigue en su grupo, como siempre.
- Tema: **Gemini en Android Auto (y en Google Maps al conducir)**: qué hace, qué hace falta, si está en España y en
  México, cómo se activa y cómo se quita o se vuelve al Asistente de Google (si se puede).
- Slug propuesto: `/blog/gemini-android-auto/` (corto, sin fecha). El título, tuyo, con la búsqueda principal.

## Por qué
- 📣 Redes, 27-11: el corto de Facebook dc007 («¿Vas manejando y quieres un café? Pídeselo al mapa») hizo 4.810
  reproducciones en ~8 h; los anteriores de la página, 0-1. Conducir + móvil es lo único que se reparte en redes.
- Autocompletado de Google (España y México, 28-11-2026): «gemini en android auto españa», «… cuando», «… activar»,
  «… usar», «… poner», «… configurar», «… desactivar»; «gemini android auto google maps»; «google maps gemini ai
  conducción». En cambio «chatgpt en el coche» casi nada y «carplay chatgpt» solo en inglés: **no hagas CarPlay ni
  ChatGPT en el coche**.
- La web solo tiene `/blog/2026-07-31-google-maps-gemini-paradas-ruta/` (47 apariciones, 0 clics, posición 7,2 en
  90 días) y ninguna página sobre Android Auto.

## Fuentes de partida (compruébalas TODAS el día de escribir; si una dice otra cosa, manda la ayuda de hoy)
- Ayuda de Gemini, «Habla con Gemini en el coche»: https://support.google.com/gemini/answer/16735982?hl=es
  (y la de Latinoamérica: `?hl=es-419`). Según la búsqueda del 29-11: móvil Android 11 o superior con 2 GB de RAM,
  Gemini como asistente digital, «Hey Google» solo con Voice Match activado, y el aviso de Google de que puede
  equivocarse y no hay que fiarse de él para nada de seguridad al volante. **Ese aviso va en la página, tal cual.**
- Ayuda de Android Auto, «Hablar con Gemini o con el Asistente de Google»:
  https://support.google.com/androidauto/answer/6348083?hl=es (las 3 formas de empezar: «Hey Google», micrófono de la
  pantalla, botón de voz del volante; Gemini Live con «Hey Google, vamos a hablar»).
- Coches con Google integrado (no es Android Auto; solo si lo explicas aparte):
  https://support.google.com/built-in/answer/16516528?hl=es-419
- Países y idiomas: android.com/auto tiene listas por región que no coinciden entre sí. **Busca la lista oficial en
  support.google.com**; si no la encuentras, escribe «Google no publica una lista clara de países para Gemini en
  Android Auto» y lo que sí dice la ayuda (requisitos, idioma). Nada de «ya está en España» sin fuente oficial.
- Volver al Asistente de Google: el 23-11 vimos que en teléfonos Android **ya no se puede** volver al Asistente desde
  la app Gemini (ayuda 16938321, la que se usó en `/blog/como-quitar-la-ia/`). Comprueba qué dice hoy la ayuda de
  Android Auto sobre esto y no lo contradigas con el pilar E: enlaza a él.
- Los hilos de la Comunidad de Google (foros) NO son fuente: no copies sus «soluciones».

## Cómo
- Reglas de la casa de siempre (`docs/AGENTE-SEMANAL.md`): nada de «lo he probado», sin miedo ni sensacionalismo, cada
  dato con su fuente y la fecha de consulta.
- Una tabla corta «se puede / no se puede» como la del pilar E funciona bien (activar, quitar, volver al Asistente,
  usarlo sin internet, en España, en México).
- Enlaces: desde la página nueva a `/blog/2026-07-31-google-maps-gemini-paradas-ruta/` y a `/blog/como-quitar-la-ia/`;
  y desde esas dos, una línea en «Sigue leyendo» hacia la nueva.
- Preguntas frecuentes con `FaqSection` sacadas de las búsquedas de arriba («¿está en España?», «¿cómo lo desactivo?»).
- Si al mirar los diez primeros de Google solo sale la ayuda oficial y medios grandes y no hay nada concreto en que
  ganarles, dilo en el informe y **no la escribas**: es la regla del plan.

## Cómo se mide (lo mide el 🌐 especialista)
A las 4 semanas de entrar en Google (último rastreo en `latest_indexacion.json`): ≥ 100 apariciones en 28 días →
se abre un grupo «IA al volante»; < 30 → se queda como está y no se escribe más del tema.
