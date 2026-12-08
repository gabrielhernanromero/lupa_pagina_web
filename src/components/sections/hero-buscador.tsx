'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Search, Star } from 'lucide-react';

import { cn } from '@/lib/utils';

interface Resultado {
  titulo: string;
  texto: string;
}

interface RubroBusqueda {
  id: string;
  etiqueta: string;
  consulta: string;
  competencia: Resultado;
  directorio: Resultado;
  tuya: Resultado;
}

const rubros: RubroBusqueda[] = [
  {
    id: 'matafuegos',
    etiqueta: 'Matafuegos',
    consulta: 'recarga de matafuegos zona oeste',
    competencia: { titulo: 'Recarga de matafuegos | Competencia S.A.', texto: 'Venta y recarga de extintores. Consultá precios...' },
    directorio: { titulo: 'Las 10 mejores empresas de matafuegos', texto: 'Compará precios y opiniones de proveedores...' },
    tuya: { titulo: 'Tu empresa | Recarga y control de matafuegos', texto: 'Retiro y entrega en zona oeste. Pedí tu presupuesto por WhatsApp.' },
  },
  {
    id: 'plagas',
    etiqueta: 'Plagas',
    consulta: 'control de plagas industrial zona oeste',
    competencia: { titulo: 'Control de plagas | Competencia S.A.', texto: 'Servicios para empresas e industrias. Consultá...' },
    directorio: { titulo: 'Las 10 mejores empresas de control de plagas', texto: 'Compará precios y opiniones de proveedores...' },
    tuya: { titulo: 'Tu empresa | Control de plagas industrial', texto: 'Atención en todo el AMBA. Pedí tu presupuesto por WhatsApp.' },
  },
  {
    id: 'altura',
    etiqueta: 'Altura',
    consulta: 'trabajos en altura para consorcios caba',
    competencia: { titulo: 'Trabajos verticales | Competencia S.A.', texto: 'Frentes, medianeras y silletas. Consultá...' },
    directorio: { titulo: 'Empresas de trabajos en altura cerca tuyo', texto: 'Pedí varios presupuestos y compará...' },
    tuya: { titulo: 'Tu empresa | Trabajos en altura certificados', texto: 'Personal certificado y seguros al día. Cotizá por WhatsApp.' },
  },
  {
    id: 'mantenimiento',
    etiqueta: 'Mantenimiento',
    consulta: 'mantenimiento industrial zona norte',
    competencia: { titulo: 'Mantenimiento industrial | Competencia S.A.', texto: 'Electricidad, mecánica y obra civil. Consultá...' },
    directorio: { titulo: 'Las 10 mejores empresas de mantenimiento', texto: 'Compará precios y opiniones de proveedores...' },
    tuya: { titulo: 'Tu empresa | Mantenimiento de plantas', texto: 'Preventivo y correctivo, con informe de cada visita.' },
  },
];

type Fase = 'antes' | 'despues';
type Clave = 'competencia' | 'directorio' | 'tuya';

const orden: Record<Fase, Clave[]> = {
  antes: ['competencia', 'directorio', 'tuya'],
  despues: ['tuya', 'competencia', 'directorio'],
};

const dominios: Record<Clave, string> = {
  competencia: 'competencia-sa.com.ar',
  directorio: 'directorio-servicios.com',
  tuya: 'tuempresa.com.ar',
};

/** Milisegundos por letra al escribir la búsqueda. */
const TIPEO = 32;
/** Pausa con la búsqueda escrita antes de que tu empresa suba. */
const PAUSA = 900;

function sinMovimiento() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Dónde está cada resultado antes de cambiar de lugar, para animar el movimiento (técnica FLIP). */
function medir(items: Map<Clave, HTMLDivElement>): Map<Clave, number> | null {
  if (sinMovimiento()) return null;
  const m = new Map<Clave, number>();
  items.forEach((el, clave) => m.set(clave, el.getBoundingClientRect().top));
  return m;
}

