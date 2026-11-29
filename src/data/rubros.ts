import type { PreguntaFrecuente } from './faq';

/**
 * Páginas por rubro (/rubros/[slug]): lo mismo que hacemos para todas las pymes de servicios,
 * contado con las búsquedas, los clientes y las señales de confianza de cada rubro.
 * Cada página tiene que tener contenido propio del rubro (no el mismo texto con otro nombre):
 * Google penaliza las páginas casi iguales.
 */
export interface Rubro {
  /** Slug de la URL. */
  id: string;
  /** Nombre corto, en minúscula: "trabajos en altura". Se usa en el footer y en los mensajes. */
  nombre: string;
  /** Título para Google (se le agrega "| Lupa Servicios Digitales"). */
  metaTitulo: string;
  metaDescripcion: string;
  h1: string;
  intro: string[];
  /** Quiénes contratan este rubro y cómo deciden. */
  quienes: { titulo: string; texto: string }[];
  /** Búsquedas reales de esos clientes (ejemplos). */
  busquedas: string[];
  /** Qué tiene que mostrar la web para que elijan a la empresa. */
  queMostrar: { titulo: string; texto: string }[];
  /** Qué hacemos, por servicio (id de data/servicios.ts). */
  queHacemos: { servicio: string; texto: string }[];
  preguntas: PreguntaFrecuente[];
  /** Etiquetas del blog cuyos artículos se enlazan desde esta página. */
  etiquetasBlog: string[];
  /** Mensaje precargado de WhatsApp. */
  mensaje: string;
  /** Muestra el caso de Iron Tower. */
  mostrarCaso?: boolean;
}

