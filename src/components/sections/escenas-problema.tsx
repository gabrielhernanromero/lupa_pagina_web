import { Search, X } from 'lucide-react';

import { Lienzo } from '@/components/escenas/lienzo';

/**
 * Las tres escenas de "El problema": cómo se ve, desde el lado del cliente, una empresa
 * que no aparece, una web vieja en el celular y unas redes quietas. Son ejemplos inventados.
 */
const ANCHO = 320;
const ALTO = 188;

function BusquedaSinVos() {
  const resultados = [
    { dominio: 'competencia-sa.com.ar', titulo: 'Recarga de matafuegos | Competencia S.A.' },
    { dominio: 'otraempresa.com.ar', titulo: 'Matafuegos en Zona Oeste | Otra Empresa' },
    { dominio: 'directorio-servicios.com', titulo: 'Las 10 mejores empresas de matafuegos' },
  ];
  return (
    <div className="flex h-full flex-col gap-2.5 px-4 py-3.5">
      <div className="flex items-center gap-2 rounded-full border border-line bg-surface-2 px-3 py-[7px]">
        <Search className="h-3 w-3 shrink-0 text-muted" strokeWidth={2.2} />
        <span className="truncate text-[10.5px] text-list">recarga de matafuegos cerca de mí</span>
      </div>
      <div className="flex flex-col gap-2">
        {resultados.map((r) => (
          <div key={r.dominio} className="flex flex-col gap-px">
            <span className="text-[8px] text-muted">{r.dominio}</span>
            <span className="truncate text-[11px] text-[#7DA7E8]">{r.titulo}</span>
          </div>
        ))}
      </div>
      <div className="mt-auto flex items-center justify-between gap-2 rounded-lg border border-dashed border-danger/40 px-2.5 py-1.5">
        <span className="text-[10px] text-muted">tuempresa.com.ar</span>
        <span className="rounded-full bg-danger/10 px-2 py-[2px] text-[9px] font-semibold text-danger">No aparece</span>
      </div>
    </div>
  );
}

function WebVieja() {
  const fallas = ['La letra no se lee', 'Se corta a los costados', 'No hay botón de WhatsApp'];
  return (
    <div className="flex h-full items-center gap-4 px-5">
      <div className="flex h-[168px] w-[100px] shrink-0 flex-col overflow-hidden rounded-[16px] border-[4px] border-[#1B2436] bg-white">
        <div className="flex shrink-0 items-center gap-1 bg-[#EEF0F3] px-1.5 py-[3px]">
          <span className="text-[5.5px] font-bold text-[#B91C1C]">No seguro</span>
          <span className="truncate text-[5.5px] text-[#555]">tuempresa.com.ar</span>
        </div>
        {/* La web de escritorio sin adaptar: más ancha que la pantalla, se corta a la derecha. */}
        <div className="w-[190px] shrink-0 font-serif text-[#222]">
          <div className="bg-[#1E3A8A] px-1.5 py-1">
            <span className="block text-[7px] font-bold tracking-[0.04em] text-[#FDE68A]">TU EMPRESA S.R.L.</span>
            <span className="flex gap-1.5 text-[4px] text-white underline">
              <span>Inicio</span>
              <span>Quiénes somos</span>
              <span>Servicios</span>
              <span>Galería</span>
              <span>Contáctenos</span>
            </span>
          </div>
          <div className="bg-[#CBD5E1] px-1.5 py-2.5 text-center text-[8px] font-bold italic text-[#1E3A8A]">
            ¡Bienvenidos a nuestro sitio web!
          </div>
          <div className="grid grid-cols-3 gap-1 px-1.5 py-1.5 text-[3.6px] leading-[1.35] text-[#444]">
            <span>
              Somos una empresa con más de 20 años de trayectoria en el rubro, brindando soluciones integrales a nuestros
              clientes con calidad y responsabilidad.
            </span>
            <span>
              Contamos con personal idóneo y equipamiento de primera línea para atender cada necesidad con la mayor
              seriedad.
            </span>
            <span>
              Para consultas comuníquese al teléfono de nuestras oficinas en el horario de atención de lunes a viernes.
            </span>
          </div>
          <div className="px-1.5 text-[3.6px] text-[#666]">© 2014 Todos los derechos reservados</div>
        </div>
      </div>
      <ul className="m-0 flex list-none flex-col gap-2 p-0">
        {fallas.map((f) => (
          <li key={f} className="flex items-center gap-2 text-[11px] text-list">
            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-danger/15">
              <X className="h-2.5 w-2.5 text-danger" strokeWidth={3} />
            </span>
            {f}
          </li>
        ))}
      </ul>
    </div>
  );
}

function RedesQuietas() {
  const posteos = [
    '¡Felices fiestas!',
    'Cerrado por feriado',
    'Promo invierno',
    'Feliz día del padre',
    '¡Feliz año nuevo!',
    'Feliz día del trabajador',
  ];
  return (
    <div className="flex h-full flex-col gap-2.5 px-4 py-3.5">
      <div className="flex items-center gap-2.5">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line-strong bg-surface-2 text-[10px] font-bold text-muted">
          TE
        </span>
        <span className="flex min-w-0 flex-col">
          <span className="text-[11px] font-semibold text-title">tuempresa</span>
          <span className="text-[8.5px] text-muted">24 publicaciones</span>
        </span>
        <span className="ml-auto whitespace-nowrap rounded-full bg-danger/10 px-2 py-[3px] text-[8.5px] font-semibold text-danger">
          Último posteo: hace 8 meses
        </span>
      </div>
      <div className="grid flex-1 grid-cols-3 gap-1">
        {posteos.map((p) => (
          <span
            key={p}
            className="flex items-center justify-center rounded-[4px] bg-[#162030] px-1.5 text-center text-[9px] font-semibold leading-tight text-muted"
          >
            {p}
          </span>
        ))}
      </div>
    </div>
  );
}

export const escenasProblema = [
  {
    Escena: BusquedaSinVos,
    etiqueta:
      'Ejemplo: al buscar "recarga de matafuegos cerca de mí" aparecen la competencia y un directorio, y tu empresa no aparece.',
  },
  {
    Escena: WebVieja,
    etiqueta:
      'Ejemplo: una web vieja abierta en el celular, con letra que no se lee, cortada a los costados, sin botón de WhatsApp y marcada como no segura.',
  },
  {
    Escena: RedesQuietas,
    etiqueta: 'Ejemplo: un perfil de Instagram con publicaciones de fechas especiales y la última de hace 8 meses.',
  },
];

export function EscenaProblema({ indice }: { indice: number }) {
  const { Escena, etiqueta } = escenasProblema[indice];
  return (
    <Lienzo ancho={ANCHO} alto={ALTO} etiqueta={etiqueta}>
      <Escena />
    </Lienzo>
  );
}
