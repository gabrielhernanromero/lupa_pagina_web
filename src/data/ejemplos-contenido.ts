/**
 * Galería "Conocé cómo trabajamos" de los abonos de gestión digital.
 * Son maquetas ilustrativas dibujadas con HTML (no fotos de clientes ni trabajos reales):
 * se marcan como "Ejemplo ilustrativo" hasta reemplazarlas por piezas reales autorizadas.
 * El texto de adentro de cada maqueta está en components/sections/ejemplos-contenido.tsx.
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
  tipo: TipoEjemplo;
  titulo: string;
  descripcion: string;
  /** Texto alternativo de la maqueta (accesibilidad y SEO). */
  alt: string;
}

export interface GrupoEjemplos {
  /** Ancla del grupo: la usa `ejemplos` en data/planes.ts. */
  id: string;
  titulo: string;
  planes: string;
  ejemplos: EjemploContenido[];
}

export const textoEjemplos = {
  eyebrow: 'Ejemplos de contenido',
  titulo: 'Conocé cómo trabajamos',
  texto:
    'Transformamos la información y el material de tu empresa en contenidos claros y profesionales para tus canales digitales. Estos ejemplos ilustran los formatos que podemos desarrollar según el plan contratado.',
  etiqueta: 'Ejemplo ilustrativo',
};

export const gruposEjemplos: GrupoEjemplos[] = [
  {
    id: 'ejemplos-basico',
    titulo: 'En los tres planes',
    planes: 'Básico, Presencia Activa y Presencia Total',
    ejemplos: [
      {
        tipo: 'google-novedad',
        titulo: 'Novedad en tu ficha de Google',
        descripcion: 'Una foto de un trabajo se convierte en una novedad con descripción breve. Las fotos que sobran suman a la galería.',
        alt: 'Ejemplo ilustrativo de una novedad en la ficha de Google de una empresa: foto de un mantenimiento de fachada con un título y una descripción breve, y debajo una galería de cuatro fotos.',
      },
      {
        tipo: 'carrusel-trabajo',
        titulo: 'Publicación de trabajo realizado',
        descripcion: 'Portada con la intervención, qué se hizo y cómo quedó. Solo con datos que confirma tu empresa.',
        alt: 'Ejemplo ilustrativo de un carrusel de tres placas sobre un trabajo realizado: la intervención en altura, qué se hizo y el resultado.',
      },
      {
        tipo: 'historias',
        titulo: 'Historias',
        descripcion: 'Piezas verticales y rápidas para mostrar el día a día: obra, equipo y recomendaciones.',
        alt: 'Ejemplo ilustrativo de tres historias verticales: una foto de obra, un consejo de seguridad y una invitación a consultar.',
      },
      {
        tipo: 'reel',
        titulo: 'Reel breve',
        descripcion: 'De 20 a 30 segundos, con fragmentos de tus videos, edición y textos en pantalla. Sin filmar en tu empresa.',
        alt: 'Ejemplo ilustrativo de un reel vertical de 20 a 30 segundos con un video de trabajo y el texto en pantalla "Mantenimiento y seguridad".',
      },
    ],
  },
  {
    id: 'ejemplos-presencia-activa',
    titulo: 'Se suma en Presencia Activa',
    planes: 'Presencia Activa y Presencia Total',
    ejemplos: [
      {
        tipo: 'carrusel-educativo',
        titulo: 'Carrusel educativo',
        descripcion: 'Una duda frecuente, recomendaciones generales y un cierre institucional. Lo técnico lo valida tu empresa.',
        alt: 'Ejemplo ilustrativo de un carrusel educativo de tres placas: por qué revisar, qué verificar y una invitación a consultar a la empresa.',
      },
      {
        tipo: 'articulo-blog',
        titulo: 'Artículo para el blog de tu web',
        descripcion: 'Un artículo por semana, redactado con orientación SEO sobre tus servicios y tu rubro.',
        alt: 'Ejemplo ilustrativo de un artículo de blog en la web de una empresa, con imagen, título, tiempo de lectura y texto.',
      },
      {
        tipo: 'planificacion',
        titulo: 'Planificación de contenidos',
        descripcion: 'Qué se publica, dónde y cuándo, con un objetivo para cada pieza.',
        alt: 'Ejemplo ilustrativo de una planificación semanal de contenidos con un formato y un canal para cada día.',
      },
    ],
  },
  {
    id: 'ejemplos-presencia-total',
    titulo: 'Se suma en Presencia Total',
    planes: 'Presencia Total',
    ejemplos: [
      {
        tipo: 'grilla-historias',
        titulo: 'Historias todos los días',
        descripcion: 'Unas 3 por día, combinando piezas originales con adaptaciones de las publicaciones y reels.',
        alt: 'Ejemplo ilustrativo de una grilla semanal de historias: siete días con tres historias cada uno.',
      },
      {
        tipo: 'linkedin',
        titulo: 'Publicación en LinkedIn',
        descripcion: 'Una por semana en el perfil de la empresa, con un tono pensado para otras empresas.',
        alt: 'Ejemplo ilustrativo de una publicación en el perfil de LinkedIn de una empresa, con texto y foto de un trabajo.',
      },
      {
        tipo: 'calendario',
        titulo: 'Calendario multicanal',
        descripcion: 'Redes, Google, blog y LinkedIn coordinados en un mismo calendario mensual.',
        alt: 'Ejemplo ilustrativo de un calendario mensual de contenidos con publicaciones de Instagram y Facebook, Google, blog y LinkedIn marcadas por día.',
      },
    ],
  },
];