export const rubros: Rubro[] = [
  {
    id: 'trabajos-en-altura',
    nombre: 'trabajos en altura',
    metaTitulo: 'Web y marketing para empresas de trabajos en altura',
    metaDescripcion:
      'Web, Google y redes para empresas de trabajos verticales y acceso por cuerdas. Que te encuentren consorcios, administraciones e industrias, y te elijan.',
    h1: 'Web y marketing para empresas de trabajos en altura',
    intro: [
      'Tu equipo trabaja colgado de una cuerda a 40 metros, con todo el equipo de seguridad y las certificaciones al día. Pero cuando un administrador busca quién le selle la fachada, encuentra primero a otro. No porque trabaje mejor: porque se muestra mejor.',
      'Hacemos webs, posicionamiento en Google y contenido para empresas de trabajos verticales, silletería y acceso por cuerdas. Lo hicimos con Iron Tower, empresa certificada IRATA, y sabemos qué necesita ver tu cliente antes de llamarte.',
    ],
    quienes: [
      {
        titulo: 'Administraciones y consorcios',
        texto: 'Buscan por el problema: filtraciones, fachada, vidrios. Piden dos o tres presupuestos y eligen al que les da más confianza.',
      },
      {
        titulo: 'Mantenimiento de industrias y plantas',
        texto: 'Necesitan proveedores que puedan entrar a planta: seguros, certificaciones del personal y documentación al día.',
      },
      {
        titulo: 'Constructoras y estudios de arquitectura',
        texto: 'Buscan a quién subcontratar para finales de obra, colocación de vidrios y trabajos donde no llega un andamio.',
      },
      {
        titulo: 'Compras y licitaciones',
        texto: 'Antes de invitarte a cotizar, revisan tu web. Si no la encuentran o no inspira confianza, no te llaman.',
      },
    ],
    busquedas: [
      'trabajos en altura en CABA',
      'trabajos verticales zona norte',
      'limpieza de vidrios en altura',
      'sellado de fachadas de edificios',
      'reparación de filtraciones en medianeras',
      'silleteros para pintura de fachada',
      'empresa de acceso por cuerdas',
      'empresa certificada IRATA',
    ],
    queMostrar: [
      {
        titulo: 'Una página por cada trabajo',
        texto: 'Fachadas, vidrios, filtraciones, medianeras, finales de obra. Cada una con fotos reales, para que Google te muestre en cada búsqueda y el cliente encuentre lo suyo.',
      },
      {
        titulo: 'Certificaciones y seguros a la vista',
        texto: 'Certificaciones del personal (como IRATA), ART, seguro de responsabilidad civil y protocolos de trabajo. Para una industria o una licitación, eso define si te invitan a cotizar.',
      },
      {
        titulo: 'Obras terminadas, con fotos y videos',
        texto: 'En altura, el antes y el después de una fachada convence más que cualquier texto. Y muestra que el equipo trabaja con seguridad.',
      },
      {
        titulo: 'Las zonas donde trabajás',
        texto: 'CABA, GBA o el interior, escritas en la web y en tu Perfil de Negocio de Google, para que te encuentren desde donde te buscan.',
      },
      {
        titulo: 'Un pedido de presupuesto sin vueltas',
        texto: 'WhatsApp en cada página y un formulario que pida lo justo: dirección, tipo de trabajo y altura aproximada.',
      },
    ],
    queHacemos: [
      {
        servicio: 'sitios-web',
        texto: 'Web con una página por trabajo, galería de obras y panel propio para subir las fotos de cada obra terminada sin depender de nadie.',
      },
      {
        servicio: 'seo-geo',
        texto: 'Perfil de Negocio de Google, páginas pensadas para cada búsqueda y contenido para que también te recomienden ChatGPT y Gemini.',
      },
      {
        servicio: 'marketing-contenido',
        texto: 'Redes con constancia: obras, equipo y seguridad. Y LinkedIn, para llegar a compras y mantenimiento de empresas.',
      },
      {
        servicio: 'sistemas-automatizaciones-ia',
        texto: 'Presupuestos, planillas y seguimiento de trabajos en digital, para que el papel no te frene.',
      },
    ],
    preguntas: [
      {
        q: '¿Vale la pena tener web si trabajo por recomendación?',
        a: 'Sí. El que te recomienda no cierra la venta: la persona igual te busca en Google antes de llamarte, y si no te encuentra o ve una web vieja, duda. Además, la web te abre la puerta a quien todavía no te conoce, como industrias y licitaciones.',
      },
      {
        q: '¿Qué fotos sirven para la web de una empresa de trabajos en altura?',
        a: 'Las de obras reales: el equipo trabajando con los elementos de seguridad puestos, el antes y el después, y el edificio terminado. Pedile permiso al cliente o al consorcio y cuidá que no se vean datos personales ni el interior de las casas.',
      },
      {
        q: '¿Puedo aparecer en Google en varias zonas aunque tenga la base en un solo lugar?',
        a: 'Sí. En el mapa de Google compite mejor lo que está cerca de tu dirección; para las zonas más lejanas, lo que suma es una web que nombre esas zonas y muestre obras hechas ahí.',
      },
      {
        q: '¿En cuánto tiempo se ven resultados?',
        a: 'El Perfil de Negocio puede empezar a mostrarse en semanas; la web, en meses. Con Iron Tower, la primera consulta para cotizar en una licitación llegó a los 4 meses, sin pagar publicidad.',
      },
    ],
    etiquetasBlog: ['SEO', 'Google Business', 'Sitios web'],
    mensaje: 'Hola Lupa, tengo una empresa de trabajos en altura y quiero que nos encuentren en Google.',
    mostrarCaso: true,
  },
  {
    id: 'prevencion-de-incendios',
    nombre: 'prevención de incendios',
    metaTitulo: 'Web y marketing para empresas de prevención de incendios',
    metaDescripcion:
      'Web, Google y redes para empresas de matafuegos, hidrantes y sistemas contra incendio. Que te encuentren cuando vence la recarga y te elijan por confianza.',
    h1: 'Web y marketing para empresas de prevención de incendios',
    intro: [
      'Cada matafuego tiene un vencimiento, y cada vencimiento es una búsqueda en Google: «recarga de matafuegos cerca de mí». Si tu empresa no aparece en ese momento, el cliente se va con la que sí aparece, y muchas veces se queda con ella todos los años.',
      'Hacemos webs, posicionamiento en Google y contenido para empresas de matafuegos, hidrantes y sistemas contra incendio. Conocemos el rubro de cerca: desarrollamos sistemas para digitalizar los controles de hidrantes y matafuegos que se hacen en campo.',
    ],
    quienes: [
      {
        titulo: 'Comercios y pymes con el vencimiento encima',
        texto: 'Buscan recarga o mantenimiento cuando se vence la tarjeta o se acerca una inspección. Quieren rapidez, retiro y entrega, y un precio claro.',
      },
      {
        titulo: 'Administraciones y consorcios',
        texto: 'Necesitan que alguien se encargue de los matafuegos y los hidrantes del edificio todos los años. Valoran el orden: aviso de vencimientos y comprobantes.',
      },
      {
        titulo: 'Industrias, depósitos y empresas grandes',
        texto: 'Piden un servicio integral: dotación, mantenimiento, hidrantes, capacitación y la documentación para auditorías y la ART.',
      },
      {
        titulo: 'Responsables de higiene y seguridad',
        texto: 'Recomiendan proveedores a sus clientes. Si tu web muestra que trabajás según norma, te ganás su confianza y sus recomendaciones.',
      },
    ],
    busquedas: [
      'recarga de matafuegos cerca de mí',
      'mantenimiento de matafuegos para consorcios',
      'prueba hidráulica de matafuegos',
      'control de hidrantes en edificios',
      'matafuegos para habilitación de comercio',
      'empresa de matafuegos con sello IRAM',
      'capacitación en uso de extintores',
      'sistemas contra incendio para industrias',
    ],
    queMostrar: [
      {
        titulo: 'Qué norma cumplís',
        texto: 'Control, mantenimiento y recarga según la norma IRAM 3517-2, tu registro como recargador y el sello IRAM si lo tenés. Es lo primero que mira una industria o un responsable de higiene y seguridad.',
      },
      {
        titulo: 'Una referencia de precios',
        texto: 'Desde cuánto sale una recarga según la capacidad, o qué incluye el servicio. Quien busca una recarga compara rápido y descarta lo que no tiene ninguna referencia.',
      },
      {
        titulo: 'Una página por servicio',
        texto: 'Recarga, mantenimiento, prueba hidráulica, hidrantes, venta de equipos, señalización y capacitación. Cada una responde una búsqueda distinta.',
      },
      {
        titulo: 'Zonas, retiro y tiempos de entrega',
        texto: 'Dónde retirás y en cuánto tiempo devolvés. Para un comercio que tiene una inspección mañana, eso decide.',
      },
      {
        titulo: 'Respuestas a las dudas de siempre',
        texto: 'Cada cuánto se recarga, qué es la prueba hidráulica, qué matafuego corresponde a cada lugar. Esas preguntas son las búsquedas que te van a traer clientes.',
      },
    ],
    queHacemos: [
      {
        servicio: 'sitios-web',
        texto: 'Web con una página por servicio, referencia de precios y formulario para pedir el retiro, con panel propio para actualizarla vos.',
      },
      {
        servicio: 'seo-geo',
        texto: 'Perfil de Negocio de Google con reseñas, páginas para cada búsqueda y zona, y contenido para que te recomienden en ChatGPT y Gemini.',
      },
      {
        servicio: 'marketing-contenido',
        texto: 'Redes con constancia. Los vencimientos son la excusa perfecta para volver a aparecer frente a tus clientes cada año.',
      },
      {
        servicio: 'sistemas-automatizaciones-ia',
        texto: 'Avisos de vencimiento por WhatsApp, registro de equipos por cliente y planillas de control digitales, sin papel.',
      },
    ],
    preguntas: [
      {
        q: '¿Sirve una web si la mayoría de mis clientes me conoce hace años?',
        a: 'Sí. Tus clientes de siempre igual te buscan para encontrar el teléfono o la dirección, y los nuevos llegan buscando «recarga de matafuegos» cuando se les vence. Sin web ni Perfil de Negocio, esa búsqueda la gana otro.',
      },
      {
        q: '¿Conviene publicar precios de recarga?',
        a: 'Conviene dar una referencia: desde cuánto sale una recarga según la capacidad, o qué incluye el servicio. No hace falta una lista completa, pero quien busca una recarga compara rápido y descarta lo que no tiene ninguna referencia.',
      },
      {
        q: '¿Qué genera más confianza en este rubro?',
        a: 'Mostrar que trabajás según la norma IRAM 3517-2, tu registro como recargador, el sello IRAM si lo tenés, fotos reales del taller y del equipo, y reseñas de clientes. Es un rubro donde la gente necesita saber que el matafuego va a funcionar el día que haga falta.',
      },
      {
        q: '¿Se pueden automatizar los avisos de vencimiento?',
        a: 'Sí. Con un registro de los equipos de cada cliente, el sistema puede mandar un WhatsApp o un mail antes de que venza la recarga o la prueba hidráulica. Es una de las formas más simples de que el cliente vuelva todos los años.',
      },
    ],
    etiquetasBlog: ['SEO', 'Google Business', 'Automatizaciones'],
    mensaje: 'Hola Lupa, tengo una empresa de prevención de incendios y quiero que nos encuentren en Google.',
  },
];

export function getRubro(id: string): Rubro | undefined {
  return rubros.find((r) => r.id === id);
}
