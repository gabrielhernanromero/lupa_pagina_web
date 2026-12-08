/**
 * Empresas inventadas para las escenas de la web (las mismas que en las imágenes del blog).
 * No existen: sirven para mostrar cómo queda una web hecha por Lupa sin usar datos de nadie.
 */
export interface EmpresaEjemplo {
  nombre: string;
  dominio: string;
  /** Color de marca y su versión oscura (texto sobre fondo claro). */
  color: string;
  colorTexto: string;
  /** Fondo claro del encabezado de la web. */
  crema: string;
  chip: string;
  /** El titular se arma en tres partes: la del medio va en el color de marca. */
  titular: [string, string, string];
  bajada: string;
  boton: string;
  servicios: string[];
}

export const brasaCero: EmpresaEjemplo = {
  nombre: 'Brasa Cero',
  dominio: 'brasacero.com.ar',
  color: '#E2541B',
  colorTexto: '#9A3412',
  crema: '#FFF6EF',
  chip: 'Zona Oeste · Respondemos en el día',
  titular: ['Recarga de ', 'matafuegos', ' en Zona Oeste'],
  bajada: 'Retiramos tus matafuegos y te los devolvemos en 48 horas, con tarjeta de control al día.',
  boton: 'Pedir presupuesto por WhatsApp',
  servicios: ['Recarga y control', 'Venta de equipos', 'Señalización'],
};

export const cuerdaAlta: EmpresaEjemplo = {
  nombre: 'Cuerda Alta',
  dominio: 'cuerdaalta.com.ar',
  color: '#1D4ED8',
  colorTexto: '#1E3A8A',
  crema: '#EFF6FF',
  chip: 'CABA y GBA · Personal certificado',
  titular: ['Trabajos en ', 'altura', ' para edificios e industrias'],
  bajada: 'Fachadas, vidrios, filtraciones y medianeras, con acceso por cuerdas y todo el equipo de seguridad.',
  boton: 'Pedir presupuesto por WhatsApp',
  servicios: ['Fachadas', 'Vidrios en altura', 'Filtraciones'],
};

export const bichosFuera: EmpresaEjemplo = {
  nombre: 'Bichos Fuera',
  dominio: 'bichosfuera.com.ar',
  color: '#15803D',
  colorTexto: '#166534',
  crema: '#F1FAF3',
  chip: 'Zona Norte · Respondemos en el día',
  titular: ['Control de ', 'plagas', ' para comercios y consorcios'],
  bajada: 'Cucarachas, roedores, mosquitos y palomas, con certificado en cada visita y productos aprobados.',
  boton: 'Pedir presupuesto por WhatsApp',
  servicios: ['Cucarachas', 'Roedores', 'Mosquitos'],
};

export const torque: EmpresaEjemplo = {
  nombre: 'Torque',
  dominio: 'torquemantenimiento.com.ar',
  color: '#4338CA',
  colorTexto: '#3730A3',
  crema: '#EEF2FF',
  chip: 'AMBA · Guardia para urgencias',
  titular: ['Mantenimiento ', 'industrial', ' para plantas del AMBA'],
  bajada: 'Mecánico, eléctrico, limpieza técnica y estructuras, con la documentación al día para entrar a tu planta.',
  boton: 'Pedir presupuesto por WhatsApp',
  servicios: ['Mecánico', 'Eléctrico', 'Estructuras'],
};

/**
 * Partes de la web de ejemplo de cada rubro. `marca` es el número del punto de
 * "Lo que tu cliente necesita ver" (data/rubros.ts, queMostrar) que esa parte muestra.
 */
export type BloqueEjemplo = { marca: number; titulo: string } & (
  | { tipo: 'tarjetas'; items: string[] }
  | { tipo: 'sellos'; items: string[] }
  | { tipo: 'fotos'; foto: string; pie: string; video: string }
  | { tipo: 'zonas'; items: string[] }
  | { tipo: 'aviso'; icono: 'escudo' | 'reloj'; texto: string }
  | { tipo: 'filas'; items: [string, string][] }
  | { tipo: 'formulario'; campos: string[] }
  | { tipo: 'preguntas'; items: string[] }
  | { tipo: 'perfil'; texto: string }
);

export interface WebEjemploRubro {
  empresa: EmpresaEjemplo;
  bloques: BloqueEjemplo[];
}

