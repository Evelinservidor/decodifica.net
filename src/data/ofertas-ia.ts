// Apartado «¿Qué IA de pago te sale gratis o más barata a ti?» de /herramientas/planes-gratis-ia/ (idea de Jordi, 31-12-2026).
// Solo entra lo que se ha leído en la página oficial el día de `consultadoOfertas`; lo que la página no dice se escribe
// como que no lo dice, nunca se deduce. Lo revisa el repaso mensual del día 20, con el resto de `src/data/`.
// CADUCAN SOLAS: con `hasta`, la oferta deja de salir al día siguiente y pasa a «Ya no funcionan» (lo hace la página en el
// navegador de quien lee, aunque la web no se haya vuelto a publicar). Sin enlaces de referido.

export const consultadoOfertas = '2026-12-31';

export type Grupo = 'estudios' | 'operadora' | 'banco';
export type PaisOferta = 'es' | 'mx' | 'ar' | 'co' | 'cl' | 'pe';

export const grupos: { id: Grupo; nombre: string }[] = [
  { id: 'estudios', nombre: 'Soy estudiante o profesor' },
  { id: 'operadora', nombre: 'Por mi operadora' },
  { id: 'banco', nombre: 'Por mi banco' },
];

export const paisesOferta: { id: PaisOferta; nombre: string }[] = [
  { id: 'es', nombre: 'España' },
  { id: 'mx', nombre: 'México' },
  { id: 'ar', nombre: 'Argentina' },
  { id: 'co', nombre: 'Colombia' },
  { id: 'cl', nombre: 'Chile' },
  { id: 'pe', nombre: 'Perú' },
];

const seis: PaisOferta[] = ['es', 'mx', 'ar', 'co', 'cl', 'pe'];

/** 'si' = al acabar se cobra sola; 'no' = pasa a un plan gratis; 'pagas' = es un descuento, pagas desde el principio. */
export type Cobro = 'si' | 'no' | 'pagas' | 'no-consta';

export interface Oferta {
  id: string;
  grupos: Grupo[];
  paises: PaisOferta[];
  titulo: string;
  que: string;
  quien: string;
  dura: string;
  plazo: string;
  /** Último día para pedirla (AAAA-MM-DD). Sin él, la página oficial no pone fecha. */
  hasta?: string;
  cobro: Cobro;
  cobroTexto: string;
  nota?: string;
  fuentes: { nombre: string; url: string }[];
}

