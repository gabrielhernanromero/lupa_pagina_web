import { WhatsApp } from '@/components/brand/icons';
import { GradientText } from '@/components/section';
import { HeroBuscador } from '@/components/sections/hero-buscador';
import { WhatsAppLink } from '@/components/whatsapp-link';
import { buttonVariants } from '@/components/ui/button';
import { siteConfig } from '@/config/site';

/** El hero no usa Reveal: está arriba del pliegue y es el LCP. */
export function Hero() {
  return (
    <section id="inicio" className="relative px-6 pb-[clamp(64px,8vw,104px)] pt-[clamp(56px,9vw,112px)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[120px] -top-[160px] h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.14),transparent_65%)]"
      />
      <div className="relative mx-auto grid max-w-site grid-cols-[repeat(auto-fit,minmax(min(100%,440px),1fr))] items-center gap-14">
        <div className="flex flex-col gap-6">
          {/* El h1 dice qué hacemos (para Google y las IA) y el lema queda como título grande. */}
          <h1 className="m-0 flex flex-col gap-4">
            <span className="text-[13px] font-semibold uppercase tracking-[0.14em] text-teal">
              Páginas web, SEO y marketing para pymes de servicios
            </span>
            <span className="text-balance font-display text-[clamp(38px,6vw,64px)] font-bold leading-[1.05] tracking-[-0.02em] text-title">
              Tu trabajo ya es bueno. <GradientText>Que se note.</GradientText>
            </span>
          </h1>
          <p className="m-0 max-w-[540px] text-pretty text-[clamp(17px,1.6vw,19px)] leading-[1.6]">
            Un solo equipo de desarrollo y marketing para que te encuentren en Google y en la IA, te vean serio y te
            escriban.
          </p>
          <div className="mt-1 flex flex-wrap gap-3">
            <WhatsAppLink
              mensaje={siteConfig.mensajes.diagnostico}
              origen="hero"
              className={buttonVariants({ variant: 'primary', size: 'lg' })}
            >
              <WhatsApp className="h-[18px] w-[18px]" aria-hidden="true" />
              Pedí tu diagnóstico sin cargo
            </WhatsAppLink>
            <a href="#planes" className={buttonVariants({ variant: 'outline', size: 'lg' })}>
              Ver planes
            </a>
          </div>
          <p className="m-0 text-[13px] text-muted">
            <span className="font-medium text-body">Se abre WhatsApp</span> · Te respondemos en el día hábil
          </p>
        </div>

        <HeroBuscador />
      </div>
    </section>
  );
}
