import { cn } from '@/lib/utils';

interface LienzoProps {
  /** Tamaño en px al que se dibuja la escena. Después se escala con CSS al ancho disponible. */
  ancho: number;
  alto: number;
  /** Descripción para lectores de pantalla. Sin etiqueta, la escena es decorativa. */
  etiqueta?: string;
  className?: string;
  children: React.ReactNode;
}

/**
 * Lienzo de tamaño fijo que se escala al ancho de su contenedor (como las maquetas de los planes):
 * la escena se diseña una sola vez en px y se ve igual en el celular y en la compu, con el texto nítido.
 */
export function Lienzo({ ancho, alto, etiqueta, className, children }: LienzoProps) {
  return (
    <div
      role={etiqueta ? 'img' : undefined}
      aria-label={etiqueta}
      aria-hidden={etiqueta ? undefined : true}
      className={cn('relative w-full overflow-hidden', className)}
      style={{ aspectRatio: `${ancho} / ${alto}`, containerType: 'inline-size' }}
    >
      <div
        aria-hidden="true"
        className="absolute left-0 top-0 origin-top-left"
        // tan(atan2(a, b)) da a / b sin unidades: escala el lienzo al ancho del contenedor.
        style={{ width: ancho, height: alto, transform: `scale(tan(atan2(100cqw, ${ancho}px)))` }}
      >
        {children}
      </div>
    </div>
  );
}
