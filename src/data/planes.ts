import type { TipoEjemplo } from '@/data/ejemplos-contenido';
import { formatARS } from '@/lib/format';

export type CategoriaPlan = 'gestion' | 'web' | 'mantenimiento' | 'combo' | 'extra';

/** Cantidades de un canal, para comparar los abonos de un vistazo. */
export interface FrecuenciaCanal {
  canal: string;
  items: { formato: string; cantidad: string }[];
}

export interface Plan {
  id: string;
  categoria: CategoriaPlan;
  nombre: string;
  paraQuien: string;
  /** null → "A cotizar". En los abonos con promoción, es el precio inicial promocional. */
  precio: number | null;
  /**
   * Precio regular de referencia: se muestra tachado junto a `precio`,
   * con la etiqueta de `promoInicial`. Sin porcentajes de descuento.
   */
  precioRegular?: number;
  /** Antepone "Desde" al precio. */
  precioDesde?: boolean;
  modalidad: 'unico' | 'mensual';
  entrega?: string;
  /** Tablita de cantidades por canal, antes de la lista de "incluye". */
  frecuencias?: FrecuenciaCanal[];
  incluye: string[];
  nota?: string;
  destacado?: boolean;
  /** Etiqueta del plan destacado. Por defecto, "Más elegido". */
  etiquetaDestacado?: string;
  /** false → "Consultar" */
  mostrarPrecio: boolean;
  ctaTexto?: string;
  /**
   * En planes: reemplaza la línea "modalidad · entrega".
   * En extras: complemento que va después del precio ("+ proveedor", "(pago único)").
   */
  detalle?: string;
  /** "Ejemplos de contenido incluido": miniaturas de la tarjeta (ver data/ejemplos-contenido.ts). */
  ejemplos?: TipoEjemplo[];
  /** id de otro plan cuyos ejemplos también incluye (se suman en la vista ampliada). */
  ejemplosDe?: string;
}

export type CategoriaTab = Exclude<CategoriaPlan, 'extra'>;

/** La primera pestaña es la que se ve al llegar a #planes. */
export const tabsPlanes: { id: CategoriaTab; label: string; nota: string }[] = [
  {
    id: 'gestion',
    label: 'Gestión digital',
    nota: 'Abonos mensuales: mínimo 3 meses, después mes a mes. Instagram y Facebook se trabajan con un mismo contenido base, adaptado a cada red. Usamos herramientas de IA como apoyo para idear, redactar, diseñar y editar, siempre con la revisión de nuestro equipo.',
  },
  {
    id: 'web',
    label: 'Web',
    nota: 'Pago: 50% para arrancar y 50% contra entrega, o en 3 pagos. El dominio y la web quedan a nombre de tu empresa: la web es tuya.',
  },
  {
    id: 'mantenimiento',
    label: 'Mantenimiento',
    nota: 'El costo anual del dominio no está incluido y siempre queda a nombre de tu empresa.',
  },
  { id: 'combo', label: 'Combos', nota: '' },
];

/**
 * Precio inicial promocional de los abonos de gestión digital.
 * `condicion`: vigencia o condición de la promoción, debajo del precio de cada abono.
 * Con `null` no se publica ninguna condición (queda solo la etiqueta).
 * PENDIENTE (Lupa): definir cuántos meses dura y escribirlo acá.
 */
export const promoInicial = {
  etiqueta: 'Precio inicial promocional',
  condicion: 'Vale para los primeros meses del abono.' as string | null,
};

/**
 * Alcance común de los abonos de gestión digital: se muestra debajo de las
 * tarjetas, en la home y en /servicios/marketing-contenido.
 */
export const alcanceGestion = {
  etapaInicial: {
    titulo: 'Al empezar: etapa inicial de unos 14 días',
    items: [
      'Logo e identidad visual desde cero, si tu empresa todavía no tiene una',
      'Lineamientos visuales básicos para que todas las piezas sean coherentes',
      'Creación, configuración u optimización de los perfiles incluidos en el plan',
      'Preparación de lo necesario para arrancar el calendario mensual',
    ],
    nota: 'El logo y la identidad se hacen una sola vez, al comenzar. El calendario regular arranca cuando termina esta etapa y tenemos tu material.',
  },
  requisitos: {
    titulo: 'Qué necesitamos de vos',
    items: [
      'Fotos, videos e información real de tus trabajos, servicios y novedades',
      'El material con tiempo suficiente para planificar y publicar',
      'Accesos y permisos a tus perfiles, tu web y las herramientas',
      'Revisar y aprobar los contenidos cuando te lo pidamos',
      'Que la información técnica y comercial que nos pasás sea correcta',
    ],
  },
  exclusiones: {
    titulo: 'Qué no incluye',
    items: [
      'Sesiones de fotos ni filmaciones en tu empresa: editamos el material que nos mandás',
      'Responder mensajes, comentarios o consultas, ni cerrar ventas',
      'Publicidad paga (Meta Ads, Google Ads u otras) ni su presupuesto',
      'Herramientas, licencias, hosting, dominio ni servicios de terceros, salvo acuerdo',
      'Garantías de puestos en Google, cantidad de consultas o ventas',
    ],
  },
};

