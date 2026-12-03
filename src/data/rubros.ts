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
  {
    id: 'control-de-plagas',
    nombre: 'control de plagas',
    metaTitulo: 'Web y marketing para empresas de control de plagas',
    metaDescripcion:
      'Web, Google y redes para empresas de fumigación, desinsectación y desratización. Que te encuentren comercios, consorcios e industrias, y te elijan por confianza.',
    h1: 'Web y marketing para empresas de control de plagas',
    intro: [
      'Nadie busca una empresa de fumigación por gusto. La buscan con cucarachas en la cocina del restaurante, con una inspección encima o con roedores en la cochera del edificio. En ese momento llaman a la primera que les da confianza en Google, y si el servicio es bueno, la vuelven a llamar todos los meses.',
      'Hacemos webs, posicionamiento en Google y contenido para empresas de fumigación, desinsectación y desratización que trabajan con comercios, consorcios e industrias. Sabemos qué necesita ver un cliente antes de dejarte entrar a su local, y qué papeles le importan a una empresa.',
    ],
    quienes: [
      {
        titulo: 'Gastronomía y alimentos',
        texto: 'Restaurantes, panaderías, depósitos y fábricas de alimentos. Necesitan un servicio periódico, comprobantes al día para las inspecciones y que el tratamiento no les frene el trabajo.',
      },
      {
        titulo: 'Administraciones y consorcios',
        texto: 'Buscan quién se haga cargo de los tratamientos del edificio y les deje los comprobantes en orden. Valoran el aviso previo a los vecinos y la puntualidad.',
      },
      {
        titulo: 'Industrias y logística',
        texto: 'Piden un plan de control con registro de cada visita, fichas de los productos y la documentación que les piden en las auditorías.',
      },
      {
        titulo: 'Escuelas, clínicas y oficinas',
        texto: 'Necesitan horarios y productos que no afecten a las personas, y una empresa que explique qué aplica y qué precauciones tomar.',
      },
    ],
    busquedas: [
      'fumigación de cucarachas en restaurantes',
      'control de plagas para consorcios',
      'desratización en CABA',
      'fumigación de depósitos y galpones',
      'certificado de desinfección para comercio',
      'control de palomas en edificios',
      'empresa de control de plagas zona oeste',
      'fumigación sin olor para oficinas',
    ],
    queMostrar: [
      {
        titulo: 'Qué plagas tratás y cómo',
        texto: 'Cucarachas, roedores, mosquitos, palomas, chinches: una página por plaga y por tipo de lugar, con el método y cuánto dura el tratamiento. Es lo que la gente busca, casi palabra por palabra.',
      },
      {
        titulo: 'Habilitación, responsable técnico y productos',
        texto: 'Tu habilitación, el profesional a cargo y que usás productos registrados en ANMAT. En CABA, desde 2026 las empresas de desratización tienen que estar inscriptas en la nómina de la Agencia de Protección Ambiental: si lo estás, mostralo.',
      },
      {
        titulo: 'Seguridad para las personas y las mascotas',
        texto: 'Qué precauciones hay que tomar, cuánto hay que esperar para volver a entrar y si el producto deja olor. Es la duda que más frena a un cliente nuevo.',
      },
      {
        titulo: 'Qué comprobante entregás',
        texto: 'Qué recibe el cliente después de cada servicio y cómo lo guarda. Para un comercio con una inspección o un consorcio antes de la asamblea, eso decide.',
      },
      {
        titulo: 'Abonos y frecuencia',
        texto: 'Cada cuánto conviene el servicio según el tipo de lugar y qué incluye el abono. Un cliente fijo vale más que diez urgencias.',
      },
    ],
    queHacemos: [
      {
        servicio: 'sitios-web',
        texto: 'Web con una página por plaga y por tipo de cliente, formulario para pedir la visita y panel propio para subir certificaciones y novedades.',
      },
      {
        servicio: 'seo-geo',
        texto: 'Perfil de Negocio de Google con reseñas y fotos reales, páginas para cada búsqueda y zona, y contenido para que te recomienden ChatGPT y Gemini.',
      },
      {
        servicio: 'marketing-contenido',
        texto: 'Redes con consejos de prevención según la época del año y trabajos hechos, y LinkedIn para llegar a industrias y administraciones.',
      },
      {
        servicio: 'sistemas-automatizaciones-ia',
        texto: 'Agenda de visitas, recordatorios por WhatsApp y comprobantes digitales por cliente, para que los abonos no dependan de una planilla.',
      },
    ],
    preguntas: [
      {
        q: '¿Qué conviene mostrar en la web de una empresa de fumigación?',
        a: 'Lo que le da tranquilidad al cliente: qué plagas tratás, cómo es el tratamiento, qué precauciones hay que tomar, tu habilitación, el profesional a cargo y qué comprobante entregás. Con fotos reales del equipo trabajando, que generan más confianza que las imágenes de bichos.',
      },
      {
        q: '¿Sirve Google para conseguir abonos y no solo urgencias?',
        a: 'Sí. Muchos clientes llegan por una urgencia, pero si el servicio es bueno y les ofrecés un abono, se quedan. Una web que explique los abonos para comercios, consorcios e industrias trae también a quienes buscan un servicio fijo.',
      },
      {
        q: 'En CABA, ¿hay que estar inscripto para hacer desratización?',
        a: 'Sí. La Resolución 281/2026 de la Agencia de Protección Ambiental de la Ciudad obliga a las empresas que hacen desratización en la Ciudad a inscribirse en su nómina. El trámite es online y gratuito, y la inscripción dura dos años. Si estás inscripto, contalo en la web: es una señal de confianza que tu competencia quizás no muestra.',
      },
      {
        q: '¿En cuánto tiempo se ven resultados?',
        a: 'El Perfil de Negocio puede empezar a mostrarse en semanas, sobre todo con reseñas y fotos reales; la web, en meses. En este rubro el mapa pesa mucho, porque la gente busca una empresa cerca.',
      },
    ],
    etiquetasBlog: ['SEO', 'Google Business', 'Automatizaciones'],
    mensaje: 'Hola Lupa, tengo una empresa de control de plagas y quiero que nos encuentren en Google.',
  },
  {
    id: 'mantenimiento-industrial',
    nombre: 'mantenimiento industrial',
    metaTitulo: 'Web y marketing para empresas de mantenimiento industrial',
    metaDescripcion:
      'Web, Google y LinkedIn para empresas de mantenimiento industrial y servicios a plantas. Que te encuentren compras y mantenimiento, y te inviten a cotizar.',
    h1: 'Web y marketing para empresas de mantenimiento industrial',
    intro: [
      'En mantenimiento industrial nadie contrata por un aviso. Te recomiendan, te piden la documentación, te invitan a cotizar. Pero antes de todo eso, alguien de compras o de mantenimiento busca tu empresa en Google, y lo que encuentra define si te llama o pasa a la siguiente.',
      'Hacemos webs, posicionamiento en Google y contenido para empresas que dan servicios a plantas e industrias: mantenimiento mecánico y eléctrico, limpieza técnica, desobstrucciones, estructuras y montajes. Sabemos que tu cliente no busca lindo: busca a alguien que pueda entrar a su planta y resolver.',
    ],
    quienes: [
      {
        titulo: 'Jefes de mantenimiento',
        texto: 'Necesitan resolver rápido una parada o un trabajo que su equipo no puede hacer. Buscan por el problema y valoran que respondas en el día.',
      },
      {
        titulo: 'Compras y abastecimiento',
        texto: 'Arman la lista de proveedores, piden tres cotizaciones y revisan tu web y tu legajo antes de invitarte.',
      },
      {
        titulo: 'Seguridad e higiene de la planta',
        texto: 'Antes de dejarte entrar, revisan la ART, los seguros, las capacitaciones del personal y los procedimientos de trabajo seguro.',
      },
      {
        titulo: 'Gerencias y licitaciones',
        texto: 'Para contratos grandes buscan antecedentes: trabajos parecidos, clientes del mismo sector y años en el rubro.',
      },
    ],
    busquedas: [
      'mantenimiento industrial zona norte',
      'limpieza industrial de tanques',
      'desobstrucción de cañerías industriales',
      'mantenimiento eléctrico de plantas',
      'montajes industriales en Buenos Aires',
      'mantenimiento preventivo industrial',
      'reparación de estructuras metálicas',
      'limpieza técnica de conductos industriales',
    ],
    queMostrar: [
      {
        titulo: 'Una página por servicio y por industria',
        texto: 'Mantenimiento mecánico, eléctrico, limpieza técnica, estructuras. Y para qué industrias trabajás: alimenticia, química, logística, energía. Así te encuentra quien busca lo suyo.',
      },
      {
        titulo: 'La documentación, a la vista',
        texto: 'ART con cláusula de no repetición, seguro de responsabilidad civil, capacitaciones del personal y procedimientos. Que se vea que podés entrar a una planta sin vueltas.',
      },
      {
        titulo: 'Antecedentes concretos',
        texto: 'Trabajos terminados con fotos, el tipo de planta y el problema que resolviste. Si el cliente no autoriza su nombre, contalo sin él: el trabajo habla igual.',
      },
      {
        titulo: 'Respuesta ante urgencias',
        texto: 'Si atendés paradas o emergencias, decilo y mostrá cómo contactarte fuera de horario. Con una planta parada, cada hora cuesta.',
      },
      {
        titulo: 'Un perfil de empresa en LinkedIn',
        texto: 'Es donde están compras, mantenimiento y gerencias. Publicar trabajos y capacitaciones ahí hace que tu nombre les suene cuando necesitan un proveedor.',
      },
    ],
    queHacemos: [
      {
        servicio: 'sitios-web',
        texto: 'Web con una página por servicio e industria, antecedentes con fotos y una sección de documentación pensada para compras.',
      },
      {
        servicio: 'seo-geo',
        texto: 'Páginas para las búsquedas técnicas de tus clientes, Perfil de Negocio y contenido para que te mencionen ChatGPT y Gemini.',
      },
      {
        servicio: 'marketing-contenido',
        texto: 'LinkedIn de la empresa con trabajos, capacitaciones y seguridad, y redes con constancia.',
      },
      {
        servicio: 'sistemas-automatizaciones-ia',
        texto: 'Órdenes de trabajo, partes diarios y checklists de seguridad en digital, con reportes para tus clientes.',
      },
    ],
    preguntas: [
      {
        q: '¿Necesito web si trabajo por contactos?',
        a: 'Sí. El contacto te abre la puerta, pero compras igual te busca para armar el legajo, y una planta nueva te va a revisar antes de invitarte a cotizar. Una web clara, con antecedentes y documentación, te ahorra explicaciones.',
      },
      {
        q: '¿Conviene mostrar clientes y trabajos?',
        a: 'Sí, con permiso. Si un cliente no quiere aparecer, contá el trabajo sin su nombre: el tipo de planta, el problema, qué hiciste y en cuánto tiempo. Las fotos del trabajo terminado y del equipo con los elementos de seguridad valen más que cualquier texto.',
      },
      {
        q: '¿LinkedIn sirve para conseguir clientes industriales?',
        a: 'Es la red donde están los que deciden: compras, mantenimiento, seguridad e higiene y gerencias. Una página de empresa activa, con trabajos y novedades, hace que tu nombre les suene cuando necesitan un proveedor.',
      },
      {
        q: '¿En cuánto tiempo se ven resultados?',
        a: 'Las búsquedas industriales son menos que las de los servicios para hogares, pero cada consulta vale mucho más. La web empieza a aparecer en meses. Con Iron Tower, que trabaja para consorcios e industrias, la primera consulta para cotizar en una licitación llegó a los 4 meses, sin pagar publicidad.',
      },
    ],
    etiquetasBlog: ['SEO', 'Sitios web', 'Automatizaciones'],
    mensaje: 'Hola Lupa, tengo una empresa de mantenimiento industrial y quiero que nos encuentren en Google.',
  },
];

export function getRubro(id: string): Rubro | undefined {
  return rubros.find((r) => r.id === id);
}
