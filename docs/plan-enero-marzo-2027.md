# Qué construir de enero a marzo de 2027

Escrito el 22-12-2026 por encargo de Jordi. Es una **propuesta**: no hay nada decidido. Empieza cuando acaba el plan de ampliación
(03-01) y respeta lo ya aprobado (apartado 5).

## 1. En una página

1. **Qué pregunta la gente.** En los seis países (España, México, Argentina, Colombia, Chile y Perú) se pregunta casi lo mismo. Lo
   que cambia por país es el **precio** («chatgpt plus precio perú») y las **ofertas para estudiantes**.
2. **Tres temas nuevos, en este orden:** la IA con cifras claras (agua y luz), IA para estudiar y enseñar sin líos (citarla, declararla y
   qué puedes subirle) y «¿es IA o es real?». Este último es el más flojo: solo una guía.
3. **Cinco herramientas**, en el apartado 4. La primera ya está hecha como prototipo:
   **«Cuánta agua y luz gasta la IA»** (`/herramientas/cuanta-agua-gasta-la-ia/`).
4. **Aviso honrado sobre los clics.** Una herramienta nueva trae pocos al principio: la de IA local suma 241 apariciones y 7 clics en 28
   días, y «Planes gratis» 94 y 0 en sus primeros 11. Estas se eligen para que otros nos citen y enlacen, no para un salto de visitas.
5. **Lo que más se buscaría en número es el precio.** Es la única de las cinco que tiene cifra de búsquedas. No es el prototipo por dos
   motivos: otra web en español ya tiene esa tabla, y pisa «¿Me compensa pagar?», que se está haciendo hoy.

## 2. De dónde sale cada dato, y qué no se pudo mirar

| Qué | Cómo se ha mirado | Límite |
|---|---|---|
| Sugerencias de Google | 118 búsquedas en cada uno de los seis países, el 22-12-2026: 2.352 sugerencias distintas, contando también las de DuckDuckGo | Se empieza a escribir la búsqueda y Google la completa. Dice **qué** se pregunta, **no cuántas veces** |
| Sugerencias de Bing | **No respondió** desde aquí (vacío siempre). En su lugar, DuckDuckGo | No es lo mismo que Bing |
| Búsquedas al mes | Planificador de Google Ads del 07-10-2026 (`data/keyword-planner/`) | Da tramos (500, 5.000, 50.000), no números exactos. **No tiene nada** de agua, citar IA, detectar fotos ni ofertas para estudiantes |
| Lo que ya nos enseña Google | `data/gsc_weekly/`, 28 días, del 21-11 al 18-12 | Google solo detalla búsquedas que suman 9.523 de las 33.545 apariciones |
| Primera página de cada búsqueda | Buscador web, **que contesta desde Estados Unidos** | Puede no ser la que ve alguien en Lima o Madrid. Bing por país devolvía resultados sin sentido y se descartó |
| Foros | Forocoches y Menéame, por el buscador, sin abrir los hilos. **Reddit no deja entrar** | Son opiniones sueltas, no una medida |

**Nuestra foto de partida (28 días):** 33.545 apariciones, 237 clics, posición 9,0. Por país, clics y apariciones:

| España | México | Argentina | Chile | Perú | Colombia |
|---|---|---|---|---|---|
| 116 / 14.308 | 46 / 5.495 | 11 / 1.798 | 5 / 1.595 | 5 / 1.638 | 4 / 1.681 |

De las búsquedas que Google detalla, el 39 % son de LM Studio y el 37 %, de quitar la IA. **Ninguna** es de agua, de citar ni de detectar
fotos: serían terreno nuevo. De precios hay 42 apariciones, en posición 6,5.

## 3. La demanda, tema por tema

«6/6» quiere decir que Google lo sugiere en los seis países.

