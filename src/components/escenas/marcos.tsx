import { Lock } from 'lucide-react';

import { cn } from '@/lib/utils';

/** Ventana de navegador para dibujar adentro (las escenas se pintan en px, dentro de un Lienzo). */
export function MarcoNavegador({
  url,
  inseguro,
  className,
  children,
}: {
  url: string;
  /** Muestra "No seguro" en la barra, como una web sin certificado. */
  inseguro?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn('flex flex-col overflow-hidden rounded-[10px] border border-line-strong bg-surface-2 shadow-mock', className)}>
      <div className="flex shrink-0 items-center gap-1 border-b border-line px-2.5 py-[7px]">
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-[7px] w-[7px] rounded-full bg-white/15" />
        ))}
        <span className="ml-1.5 flex min-w-0 items-center gap-1 rounded-full bg-ink/70 px-2.5 py-[2px] text-[9px] text-muted">
          {inseguro ? (
            <span className="font-semibold text-danger">No seguro</span>
          ) : (
            <Lock className="h-2 w-2 shrink-0" strokeWidth={2.6} />
          )}
          <span className="truncate">{url}</span>
        </span>
      </div>
      <div className="relative min-h-0 flex-1 overflow-hidden">{children}</div>
    </div>
  );
}

/** Celular con la pantalla para dibujar adentro. */
export function MarcoCelular({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={cn('flex flex-col overflow-hidden rounded-[20px] border-[5px] border-[#1B2436] bg-white shadow-mock', className)}>
      <div className="relative min-h-0 flex-1 overflow-hidden">{children}</div>
    </div>
  );
}
