'use client';

import { useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';

import { ejemplos, textoEjemplos, type TipoEjemplo } from '@/data/ejemplos-contenido';
import { trackEvent } from '@/lib/analytics';
import { Maqueta } from './maquetas-contenido';

interface EjemplosPlanProps {
  plan: string;
  /** Ejemplos propios del plan: se ven como miniaturas en la tarjeta. */
  propios: TipoEjemplo[];
  /** Ejemplos que el plan suma de otro (ej. los del Básico): van en la vista ampliada. */
  heredados: TipoEjemplo[];
  /** Nombre del plan del que vienen los heredados ("Básico"). */
  heredadosDe: string;
}

/** "Ejemplos de contenido incluido" de una tarjeta de plan: miniaturas + vista ampliada. */
export function EjemplosPlan({ plan, propios, heredados, heredadosDe }: EjemplosPlanProps) {
  const todos = [...propios, ...heredados];
  const [abierto, setAbierto] = useState<number | null>(null);
  const actual = abierto === null ? null : todos[abierto];

  function abrir(i: number) {
    setAbierto(i);
    trackEvent('view_ejemplo', { plan, texto: ejemplos[todos[i]].titulo });
  }

  function mover(paso: number) {
    setAbierto((i) => (i === null ? i : (i + paso + todos.length) % todos.length));
  }

  return (
    <div className="flex flex-col gap-3 border-t border-line pt-5">
      <div className="flex flex-col gap-0.5">
        <h4 className="m-0 font-display text-[15px] font-semibold text-title">{textoEjemplos.titulo}</h4>
        <p className="m-0 text-[12.5px] text-muted">{textoEjemplos.ayuda}</p>
      </div>

      <ul className="m-0 grid list-none grid-cols-2 gap-2.5 p-0">
        {propios.map((tipo, i) => (
          <li key={tipo}>
            <button
              type="button"
              onClick={() => abrir(i)}
              aria-label={`Ver en grande: ${ejemplos[tipo].titulo}`}
              className="group flex w-full cursor-pointer flex-col gap-1.5 bg-transparent p-0 text-left"
            >
              <span className="relative block overflow-hidden rounded-[10px] border border-line transition-colors group-hover:border-teal/50">
                <Maqueta tipo={tipo} alt={ejemplos[tipo].alt} />
                {ejemplos[tipo].real && (
                  <span className="absolute left-1.5 top-1.5 rounded-full bg-teal px-1.5 py-[2px] text-[9.5px] font-bold uppercase tracking-[0.06em] text-ink">
                    Real
                  </span>
                )}
                <span className="absolute bottom-1.5 right-1.5 flex h-6 w-6 items-center justify-center rounded-md bg-ink/85 text-title opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </span>
              <span className="text-[12.5px] font-medium leading-tight text-list">{ejemplos[tipo].tituloCorto}</span>
            </button>
          </li>
        ))}
        {heredados.length > 0 && (
          <li>
            <button
              type="button"
              onClick={() => abrir(propios.length)}
              aria-label={`Ver los ${heredados.length} ejemplos del plan ${heredadosDe}, también incluidos`}
              className="group flex w-full cursor-pointer flex-col gap-1.5 bg-transparent p-0 text-left"
            >
              <span className="flex aspect-[260/234] w-full flex-col items-center justify-center gap-1.5 rounded-[10px] border border-dashed border-teal/40 bg-teal/[0.04] px-2 text-center transition-colors group-hover:border-teal/75">
                <span className="font-display text-[26px] font-bold leading-none text-teal">+{heredados.length}</span>
                <span className="text-[11.5px] leading-[1.3] text-body">ejemplos del plan {heredadosDe}</span>
              </span>
              <span className="text-[12.5px] font-medium leading-tight text-list">Todo lo del plan {heredadosDe}</span>
            </button>
          </li>
        )}
      </ul>

      <Dialog.Root open={actual !== null} onOpenChange={(o) => !o && setAbierto(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/70 backdrop-blur-[2px] data-[state=open]:animate-in data-[state=open]:fade-in-0" />
          <Dialog.Content
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') mover(1);
              if (e.key === 'ArrowLeft') mover(-1);
            }}
            // Centrado con inset + margin auto (sin transform, para que la animación no salte).
            className="fixed inset-0 z-50 m-auto flex h-fit max-h-[calc(100dvh-24px)] w-[min(560px,calc(100vw-24px))] flex-col gap-4 overflow-y-auto rounded-[22px] border border-line bg-surface p-[clamp(16px,3vw,24px)] shadow-float focus-visible:outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95"
          >
            {actual && abierto !== null && (
              <>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 pr-12">
                  {ejemplos[actual].real ? (
                    <span className="rounded-full bg-teal px-2.5 py-[3px] text-[11px] font-bold uppercase tracking-[0.08em] text-ink">
                      {textoEjemplos.etiquetaReal} · {ejemplos[actual].real?.cliente}
                    </span>
                  ) : (
                    <span className="rounded-full border border-line-strong px-2.5 py-[3px] text-[11px] font-semibold uppercase tracking-[0.08em] text-body">
                      {textoEjemplos.etiqueta}
                    </span>
                  )}
                  <span className="text-[13px] text-muted">
                    Plan {plan} · {abierto + 1} de {todos.length}
                  </span>
                </div>
                <Dialog.Close className="absolute right-4 top-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-[10px] border border-white/[0.12] bg-transparent text-title transition-colors hover:border-teal/60">
                  <X className="h-5 w-5" aria-hidden="true" />
                  <span className="sr-only">Cerrar</span>
                </Dialog.Close>

                <Maqueta tipo={actual} alt={ejemplos[actual].alt} className="rounded-[16px] border border-line" />

                <div className="flex flex-col gap-1.5">
                  <Dialog.Title className="m-0 font-display text-[19px] font-semibold text-title">
                    {ejemplos[actual].titulo}
                  </Dialog.Title>
                  <Dialog.Description className="m-0 text-[14.5px] leading-[1.55] text-body">
                    {ejemplos[actual].descripcion}
                  </Dialog.Description>
                </div>

                {todos.length > 1 && (
                  <div className="flex justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => mover(-1)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-line-strong bg-transparent px-3.5 py-2.5 text-sm font-semibold text-title transition-colors hover:border-teal/60"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      Anterior
                    </button>
                    <button
                      type="button"
                      onClick={() => mover(1)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-line-strong bg-transparent px-3.5 py-2.5 text-sm font-semibold text-title transition-colors hover:border-teal/60"
                    >
                      Siguiente
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                )}

                <p className="m-0 text-[12.5px] leading-[1.5] text-muted">{textoEjemplos.nota}</p>
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