| Tema | Lo que se escribe | Dónde | Búsquedas al mes | Quién responde hoy | ¿Cabemos? |
|---|---|---|---|---|---|
| **Agua y luz** | «cuanta agua gasta la ia / chatgpt», «por pregunta», «al día», «por imagen», «la ia contamina» | 6/6. «La ia puede acabar con el agua», en México, Colombia y Perú | Sin cifra | Noticias que se contradicen (Xataka, Emol, UnoTV, Semana…). Una calculadora mexicana, Calculadora Total | **Sí**, con una herramienta. Con otra noticia, no |
| **Citar y declarar la IA** | «como citar chatgpt en apa 7», «declaracion de uso de ia (en tesis, ejemplo)», «como declarar el uso de ia en un trabajo» | 6/6 | Sin cifra. «ia para estudiar»: 5.000 en España, 50.000 en Latinoamérica | Guías en PDF y plantillas de Word de cada universidad. No hemos encontrado una herramienta que lo escriba | **Sí** |
| **Precio en mi país** | «cuanto cuesta chatgpt en pesos mexicanos», «precio chatgpt plus colombia», «chatgpt tarjeta rechazada» | Cada país, el suyo | «chatgpt plus precio»: 500 en España, 5.000 en Latinoamérica | OpenAI, medios y SSD Nodes, que ya tiene la tabla de la App Store por país en español | **A medias**: solo dentro de lo que ya tenemos |
| **Qué pasa con lo que subo** | «chatgpt guarda las conversaciones», «chatgpt guarda las fotos», «es seguro subir documentos a chatgpt», «gemini privacidad» | 6/6 | Sin cifra | Listas de «datos que nunca debes compartir» (Selectra, La Nación, Enter.co…). No hemos visto una tabla por asistente y al día | **Sí** |
| **Ofertas para estudiantes** | «gemini gratis para estudiantes 1 año», «chatgpt estudiantes peru» | 6/6 y con el nombre de cada país | Sin cifra | Las páginas de Google, una por país | **Sí**, si las juntamos todas. Depende de lo que siga vivo en enero |
| **¿Es IA o es real?** | «como saber si una foto es ia», «detectar imagen ia gratis», «synthid detector» | 6/6 | Sin cifra | OpenAI, Chequeado, Expansión, TrueScreen y el verificador oficial de Content Credentials, en español | **Difícil**: hay buenas respuestas |

**En los foros** la discusión del agua está viva y muy dividida: un hilo de Forocoches repite «una botella de agua por cada 100 palabras»
y otro se burla de quien lo dice. También hay varios hilos de alumnos acusados de usar IA por un detector.

## 4. Las cinco herramientas, por orden

Ordenadas por utilidad frente a trabajo y por lo que cuesta tenerlas al día.

| # | Herramienta | Trabajo | Tenerla al día | Quién la enlazaría |
|---|---|---|---|---|
| 1 | Cuánta agua y luz gasta la IA | **Hecha (prototipo)** | Muy poco: 3 o 4 veces al año | Profesores, prensa, bibliotecas |
| 2 | Cita y declaración de uso de IA | Medio | Muy poco: 2 veces al año | Bibliotecas y profesores |
| 3 | Qué hace cada IA con lo que subes | Medio | Una vez al mes, junto con «Planes gratis» | Bibliotecas, profesores y familias |
| 4 | Precio de la IA en tu país (dentro de «¿Me compensa pagar?») | Corto | Una vez al mes, casi automático | Prensa local |
| 5 | Ofertas de IA para estudiantes y profesores, por país | Medio | Una vez al mes, a mano | Universidades y foros de estudiantes |

El estudio de enlaces de hoy (pull request 133) ha abierto 54 webs en español: las que más encajan con nosotros son las **bibliotecas
universitarias** (17 de las 54). Por eso la 2 y la 3 van delante del precio.

### 1. Cuánta agua y luz gasta la IA · prototipo hecho

- **A quién sirve:** a quien ha oído «una botella por pregunta» y quiere saber si es verdad; a profesores y periodistas que necesitan una cifra
  con su fuente.
