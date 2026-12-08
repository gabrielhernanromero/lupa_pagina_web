export interface CapturaCaso {
  /** Ruta en public/. */
  src: string;
  /** Dirección de la página capturada, para el marco del navegador. */
  ruta: string;
  ancho: number;
  alto: number;
  alt: string;
  titulo: string;
  /** 'celular' se muestra en marco de teléfono; 'escritorio', en ventana de navegador. */
  formato: 'escritorio' | 'celular';
}

export interface HitoCaso {
  cuando: string;
  texto: string;
}

export interface Caso {
  id: string;
  cliente: string;
  rubro: string;
  url: string;
  desafio: string;
  queHicimos: string;
  resultado: string;

  // ── Página del caso (/casos/[id]) ──
  metaTitulo: string;
  metaDescripcion: string;
  h1: string;
  intro: string;
  /** Cifras verificables, con la fecha a la que corresponden si cambian con el tiempo. */
  datos: { valor: string; texto: string }[];
  /** "Qué hicimos", en detalle. */
  hicimos: { titulo: string; texto: string }[];
  hitos: HitoCaso[];
  /** Antes de empezar y hoy, punto por punto. Solo datos comprobables (en su web o en este caso). */
  antesYHoy: { aspecto: string; antes: string; hoy: string }[];
  capturas: CapturaCaso[];
  /** Página por rubro relacionada. */
  rubroId?: string;
  mensaje: string;
  /**
   * Opinión del cliente, con su nombre y cargo. Solo con su permiso y con sus palabras textuales:
   * mientras no esté, no se muestra nada.
   */
  testimonio?: { texto: string; nombre: string; cargo: string };
}