export const ofertas: Oferta[] = [
  {
    id: 'github-estudiantes',
    grupos: ['estudios'],
    paises: seis,
    titulo: 'GitHub Copilot, gratis para estudiantes',
    que: 'El plan Copilot Student, para programar con IA. No es el Pro: el modelo lo elige GitHub y tiene un cupo de uso.',
    quien: 'Estudiantes verificados en GitHub Education.',
    dura: 'Mientras cumplas los requisitos: GitHub lo vuelve a mirar cada mes.',
    plazo: 'La página no pone fecha límite.',
    cobro: 'no-consta',
    cobroTexto: 'La página no dice que pase a cobrarse. Si solo te salen planes de pago, GitHub dice que no compres: la ventaja puede tardar días en activarse.',
    nota: 'GitHub no publica lista de países en esta página: depende de que verifique tu centro.',
    fuentes: [{ nombre: 'GitHub: Copilot gratis para estudiantes (en inglés)', url: 'https://docs.github.com/en/copilot/how-tos/copilot-on-github/set-up-copilot/enable-copilot/set-up-for-students' }, { nombre: 'GitHub: planes de Copilot (en inglés)', url: 'https://docs.github.com/en/copilot/get-started/plans' }],
  },
  {
    id: 'github-profesores',
    grupos: ['estudios'],
    paises: seis,
    titulo: 'GitHub Copilot Pro, gratis para profesores',
    que: 'El plan Pro, que cuesta 10 dólares (US$) al mes.',
    quien: 'Profesores verificados en GitHub Education.',
    dura: 'Mientras cumplas los requisitos: GitHub lo vuelve a mirar cada mes.',
    plazo: 'La página no pone fecha límite.',
    cobro: 'no-consta',
    cobroTexto: 'La página no dice que pase a cobrarse.',
    nota: 'GitHub no publica lista de países en esta página: depende de que verifique tu centro.',
    fuentes: [
      { nombre: 'GitHub: Copilot Pro gratis para profesores (en inglés)', url: 'https://docs.github.com/en/copilot/how-tos/copilot-on-github/set-up-copilot/enable-copilot/set-up-for-teachers-and-os-maintainers' },
      { nombre: 'GitHub: planes de Copilot (en inglés)', url: 'https://docs.github.com/en/copilot/get-started/plans' },
    ],
  },
  {
    id: 'microsoft-estudiantes',
    grupos: ['estudios'],
    paises: ['es', 'mx', 'ar', 'co', 'cl'],
    titulo: 'Microsoft 365 Personal con Copilot, a mitad de precio',
    que: 'Un 50 % de descuento en Word, Excel, PowerPoint y Outlook con Copilot dentro, y 1 TB en la nube.',
    quien: 'Universitarios, a tiempo completo o parcial, de un centro acreditado. Se pide con una cuenta Microsoft personal, no con la del centro.',
    dura: 'Mientras demuestres cada año que sigues estudiando.',
    plazo: 'La página no pone fecha límite.',
    cobro: 'si',
    cobroTexto: 'Pide forma de pago y se cobra cada mes hasta que la canceles. Si dejas de cumplir los requisitos, sube al precio completo.',
    fuentes: [
      { nombre: 'Microsoft: precio para estudiantes (España)', url: 'https://www.microsoft.com/es-es/microsoft-365/college-student-pricing' },
      { nombre: 'Microsoft (México)', url: 'https://www.microsoft.com/es-mx/microsoft-365/college-student-pricing' },
      { nombre: 'Microsoft (Argentina)', url: 'https://www.microsoft.com/es-ar/microsoft-365/college-student-pricing' },
      { nombre: 'Microsoft (Colombia)', url: 'https://www.microsoft.com/es-co/microsoft-365/college-student-pricing' },
      { nombre: 'Microsoft (Chile)', url: 'https://www.microsoft.com/es-cl/microsoft-365/college-student-pricing' },
    ],
  },
  {
    id: 'google-ai-pro-estudiantes',
    grupos: ['estudios'],
    paises: ['es', 'mx', 'co', 'cl', 'pe'],
    titulo: 'Google AI Pro (Gemini), con descuento para universitarios',
    que: 'El plan AI Pro con «una tarifa rebajada». La ayuda de Google no dice cuánto: el precio se ve al entrar con tu cuenta.',
    quien: 'Estudiantes de educación superior de los países donde se vende AI Pro, verificados con SheerID (un servicio que comprueba tu matrícula).',
    dura: 'Hasta 4 años seguidos, verificándote cada 12 meses.',
    plazo: 'La ayuda no pone fecha límite.',
    cobro: 'si',
    cobroTexto: 'Es de pago desde el principio. Si no te vuelves a verificar, pierdes la oferta y pueden cobrarte el precio normal.',
    nota: 'No es el año gratis de AI Plus: ese solo se podía pedir hasta el 31 de diciembre de 2026, según sus condiciones, aunque la ayuda lo siga describiendo. La página de Gemini para estudiantes de tu país puede no nombrar este descuento: comprueba el precio antes de aceptar.',
    fuentes: [{ nombre: 'Ayuda de Google One: ofertas para estudiantes', url: 'https://support.google.com/googleone/answer/17422238?hl=es' }],
  },
  {
    id: 'perplexity-education',
    grupos: ['estudios'],
    paises: seis,
    titulo: 'Perplexity Education Pro, por 10 US$ al mes',
    que: 'Todo lo del plan Pro, más ayudas para estudiar.',
    quien: 'Estudiantes y profesores verificados con SheerID.',
    dura: 'Mientras te verifiques una vez al año.',
    plazo: 'La ayuda no pone fecha límite.',
    cobro: 'pagas',
    cobroTexto: 'Es una suscripción de pago, mensual o anual. El descuento solo vale pagando en perplexity.ai, no con PayPal, la App Store ni Google Play.',
    nota: 'No publica lista de países en esta página.',
    fuentes: [{ nombre: 'Perplexity: qué es Education Pro (en inglés)', url: 'https://www.perplexity.ai/help-center/en/articles/12590157-what-is-education-pro' }],
  },
  {
    id: 'figma-education',
    grupos: ['estudios'],
    paises: seis,
    titulo: 'Figma con su IA, gratis para clase',
    que: 'El plan Educación de Figma, para diseñar, con Figma Make y 3.000 créditos de IA al mes.',
    quien: 'Estudiantes y profesores de educación superior o de un bootcamp. En primaria, secundaria y bachillerato el plan no incluye la IA.',
    dura: 'Un año para estudiantes y dos para profesores; seis meses para estudiantes de bootcamp, y ahí lo pide el administrador del curso. Luego hay que volver a pedirlo.',
    plazo: 'La ayuda no pone fecha límite.',
    cobro: 'no',
    cobroTexto: 'Al caducar, vuelves a verificarte o pasas a una cuenta normal de Figma.',
    nota: 'Figma avisa de que solo está en «algunas regiones» y no dice cuáles: puede no estar en tu país.',
    fuentes: [{ nombre: 'Figma: plan Educación', url: 'https://help.figma.com/hc/es-419/articles/360041061214' }],
  },
  {
    id: 'revolut-estudiantes-es',
    grupos: ['estudios', 'banco'],
    paises: ['es'],
    titulo: 'Revolut para estudiantes: ChatGPT Go, 6 meses',
    que: 'ChatGPT Go durante 6 meses. También Superhuman Go y Canva Pro, 12 meses cada uno.',
    quien: 'Estudiantes de 18 a 24 años con cuenta de Revolut y correo universitario verificado.',
    dura: 'De 6 a 12 meses, según el servicio.',
    plazo: 'Hasta el 31 de diciembre de 2027.',
    hasta: '2027-12-31',
    cobro: 'si',
    cobroTexto: 'Tras los 6 meses, ChatGPT Go se renueva cada mes a su tarifa normal. Para evitarlo, cancélalo en ChatGPT al menos 24 horas antes del primer cobro (condiciones leídas el 1 de enero de 2027). Superhuman Go y Canva Pro tienen las suyas: míralas antes de activarlos.',
    fuentes: [
      { nombre: 'Revolut España: ventajas para estudiantes', url: 'https://www.revolut.com/es-ES/studentbenefits' },
      { nombre: 'Revolut España: condiciones de ChatGPT Go para estudiantes', url: 'https://www.revolut.com/es-ES/legal/RevolutChatGPTOfferT%26Cs/' },
    ],
  },
  {
    id: 'orange-es',
    grupos: ['operadora'],
    paises: ['es'],
    titulo: 'Orange: Google AI Plus o AI Pro (Gemini), primer mes gratis',
    que: 'Después, AI Plus cuesta 4,99 € al mes (400 GB) o 9,99 € (2 TB), y AI Pro, 21,99 €.',
    quien: 'Quien ya es cliente de Orange, particular o autónomo, con tarifa móvil de contrato. Los autónomos solo pueden elegir AI Plus de 2 TB.',
    dura: 'Un mes.',
    plazo: 'Hasta el 10 de enero de 2027.',
    hasta: '2027-01-10',
    cobro: 'si',
    cobroTexto: 'Al segundo mes se cobra en tu factura de Orange, y sigue hasta que lo des de baja en Mi Orange.',
    nota: 'No se puede sumar a un plan de Google One que ya tengas.',
    fuentes: [
      { nombre: 'Orange: Google AI con Gemini', url: 'https://www.orange.es/servicios/google-ai-plus-con-gemini' },
      { nombre: 'Orange: condiciones legales de las promociones (PDF)', url: 'https://www.orange.es/static/pdf/Condiciones_Legales_Orange_Promociones.pdf' },
    ],
  },
  {
    id: 'revolut-invitacion-es',
    grupos: ['banco'],
    paises: ['es'],
    titulo: 'Revolut Estándar y Plus: ChatGPT Go, 3 meses',
    que: 'ChatGPT Go gratis durante 3 meses.',
    quien: 'Clientes con plan Estándar o Plus, mayores de 18 años, que hayan recibido la invitación de Revolut (puede pedir que aceptes sus mensajes comerciales) y no hayan tenido suscripción a ChatGPT en los 3 meses anteriores.',
    dura: '3 meses.',
    plazo: 'Hasta el 29 de julio de 2027.',
    hasta: '2027-07-29',
    cobro: 'si',
    cobroTexto: 'OpenAI te cobra la tarifa normal al acabar. Para evitarlo, cancela en ChatGPT al menos 24 horas antes.',
    fuentes: [{ nombre: 'Revolut España: condiciones de la prueba de ChatGPT Go (PDF)', url: 'https://cdn.revolut.com/terms_and_conditions/pdf/prueba_gratuita_de_3_meses_de_chatgpt_8602b6ac_2.0.0_1785347428_es.pdf' }],
  },
  {
    id: 'revolut-planes-es',
    grupos: ['banco'],
    paises: ['es'],
    titulo: 'Revolut Premium, Metal y Ultra: ChatGPT Go incluido',
    que: 'ChatGPT Go dentro del plan de pago de Revolut: 6 meses en Premium y 12 en Metal y Ultra.',
    quien: 'Clientes que ya pagan uno de esos planes (Premium cuesta 9,99 € al mes; Metal, 15,99 €; Ultra, 55 €).',
    dura: '6 o 12 meses.',
    plazo: 'La ayuda no pone fecha límite.',
    cobro: 'si',
    cobroTexto: 'En Premium pasa solo a un plan de pago de ChatGPT si no lo cancelas antes. En Metal y Ultra pasa al plan gratis. Si dejas tu plan de Revolut, pierdes ChatGPT Go.',
    fuentes: [{ nombre: 'Ayuda de Revolut España: ChatGPT', url: 'https://help.revolut.com/es-ES/help/profile-and-plan/my-plan-benefits/partnership-benefits/question-chatgpt/' }],
  },
  {
    id: 'ing-es',
    grupos: ['banco'],
    paises: ['es'],
    titulo: 'ING: te devuelve el 15 % de ChatGPT',
    que: 'Una devolución cada mes del 15 % de tus suscripciones digitales; ING nombra ChatGPT y Canva. Máximo, 150 € al año entre todas.',
    quien: 'Clientes con Plan ING More (8,99 € al mes) o Extra que paguen la suscripción con la tarjeta de ese plan. ING anuncia también el plan Max a partir de enero de 2027.',
    dura: 'La página no lo dice; la devolución es una ventaja del plan.',
    plazo: 'La página no pone fecha límite.',
    cobro: 'pagas',
    cobroTexto: 'No es una suscripción gratis: la pagas tú y te devuelven una parte, con retención fiscal.',
    fuentes: [{ nombre: 'ING: Plan More', url: 'https://www.ing.es/cuenta-nomina-ing/plan-more' }],
  },
  {
    id: 'revolut-invitacion-mx',
    grupos: ['banco'],
    paises: ['mx'],
    titulo: 'Revolut Estándar: ChatGPT Go, 3 meses',
    que: 'ChatGPT Go gratis durante 3 meses.',
    quien: 'Clientes con plan Estándar (y Plus, cuando salga en México), mayores de 18 años, que reciban el enlace de Revolut y no hayan tenido suscripción a ChatGPT en los 3 meses anteriores.',
    dura: '3 meses.',
    plazo: 'Sin fecha: hasta que Revolut la termine.',
    cobro: 'si',
    cobroTexto: 'OpenAI te cobra la tarifa normal al acabar. Para evitarlo, cancela en ChatGPT al menos 24 horas antes.',
    fuentes: [{ nombre: 'Revolut México: condiciones de los 3 meses de ChatGPT Go (PDF)', url: 'https://cdn.revolut.com/terms_and_conditions/pdf/chatgpt_3_months_trial_offer_067f62a4_1.0.0_1785380058_es.pdf' }],
  },
  {
    id: 'revolut-planes-mx',
    grupos: ['banco'],
    paises: ['mx'],
    titulo: 'Revolut Premium, Metal y Ultra: ChatGPT Go incluido',
    que: 'ChatGPT Go dentro del plan de pago de Revolut: 6 meses en Premium y 12 en Metal y Ultra.',
    quien: 'Clientes que ya pagan uno de esos planes (Premium cuesta 149 pesos al mes más IVA; Metal, 349 más IVA; de Ultra solo hemos visto un precio de oferta ya pasado).',
    dura: '6 o 12 meses.',
    plazo: 'La ayuda no pone fecha límite.',
    cobro: 'si',
    cobroTexto: 'En Premium pasa solo a un plan de pago de ChatGPT si no lo cancelas antes. En Metal y Ultra pasa al plan gratis. Si dejas tu plan de Revolut, pierdes ChatGPT Go.',
    fuentes: [{ nombre: 'Ayuda de Revolut México: ChatGPT', url: 'https://help.revolut.com/es-MX/help/profile-and-plan/my-plan-benefits/partnership-benefits/question-chatgpt/' }],
  },
  {
    id: 'bbva-mx',
    grupos: ['banco'],
    paises: ['mx'],
    titulo: 'BBVA México: te devuelve parte de ChatGPT si llevas tu nómina',
    que: 'Devolución neta del 40 % en ChatGPT Go, del 20 % en Plus y del 5 % en Pro. Máximo, 1,248 pesos netos al año.',
    quien: 'Solo clientes nuevos que cambien su nómina a BBVA por primera vez. Eliges una suscripción y no se puede cambiar.',
    dura: '12 meses desde tu primera nómina en BBVA.',
    plazo: 'Para cambios de nómina hechos hasta octubre de 2027.',
    hasta: '2027-10-31',
    cobro: 'pagas',
    cobroTexto: 'No es una suscripción gratis: la pagas tú con tu tarjeta BBVA, directamente a ChatGPT, y te devuelven una parte.',
    fuentes: [
      { nombre: 'BBVA México: beneficio por portabilidad de nómina', url: 'https://www.bbva.mx/personas/landings/05/portabilidad-de-nomina-beneficio-especial.html' },
      { nombre: 'BBVA México: términos de «Arma tu nómina» (PDF)', url: 'https://www.bbva.mx/content/dam/public-web/mexico/documents/tycs/portabilidad-de-nomina-lumina/TyC_Arma_tu_nomina_aprobados_22_sep.pdf' },
    ],
  },
];

