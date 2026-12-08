import Image from 'next/image';

import type { CapturaCaso } from '@/data/casos';
import { cn } from '@/lib/utils';

interface CapturaProps {
  captura: CapturaCaso;
  className?: string;
  /** Valor de `sizes` de la imagen: cuánto ocupa en pantalla. */
  sizes?: string;
  /** Primera pantalla: la imagen se pide antes que el resto. */
  preload?: boolean;
}

/** Captura dentro de una ventana de navegador. */
export function CapturaNavegador({ captura, className, sizes = '(max-width: 1160px) 100vw, 1000px', preload }: CapturaProps) {
  return (
    <div className={cn('overflow-hidden rounded-[14px] border border-line-strong bg-surface-2 shadow-mock', className)}>
      <div className="flex items-center gap-1.5 border-b border-line px-3.5 py-2.5" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="ml-2 truncate rounded-full bg-ink/70 px-3 py-1 text-[12px] text-muted">{captura.ruta}</span>
      </div>
      <Image
        src={captura.src}
        width={captura.ancho}
        height={captura.alto}
        alt={captura.alt}
        sizes={sizes}
        preload={preload}
        className="block h-auto w-full"
      />
    </div>
  );
}

/** Captura dentro de un marco de celular. */
export function CapturaCelular({ captura, className, sizes = '240px', preload }: CapturaProps) {
  return (
    <div className={cn('overflow-hidden rounded-[26px] border-[6px] border-[#1B2436] bg-ink shadow-mock', className)}>
      <Image
        src={captura.src}
        width={captura.ancho}
        height={captura.alto}
        alt={captura.alt}
        sizes={sizes}
        loading={preload ? 'eager' : undefined}
        className="block h-auto w-full"
      />
    </div>
  );
}

/** La web en la computadora con el celular apoyado adelante, como se ve el trabajo terminado. */
export function MontajeCaso({
  capturas,
  className,
  sizes,
  preload,
}: {
  capturas: CapturaCaso[];
  className?: string;
  sizes?: string;
  preload?: boolean;
}) {
  const escritorio = capturas.find((c) => c.formato === 'escritorio');
  const celular = capturas.find((c) => c.formato === 'celular');
  if (!escritorio) return null;
  return (
    <div className={cn('relative pb-[clamp(24px,6%,56px)] pr-[clamp(0px,6%,72px)]', className)}>
      <CapturaNavegador captura={escritorio} sizes={sizes} preload={preload} />
      {celular && (
        <CapturaCelular
          captura={celular}
          preload={preload}
          sizes="(max-width: 640px) 30vw, 230px"
          className="absolute bottom-0 right-0 w-[clamp(96px,22%,230px)]"
        />
      )}
    </div>
  );
}
