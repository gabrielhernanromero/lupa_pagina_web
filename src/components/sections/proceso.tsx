import { ChartLine, FileText, PencilRuler, Rocket, ZoomIn, type LucideIcon } from 'lucide-react';

import { Reveal } from '@/components/motion/reveal';
import { Section, SectionHeading } from '@/components/section';
import { etapas, pasos, type IconoPaso } from '@/data/home';
import { cn } from '@/lib/utils';

const iconos: Record<IconoPaso, LucideIcon> = {
  diagnostico: ZoomIn,
  propuesta: FileText,
  construccion: PencilRuler,
  lanzamiento: Rocket,
  medicion: ChartLine,
};

/** Color del número de cada paso, del teal al celeste. */
const nodos = ['border-teal/60 text-teal', 'border-teal/50 text-teal', 'border-sky/50 text-sky', 'border-sky/40 text-sky', 'border-sky/30 text-sky'];

/** Paso en el que empieza cada etapa → la etapa. */
const inicioEtapa = new Map<number, (typeof etapas)[number]>();
etapas.reduce((desde, e) => {
  inicioEtapa.set(desde, e);
  return desde + e.pasos;
}, 0);

function Etapa({ titulo, destacada, className }: { titulo: string; destacada: boolean; className?: string }) {
  return (
    <span
      className={cn(
        'w-fit whitespace-nowrap rounded-full border px-3 py-1 text-[13px] font-semibold',
        destacada ? 'border-teal/40 bg-teal/10 text-teal' : 'border-line-strong text-body',
        className,
      )}
    >
      {titulo}
    </span>
  );
}

/** Línea de tiempo: qué hacemos y qué recibís en cada paso, agrupado por etapa. */
export function Proceso({ alt }: { alt?: boolean }) {
  return (
    <Section alt={alt} containerClassName="gap-12" aria-labelledby="proceso-titulo">
      <SectionHeading id="proceso-titulo" eyebrow="Cómo trabajamos" title="Cinco pasos, sin vueltas." />
      <div className="flex flex-col gap-6">
        <div className="grid grid-cols-5 gap-4 max-lg:hidden" aria-hidden="true">
          {etapas.map((e) => (
            <div key={e.titulo} className="flex items-center gap-3" style={{ gridColumn: `span ${e.pasos}` }}>
              <Etapa titulo={e.titulo} destacada={e.destacada} />
              <span className="h-px flex-1 bg-line" />
            </div>
          ))}
        </div>
        <ol className="m-0 grid list-none gap-x-4 gap-y-9 p-0 lg:grid-cols-5">
          {pasos.map((p, i) => {
            const etapa = inicioEtapa.get(i);
            const Icono = iconos[p.icono];
            const ultimo = i === pasos.length - 1;
            return (
              <Reveal as="li" key={p.numero} index={i} className="relative grid grid-cols-[40px_minmax(0,1fr)] gap-x-4 lg:flex lg:flex-col lg:gap-5">
                {!ultimo && (
                  <span
                    aria-hidden="true"
                    className="absolute bg-line-strong max-lg:-bottom-9 max-lg:left-5 max-lg:top-10 max-lg:w-px lg:-right-4 lg:left-10 lg:top-5 lg:h-px"
                  />
                )}
                <span
                  aria-hidden="true"
                  className={cn(
                    'relative flex h-10 w-10 items-center justify-center rounded-full border bg-ink font-display text-sm font-semibold',
                    nodos[i],
                  )}
                >
                  {p.numero}
                </span>
                <div className="flex flex-col gap-2.5">
                  {etapa && <Etapa titulo={etapa.titulo} destacada={etapa.destacada} className="mb-1 lg:hidden" />}
                  <h3 className="m-0 font-display text-lg font-semibold text-title">{p.titulo}</h3>
                  <p className="m-0 text-[14.5px] leading-[1.6] lg:min-h-[4.8em]">{p.texto}</p>
                  <p className="m-0 mt-1 flex gap-2.5 rounded-xl border border-line bg-surface px-3.5 py-3 text-[13.5px] leading-[1.5] text-list">
                    <Icono className="mt-0.5 h-4 w-4 shrink-0 text-teal" strokeWidth={2} aria-hidden="true" />
                    <span>{p.recibis}</span>
                  </p>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}
