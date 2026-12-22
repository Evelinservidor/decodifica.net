# A escala

**La idea.** Decodifica no te pide que te fíes: te enseña el dato, hecho a escala. Cada guía es su cifra convertida en formas macizas que se cuentan o se miden de un vistazo. Los bloques de la portada y de la lista cambian de tamaño y de forma según ese dato. No hay líneas finas, sombras ni tarjetas iguales.

**Dónde se ve a escala**
- Artículo: 59 piezas, una por fila de la tabla (17 sí, 27 a medias, 11 no, 4 sin confirmar). Al pulsar una, vas a su fila. El filtro de veredictos es a la vez un gráfico de barras.
- Calculadora: lo marcado se ve como cantidad y el resultado son 9 piezas, una por asistente. Los precios de la App Store de España van en barras (es la única columna con una sola moneda).
- Temas: la superficie de cada bloque es su número de guías. Lo más leído: la letra baja con el puesto.

**Colores.** Verde: lo que sí. Rojo: lo que no, o lo que hay que pagar; en las portadas, también lo que cambia. Cielo: a medias y el resto. Tinta: texto y siluetas. Papel: fondo. Siempre van con forma y palabra: cuadro lleno (sí), medio cuadro (a medias), aspa (no), interrogación (sin confirmar). De noche son las mismas tintas, más claras o más oscuras; están al principio de `estilo.css`.

**Letra.** Jost para títulos y cifras; Atkinson Hyperlegible Next para leer. 57 KB las dos. Licencia SIL OFL 1.1, con su texto en `fuentes/`.

**Logo.** `logo.svg`: una D hecha con un bloque y medio disco; el bloque ocupa la mitad que el medio disco. `logo-icono.svg` es el de la pestaña. A 16-32 px: `capturas/logo-tamanos.webp`.

## Hacer una portada nueva

1. Añade la guía a `portadas.json`, la primera de la lista (es el orden de la web).
2. `python3 portadas.py --revisar` comprueba los datos. `python3 portadas.py <slug>` dibuja.
3. Mírala. Luego, `python3 montar.py`.

Campos de siempre: `slug`, `tipo`, `campo` (color de fondo), `domina` (el color que más se ve; no puede repetir el de la guía de al lado), `frase` (copiada de la guía), `dato` y `alt` (el dato dicho con palabras).

| tipo | sirve para | en `dato` |
|---|---|---|
| `contar` | cuántas de un total | `total`, `si` |
| `si-no` | qué entra y qué no | `piezas`: `si`, `frase` |
| `reparto` | dos frente a frente | `lados`, `logos`, `piezas`: `lado`, `frase` |
| `parte` | cuánto ocupa de un todo | `total`, `ocupa`, `unidad`, `frase_ocupa` |
| `tamanos` | comparar cantidades | `valores`, `unidad`, `colores`, `frases` |
| `calendario` | un antes y un después | `fecha`; `antes` y `despues` (colores) |
| `llegadas` | varias fechas | `piezas`: `color`, `fecha`, `frase`; `hasta`, `frase_hasta`, `tinta_cifra` |
| `de-cada` | tantos de cada cien | `desde`, `hasta`, `total` |
| `pasos` | un orden | `piezas`: `frase` |
| `puertas` | varias salidas, vale una | `piezas`: `frase`; `abierta` |

El programa se niega a dibujar, y dice por qué, si una frase no está en la guía, si la cifra no sale en la frase, si las cuentas no cuadran, si hay piezas repetidas o si la guía de al lado ya usa ese tipo o ese color. No sabe si has elegido el dato importante ni si `domina` es de verdad el color que más se ve: eso hay que mirarlo.

Las siluetas del cartel, el móvil, la pisada y la puerta van dentro de su tipo. Si otra guía de `si-no` no va de carteles, hay que dibujar otra silueta en `portadas.py`.

## Las 38 que faltan

- **Se rellena solo:** `slug`, el orden, y `campo` y `domina` (alternando). También una propuesta de `tipo`, `frase` y `piezas` cuando la guía tiene una tabla de sí/no o una lista de pasos.
- **Hay que pensarlo una a una:** cuál es el dato que importa, el `tipo` y el `alt`.
- **El problema:** he contado lo que hay en los textos. En 3 guías hay una tabla con sí/no; en otras 30, lo fácil sería una lista de pasos, y no pueden salir todas con pisadas. En `ollama-o-lm-studio` hay cifras en GB. En 4 no he visto nada claro: `2026-07-25-ia-local-oculta-datos`, `5-atajos-ia-gratis`, `2026-07-16-prompts-secretos-web` y `como-elegir-herramienta-ia`. Harán falta tres o cuatro tipos más, o siluetas nuevas para `pasos`.
