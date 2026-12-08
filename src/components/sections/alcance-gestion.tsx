import { Ban, CalendarClock, ClipboardList, type LucideIcon } from 'lucide-react';

import { MasEnCelular } from '@/components/ui/mas-en-celular';
import { alcanceGestion } from '@/data/planes';
import { cn } from '@/lib/utils';

interface Columna {
  icono: LucideIcon;
  titulo: string;
  items: string[];
  nota?: string;
  /** Las exclusiones llevan guion en vez de ✓. */
  excluye?: boolean;
}

/** Etapa inicial, requisitos y exclusiones de los abonos de gestión digital. */
export function AlcanceGestion({ className }: { className?: string }) {
  const { etapaInicial, requisitos, exclusiones } = alcanceGestion;
  const columnas: Columna[] = [
    { icono: CalendarClock, ...etapaInicial },
    { icono: ClipboardList, ...requisitos },
    { icono: Ban, ...exclusiones, excluye: true },
  ];

  return (
    <div className={cn('grid grid-cols-[repeat(auto-fit,minmax(min(100%,290px),1fr))] gap-[18px]', className)}>
      {columnas.map(({ icono: Icono, titulo, items, nota, excluye }) => (
        <div key={titulo} className="flex flex-col gap-4 rounded-[20px] border border-line bg-surface p-6">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal/10 text-teal">
              <Icono className="h-[18px] w-[18px]" strokeWidth={1.9} aria-hidden="true" />
            </span>
            <h3 className="m-0 font-display text-[17px] font-semibold leading-[1.3] text-title">{titulo}</h3>
          </div>
          <MasEnCelular etiqueta="Ver detalle" className="flex flex-1 flex-col gap-4">
            <ul className="m-0 flex list-none flex-col gap-2 p-0 text-[14px] leading-[1.5] text-list">
              {items.map((it) => (
                <li key={it} className="flex gap-2.5">
                  <span className={cn('shrink-0', excluye ? 'text-muted' : 'text-teal')} aria-hidden="true">
                    {excluye ? '–' : '✓'}
                  </span>
                  <span>{it}</span>
                </li>
              ))}
            </ul>
            {nota && <p className="m-0 mt-auto text-[13px] leading-[1.55] text-muted">{nota}</p>}
          </MasEnCelular>
        </div>
      ))}
    </div>
  );
}
