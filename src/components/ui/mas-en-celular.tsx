'use client';

import { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';

import { cn } from '@/lib/utils';

export const botonDesplegarClasses =
  'flex w-full cursor-pointer items-center justify-between gap-3 rounded-[12px] border border-line bg-transparent px-4 py-3 text-left text-[14px] font-semibold text-title transition-colors hover:border-teal/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal md:hidden';

/** Botón de "Ver más / Ver menos" que solo aparece en el celular. */
export function BotonDesplegar({
  abierto,
  onClick,
  etiqueta,
  controla,
  className,
}: {
  abierto: boolean;
  onClick: () => void;
  etiqueta: string;
  /** id del contenido que abre y cierra. */
  controla?: string;
  className?: string;
}) {
  return (
    <button type="button" aria-expanded={abierto} aria-controls={controla} onClick={onClick} className={cn(botonDesplegarClasses, className)}>
      {abierto ? 'Ver menos' : etiqueta}
      <ChevronDown
        className={cn('h-4 w-4 shrink-0 text-teal transition-transform duration-200 motion-reduce:transition-none', abierto && 'rotate-180')}
        aria-hidden="true"
      />
    </button>
  );
}

/**
 * En el celular el contenido queda plegado detrás de un botón; desde 768 px se ve siempre.
 * El contenido está siempre en el HTML: lo leen Google y los buscadores con IA.
 */
export function MasEnCelular({ etiqueta, children, className }: { etiqueta: string; children: React.ReactNode; className?: string }) {
  const [abierto, setAbierto] = useState(false);
  const id = useId();
  return (
    <>
      <div id={id} className={cn(!abierto && 'max-md:hidden', className)}>
        {children}
      </div>
      <BotonDesplegar abierto={abierto} onClick={() => setAbierto((a) => !a)} etiqueta={etiqueta} controla={id} />
    </>
  );
}

/**
 * Lista con ✓ que en el celular muestra solo los primeros ítems y un botón para ver el resto.
 * Todos los ítems están siempre en el HTML.
 */
export function ListaEnCelular({
  items,
  visibles = 4,
  etiqueta,
  className,
}: {
  items: string[];
  visibles?: number;
  etiqueta: string;
  className?: string;
}) {
  const [abierto, setAbierto] = useState(false);
  const id = useId();
  return (
    <>
      <ul id={id} className={cn('m-0 list-none p-0', className)}>
        {items.map((it, i) => (
          <li key={it} className={cn('flex gap-2.5', i >= visibles && !abierto && 'max-md:hidden')}>
            <span className="shrink-0 text-teal" aria-hidden="true">
              ✓
            </span>
            <span>{it}</span>
          </li>
        ))}
      </ul>
      {items.length > visibles && (
        <BotonDesplegar abierto={abierto} onClick={() => setAbierto((a) => !a)} etiqueta={etiqueta} controla={id} />
      )}
    </>
  );
}
