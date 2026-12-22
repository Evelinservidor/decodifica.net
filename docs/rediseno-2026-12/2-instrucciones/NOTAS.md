# Muestra 2: la hoja de instrucciones

**La idea.** La IA no trae instrucciones en la caja. Decodifica es esa hoja: dibujos de línea de cosas de casa que cuentan qué hacer casi sin palabras. Todo se apoya en el mismo filete negro, el de los dibujos y el de las viñetas que forman la página.

**La letra.** Atkinson Hyperlegible Next, del Braille Institute, hecha para que no se confundan las letras (la I de «IA» lleva remates y no parece una ele). Un solo fichero, 31 KB. Licencia libre OFL, copiada en `fuentes/`.

**Los colores.** Blanco es papel y negro es tinta. El rojo cereza (`#de0a3c`) quiere decir una sola cosa: *aquí se toca* o *esto cambia*. Lo llevan los botones, los enlaces, lo marcado y, en cada dibujo, la pieza que importa. En oscuro se cambian papel y tinta, también en los dibujos. Los logotipos conservan sus colores.

- **Sí, a medias, no:** un interruptor en tres posiciones, siempre con su palabra. «Sin confirmar» va con línea de puntos y una interrogación.
- **La calculadora:** cada tarea es un mando de tres posiciones y el resultado sale en la pantalla del aparato.
- **El logotipo:** una D con el hueco en rojo, como un botón. Se reconoce a 16 px (`capturas/logo-tamanos.webp`).

## Cómo se hace una portada nueva

Se añade una guía a `portadas.json`, en su sitio de la lista, y se ejecuta `python3 portadas.py <slug> --hoja`. Salen el dibujo de la web (SVG), la imagen de 1600x900 sin frases y la de redes de 1200x630. Tarda entre 0,3 y 2,5 segundos.

| Campo | Qué es |
|---|---|
| `slug` | el de la guía |
| `encuadre` | desde dónde se mira: pared, mesa, cerca, panel, suelo, interior, despiece. Distinto del de la guía anterior |
| `rotulo` | hasta 46 letras, tal cual están en la guía. Solo sale en la imagen de redes |
| `frase` | la frase de la guía que cuenta el dibujo, para poder comprobarlo |
| `alt` | lo que se ve, para quien no lo ve |
| `recorte` | x, y y lado del cuadrado que se enseña en las viñetas pequeñas |
| `escena` | las piezas, de atrás adelante: cuál, dónde, tamaño, giro y estado (`pantalla`, `logos`, `color`…) |

La mano no se coloca a ojo: `"toca": "tarjeta.borde"` lleva el dedo a ese punto de la pieza. La caja tiene 42 piezas (`piezas.py`), contando las pequeñas, como el imán o la moneda.

El programa avisa si una frase no está en la guía, si un logotipo no es de esa guía, queda tapado o se sale, si no hay nada en rojo y si se repiten encuadre u objeto grande con la anterior. No sabe si el dibujo tiene gracia ni si se entiende: hay que mirar la hoja.

## Las 38 guías que faltan

**Se rellenan solos:** `slug`, título, tema, fecha y minutos (vienen de la web) y el logotipo, cuando está en `scripts/imagenes/logos`. Los tres tamaños salen de la misma escena.

**Hay que pensarlos:** la acción de la guía (qué se saca, se enchufa, se apaga o se elige), las piezas que la cuentan, qué va en rojo, el encuadre, la frase, el rótulo, el alt y el recorte.

**Piezas nuevas.** Con las que hay se pueden plantear muchas: Android Auto (coche), agente de voz (altavoz y micrófono), n8n (sobre y caja), Ollama o LM Studio (portátil). Para otras faltan objetos: una hoja de cálculo, un proyector para presentaciones, un rotulador que tape datos para Presidio, un mapa de papel para Google Maps. Calculo entre 6 y 10 piezas nuevas, y con ellas más cuidado para que el trazo sea el mismo.

## Lo que se ha movido o redibujado

- En la portada, «Empieza aquí» va detrás de «Lo último»; en la lista, detrás de las guías. En la herramienta, el resumen va antes de la explicación.
- En la lista, las 38 guías sin portada nueva salen solo con su texto. Sin JavaScript se ven las 48.
- En el artículo, dos figuras del diseño viejo (el esquema de tres columnas y los pasos de Gmail) están dibujadas otra vez con lo mismo que decía su texto alternativo.

**Ficheros:** `montar.py` hace las páginas, `estilo.css` el aspecto, `trazo.py` es el lápiz, `piezas.py` la caja de piezas, `portadas.py` las portadas y `logo.py` el logotipo.