export interface Terminada {
  titulo: string;
  texto: string;
  /** Último día en que se pudo pedir. Si es futuro o de hoy, la línea aún no sale. */
  fin?: string;
  fuente: { nombre: string; url: string };
}

export const terminadas: Terminada[] = [
  {
    titulo: 'Movistar España con ChatGPT Plus, 6 meses gratis',
    texto: 'Su página dice «Promoción finalizada», sin decir qué día acabó. A quien la tiene, al acabar los 6 meses se le cobran 23 € al mes si no cancela.',
    fuente: { nombre: 'Movistar', url: 'https://www.movistar.es/content/movistar/es/home/mas-servicios/chatgpt-plus.html' },
  },
  {
    titulo: 'Movistar España con Perplexity Pro, 20 % de descuento',
    texto: 'Se podía activar hasta el 31 de diciembre de 2026.',
    fin: '2026-12-31',
    fuente: { nombre: 'Movistar', url: 'https://www.movistar.es/mas-servicios/perplexity' },
  },
  {
    titulo: 'Movistar España con Perplexity Pro, 12 meses gratis',
    texto: 'En febrero de 2026 Movistar ya contestaba en su foro que la oferta había dejado de estar vigente.',
    fuente: { nombre: 'Comunidad Movistar', url: 'https://comunidad.movistar.es/discussions/miMovistar/promociones-movistar-de-buscadores-ia/5319583/replies/5319627' },
  },
  {
    titulo: 'Google AI (Gemini), un año gratis para universitarios',
    texto: 'La última edición, con AI Plus, se podía pedir hasta el 31 de diciembre de 2026 (en México, por ejemplo). En España, Argentina, Chile y Perú, la <a href="https://gemini.google/es/students/?hl=es" target="_blank" rel="noopener noreferrer">página de Gemini para estudiantes</a> da por acabada la suya el 9 de diciembre de 2025. Si la tienes, se cobra sola al terminar el año.',
    fin: '2026-12-31',
    fuente: { nombre: 'condiciones de Google', url: 'https://one.google.com/offer/studentoffer8?hl=es' },
  },
  {
    titulo: 'ChatGPT Plus, 4 meses gratis para estudiantes',
    texto: 'Era solo para centros de Estados Unidos y acabó el 31 de octubre de 2026.',
    fin: '2026-10-31',
    fuente: { nombre: 'OpenAI', url: 'https://help.openai.com/es-es/articles/20001493-chatgpt-back-to-school-offer-for-students' },
  },
  {
    titulo: 'Cursor, descuento para estudiantes',
    texto: 'No admite altas nuevas desde el 25 de junio de 2026.',
    fin: '2026-06-25',
    fuente: { nombre: 'foro oficial de Cursor', url: 'https://forum.cursor.com/t/new-campus-community-launches/164026' },
  },
  {
    titulo: 'BBVA México con ChatGPT Go, 3 meses gratis',
    texto: 'Acabó el 23 de agosto de 2026. No es la devolución por nómina, que sigue abierta.',
    fin: '2026-08-23',
    fuente: { nombre: 'BBVA México', url: 'https://www.bbva.mx/chatgpt.html' },
  },
  {
    titulo: 'Telcel (México) con Google AI Pro, 3 o 6 meses gratis',
    texto: 'Acabó el 11 de mayo de 2026. Después cuesta 395 pesos al mes.',
    fin: '2026-05-11',
    fuente: { nombre: 'Telcel', url: 'https://www.telcel.com/personas/entretenimiento/inteligencia-artificial/google-ai' },
  },
  {
    titulo: 'Movistar México con Perplexity Pro gratis',
    texto: 'La promoción fue del 2 de marzo al 14 de abril de 2026: 12 meses con planes de contrato y 3 con recargas.',
    fin: '2026-04-14',
    fuente: { nombre: 'Movistar México', url: 'https://movistar.com.mx/tyc/perplexity-pro' },
  },
  {
    titulo: 'Movistar Chile con Perplexity Pro, 12 meses gratis con la fibra',
    texto: 'Se podía contratar hasta el 31 de diciembre de 2026. Si ya la tenías, el código se activa en los dos meses siguientes a recibirlo.',
    fin: '2026-12-31',
    fuente: { nombre: 'Movistar Chile', url: 'https://www.promociones-movistar.cl/terminos-y-condiciones' },
  },
];

/** ¿Se puede pedir todavía? `hoy` y `hasta` van como AAAA-MM-DD, así que se comparan como texto. */
export const sigueViva = (hasta: string | undefined, hoy: string) => !hasta || hoy <= hasta;

/** Todas las fuentes de las ofertas, sin repetir. */
export const fuentesOfertas = ofertas
  .flatMap((o) => o.fuentes)
  .filter((f, i, todas) => todas.findIndex((g) => g.url === f.url) === i);