const PRECIO_PRESENCIA_TOTAL = 700000;

export const planes: Plan[] = [
  // ── Gestión digital (abonos mensuales) ───────────────
  // Precios regulares: horas estimadas × $ 10.000, redondeados (36 h, 48–50 h y 99–101 h).
  {
    id: 'basico',
    categoria: 'gestion',
    nombre: 'Básico',
    paraQuien: 'Para presentar tus servicios de forma profesional y mantener al día tus canales principales.',
    precio: 300000,
    precioRegular: 360000,
    modalidad: 'mensual',
    mostrarPrecio: true,
    ctaTexto: 'Consultar por este plan',
    ejemplos: ['google-novedad', 'carrusel-trabajo', 'historias', 'reel'],
    frecuencias: [
      {
        canal: 'Instagram y Facebook',
        items: [
          { formato: 'Historias', cantidad: '3 por semana' },
          { formato: 'Publicaciones', cantidad: '1 por semana' },
          { formato: 'Reels', cantidad: '1 por mes' },
        ],
      },
      { canal: 'Google Business Profile', items: [{ formato: 'Novedades', cantidad: '4 por semana' }] },
    ],
    incluye: [
      'Logo e identidad visual desde cero en la etapa inicial, si no tenés',
      'Creación u optimización y gestión de tu ficha de Google Business Profile',
      'Novedades con imagen y descripción breve, y fotos extra en la galería de la ficha',
      'Contenido estratégico y educativo adaptado a tu rubro y a tu público',
      'Edición de las fotos y videos que nos mandás',
      'Asesoramiento general sobre tu presencia digital',
      'Informe básico mensual de actividad',
    ],
  },
  {
    id: 'presencia-activa',
    categoria: 'gestion',
    nombre: 'Presencia Activa',
    paraQuien: 'Para comunicar más seguido y contar tus servicios, trabajos y especialidades.',
    precio: 400000,
    precioRegular: 495000,
    modalidad: 'mensual',
    destacado: true,
    etiquetaDestacado: 'Recomendado',
    mostrarPrecio: true,
    ctaTexto: 'Consultar por este plan',
    ejemplos: ['carrusel-educativo', 'articulo-blog', 'planificacion'],
    ejemplosDe: 'basico',
    frecuencias: [
      {
        canal: 'Instagram y Facebook',
        items: [
          { formato: 'Historias', cantidad: '5 por semana' },
          { formato: 'Publicaciones', cantidad: '1 por semana' },
          { formato: 'Reels', cantidad: '2 por mes' },
        ],
      },
      { canal: 'Google Business Profile', items: [{ formato: 'Novedades', cantidad: '4 por semana' }] },
      { canal: 'Blog de tu web', items: [{ formato: 'Artículos con SEO', cantidad: '1 por semana' }] },
    ],
    incluye: [
      'Todo lo del plan Básico',
      'Planificación estratégica de contenidos',
      'Investigación de la competencia y de oportunidades de comunicación',
      'Informes mensuales de gestión',
      'Asesoramiento y acompañamiento por WhatsApp',
    ],
  },
  {
    id: 'presencia-total',
    categoria: 'gestion',
    nombre: 'Presencia Total',
    paraQuien: 'Para una gestión más amplia y coordinada en varios canales digitales.',
    precio: PRECIO_PRESENCIA_TOTAL,
    precioRegular: 1000000,
    modalidad: 'mensual',
    mostrarPrecio: true,
    ctaTexto: 'Consultar por este plan',
    ejemplos: ['grilla-historias', 'linkedin', 'calendario'],
    ejemplosDe: 'presencia-activa',
    frecuencias: [
      {
        canal: 'Instagram y Facebook',
        items: [
          { formato: 'Historias', cantidad: 'Todos los días (~3)' },
          { formato: 'Publicaciones', cantidad: '2 por semana' },
          { formato: 'Reels', cantidad: '4 por mes' },
        ],
      },
      { canal: 'Google Business Profile', items: [{ formato: 'Novedades', cantidad: '4 por semana' }] },
      { canal: 'Blog de tu web', items: [{ formato: 'Artículos con SEO', cantidad: '1 por semana' }] },
      { canal: 'LinkedIn de la empresa', items: [{ formato: 'Publicaciones', cantidad: '1 por semana' }] },
    ],
    incluye: [
      'Todo lo de Presencia Activa',
      'Historias diarias: piezas originales y adaptaciones de las publicaciones y reels',
      'Artículos con imágenes: trabajos realizados, casos, consejos y temas de tu rubro',
      'LinkedIn de la empresa: creación o configuración, logo y portada, descripción, servicios y optimización del perfil',
      'Análisis de Google Analytics para orientar las decisiones de contenido',
      'Calendario de contenidos en Meta Business Suite',
      'Acompañamiento virtual para generar y elegir ideas de fotos, videos y reels',
      'Informes mensuales',
    ],
  },

  // ── Web ──────────────────────────────────────────────
  {
    id: 'presencia',
    categoria: 'web',
    nombre: 'Presencia',
    paraQuien: 'Para estar online, bien hecho, ya.',
    precio: 390000,
    modalidad: 'unico',
    entrega: '7 días hábiles',
    mostrarPrecio: true,
    incluye: [
      'Landing page de una sola página con diseño a medida (hasta 6 secciones)',
      'Adaptada a celular, tablet y computadora',
      'Botón de WhatsApp y formulario de contacto',
      'SEO base: títulos, descripciones, sitemap y velocidad',
      'Google Analytics 4 instalado',
      'Configuración de dominio y certificado de seguridad',
      '1 ronda de cambios',
    ],
  },
  {
    id: 'profesional',
    categoria: 'web',
    nombre: 'Profesional',
    paraQuien: 'Para que Google te empiece a traer consultas.',
    precio: 790000,
    modalidad: 'unico',
    entrega: '15 días hábiles',
    destacado: true,
    mostrarPrecio: true,
    incluye: [
      'Todo lo de Presencia',
      'Sitio de varias páginas: inicio, una página por servicio (hasta 6), nosotros y contacto',
      'Blog con panel propio para publicar',
      'SEO técnico completo + datos estructurados + Search Console',
      'GEO base: preparado para buscadores con IA',
      'Alta u optimización de tu ficha de Google Business Profile',
      'Medición de clics en WhatsApp y envíos de formulario',
      'Capacitación para usar el panel',
      '2 rondas de cambios',
    ],
  },
  {
    id: 'full',
    categoria: 'web',
    nombre: 'Full',
    paraQuien: 'Para manejar tu web sin depender de nadie.',
    precio: 1290000,
    modalidad: 'unico',
    entrega: '20 a 25 días hábiles',
    mostrarPrecio: true,
    incluye: [
      'Todo lo de Profesional',
      'Panel de administración completo: textos, servicios, imágenes, testimonios y casos',
      'Bandeja de consultas dentro del panel',
      'Hasta 12 páginas',
      '3 artículos de blog iniciales redactados con SEO',
      '1 integración (planilla, CRM, mailing o automatización)',
      'Soporte prioritario durante el primer mes',
    ],
  },
  {
    id: 'a-medida',
    categoria: 'web',
    nombre: 'A medida',
    paraQuien: 'Sistemas, plataformas, bots e integraciones.',
    precio: 1500000,
    precioDesde: true,
    modalidad: 'unico',
    entrega: 'Según proyecto',
    mostrarPrecio: true,
    ctaTexto: 'Contanos tu idea',
    incluye: [
      'Relevamiento y análisis funcional',
      'Sistemas de gestión, portales de clientes y apps internas',
      'Bots de WhatsApp con IA',
      'Automatizaciones e integraciones',
      'Tableros de indicadores',
    ],
  },

  // ── Mantenimiento ────────────────────────────────────
  {
    id: 'sin-mantenimiento',
    categoria: 'mantenimiento',
    nombre: 'Sin mantenimiento',
    paraQuien: 'La web es tuya y la manejás vos.',
    precio: 0,
    modalidad: 'mensual',
    mostrarPrecio: true,
    incluye: [
      'Te entregamos todos los accesos',
      'Dominio y hosting a nombre de tu empresa (pagás directo al proveedor)',
      '30 días de garantía por errores',
      'Cambios posteriores: por hora, a pedido',
    ],
  },
  {
    id: 'tecnico',
    categoria: 'mantenimiento',
    nombre: 'Técnico',
    paraQuien: 'Nos ocupamos de que funcione siempre.',
    precio: 45000,
    modalidad: 'mensual',
    mostrarPrecio: true,
    incluye: [
      'Hosting gestionado',
      'Certificado de seguridad y copias de seguridad',
      'Monitoreo: si se cae, nos enteramos antes que vos',
      'Actualizaciones de seguridad',
      'Hasta 1 hora de cambios chicos por mes',
      'Soporte por WhatsApp en horario hábil',
    ],
  },
  {
    id: 'crecimiento',
    categoria: 'mantenimiento',
    nombre: 'Crecimiento',
    paraQuien: 'Mantenimiento + una web que sigue sumando.',
    precio: 130000,
    modalidad: 'mensual',
    destacado: true,
    mostrarPrecio: true,
    incluye: [
      'Todo lo de Técnico',
      '2 artículos de blog con SEO por mes',
      'Revisión mensual de Search Console y ajustes SEO/GEO',
      'Hasta 2 horas de cambios por mes',
      'Informe mensual',
    ],
  },

  // ── Combos ───────────────────────────────────────────
  {
    id: 'web-presencia-total',
    categoria: 'combo',
    nombre: 'Web + Presencia Total',
    paraQuien: 'Web, gestión digital y mantenimiento, todo junto.',
    precio: 590000,
    modalidad: 'unico',
    destacado: true,
    mostrarPrecio: true,
    detalle: 'Web Profesional con 25% off (en lugar de $ 790.000)',
    incluye: [
      'Web Profesional con 25% off: $ 590.000 (en lugar de $ 790.000)',
      `Abono Presencia Total: ${formatARS(PRECIO_PRESENCIA_TOTAL)}/mes (precio inicial promocional)`,
      'Mantenimiento Técnico bonificado mientras sigas con el abono',
      'Compromiso mínimo: 6 meses',
    ],
  },
  {
    id: 'web-suscripcion',
    categoria: 'combo',
    nombre: 'Web por suscripción',
    paraQuien: 'Tu web profesional sin una inversión grande de entrada.',
    precio: 115000,
    modalidad: 'mensual',
    mostrarPrecio: true,
    detalle: 'Alta: $ 150.000 · durante 12 meses',
    incluye: [
      'Web Profesional completa',
      'Mantenimiento Técnico incluido durante los 12 meses',
      'Al mes 12 la web es 100% tuya; si querés, seguís con mantenimiento a valor normal',
    ],
    nota: 'Las cuotas se actualizan cada 3 meses.',
  },
];

