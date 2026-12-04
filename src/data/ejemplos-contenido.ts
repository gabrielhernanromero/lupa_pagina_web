/**
 * "Ejemplos de contenido incluido" de cada abono de gestión digital
 * (components/sections/maquetas-contenido.tsx).
 *
 * Hay dos clases de ejemplo:
 * - Piezas reales (`real`): trabajos de Lupa para sus clientes, mostrados con su permiso
 *   (Iron Tower y Fire Vertical lo dieron el 03/12/2026). Se marcan "Pieza real · <cliente>".
 * - Maquetas: muestran el formato con fotos reales de trabajos adentro. Se marcan
 *   "Ejemplo ilustrativo".
 * Qué ejemplos lleva cada plan se define en data/planes.ts (`ejemplos` y `ejemplosDe`).
 * Las imágenes están en public/ejemplos/: sin caras, nombres ni marcas de terceros
 * salvo las del propio cliente en sus piezas.
 */

export type TipoEjemplo =
  | 'google-novedad'
  | 'publicacion'
  | 'historias'
  | 'reel'
  | 'contenido-educativo'
  | 'articulo-blog'
  | 'planificacion'
  | 'grilla-historias'
  | 'linkedin'
  | 'calendario';

export interface EjemploContenido {
  /** Título en la vista ampliada. */
  titulo: string;
  /** Título debajo de la miniatura, en la tarjeta. */
  tituloCorto: string;
  descripcion: string;
  /** Texto alternativo (accesibilidad y SEO). */
  alt: string;
  /** Pieza real hecha por Lupa para un cliente. Sin esto, es una maqueta ilustrativa. */
  real?: { cliente: string };
}

/** Piezas reales (imagen tal cual la hizo Lupa para el cliente). */
export const piezas = {
  publicaciones: [
    { src: '/ejemplos/iron-tower-instalacion-segura.jpg', ancho: 1080, alto: 1350, cliente: 'Iron Tower' },
    { src: '/ejemplos/iron-tower-que-sistema.jpg', ancho: 1080, alto: 1350, cliente: 'Iron Tower' },
  ],
  educativo: { src: '/ejemplos/fire-vertical-3-claves-altura.jpg', ancho: 1080, alto: 1350, cliente: 'Fire Vertical' },
  historias: [
    { src: '/ejemplos/iron-tower-historia-incendio.jpg', ancho: 941, alto: 1672, cliente: 'Iron Tower' },
    { src: '/ejemplos/fire-vertical-historia-matafuego.jpg', ancho: 1080, alto: 1920, cliente: 'Fire Vertical' },
  ],
  blog: { src: '/ejemplos/iron-tower-blog-articulos.jpg', ancho: 1015, alto: 775, cliente: 'Iron Tower', barra: 'irontowerarg.com/blog' },
  calendario: { src: '/ejemplos/iron-tower-calendario-meta.jpg', ancho: 1432, alto: 887, cliente: 'Iron Tower', barra: 'Meta Business Suite' },
};

/** Fotos reales de trabajos para usar dentro de las maquetas. */
export const fotos = {
  incendio: '/ejemplos/foto-incendio-camara-termica.jpg',
  matafuego: '/ejemplos/foto-matafuego-de-carro.jpg',
  fuego: '/ejemplos/foto-fuego-practica.jpg',
  equipoAltura: '/ejemplos/foto-equipo-de-altura.jpg',
};