- **Qué hay ya:** noticias sueltas y [Calculadora Total](https://calculadoratotal.com/calculadora-agua-co2-chatgpt-ia/), que es buena, hecha para México y con
  más tipos de tarea que la nuestra (documentos, agentes, vídeo), aunque con valores estimados por ella.
- **Por qué la nuestra sería mejor:** usa las cifras que OpenAI publicó el 09-12-2026, que aquella (de noviembre) no tiene; pone juntas las cuatro
  empresas que publican algo y qué cuenta cada una; separa el agua del centro de datos de la de las centrales, como pide OpenAI; y donde
  no hay cifra oficial, no la inventa.
- **Fuentes:** [OpenAI](https://cdn.openai.com/pdf/inference-energy-and-water-use.pdf),
  [Google](https://cloud.google.com/blog/products/infrastructure/measuring-the-environmental-impact-of-ai-inference),
  [Microsoft](https://www.microsoft.com/en-us/microsoft-cloud/blog/2026/06/15/scaling-ai-with-8-to-20x-energy-efficiency/) y
  [Mistral](https://mistral.ai/news/our-contribution-to-a-global-environmental-standard-for-ai/). Todas, abiertas hoy. La han repasado dos verificadores que no la habían escrito: cada
  uno encontró 14 puntos y se han corregido. Lo último que se corrigió no ha tenido una tercera lectura.
- **Riesgos:** (a) Google puede contestar la cifra él mismo y que nadie entre; (b) no se parece al resto de la web; (c) son cifras de las
  propias empresas y nadie independiente las ha comprobado: la página lo dice.
- **Cómo se mide:** 28 días después de que Google la lea. Funciona si pasa de 250 apariciones y 5 clics (lo que hace hoy la de IA local) **o**
  si alguna web la enlaza (visitas desde otras webs en Cloudflare). Si no, se queda como está y no se amplía el tema.

### 2. Cita y declaración de uso de IA

- **Qué hace:** eliges la IA, la fecha y para qué la usaste, y te escribe la cita y un párrafo de declaración para copiar. Sin guardar nada.
- **A quién sirve:** a quien entrega un trabajo o una tesis. No es un capricho: la
  [Universidad de Chile](https://uchile.cl/informacion-y-bibliotecas/lineamientos-uso-ia-en-tesis) pide la declaración en todas las tesis, incluso si no se ha
  usado IA, y la [Universidad del País Vasco](https://www.ehu.eus/es/web/adimen-artifiziala/c%C3%B3mo-declarar-el-uso-de-la-ia-generativa) la hace obligatoria siempre
  que la IA haya influido.
- **Qué hay ya:** cada universidad tiene su plantilla de Word o su PDF. Al buscar hoy no hemos encontrado ninguna herramienta en español que lo haga.
- **Por qué la nuestra sería mejor:** en un minuto, para varias IA y normas, y con una tabla de qué exige cada universidad, enlazada a su norma.
- **Riesgos:** cada centro tiene su formato, y hay que decir siempre «manda el de tu universidad». La guía oficial de
  [APA](https://apastyle.apa.org/blog/cite-generative-ai-references) **no se abrió desde aquí**: hay que poder leerla antes de construir. Vancouver,
  Chicago y MLA, solo si se abre su norma.
- **Cómo se mide:** igual que la 1, más las visitas desde webs de universidades.

### 3. Qué hace cada IA con lo que subes

- **Qué hace:** eliges qué quieres subir (apuntes, notas de alumnos, una factura, una foto, algo de salud) y con qué IA, y ves si lo usa para
  entrenar, cómo se apaga, cuánto lo guarda y si alguien puede leerlo. Con la norma o la ayuda oficial de cada una.
- **A quién sirve:** a profesores, familias y a cualquiera que duda antes de subir un documento.
- **Qué hay ya:** artículos con listas de «datos que nunca debes compartir», iguales para todas las IA. El estudio de enlaces ha visto que las
  bibliotecas avisan de no subir datos personales, pero no dan una tabla. Allí es el recurso que recomiendan hacer primero.
- **Por qué la nuestra sería mejor:** por asistente, con fecha y fuente. Parte del trabajo está hecho: «Planes gratis» ya dice si cada IA entrena con
  tus chats y dónde se apaga.
- **Fuentes:** la política de privacidad y la ayuda de cada empresa. **No se han abierto hoy** para este plan.
- **Riesgos:** cambian a menudo, y puede sonar a consejo legal. Diría lo que publica cada empresa, no «es legal» o «es seguro».
- **Cómo se mide:** 28 días. Funciona si pasa de 250 apariciones y 5 clics, o si la enlaza una biblioteca.

### 4. Precio de la IA en tu país

- **Qué hace:** una tabla con el precio en la moneda de cada país, **dentro de «¿Me compensa pagar?»**, no como página nueva: hoy lleva España
  y México, y faltarían Argentina, Colombia, Chile y Perú.
- **A quién sirve:** a quien busca «cuánto cuesta ChatGPT en soles».
- **Qué hay ya:** [SSD Nodes](https://www.ssdnodes.com/learn/lang/es/chatgpt-prices-in-spain-and-latin-america) tiene la tabla de ChatGPT leída el 05-11-2026. En su
  comparación con otras IA, Claude sale «sin dato».
- **Por qué la nuestra sería mejor:** con Claude, con fecha del mes y al lado de lo que necesitas de verdad.
- **Se ha comprobado que se puede.** Leído hoy en la App Store de cada país (el precio más bajo que sale con ese nombre):

| | España | México | Argentina | Colombia | Chile | Perú |
|---|---|---|---|---|---|---|
| ChatGPT Go | 7,99 € | 129 MXN | 5,99 USD | 24.900 COP | 7.990 CLP | 19,90 PEN |
| ChatGPT Plus | 22,99 € | 399 MXN | 19,99 USD | 99.900 COP | 19.990 CLP | 79,90 PEN |
| Claude Pro | 22,00 € | 399 MXN | 20,00 USD | 99.900 COP | 22.990 CLP | 89,90 PEN |
| Google AI Plus (400 GB) | 4,99 € | 99 MXN | 4,99 USD | 19.900 COP | 4.690 CLP | 17,99 PEN |
| Google AI Pro (5 TB) | 21,99 € | 395 MXN | 19,99 USD | 79.000 COP | 21.490 CLP | 73,90 PEN |

- **Riesgos:** es el precio en iPhone; el de la web puede ser otro. La ficha no dice si es al mes ni si lleva impuestos. En México, Colombia y
  Chile solo pone «$»: la moneda la añadimos nosotros. En Argentina no coinciden: la App Store da 4,99 dólares por Google AI Plus y la página de Google para
  estudiantes, 7.460,05 pesos al mes.
- **Cómo se mide:** apariciones con «precio» o «cuánto cuesta» (hoy 42 en 28 días). Funciona si pasan de 150.

### 5. Ofertas para estudiantes y profesores, por país

- **Qué hace:** eliges país y ves qué IA te sale gratis o más barata, qué te piden, hasta cuándo y **cuánto te cobran si se te olvida cancelar**.
- **A quién sirve:** a universitarios y docentes. El curso suele empezar en marzo en Argentina, Chile y Perú.
- **Qué hay ya:** cada empresa anuncia lo suyo. Google tiene una página para cada uno de los seis países, abiertas hoy: un año gratis de Google AI
  Plus, **que hay que pedir como tarde el 31-12-2026**, y después cobra sola (4,99 € en España, 99 MXN en México, 19.900 COP en Colombia).
- **Por qué la nuestra sería mejor:** todas juntas, por país y con la letra pequeña primero.
- **Riesgos:** la oferta más buscada caduca el 31-12 y no hemos encontrado nada para 2027. Las de ChatGPT, Claude, Copilot y Perplexity **están sin comprobar**.
- **Condición para hacerla:** el lunes 25-01 se mira qué sigue vivo. Si no quedan al menos tres ofertas de empresas distintas, no se hace.
- **Cómo se mide:** 28 días. Funciona si pasa de 250 apariciones y 5 clics.

## 5. Los tres temas y el calendario

**Tema 1 · La IA con cifras claras.** La herramienta 1 y nada más hasta ver si funciona.
**Tema 2 · IA para estudiar y enseñar sin líos.** Las herramientas 2, 3 y 5. Encaja con `/herramientas/para-estudiar/`, que ya existe.
**Tema 3 · ¿Es IA o es real?** Una sola guía: qué comprobadores oficiales hay, cómo se usan y qué no pueden decirte. Solo si el tema 2 va bien.

Este plan ocupa **como mucho una pieza por semana**, dentro del ritmo de siempre (2 a la semana, 3 de tope). Los agentes del lunes, novedades y
repaso siguen igual.

| Semana del | Este plan | Ya aprobado (no se mueve) |
|---|---|---|
| 04-01 | Si Jordi dice que sí: publicar «agua y luz» y ponerle los enlaces | Directorio «La IA en tus aplicaciones» |
| 11-01 | Nada | **Google sin IA** |
| 18-01 | Nada: se mide | Primera mirada a la ampliación y revisión a las 12 semanas |
| 25-01 | Mirar qué ofertas para estudiantes siguen vivas | Plantillas por tarea en el generador de prompts (en la cola, sin fecha) |
| 01-02 | **Cita y declaración de uso de IA** (herramienta de febrero) | Decisión sobre la ampliación |
| 08-02 | Se mide «agua y luz» | **Decisión sobre el directorio** |
| 15-02 | Precio en Argentina, Colombia, Chile y Perú, dentro de «¿Me compensa pagar?» | — |
| 22-02 | Ofertas para estudiantes, si se cumple la condición | — |
| 01-03 | Se mide «cita y declaración». **Qué hace cada IA con lo que subes** (herramienta de marzo) | — |
| 15-03 | Se miden precios. Si el tema 2 va bien: guía «¿Es IA o es real?» | — |
| 29-03 | Se miden la de marzo y la de estudiantes. Repaso del trimestre: qué se amplía y qué se deja | — |

Si el 08-02 «agua y luz» no llega al listón, no pasa nada con lo demás: son cosas independientes.

**Para las plantillas del generador, ya aprobadas:** Google sugiere en los seis países «ia para aprender inglés», «ia para hacer currículum», «ia para
buscar trabajo», «ia para viajes» y «ia para oposiciones». Son mejores como plantillas que como páginas.

## 6. Lo que descarto, y por qué

| Idea | Se pregunta mucho | Por qué no |
|---|---|---|
| Detector de textos hechos con IA | Sí, 6/6 | Se equivocan, y hay hilos de alumnos acusados sin motivo, según ellos. No podríamos hacer uno fiable |
| «Humanizar» textos o que no se note | Sí, 6/6 | Es ayudar a engañar |
| Crear imágenes, vídeos o fotos gratis | Sí: 50.000 en España y 50.000 en Latinoamérica | Mandan las propias herramientas. Una web pequeña no entra |
| Ganar dinero con IA | Sí, 6/6 | Terreno de promesas falsas |
| IA sin censura o sin límites | Sin límites, 6/6. Sin censura, en México, Argentina, Chile y Perú | Riesgo para la confianza y para la web |
| «¿Está caído ChatGPT?» | Sí, 6/6 | Hace falta vigilar cada minuto, y Downdetector ya lo hace |
| Compartir cuenta, comprarla barata o con VPN | Sí, 6/6 | Es terreno de reventa y de estafas. No queremos mandar a nadie ahí |
| Lector de la etiqueta de IA de una foto, en la web | Sí, 6/6 | Ya existe en español y sin subir la foto ([TrueScreen](https://truescreen.io/es/c2pa-viewer/)), y hay un [verificador oficial](https://verify.contentauthenticity.org/). Además, que una foto no tenga etiqueta no prueba nada, y mucha gente lo leería al revés |
| Edad mínima y control de los padres | Sí, 6/6 | La respuesta es una línea en la ayuda de cada empresa. La edad ya sale en «Planes gratis» |
| Derechos de autor e IA | Sí, 6/6 | Cambia con la ley de cada país. Es consejo legal, y habría que mantener seis leyes al día |
| Clonar una voz | Sí, 6/6 | Se presta a estafas |
| Una página por país o por modelo | — | Sería hacer páginas en serie. Todo va en una sola |

## 7. Qué decide Jordi

1. **¿Se publica «Cuánta agua y luz gasta la IA»?** Está hecha y comprobada. Es un tema fuera de los cinco grupos actuales. *Yo lo haría: ya está pagada
   y casi no hay que mantenerla.*
2. **¿Se hace en febrero la herramienta de citar y declarar la IA?** *Es la que haría si solo pudiera hacer una más.*
3. **¿Y en marzo, la de qué hace cada IA con lo que subes?** *Sí. Es la que más encaja con las bibliotecas.*
4. **¿Se añaden cuatro países a los precios y se deja la de estudiantes pendiente de lo que siga vivo en enero?** *Sí a las dos.*

Si no contesta, no se publica ni se construye nada de este plan.

## 8. Lo que no se ha podido confirmar

- Cuánta gente busca agua y luz, citar la IA, detectar fotos y ofertas para estudiantes: **no hay cifra**.
- Qué ve de verdad en su primera página alguien en cada país.
- La guía de APA, la página de OpenAI para comprobar imágenes y su ayuda en español: no se abren desde aquí.
- Qué dice hoy cada empresa sobre lo que subes: se comprobaría al hacer la herramienta 3.
- Si Google renovará en 2027 su oferta para estudiantes.
- Cuánto gastan por pregunta Claude, Grok, Meta AI, DeepSeek y Perplexity: no hemos encontrado ninguna cifra oficial.