export const extras: Plan[] = [
  { id: 'reel-adicional', categoria: 'extra', nombre: 'Reel o video adicional', paraQuien: '', precio: 45000, modalidad: 'unico', mostrarPrecio: true, incluye: [] },
  { id: 'pieza-grafica', categoria: 'extra', nombre: 'Pieza gráfica adicional (placa, flyer, portada)', paraQuien: '', precio: 20000, modalidad: 'unico', mostrarPrecio: true, incluye: [] },
  { id: 'articulo-blog', categoria: 'extra', nombre: 'Artículo de blog con SEO adicional', paraQuien: '', precio: 40000, modalidad: 'unico', mostrarPrecio: true, incluye: [] },
  { id: 'google-business', categoria: 'extra', nombre: 'Alta y optimización de Google Business Profile', paraQuien: '', precio: 90000, modalidad: 'unico', mostrarPrecio: true, detalle: '(pago único)', incluye: [] },
  { id: 'mail-profesional', categoria: 'extra', nombre: 'Mail profesional con tu dominio (configuración)', paraQuien: '', precio: 40000, modalidad: 'unico', mostrarPrecio: true, detalle: '+ proveedor', incluye: [] },
  { id: 'logo-identidad', categoria: 'extra', nombre: 'Logo e identidad visual básica', paraQuien: '', precio: 180000, precioDesde: true, modalidad: 'unico', mostrarPrecio: true, incluye: [] },
  { id: 'bot-whatsapp', categoria: 'extra', nombre: 'Bot de WhatsApp con IA', paraQuien: '', precio: 600000, precioDesde: true, modalidad: 'unico', mostrarPrecio: true, incluye: [] },
  { id: 'automatizacion', categoria: 'extra', nombre: 'Automatización a medida', paraQuien: '', precio: 250000, precioDesde: true, modalidad: 'unico', mostrarPrecio: true, incluye: [] },
  { id: 'hora-desarrollo', categoria: 'extra', nombre: 'Hora de desarrollo o cambios', paraQuien: '', precio: 25000, modalidad: 'unico', mostrarPrecio: true, incluye: [] },
  { id: 'ads-email', categoria: 'extra', nombre: 'Meta Ads / Google Ads / Email marketing', paraQuien: '', precio: null, modalidad: 'unico', mostrarPrecio: true, incluye: [] },
];

export const vigenciaPrecios = 'Precios finales en pesos argentinos, vigentes actualmente.';