export const ejemplos: Record<TipoEjemplo, EjemploContenido> = {
  'google-novedad': {
    titulo: 'Novedad en tu ficha de Google',
    tituloCorto: 'Novedad en Google',
    descripcion:
      'La foto de un trabajo se convierte en una novedad de tu ficha, con el servicio como título y un texto breve. Las fotos que no usamos en novedades suman a la galería de la empresa.',
    alt: 'Ejemplo ilustrativo de una novedad en la ficha de Google de una empresa: foto de una práctica contra incendios con cámara térmica, un título, un texto breve y la galería de fotos de la empresa.',
  },
  publicacion: {
    titulo: 'Publicación para Instagram y Facebook',
    tituloCorto: 'Publicación',
    descripcion:
      'Una por semana (dos en Presencia Total), con los servicios y trabajos de tu empresa. Estas las hicimos para Iron Tower, sobre sus sistemas de seguridad en altura.',
    alt: 'Dos publicaciones reales hechas por Lupa para Iron Tower: un técnico con arnés sube por una escalera con jaula con el texto "Una instalación segura comienza antes del montaje", y un técnico de espaldas frente a la ciudad con el texto "¿Qué sistema necesita tu proyecto?".',
    real: { cliente: 'Iron Tower' },
  },
  historias: {
    titulo: 'Historias',
    tituloCorto: 'Historias',
    descripcion:
      'Piezas verticales para mostrar el día a día y lo que hace la empresa. Estas las hicimos para Iron Tower (capacitación contra incendios) y Fire Vertical (control de matafuegos).',
    alt: 'Dos historias reales hechas por Lupa: una de Iron Tower que pregunta cuánto tardaría tu equipo en reaccionar ante un incendio, y otra de Fire Vertical con una técnica revisando un matafuego de carro.',
    real: { cliente: 'Iron Tower y Fire Vertical' },
  },
  reel: {
    titulo: 'Reel breve',
    tituloCorto: 'Reel',
    descripcion: 'De 20 a 30 segundos, con fragmentos de tus videos, edición y textos en pantalla. Sin filmar en tu empresa.',
    alt: 'Ejemplo ilustrativo de un reel vertical de 20 a 30 segundos con un video de una práctica contra incendios y el texto en pantalla "Capacitación contra incendios".',
  },
  'contenido-educativo': {
    titulo: 'Publicación educativa',
    tituloCorto: 'Contenido educativo',
    descripcion:
      'Una duda o un riesgo frecuente, explicado en pocos pasos. Lo técnico lo valida tu empresa. Esta la hicimos para Fire Vertical: 3 claves para trabajar en altura de forma segura.',
    alt: 'Publicación educativa real hecha por Lupa para Fire Vertical: "3 claves para trabajar en altura de forma segura": planificación, equipos adecuados y personal capacitado.',
    real: { cliente: 'Fire Vertical' },
  },
  'articulo-blog': {
    titulo: 'Artículos para el blog de tu web',
    tituloCorto: 'Blog',
    descripcion:
      'Un artículo por semana, redactado con orientación SEO sobre tus servicios, trabajos y rubro. Estos son algunos de los que publicamos en el blog de Iron Tower.',
    alt: 'Artículos reales del blog de Iron Tower escritos por Lupa: puntos de anclaje seguros, capacitación en trabajos en altura, mantenimiento de alcantarillas, inspecciones digitales, prevención de inundaciones y controles en chimeneas industriales.',
    real: { cliente: 'Iron Tower' },
  },
  planificacion: {
    titulo: 'Planificación de contenidos',
    tituloCorto: 'Planificación',
    descripcion: 'Qué se publica, dónde y cuándo, con un objetivo para cada semana.',
    alt: 'Ejemplo ilustrativo de una planificación semanal de contenidos con un formato y un canal para cada día.',
  },
  'grilla-historias': {
    titulo: 'Historias todos los días',
    tituloCorto: 'Historias diarias',
    descripcion: 'Unas 3 por día, combinando piezas originales con adaptaciones de las publicaciones y reels.',
    alt: 'Ejemplo ilustrativo de una semana de historias, una por día, con piezas y fotos reales de Iron Tower y Fire Vertical: unas 3 por día, entre originales y adaptaciones de publicaciones.',
  },
  linkedin: {
    titulo: 'Publicación en LinkedIn',
    tituloCorto: 'LinkedIn',
    descripcion: 'Una por semana en el perfil de la empresa, con un tono pensado para otras empresas.',
    alt: 'Ejemplo ilustrativo de una publicación en el perfil de LinkedIn de una empresa, con texto sobre la revisión del equipo y la foto de un matafuego de carro.',
  },
  calendario: {
    titulo: 'Calendario en Meta Business Suite',
    tituloCorto: 'Calendario',
    descripcion:
      'Publicaciones, historias y reels de Instagram y Facebook programados semana a semana en el planificador de Meta Business Suite. Esta es una semana de Iron Tower.',
    alt: 'Captura real del planificador de Meta Business Suite de Iron Tower: una semana de octubre con publicaciones, historias y reels de Instagram y Facebook programados por día y por hora.',
    real: { cliente: 'Iron Tower' },
  },
};

export const textoEjemplos = {
  titulo: 'Ejemplos de contenido incluido',
  ayuda: 'Piezas reales y maquetas: tocá una para verla en grande.',
  etiqueta: 'Ejemplo ilustrativo',
  etiquetaReal: 'Pieza real',
  nota: 'Las piezas reales son trabajos de Lupa para sus clientes, publicadas con su permiso. Las maquetas muestran el formato de cada entregable.',
};