/**
 * Búsqueda de ejemplo del hero: elegís un rubro, se escribe la búsqueda y tu empresa sube
 * de abajo de la competencia al primer lugar. Es la única animación fuerte de la página.
 * Sin JavaScript se ve la búsqueda completa; con movimiento reducido, el cambio es directo.
 */
export function HeroBuscador() {
  const [indice, setIndice] = useState(0);
  const [fase, setFase] = useState<Fase>('antes');
  const [letras, setLetras] = useState(rubros[0].consulta.length);

  const timers = useRef<number[]>([]);
  const items = useRef(new Map<Clave, HTMLDivElement>());
  const posiciones = useRef<Map<Clave, number> | null>(null);

  const rubro = rubros[indice];
  const tipeando = letras < rubro.consulta.length;

  function limpiar() {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  }

  function mover(nueva: Fase) {
    posiciones.current = medir(items.current);
    setFase(nueva);
  }

  function elegirRubro(i: number) {
    limpiar();
    const total = rubros[i].consulta.length;
    setIndice(i);
    setFase('antes');
    if (sinMovimiento()) {
      setLetras(total);
      timers.current.push(window.setTimeout(() => setFase('despues'), PAUSA));
      return;
    }
    setLetras(0);
    for (let n = 1; n <= total; n++) {
      timers.current.push(window.setTimeout(() => setLetras(n), n * TIPEO));
    }
    timers.current.push(window.setTimeout(() => mover('despues'), total * TIPEO + PAUSA));
  }

  function elegirFase(nueva: Fase) {
    limpiar();
    setLetras(rubro.consulta.length);
    if (nueva !== fase) mover(nueva);
  }

  // Al cargar, la búsqueda ya está escrita: tu empresa sube una sola vez.
  useEffect(() => {
    const t = window.setTimeout(() => {
      posiciones.current = medir(items.current);
      setFase('despues');
    }, 1100);
    timers.current.push(t);
    return () => {
      timers.current.forEach((id) => window.clearTimeout(id));
      timers.current = [];
    };
  }, []);

  useLayoutEffect(() => {
    const antes = posiciones.current;
    posiciones.current = null;
    if (!antes) return;
    items.current.forEach((el, clave) => {
      const y0 = antes.get(clave);
      if (y0 === undefined) return;
      const d = y0 - el.getBoundingClientRect().top;
      if (Math.abs(d) < 1) return;
      el.animate([{ transform: `translateY(${d}px)` }, { transform: 'none' }], {
        duration: 800,
        easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
      });
    });
  }, [fase]);

  const descripcion =
    fase === 'despues'
      ? `Ejemplo de búsqueda en Google: "${rubro.consulta}". Tu empresa aparece primera y destacada, arriba de la competencia.`
      : `Ejemplo de búsqueda en Google: "${rubro.consulta}". Tu empresa aparece última, abajo de la competencia y de un directorio.`;

  return (
    <div className="relative flex w-full max-w-[500px] flex-col gap-3.5 justify-self-center">
      <div className="flex flex-wrap items-center gap-2 max-sm:grid max-sm:grid-cols-2" role="group" aria-label="Probá la búsqueda con tu rubro">
        <span className="mr-1 text-[13px] text-muted max-sm:col-span-2" aria-hidden="true">
          Probá con tu rubro
        </span>
        {rubros.map((r, i) => (
          <button
            key={r.id}
            type="button"
            aria-pressed={i === indice}
            onClick={() => elegirRubro(i)}
            className={cn(
              'rounded-full border px-3 py-1.5 text-[13px] font-medium transition-colors',
              i === indice
                ? 'border-teal/60 bg-teal/10 text-title'
                : 'border-line-strong text-body hover:border-teal/40 hover:text-title',
            )}
          >
            {r.etiqueta}
          </button>
        ))}
      </div>

      <div className="relative flex flex-col gap-4 rounded-[20px] border border-line bg-surface p-[22px] shadow-mock max-sm:p-4">
        <div role="img" aria-label={descripcion} className="flex flex-col gap-4">
          <div className="flex items-center gap-2.5 rounded-full border border-line bg-surface-2 px-4 py-[11px]" aria-hidden="true">
            <Search className="h-4 w-4 shrink-0 text-muted" strokeWidth={2} />
            <span className="min-w-0 truncate text-sm text-list">
              {rubro.consulta.slice(0, letras)}
              {tipeando && <span className="ml-px inline-block h-[14px] w-px translate-y-[2px] bg-teal" />}
            </span>
          </div>

          <div key={rubro.id} className="flex flex-col gap-1.5 duration-300 animate-in fade-in" aria-hidden="true">
            {orden[fase].map((clave) => {
              const r = rubro[clave];
              const tuya = clave === 'tuya';
              const destacada = tuya && fase === 'despues';
              const apagada = tuya ? fase === 'antes' : fase === 'despues';
              return (
                <div
                  key={clave}
                  ref={(el) => {
                    if (el) items.current.set(clave, el);
                    else items.current.delete(clave);
                  }}
                  className={cn(
                    '-mx-2 flex flex-col gap-1 rounded-[14px] px-3 py-2.5 transition-[background-color,opacity,filter] duration-500',
                    destacada ? 'bg-teal/[0.07]' : 'bg-transparent',
                    apagada && 'opacity-40 blur-[0.6px]',
                  )}
                >
                  <span className={cn('truncate text-xs', destacada ? 'text-body' : 'text-muted')}>{dominios[clave]}</span>
                  <span
                    className={cn(
                      'truncate',
                      tuya ? 'font-display text-[17px] font-semibold text-title' : 'text-base text-[#7DA7E8]',
                    )}
                  >
                    {r.titulo}
                  </span>
                  <span className={cn('truncate text-[13px]', destacada ? 'text-list' : 'text-body')}>{r.texto}</span>
                  {tuya && (
                    <span className="flex items-center gap-1.5 text-xs text-body">
                      <span className="flex gap-px text-teal">
                        {[0, 1, 2, 3, 4].map((s) => (
                          <Star key={s} className="h-3 w-3 fill-current" strokeWidth={0} />
                        ))}
                      </span>
                      Ficha de Google verificada
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-line pt-3.5">
          <div className="flex rounded-full border border-line bg-ink/60 p-[3px]" role="group" aria-label="Ver la búsqueda">
            {(['antes', 'despues'] as const).map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={fase === f}
                onClick={() => elegirFase(f)}
                className={cn(
                  'rounded-full px-3.5 py-1 text-[13px] font-medium transition-colors',
                  fase === f ? 'bg-surface-2 text-title shadow-[0_1px_2px_rgba(0,0,0,0.4)]' : 'text-muted hover:text-body',
                )}
              >
                {f === 'antes' ? 'Antes' : 'Después'}
              </button>
            ))}
          </div>
          <span className="text-right text-xs text-muted">Ejemplo ilustrativo</span>
        </div>
      </div>

      {/* Lente flotante */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[18px] top-[150px] h-[200px] w-[200px] animate-lupa-float max-sm:top-[170px] max-sm:h-[150px] max-sm:w-[150px]"
      >
        <div className="lens-ring absolute inset-0 rounded-full bg-brand-diag p-1" />
        <div className="absolute inset-1 rounded-full bg-[radial-gradient(circle_at_35%_30%,rgba(255,255,255,0.10),rgba(56,189,248,0.04)_60%)] shadow-[0_0_60px_rgba(45,212,191,0.25)]" />
        <div className="absolute -bottom-11 -right-11 h-4 w-[70px] origin-left rotate-45 rounded-lg bg-brand max-sm:-bottom-8 max-sm:-right-8 max-sm:w-[52px]" />
      </div>
    </div>
  );
}
