import { Reveal } from '@/components/motion/reveal';
import { GradientText, Section } from '@/components/section';
import { EscenaProblema } from '@/components/sections/escenas-problema';
import { problemas } from '@/data/home';

export function Problema() {
  return (
    <Section containerClassName="gap-12" aria-labelledby="problema-titulo">
      <h2 id="problema-titulo" className="sr-only">
        El problema
      </h2>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-5">
        {problemas.map((p, i) => (
          <Reveal key={p.titulo} index={i} className="h-full">
            <article className="flex h-full flex-col overflow-hidden rounded-[18px] border border-line bg-surface">
              <div className="border-b border-line bg-ink/40">
                <EscenaProblema indice={i} />
              </div>
              <div className="flex flex-col gap-2.5 px-[26px] pb-[28px] pt-[22px]">
                <h3 className="m-0 font-display text-[21px] font-semibold text-title">{p.titulo}</h3>
                <p className="m-0 text-[15px] leading-[1.6]">{p.texto}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      <Reveal as="p" className="m-0 text-balance text-center font-display text-[clamp(22px,3vw,30px)] font-semibold leading-[1.3] text-title">
        No es un problema de calidad. Es un problema de visibilidad. <GradientText>Y se resuelve.</GradientText>
      </Reveal>
    </Section>
  );
}
