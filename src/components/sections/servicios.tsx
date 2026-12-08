import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { Cpu, Instagram, Monitor, ZoomIn, type IconComponent } from '@/components/brand/icons';
import { ICON_GRADIENT } from '@/components/brand/gradient-defs';
import { EscenaServicio } from '@/components/escenas/escenas-servicio';
import { Reveal } from '@/components/motion/reveal';
import { CheckItem, Section, SectionHeading } from '@/components/section';
import { servicios, type IconoServicio } from '@/data/servicios';

export const iconosServicio: Record<IconoServicio, IconComponent> = {
  web: Monitor,
  seo: ZoomIn,
  marketing: Instagram,
  sistemas: Cpu,
};

export function Servicios() {
  return (
    <Section id="servicios" alt containerClassName="gap-12" aria-labelledby="servicios-titulo">
      <SectionHeading
        id="servicios-titulo"
        eyebrow="Qué hacemos"
        title="Desarrollo y marketing en un mismo lugar."
        text="No tenés que coordinar por separado a un programador, a una community manager y al que sabe de Google."
      />
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,480px),1fr))] gap-5">
        {servicios.map((s, i) => {
          const Icon = iconosServicio[s.icono];
          return (
            <Reveal key={s.id} index={i % 2} className="h-full">
              <article className="flex h-full flex-col overflow-hidden rounded-[20px] border border-line bg-surface">
                <EscenaServicio icono={s.icono} className="border-b border-line bg-ink/40" />
                <div className="flex flex-1 flex-col gap-[18px] px-[30px] pb-[30px] pt-[26px] max-sm:px-6">
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal/10">
                      <Icon size={22} color={ICON_GRADIENT} strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <h3 className="m-0 font-display text-[23px] font-semibold leading-[1.2] text-title">{s.titulo}</h3>
                  </div>
                  <p className="m-0 text-[15px] leading-[1.6]">{s.bajada}</p>
                  <ul className="m-0 flex list-none flex-col gap-[9px] p-0 text-[14.5px] text-list">
                    {s.resumen.map((it) => (
                      <CheckItem key={it}>{it}</CheckItem>
                    ))}
                  </ul>
                  {s.nota && <p className="m-0 text-[12.5px] leading-[1.5] text-muted">{s.nota}</p>}
                  <Link
                    href={`/servicios/${s.id}`}
                    className="group mt-auto inline-flex w-fit items-center gap-1.5 pt-1 text-[15px] font-semibold text-teal hover:text-sky"
                  >
                    Ver todo lo que incluye<span className="sr-only"> {s.titulo}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
