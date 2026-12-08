export const problemas = [
  { titulo: 'Te buscan y no aparecés.', texto: 'Si alguien googlea tu servicio en tu zona y aparece la competencia, ese cliente ya no es tuyo.' },
  { titulo: 'Tu web no trabaja para vos.', texto: 'No existe, está vieja, no se ve en el celular o nadie sabe cómo cambiarla.' },
  { titulo: 'Tus redes están quietas.', texto: 'Publicar cada tanto no alcanza: la constancia es lo que genera confianza.' },
];

export type IconoPaso = 'diagnostico' | 'propuesta' | 'construccion' | 'lanzamiento' | 'medicion';

/** Etapa del proceso: agrupa pasos en la línea de tiempo de la home. */
export const etapas = [
  { titulo: 'Sin cargo, antes de decidir', pasos: 2, destacada: true },
  { titulo: 'Lo hacemos', pasos: 2, destacada: false },
  { titulo: 'Todos los meses', pasos: 1, destacada: false },
];

export const pasos: { numero: string; icono: IconoPaso; titulo: string; texto: string; recibis: string }[] = [
  {
    numero: '01',
    icono: 'diagnostico',
    titulo: 'Diagnóstico sin cargo',
    texto: 'Miramos tu web, tus redes y cómo aparecés en Google.',
    recibis: 'Recibís qué está bien, qué falta y qué haríamos primero, dentro del día hábil.',
  },
  {
    numero: '02',
    icono: 'propuesta',
    titulo: 'Propuesta clara',
    texto: 'Qué incluye, cuánto sale y en cuánto tiempo.',
    recibis: 'Recibís la propuesta por escrito, para decidir tranquilo.',
  },
  {
    numero: '03',
    icono: 'construccion',
    titulo: 'Construcción',
    texto: 'Diseñamos, desarrollamos y armamos el contenido.',
    recibis: 'Recibís avances para revisar antes de publicar.',
  },
  {
    numero: '04',
    icono: 'lanzamiento',
    titulo: 'Lanzamiento',
    texto: 'Publicamos, conectamos Google y te enseñamos a usar tu panel.',
    recibis: 'Recibís tu web en línea, con el dominio y los accesos a tu nombre.',
  },
  {
    numero: '05',
    icono: 'medicion',
    titulo: 'Medición y mejora',
    texto: 'Cada mes miramos qué funcionó y qué ajustamos.',
    recibis: 'Recibís un informe con números concretos y próximos pasos.',
  },
];

export type IconoBeneficio = 'equipo' | 'codigo' | 'llave' | 'numeros' | 'charla' | 'calendario';

export const beneficios: { icono: IconoBeneficio; titulo: string; texto: string }[] = [
  { icono: 'equipo', titulo: 'Un solo equipo', texto: 'La web y el marketing hablan el mismo idioma.' },
  { icono: 'codigo', titulo: 'Código propio, no plantillas', texto: 'Webs rápidas, seguras y hechas para vos.' },
  { icono: 'llave', titulo: 'La web es tuya', texto: 'Dominio y accesos a nombre de tu empresa.' },
  { icono: 'numeros', titulo: 'Números claros', texto: 'Cada mes sabés qué pasó y qué sigue.' },
  { icono: 'charla', titulo: 'Hablás con quien hace el trabajo', texto: 'Sin intermediarios ni ejecutivos de cuenta.' },
  { icono: 'calendario', titulo: 'Sin contratos eternos', texto: 'Mínimo 3 meses en los abonos de gestión digital y después mes a mes.' },
];

export interface Integrante {
  nombre: string;
  iniciales: string;
  rol: string;
  bio: string;
  /** null → no se muestra el link. */
  linkedin: string | null;
  /** Dirección del gradiente del avatar. */
  gradiente: 'directo' | 'inverso';
  /** Foto cuadrada en public/equipo/ (por ejemplo '/equipo/gabriel.jpg'). Sin foto se muestran las iniciales. */
  foto?: string;
}

/** PENDIENTE: [LINKEDIN_PRISCILA] y fotos del equipo. */
export const equipo: Integrante[] = [
  {
    nombre: 'Gabriel Romero',
    iniciales: 'GR',
    rol: 'Desarrollo y sistemas',
    bio: 'Analista de Sistemas. Diseña y programa las webs, los paneles y los sistemas, y se ocupa de que Google los entienda.',
    linkedin: 'https://www.linkedin.com/in/gabrielromero-ia/',
    gradiente: 'directo',
  },
  {
    nombre: 'Priscila Pachilla',
    iniciales: 'PP',
    rol: 'Marketing y contenido',
    bio: 'Planifica, diseña, edita y publica para que tu marca se vea constante y profesional.',
    linkedin: null,
    gradiente: 'inverso',
  },
];

/** Opciones de "¿Qué necesitás?" en el formulario. */
export const necesidades = ['Web', 'Marketing', 'Web + marketing', 'Sistema o automatización', 'No sé, quiero un diagnóstico'];
