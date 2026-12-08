'use client';

import { useId, useState } from 'react';

import { CheckItem } from '@/components/section';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { WhatsAppLink } from '@/components/whatsapp-link';
import { buttonVariants } from '@/components/ui/button';
import { BotonDesplegar } from '@/components/ui/mas-en-celular';
import type { TipoEjemplo } from '@/data/ejemplos-contenido';
import type { FrecuenciaCanal } from '@/data/planes';
import { trackEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';
import { EjemplosPlan } from './ejemplos-plan';

export interface PlanView {
  id: string;
  nombre: string;
  paraQuien: string;
  precio: string;
  sufijo: string;
  /** Precio regular de referencia ya formateado ('' si el plan no tiene promoción). */
  precioRegular: string;
  etiquetaPromo: string;
  detalle: string;
  frecuencias: FrecuenciaCanal[];
  incluye: string[];
  nota: string;
  destacado: boolean;
  etiquetaDestacado: string;
  ctaTexto: string;
  mensaje: string;
  /** "Ejemplos de contenido incluido": propios del plan y los que suma de otro plan. */
  ejemplos: TipoEjemplo[];
  ejemplosHeredados: TipoEjemplo[];
  ejemplosHeredadosDe: string;
}

export interface TabView {
  id: string;
  label: string;
  nota: string;
  planes: PlanView[];
  /** Bloque extra debajo de la nota (se arma en el servidor). */
  contenido?: React.ReactNode;
}

export function PlanesTabs({ tabs }: { tabs: TabView[] }) {
  return (
    <Tabs
      defaultValue={tabs[0]?.id}
      onValueChange={(value) => {
        const tab = tabs.find((t) => t.id === value);
        if (tab) trackEvent('view_plan_tab', { tab: tab.label });
      }}
      className="flex flex-col gap-9"
    >
      <TabsList
        aria-label="Tipos de plan"
        className="-mx-6 overflow-x-auto px-6 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:px-0"
      >
        {tabs.map((t) => (
          <TabsTrigger key={t.id} value={t.id}>
            {t.label}
          </TabsTrigger>
        ))}
      </TabsList>

      {tabs.map((t) => (
        // forceMount: todos los planes quedan en el HTML (SEO/GEO); los inactivos se ocultan con CSS.
        <TabsContent key={t.id} value={t.id} forceMount className="flex flex-col gap-9 data-[state=inactive]:hidden">
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,250px),1fr))] items-stretch gap-[18px]">
            {t.planes.map((p) => (
              <PlanCard key={p.id} plan={p} />
            ))}
          </div>
          {t.nota && <p className="m-0 max-w-[820px] text-sm leading-[1.6] text-body">{t.nota}</p>}
          {t.contenido}
        </TabsContent>
      ))}
    </Tabs>
  );
}

/** En el celular cada plan muestra estos primeros ítems; el resto se despliega. */
const ITEMS_VISIBLES = 3;

export function PlanCard({ plan: p }: { plan: PlanView }) {
  const [abierto, setAbierto] = useState(false);
  const idDetalle = useId();
  const plegable = p.incluye.length > ITEMS_VISIBLES || Boolean(p.nota) || p.ejemplos.length > 0;
  const oculto = !abierto && 'max-md:hidden';
  return (
    <div
      className={cn(
        'relative rounded-[20px] p-px transition-transform duration-300 hover:-translate-y-1.5',
        p.destacado ? 'animate-lupa-breath bg-brand-diag' : 'bg-line',
      )}
    >
      <article className="flex h-full flex-col gap-[18px] rounded-[19px] bg-surface px-6 py-7">
        {p.destacado && (
          <div className="self-start rounded-full bg-brand px-[11px] py-[5px] text-[11px] font-bold uppercase tracking-[0.08em] text-ink">
            {p.etiquetaDestacado}
          </div>
        )}
        <div className="flex flex-col gap-1.5">
          <h3 className="m-0 font-display text-[21px] font-semibold text-title">{p.nombre}</h3>
          <p className="m-0 text-sm leading-[1.5]">{p.paraQuien}</p>
        </div>

        <div className="flex flex-col gap-1">
          {p.precioRegular && (
            <>
              <p className="m-0 mb-1.5 self-start rounded-full border border-teal/35 bg-teal/[0.08] px-2.5 py-[3px] text-[11px] font-semibold uppercase tracking-[0.06em] text-teal">
                {p.etiquetaPromo}
              </p>
              <p className="m-0 text-[13px] text-muted">
                Precio regular{' '}
                <del className="decoration-[1.5px]">
                  {p.precioRegular}
                  {p.sufijo}
                </del>
              </p>
            </>
          )}
          <p className="m-0 flex flex-wrap items-baseline gap-1">
            {p.precioRegular && <span className="sr-only">{p.etiquetaPromo}:</span>}
            <span className="font-display text-[30px] font-bold tracking-[-0.01em] text-title">{p.precio}</span>
            {p.sufijo && <span className="text-[15px] text-body">{p.sufijo}</span>}
          </p>
          <p className="m-0 text-[13px] text-muted">{p.detalle}</p>
        </div>

        {p.frecuencias.length > 0 && (
          <div className="flex flex-col divide-y divide-line rounded-[14px] border border-line bg-ink/50 px-4">
            {p.frecuencias.map((f) => (
              <div key={f.canal} className="flex flex-col gap-1.5 py-3">
                <p className="m-0 text-[11px] font-semibold uppercase tracking-[0.08em] text-teal">{f.canal}</p>
                <dl className="m-0 flex flex-col gap-1">
                  {f.items.map((it) => (
                    <div key={it.formato} className="flex justify-between gap-3 text-[13.5px] leading-[1.4]">
                      <dt className="text-body">{it.formato}</dt>
                      <dd className="m-0 text-right font-semibold text-title">{it.cantidad}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        )}

        <ul id={idDetalle} className="m-0 flex flex-grow list-none flex-col gap-[9px] p-0 text-sm leading-[1.45] text-list">
          {p.incluye.map((it, i) => (
            <CheckItem key={it} className={cn('gap-[9px]', i >= ITEMS_VISIBLES && oculto)}>
              {it}
            </CheckItem>
          ))}
        </ul>
        {p.nota && <p className={cn('m-0 text-[12.5px] leading-[1.5] text-muted', oculto)}>{p.nota}</p>}
        {p.ejemplos.length > 0 && (
          <div className={cn(oculto)}>
            <EjemplosPlan
              plan={p.nombre}
              propios={p.ejemplos}
              heredados={p.ejemplosHeredados}
              heredadosDe={p.ejemplosHeredadosDe}
            />
          </div>
        )}
        {plegable && (
          <BotonDesplegar
            abierto={abierto}
            onClick={() => setAbierto((a) => !a)}
            etiqueta="Ver todo lo que incluye"
            controla={idDetalle}
          />
        )}
        <WhatsAppLink
          mensaje={p.mensaje}
          origen="plan"
          params={{ plan: p.nombre }}
          className={cn(
            buttonVariants({ variant: p.destacado ? 'primary' : 'outline', size: 'md' }),
            'w-full',
            !p.destacado && 'border-white/[0.16]',
          )}
        >
          {p.ctaTexto}
          <span className="sr-only"> — plan {p.nombre}</span>
        </WhatsAppLink>
      </article>
    </div>
  );
}
