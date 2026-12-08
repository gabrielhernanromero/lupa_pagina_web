import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

import { WhatsApp } from '@/components/brand/icons';
import { Reveal } from '@/components/motion/reveal';
import { buttonVariants } from '@/components/ui/button';
import { WhatsAppLink } from '@/components/whatsapp-link';
import type { Caso } from '@/data/casos';
import { cn } from '@/lib/utils';
import { MontajeCaso } from './capturas';

/**
 * Un caso real en una tarjeta: el trabajo terminado a la vista (compu + celular),
 * el resultado primero y el pedido para hacer algo así.
 * Con `conNombre` muestra el nombre del cliente como h3 (en la home);
 * en servicios y rubros el nombre ya está en el título de la sección.
 */
export function CasoResumen({ caso, conNombre = false, className }: { caso: Caso; conNombre?: boolean; className?: string }) {
  return (
    <Reveal
      as="article"
      className={cn(
        'grid overflow-hidden rounded-[20px] border border-line bg-surface lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)]',
        className,
      )}
    >
      <div className="flex flex-col gap-7 p-[clamp(24px,3vw,40px)]">
        {conNombre && (
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="m-0 font-display text-2xl font-semibold text-title">{caso.cliente}</h3>
            <span className="text-sm text-muted">{caso.rubro}</span>
          </div>
        )}

        <div className="flex flex-col gap-2">
          <p className="m-0 text-xs font-semibold uppercase tracking-[0.12em] text-teal">Resultado</p>
          <p className="m-0 text-balance font-display text-[clamp(20px,2.2vw,25px)] font-semibold leading-[1.3] text-title">
            {caso.resultado}
          </p>
        </div>

        {caso.testimonio && (
          <figure className="m-0 flex flex-col gap-2.5 rounded-[14px] border border-line bg-ink/50 p-5">
            <blockquote className="m-0 text-[15.5px] leading-[1.6] text-title">“{caso.testimonio.texto}”</blockquote>
            <figcaption className="text-[13.5px] text-muted">
              {caso.testimonio.nombre}, {caso.testimonio.cargo}
            </figcaption>
          </figure>
        )}

        <dl className="m-0 grid gap-5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">Desafío</dt>
            <dd className="m-0 text-[14.5px] leading-[1.6]">{caso.desafio}</dd>
          </div>
          <div className="flex flex-col gap-1.5">
            <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">Qué hicimos</dt>
            <dd className="m-0 text-[14.5px] leading-[1.6]">{caso.queHicimos}</dd>
          </div>
        </dl>

        <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-4">
          <WhatsAppLink mensaje={caso.mensaje} origen="casos" className={buttonVariants({ variant: 'primary', size: 'md' })}>
            <WhatsApp className="h-[18px] w-[18px]" aria-hidden="true" />
            Quiero algo así para mi empresa
          </WhatsAppLink>
          <Link href={`/casos/${caso.id}`} className="inline-flex items-center gap-1 text-[15px] font-semibold">
            Ver el caso completo <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="relative order-first flex flex-col justify-center gap-3 border-b border-line bg-ink/40 p-[clamp(20px,3vw,40px)] lg:order-none lg:border-b-0 lg:border-l">
        <MontajeCaso capturas={caso.capturas} sizes="(max-width: 1024px) 92vw, 600px" />
        <a href={caso.url} target="_blank" rel="noopener" className="inline-flex items-center gap-1 self-start text-[13.5px] font-semibold">
          Ver la web de {caso.cliente} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </Reveal>
  );
}
