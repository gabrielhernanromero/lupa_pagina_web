/**
 * "Ejemplos de contenido incluido" de cada abono de gestión digital.
 * Son maquetas ilustrativas dibujadas con HTML (components/sections/maquetas-contenido.tsx):
 * se marcan como "Ejemplo ilustrativo" y no se presentan como trabajos de clientes.
 * Qué ejemplos lleva cada plan se define en data/planes.ts (`ejemplos` y `ejemplosDe`).
 */

export type TipoEjemplo =
  | 'google-novedad'
  | 'carrusel-trabajo'
  | 'historias'
  | 'reel'
  | 'carrusel-educativo'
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
  /** Texto alternativo de la maqueta (accesibilidad y SEO). */
  alt: string;
}

export const ejemplos: Record<TipoEjemplo, EjemploContenido> = {
  'google-novedad': {
    titulo: 'Novedad en tu ficha de Google',
    tituloCorto: 'Novedad en Google',
    descripcion:
      'La foto de un trabajo se convierte en una novedad de tu ficha, con el servicio como título y un texto breve. Las fotos que no usamos en novedades suman a la galería de la empresa.',
    alt: 'Ejemplo ilustrativo de una novedad publicada en la ficha de Google de una empresa: foto de un mantenimiento de fachada, el título del servicio y un texto breve, y debajo la galería de fotos de la empresa.',
  },
  'carrusel-trabajo': {
    titulo: 'Publicación de trabajo realizado',
    tituloCorto: 'Trabajo realizado',
    descripcion: 'Carrusel con la intervención, qué se hizo y cómo quedó. Solo con datos que confirma tu empresa.',
    alt: 'Ejemplo ilustrativo de un carrusel de tres placas sobre un trabajo realizado: la intervención en altura, qué se hizo y el resultado.',
  },
  historias: {
    titulo: 'Historias',
    tituloCorto: 'Historias',
    descripcion: 'Piezas verticales y rápidas para mostrar el día a día: obra, equipo y recomendaciones.',
    alt: 'Ejemplo ilustrativo de tres historias verticales: una foto de obra, un consejo y una invitación a pedir presupuesto.',
  },
  reel: {
    titulo: 'Reel breve',
    tituloCorto: 'Reel',
    descripcion: 'De 20 a 30 segundos, con fragmentos de tus videos, edición y textos en pantalla. Sin filmar en tu empresa.',
    alt: 'Ejemplo ilustrativo de un reel vertical de 20 a 30 segundos con un video de trabajo y el texto en pantalla "Mantenimiento y seguridad".',
  },
  'carrusel-educativo': {
    titulo: 'Carrusel educativo',
    tituloCorto: 'Carrusel educativo',
    descripcion: 'Una duda frecuente, recomendaciones generales y un cierre institucional. Lo técnico lo valida tu empresa.',
    alt: 'Ejemplo ilustrativo de un carrusel educativo de tres placas: por qué revisar, qué verificar y una invitación a consultar a la empresa.',
  },
  'articulo-blog': {
    titulo: 'Artículo para el blog de tu web',
    tituloCorto: 'Artículo de blog',
    descripcion: 'Un artículo por semana, redactado con orientación SEO sobre tus servicios, trabajos y rubro.',
    alt: 'Ejemplo ilustrativo de un artículo de blog en la web de una empresa, con imagen, título, tiempo de lectura y texto.',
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
    alt: 'Ejemplo ilustrativo de una grilla semanal de historias: siete días con tres historias cada uno.',
  },
  linkedin: {
    titulo: 'Publicación en LinkedIn',
    tituloCorto: 'LinkedIn',
    descripcion: 'Una por semana en el perfil de la empresa, con un tono pensado para otras empresas.',
    alt: 'Ejemplo ilustrativo de una publicación en el perfil de LinkedIn de una empresa, con texto y foto de un trabajo.',
  },
  calendario: {
    titulo: 'Calendario multicanal',
    tituloCorto: 'Calendario',
    descripcion: 'Redes, Google, blog y LinkedIn coordinados en un mismo calendario mensual.',
    alt: 'Ejemplo ilustrativo de un calendario mensual de contenidos con publicaciones de Instagram y Facebook, Google, blog y LinkedIn marcadas por día.',
  },
};

export const textoEjemplos = {
  titulo: 'Ejemplos de contenido incluido',
  ayuda: 'Maquetas ilustrativas: tocá una para verla en grande.',
  etiqueta: 'Ejemplo ilustrativo',
  nota: 'Transformamos la información y el material de tu empresa en contenidos claros para tus canales. Estos ejemplos ilustran los formatos de cada plan: no son trabajos de clientes.',
};

/** Las "fotos de trabajo" que aparecen dentro de las maquetas. */
export type EscenaFoto = 'fachada' | 'incendio' | 'industrial' | 'obra';

/**
 * Fotos reales para las maquetas, en public/ejemplos/. Mientras una escena no
 * tenga foto, se ve el dibujo. Solo fotos con permiso del cliente y sin caras,
 * logos ni datos que identifiquen a la empresa o a su gente.
 * Ejemplo: fachada: '/ejemplos/fachada.jpg'
 */
export const fotosEjemplos: Partial<Record<EscenaFoto, string>> = {};