/** Iron Tower dio permiso para mostrar su caso y sus imágenes (confirmado por Gabriel, 03/12/2026). */
export const casos: Caso[] = [
  {
    id: 'iron-tower',
    cliente: 'Iron Tower',
    rubro: 'Trabajos en altura certificados IRATA',
    url: 'https://irontowerarg.com/',
    desafio: 'Buen trabajo y buena cartera, pero sin presencia digital que lo respaldara.',
    queHicimos:
      'Web corporativa con panel propio y blog, 6 páginas de servicio optimizadas para Google con datos estructurados, gestión de Instagram, Facebook, LinkedIn y Google Business Profile, y artículos SEO mensuales.',
    resultado: 'A los 4 meses, una empresa los contactó para cotizar en una licitación, sin inversión en publicidad.',

    metaTitulo: 'Caso Iron Tower: web y presencia digital para trabajos en altura',
    metaDescripcion:
      'Cómo armamos la web, el blog, Google y las redes de Iron Tower, empresa de trabajos en altura. A los 4 meses, un pedido para cotizar en una licitación.',
    h1: 'Iron Tower: de no tener presencia digital a cotizar en una licitación',
    intro:
      'Iron Tower hace trabajos en altura con certificación IRATA: montaje de torres de telecomunicaciones, líneas de anclaje, limpieza de fachadas, prevención de incendios, capacitaciones y rescate, para consorcios e industrias de todo el país. Tenían buen trabajo y buena cartera, pero cuando alguien los buscaba en internet no había nada que lo mostrara.',
    datos: [
      { valor: '4 meses', texto: 'hasta la primera consulta para cotizar en una licitación, sin publicidad paga' },
      { valor: '6', texto: 'páginas de servicio, una por cada cosa que hacen, pensadas para Google' },
      { valor: '+20', texto: 'artículos publicados en su blog (diciembre de 2026)' },
    ],
    hicimos: [
      {
        titulo: 'Web corporativa a medida',
        texto:
          'Diseño propio, rápido y adaptado al celular, con el botón de WhatsApp y el pedido de presupuesto siempre a mano. Cobertura en todo el país, porque trabajan donde los llamen.',
      },
      {
        titulo: 'Una página por servicio',
        texto:
          'Montaje de torres, líneas de anclaje, limpieza de fachadas, prevención de incendios, capacitación y rescate en altura: cada servicio tiene su página, con preguntas frecuentes y datos estructurados para que Google entienda qué hacen.',
      },
      {
        titulo: 'Blog con panel propio',
        texto:
          'Un panel para publicar sin depender de nadie, con un editor por bloques y 10 plantillas (trabajos realizados, guías, capacitaciones). Ahí cuentan sus obras y lo que saben de seguridad en altura.',
      },
      {
        titulo: 'Medición desde el primer día',
        texto:
          'Google Analytics 4 con los clics en WhatsApp, los pedidos de presupuesto y la lectura de cada artículo, para saber qué páginas traen consultas.',
      },
      {
        titulo: 'Google y redes',
        texto:
          'Gestión de su Perfil de Empresa en Google, Instagram, Facebook y LinkedIn, con los trabajos reales del equipo y artículos con enfoque SEO todos los meses.',
      },
    ],
    hitos: [
      { cuando: 'Abril de 2026', texto: 'Sale la web, con el blog, el SEO técnico, la analítica y las 6 páginas de servicio.' },
      { cuando: 'Mayo de 2026', texto: 'Editor de artículos por bloques con 10 plantillas y medición de cada botón y de la lectura del blog.' },
      { cuando: 'Todos los meses', texto: 'Artículos con enfoque SEO y gestión de Google, Instagram, Facebook y LinkedIn.' },
      { cuando: 'A los 4 meses', texto: 'Una empresa los encuentra y los contacta para cotizar en una licitación, sin publicidad paga.' },
    ],
    antesYHoy: [
      { aspecto: 'Si los buscaban en internet', antes: 'No había nada que mostrara su trabajo', hoy: 'Encuentran su web, sus servicios y sus obras' },
      { aspecto: 'Web', antes: 'No tenían', hoy: 'Propia, rápida, adaptada al celular y con WhatsApp a mano' },
      { aspecto: 'Páginas de servicio', antes: 'Ninguna', hoy: '6, una por servicio, pensadas para Google' },
      { aspecto: 'Blog', antes: 'No tenían', hoy: 'Más de 20 artículos publicados (diciembre de 2026)' },
      { aspecto: 'Medición', antes: 'Ninguna', hoy: 'Clics en WhatsApp, pedidos de presupuesto y lectura de cada artículo' },
    ],
    capturas: [
      {
        src: '/casos/iron-tower/inicio-escritorio.jpg',
        ruta: 'irontowerarg.com',
        ancho: 1440,
        alto: 900,
        formato: 'escritorio',
        titulo: 'Inicio',
        alt: 'Página de inicio de la web de Iron Tower en computadora: "Trabajamos donde otros no llegan", con botones para pedir presupuesto por WhatsApp y ver servicios.',
      },
      {
        src: '/casos/iron-tower/inicio-celular.jpg',
        ruta: 'irontowerarg.com',
        ancho: 390,
        alto: 844,
        formato: 'celular',
        titulo: 'En el celular',
        alt: 'Página de inicio de la web de Iron Tower en un celular, con el botón para pedir presupuesto por WhatsApp.',
      },
      {
        src: '/casos/iron-tower/servicio-escritorio.jpg',
        ruta: 'irontowerarg.com/limpieza-fachadas',
        ancho: 1440,
        alto: 900,
        formato: 'escritorio',
        titulo: 'Página de servicio',
        alt: 'Página del servicio de limpieza de fachadas y cristales en altura de Iron Tower, con ruta de navegación y botón para consultar por WhatsApp.',
      },
      {
        src: '/casos/iron-tower/blog-escritorio.jpg',
        ruta: 'irontowerarg.com/blog',
        ancho: 1440,
        alto: 750,
        formato: 'escritorio',
        titulo: 'Blog',
        alt: 'Blog de Iron Tower, "Novedades y trabajos realizados", con filtros por tema como capacitación, fachadas, incendios y trabajos en altura.',
      },
    ],
    rubroId: 'trabajos-en-altura',
    mensaje: 'Hola Lupa, vi el caso de Iron Tower y quiero algo así para mi empresa. ¿Lo charlamos?',
  },
];

export function getCaso(id: string): Caso | undefined {
  return casos.find((c) => c.id === id);
}

export const fraseConfianza =
  'Un cliente B2B recibió una consulta para cotizar en una licitación a los 4 meses de trabajar con nosotros, sin pagar publicidad.';
