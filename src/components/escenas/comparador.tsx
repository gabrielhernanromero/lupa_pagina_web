'use client';

import { useState } from 'react';
import { ChevronsLeftRight } from 'lucide-react';

import { cn } from '@/lib/utils';

interface ComparadorProps {
  antes: React.ReactNode;
  despues: React.ReactNode;
  /** Qué se compara, para lectores de pantalla (por ejemplo "la web en el celular"). */
  que: string;
  className?: string;
}

/**
 * Antes y después con una barra que se arrastra: a la izquierda queda el antes y a la derecha el después.
 * Las dos escenas tienen que medir lo mismo. Se maneja con el mouse, el dedo o las flechas del teclado.
 */
export function Comparador({ antes, despues, que, className }: ComparadorProps) {
  const [pos, setPos] = useState(50);
  return (
    <div className={cn('flex flex-col gap-2.5', className)}>
      <div aria-hidden="true" className="flex justify-between px-1 text-[13px] font-semibold">
        <span className="text-danger">Antes</span>
        <span className="text-teal">Después</span>
      </div>
      <div className="group relative select-none overflow-hidden rounded-[20px] border border-line bg-ink">
        <div>{antes}</div>
        {/* Fondo opaco: el antes no se ve a través del después. */}
        <div className="absolute inset-0 bg-ink" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
          {despues}
        </div>

        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0" style={{ left: `${pos}%` }}>
          <span className="absolute inset-y-0 -ml-px w-0.5 bg-teal" />
          <span className="absolute top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-teal text-ink shadow-[0_6px_16px_rgba(0,0,0,0.45)] transition-transform group-has-[:focus-visible]:ring-2 group-has-[:focus-visible]:ring-title group-has-[:focus-visible]:ring-offset-2 group-has-[:focus-visible]:ring-offset-ink">
            <ChevronsLeftRight className="h-5 w-5" strokeWidth={2.4} />
          </span>
        </div>

        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={`Comparar ${que}: antes a la izquierda, después a la derecha`}
          aria-valuetext={`${pos}% antes, ${100 - pos}% después`}
          // pan-y: en el celular, deslizar para arriba o abajo sigue moviendo la página.
          style={{ touchAction: 'pan-y' }}
          className="absolute inset-0 h-full w-full cursor-ew-resize appearance-none bg-transparent opacity-0"
        />
      </div>
    </div>
  );
}
