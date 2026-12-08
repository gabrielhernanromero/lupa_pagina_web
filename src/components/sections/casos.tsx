import { CasoResumen } from '@/components/casos/caso-resumen';
import { Section, SectionHeading } from '@/components/section';
import { casos } from '@/data/casos';

export function Casos() {
  return (
    <Section id="casos" containerClassName="gap-10" aria-labelledby="casos-titulo">
      <SectionHeading id="casos-titulo" eyebrow="Casos" title="Lo que pasa cuando te encuentran." />
      <div className="flex flex-col gap-6">
        {casos.map((c) => (
          <CasoResumen key={c.id} caso={c} conNombre />
        ))}
      </div>
    </Section>
  );
}