/** La web de ejemplo de cada rubro, por id de rubro. Las fotos son reales (con permiso); las empresas, no. */
export const websPorRubro: Record<string, WebEjemploRubro> = {
  'trabajos-en-altura': {
    empresa: cuerdaAlta,
    bloques: [
      { marca: 1, tipo: 'tarjetas', titulo: 'Nuestros trabajos', items: ['Sellado de fachadas', 'Limpieza de vidrios', 'Filtraciones', 'Finales de obra'] },
      {
        marca: 2,
        tipo: 'sellos',
        titulo: 'Certificaciones y seguros',
        items: ['Personal certificado IRATA', 'ART al día', 'Seguro de responsabilidad civil', 'Protocolo de trabajo seguro'],
      },
      { marca: 3, tipo: 'fotos', titulo: 'Obras terminadas', foto: '/ejemplos/foto-equipo-de-altura.jpg', pie: 'Equipo de seguridad', video: 'Video: sellado de fachada' },
      { marca: 4, tipo: 'zonas', titulo: 'Dónde trabajamos', items: ['CABA', 'Zona Norte', 'Zona Oeste', 'Zona Sur', 'Interior'] },
      { marca: 5, tipo: 'formulario', titulo: 'Pedí tu presupuesto', campos: ['Dirección de la obra', 'Tipo de trabajo', 'Altura aproximada'] },
    ],
  },
  'prevencion-de-incendios': {
    empresa: brasaCero,
    bloques: [
      { marca: 1, tipo: 'sellos', titulo: 'Trabajamos según norma', items: ['Norma IRAM 3517-2', 'Recargador registrado', 'Tarjeta de control en cada equipo'] },
      {
        marca: 2,
        tipo: 'filas',
        titulo: 'Precios de referencia',
        items: [
          ['Recarga de 1 kg', 'desde $ 12.000'],
          ['Recarga de 5 kg', 'desde $ 18.000'],
          ['Recarga de 10 kg', 'desde $ 26.000'],
        ],
      },
      { marca: 3, tipo: 'tarjetas', titulo: 'Servicios', items: ['Recarga', 'Mantenimiento', 'Prueba hidráulica', 'Hidrantes', 'Venta de equipos', 'Señalización'] },
      { marca: 4, tipo: 'zonas', titulo: 'Retiramos y devolvemos en 48 h', items: ['Morón', 'Haedo', 'Ramos Mejía', 'Castelar', 'Ituzaingó'] },
      {
        marca: 5,
        tipo: 'preguntas',
        titulo: 'Preguntas frecuentes',
        items: ['¿Cada cuánto se recarga un matafuego?', '¿Qué es la prueba hidráulica?', '¿Qué matafuego necesita mi comercio?'],
      },
    ],
  },
  'control-de-plagas': {
    empresa: bichosFuera,
    bloques: [
      { marca: 1, tipo: 'tarjetas', titulo: 'Qué plagas tratamos', items: ['Cucarachas', 'Roedores', 'Mosquitos', 'Palomas', 'Chinches', 'Hormigas'] },
      {
        marca: 2,
        tipo: 'sellos',
        titulo: 'Habilitación',
        items: ['Empresa habilitada', 'Responsable técnico matriculado', 'Productos registrados en ANMAT'],
      },
      { marca: 3, tipo: 'aviso', icono: 'escudo', titulo: 'Seguridad', texto: 'Seguro para personas y mascotas: volvés a entrar a las 2 horas y no deja olor.' },
      {
        marca: 4,
        tipo: 'filas',
        titulo: 'Tu certificado de cada visita',
        items: [
          ['Plagas tratadas', 'Cucarachas y roedores'],
          ['Producto', 'Registrado en ANMAT'],
          ['Próxima visita', 'En 30 días'],
        ],
      },
      { marca: 5, tipo: 'tarjetas', titulo: 'Abonos', items: ['Mensual', 'Bimestral', 'Trimestral'] },
    ],
  },
  'mantenimiento-industrial': {
    empresa: torque,
    bloques: [
      {
        marca: 1,
        tipo: 'tarjetas',
        titulo: 'Servicios e industrias',
        items: ['Mecánico', 'Eléctrico', 'Limpieza técnica', 'Alimenticia', 'Química', 'Logística'],
      },
      {
        marca: 2,
        tipo: 'sellos',
        titulo: 'Documentación al día',
        items: ['ART con cláusula de no repetición', 'Seguro de responsabilidad civil', 'Personal capacitado'],
      },
      {
        marca: 3,
        tipo: 'filas',
        titulo: 'Trabajos terminados',
        items: [
          ['Planta alimenticia', 'Rodamientos de la línea de envasado'],
          ['Depósito logístico', 'Tablero eléctrico nuevo'],
          ['Planta química', 'Limpieza técnica de tanques'],
        ],
      },
      { marca: 4, tipo: 'aviso', icono: 'reloj', titulo: 'Urgencias', texto: 'Guardia 24 h para paradas de planta: escribinos por WhatsApp.' },
      { marca: 5, tipo: 'perfil', titulo: 'Seguinos en LinkedIn', texto: 'Trabajos, capacitaciones y novedades de la empresa.' },
    ],
  },
};
