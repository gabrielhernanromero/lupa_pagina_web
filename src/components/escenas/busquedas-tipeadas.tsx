'use client';

import { useEffect, useRef, useState } from 'react';
import { Search } from 'lucide-react';

import { cn } from '@/lib/utils';

const TIPEO = 38;
const PAUSA = 1500;

/**
 * Las búsquedas del rubro se escriben solas en un buscador, una por una, mientras la sección está
 * a la vista; abajo quedan todas como lista (es el contenido real, para Google y lectores de pantalla).
 * Con movimiento reducido no se escribe nada: se ve la primera búsqueda completa.
 */
export function BusquedasTipeadas({ busquedas }: { busquedas: string[] }) {
  const [actual, setActual] = useState(0);
  const [letras, setLetras] = useState(busquedas[0]?.length ?? 0);
  const caja = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = caja.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let timer = 0;
    let i = 0;
    let n = 0;

    const paso = () => {
      const texto = busquedas[i];
      if (n < texto.length) {
        n += 1;
        setLetras(n);
        timer = window.setTimeout(paso, TIPEO);
      } else {
        timer = window.setTimeout(() => {
          i = (i + 1) % busquedas.length;
          n = 0;
          setActual(i);
          setLetras(0);
          paso();
        }, PAUSA);
      }
    };

    const observador = new IntersectionObserver(
      ([entrada]) => {
        window.clearTimeout(timer);
        if (entrada.isIntersecting) {
          timer = window.setTimeout(paso, 400);
        }
      },
      { threshold: 0.4 },
    );
    observador.observe(el);
    return () => {
      observador.disconnect();
      window.clearTimeout(timer);
    };
  }, [busquedas]);

  const texto = busquedas[actual] ?? '';
  const tipeando = letras < texto.length;

  return (
    <div ref={caja} className="flex flex-col gap-5">
      <div
        aria-hidden="true"
        className="flex items-center gap-3 rounded-full border border-line-strong bg-surface px-5 py-4 shadow-mock"
      >
        <Search className="h-5 w-5 shrink-0 text-teal" strokeWidth={2.2} />
        <span className="min-w-0 truncate text-[clamp(16px,2vw,19px)] text-title">
          {texto.slice(0, letras)}
          <span className={cn('ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[3px] bg-teal', !tipeando && 'animate-pulse')} />
        </span>
      </div>
      <ul className="m-0 flex list-none flex-wrap gap-2.5 p-0">
        {busquedas.map((b, i) => (
          <li
            key={b}
            className={cn(
              'inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-[15px] transition-colors duration-300',
              i === actual ? 'border-teal/50 bg-teal/10 text-title' : 'border-line bg-surface-2 text-list',
            )}
          >
            <Search className="h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
            {b}
          </li>
        ))}
      </ul>
    </div>
  );
}
