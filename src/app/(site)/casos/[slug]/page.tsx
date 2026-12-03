import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, ArrowUpRight, ChevronRight } from 'lucide-react';

import { WhatsApp } from '@/components/brand/icons';
import { Reveal } from '@/components/motion/reveal';
import { Section, SectionHeading } from '@/components/section';
import { buttonVariants } from '@/components/ui/button';
import { WhatsAppLink } from '@/components/whatsapp-link';
import { siteConfig } from '@/config/site';
import { casos, getCaso, type CapturaCaso } from '@/data/casos';
import { getRubro } from '@/data/rubros';
import { serializeJsonLd } from '@/lib/jsonld';
import { cn } from '@/lib/utils';

interface Props {
  params: Promise<{ slug: string }>;
}

/** Solo existen los casos definidos en data/casos.ts. */
export const dynamicParams = false;

export function generateStaticParams() {
  return casos.map((c) => ({ slug: c.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const caso = getCaso((await params).slug);
  if (!caso) return {};
  const url = `${siteConfig.url}/casos/${caso.id}`;
  const imagen = caso.capturas[0];
  return {
    title: caso.metaTitulo,
    description: caso.metaDescripcion,
    alternates: { canonical: `/casos/${caso.id}` },
    openGraph: {
      type: 'article',
      url,
      title: `${caso.metaTitulo} | ${siteConfig.name}`,
      description: caso.metaDescripcion,
      siteName: siteConfig.name,
      locale: 'es_AR',
      ...(imagen && { images: [{ url: imagen.src, width: imagen.ancho, height: imagen.alto, alt: imagen.alt }] }),
    },
    twitter: { title: `${caso.metaTitulo} | ${siteConfig.name}`, description: caso.metaDescripcion },
  };
}

/** Captura dentro de una ventana de navegador. */
function Navegador({ captura, preload, className }: { captura: CapturaCaso; preload?: boolean; className?: string }) {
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
        sizes="(max-width: 1160px) 100vw, 1000px"
        preload={preload}
        className="block h-auto w-full"
      />
    </div>
  );
}

/** Captura dentro de un marco de celular. */
function Celular({ captura, className }: { captura: CapturaCaso; className?: string }) {
  return (
    <div className={cn('overflow-hidden rounded-[26px] border-[6px] border-[#1B2436] bg-ink shadow-mock', className)}>
      <Image
        src={captura.src}
        width={captura.ancho}
        height={captura.alto}
        alt={captura.alt}
        sizes="240px"
        loading="eager"
        className="block h-auto w-full"
      />
    </div>
  );
}

export default async function CasoPage({ params }: Props) {
  const caso = getCaso((await params).slug);
  if (!caso) notFound();

  const url = `${siteConfig.url}/casos/${caso.id}`;
  const orgId = `${siteConfig.url}/#organizacion`;
  const rubro = caso.rubroId ? getRubro(caso.rubroId) : undefined;
  const principal = caso.capturas.find((c) => c.formato === 'escritorio');
  const celular = caso.capturas.find((c) => c.formato === 'celular');
  const resto = caso.capturas.filter((c) => c !== principal && c !== celular);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${url}#caso`,
        headline: caso.h1,
        description: caso.metaDescripcion,
        url,
        inLanguage: siteConfig.locale,
        image: caso.capturas.map((c) => `${siteConfig.url}${c.src}`),
        author: { '@id': orgId },
        publisher: { '@id': orgId },
        about: { '@type': 'Organization', name: caso.cliente, url: caso.url, description: caso.rubro },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: siteConfig.url },
          { '@type': 'ListItem', position: 2, name: 'Casos', item: `${siteConfig.url}/#casos` },
          { '@type': 'ListItem', position: 3, name: caso.cliente, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />

      {/* Encabezado */}
      <section className="relative px-6 pb-[clamp(48px,7vw,72px)] pt-[clamp(40px,6vw,64px)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-[440px] w-[min(760px,100%)] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(45,212,191,0.11),transparent_65%)]"
        />
        <div className="relative mx-auto flex max-w-site flex-col gap-6">
          <nav aria-label="Ruta de navegación">
            <ol className="m-0 flex list-none flex-wrap items-center gap-1.5 p-0 text-[13px] text-muted">
              <li>
                <Link href="/" className="text-muted hover:text-title">
                  Inicio
                </Link>
              </li>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <li>
                <Link href="/#casos" className="text-muted hover:text-title">
                  Casos
                </Link>
              </li>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <li aria-current="page" className="text-body">
                {caso.cliente}
              </li>
            </ol>
          </nav>

          <div className="flex max-w-[820px] flex-col gap-5">
            <p className="m-0 text-[13px] font-semibold uppercase tracking-[0.14em] text-teal">
              Caso real · {caso.rubro}
            </p>
            <h1 className="m-0 text-balance font-display text-[clamp(32px,4.6vw,52px)] font-bold leading-[1.1] tracking-[-0.02em] text-title">
              {caso.h1}
            </h1>
            <p className="m-0 text-[clamp(17px,2vw,19px)] leading-[1.6]">{caso.intro}</p>
            <div className="mt-2 flex flex-wrap gap-3">
              <WhatsAppLink
                mensaje={caso.mensaje}
                origen="casos"
                className={buttonVariants({ variant: 'primary', size: 'lg' })}
              >
                <WhatsApp className="h-5 w-5" aria-hidden="true" />
                Quiero algo así para mi empresa
              </WhatsAppLink>
              <a href={caso.url} target="_blank" rel="noopener" className={buttonVariants({ variant: 'outline', size: 'lg' })}>
                Ver la web de {caso.cliente}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Captura principal + celular */}
          {principal && (
            <div className="relative mt-6 pb-[clamp(24px,6vw,56px)] pr-[clamp(0px,6vw,72px)]">
              <Navegador captura={principal} preload />
              {celular && (
                <Celular
                  captura={celular}
                  className="absolute bottom-0 right-0 w-[clamp(110px,22%,230px)]"
                />
              )}
            </div>
          )}
        </div>
      </section>

      {/* Cifras */}
      <Section alt containerClassName="gap-8" aria-labelledby="datos-titulo">
        <h2 id="datos-titulo" className="sr-only">
          El caso en números
        </h2>
        <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-[18px] p-0">
          {caso.datos.map((d, i) => (
            <Reveal as="li" key={d.texto} index={i} className="flex flex-col gap-2 rounded-[20px] border border-line bg-surface p-7">
              <span className="font-display text-[clamp(34px,4vw,44px)] font-bold leading-none text-gradient">{d.valor}</span>
              <span className="text-[15px] leading-[1.55] text-list">{d.texto}</span>
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* Desafío y resultado */}
      <Section containerClassName="gap-10" aria-labelledby="desafio-titulo">
        <div className="grid gap-[18px] md:grid-cols-2">
          <Reveal className="flex flex-col gap-3 rounded-[20px] border border-line bg-surface p-[clamp(24px,3vw,36px)]">
            <h2 id="desafio-titulo" className="m-0 text-[13px] font-semibold uppercase tracking-[0.12em] text-muted">
              El desafío
            </h2>
            <p className="m-0 font-display text-[clamp(20px,2.4vw,24px)] font-semibold leading-[1.35] text-title">{caso.desafio}</p>
          </Reveal>
          <Reveal index={1} className="flex flex-col gap-3 rounded-[20px] border border-teal/30 bg-teal/[0.05] p-[clamp(24px,3vw,36px)]">
            <h2 className="m-0 text-[13px] font-semibold uppercase tracking-[0.12em] text-teal">El resultado</h2>
            <p className="m-0 font-display text-[clamp(20px,2.4vw,24px)] font-semibold leading-[1.35] text-title">{caso.resultado}</p>
          </Reveal>
        </div>
      </Section>

      {/* Qué hicimos */}
      <Section alt containerClassName="gap-10" aria-labelledby="hicimos-titulo">
        <SectionHeading id="hicimos-titulo" eyebrow="Qué hicimos" title="Un solo equipo para la web, Google y las redes." />
        <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-[18px] p-0">
          {caso.hicimos.map((h, i) => (
            <Reveal as="li" key={h.titulo} index={i} className="flex flex-col gap-2.5 rounded-[20px] border border-line bg-surface p-6">
              <h3 className="m-0 font-display text-[18px] font-semibold text-title">{h.titulo}</h3>
              <p className="m-0 text-[15px] leading-[1.6]">{h.texto}</p>
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* Más capturas */}
      {resto.length > 0 && (
        <Section containerClassName="gap-10" aria-labelledby="capturas-titulo">
          <SectionHeading id="capturas-titulo" eyebrow="El trabajo" title="Así quedó." />
          <div className="grid gap-8 md:grid-cols-2">
            {resto.map((c, i) => (
              <Reveal key={c.src} index={i}>
                <figure className="m-0 flex flex-col gap-3">
                  <Navegador captura={c} />
                  <figcaption className="text-[14px] text-muted">{c.titulo}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      {/* Cómo fue */}
      <Section alt={resto.length > 0} containerClassName="max-w-[820px] gap-10" aria-labelledby="hitos-titulo">
        <SectionHeading id="hitos-titulo" eyebrow="Cómo fue" title="Paso a paso." />
        <ol className="m-0 flex list-none flex-col p-0">
          {caso.hitos.map((h, i) => (
            <li key={h.texto} className="relative flex gap-5 pb-8 last:pb-0">
              {i < caso.hitos.length - 1 && (
                <span aria-hidden="true" className="absolute left-[7px] top-5 h-full w-px bg-line-strong" />
              )}
              <span aria-hidden="true" className="relative mt-1.5 h-[15px] w-[15px] shrink-0 rounded-full border-2 border-teal bg-ink" />
              <div className="flex flex-col gap-1">
                <span className="text-[13px] font-semibold uppercase tracking-[0.1em] text-teal">{h.cuando}</span>
                <span className="text-[16px] leading-[1.6] text-list">{h.texto}</span>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* Llamado final */}
      <section className="px-6 py-[clamp(72px,9vw,112px)]">
        <div
          data-medir-vista={`caso-${caso.id}`}
          className="relative mx-auto max-w-[880px] overflow-hidden rounded-[22px] border border-teal/25 bg-surface px-7 py-10 text-center md:px-12"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 h-64 w-[min(560px,100%)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(45,212,191,0.18),transparent_70%)]"
          />
          <h2 className="relative m-0 text-balance font-display text-[clamp(24px,3vw,32px)] font-bold leading-[1.2] text-title">
            {siteConfig.lema}
          </h2>
          <p className="relative mx-auto mt-3 max-w-[520px] text-[16px] leading-[1.6]">
            Contanos qué hace tu empresa y te decimos por dónde empezar. El diagnóstico inicial es sin cargo.
          </p>
          <WhatsAppLink
            mensaje={caso.mensaje}
            origen="casos"
            className={cn(buttonVariants({ variant: 'primary', size: 'lg' }), 'relative mt-7')}
          >
            <WhatsApp className="h-5 w-5" aria-hidden="true" />
            Escribinos por WhatsApp
          </WhatsAppLink>
          <div className="relative mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[15px] font-semibold">
            {rubro && (
              <Link href={`/rubros/${rubro.id}`} className="inline-flex items-center gap-1">
                Web y Google para empresas de {rubro.nombre} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
            <Link href="/#planes" className="inline-flex items-center gap-1">
              Ver planes y precios <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
