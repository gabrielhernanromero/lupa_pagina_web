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
