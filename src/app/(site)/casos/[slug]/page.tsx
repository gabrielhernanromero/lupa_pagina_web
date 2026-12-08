import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, ArrowUpRight, Check, ChevronRight, Minus, X } from 'lucide-react';

import { WhatsApp } from '@/components/brand/icons';
import { CapturaNavegador, MontajeCaso } from '@/components/casos/capturas';
import { Reveal } from '@/components/motion/reveal';
import { Section, SectionHeading } from '@/components/section';
import { buttonVariants } from '@/components/ui/button';
import { WhatsAppLink } from '@/components/whatsapp-link';
import { siteConfig } from '@/config/site';
import { casos, getCaso } from '@/data/casos';
import { getRubro } from '@/data/rubros';
import { serializeJsonLd } from '@/lib/jsonld';
import { cn } from '@/lib/utils';
import { tituloSeo } from '@/lib/seo';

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
    title: tituloSeo(caso.metaTitulo),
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

export default async function CasoPage({ params }: Props) {
  const caso = getCaso((await params).slug);
  if (!caso) notFound();

  const url = `${siteConfig.url}/casos/${caso.id}`;
  const orgId = `${siteConfig.url}/#organizacion`;
  const rubro = caso.rubroId ? getRubro(caso.rubroId) : undefined;
  // Las capturas del montaje de arriba (la primera de compu y la del celular) no se repiten abajo.
  const principal = caso.capturas.find((c) => c.formato === 'escritorio');
  const resto = caso.capturas.filter((c) => c !== principal && c.formato !== 'celular');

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
          <MontajeCaso capturas={caso.capturas} preload className="mt-6" />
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

      {/* Antes y hoy */}
      <Section containerClassName="gap-10" aria-labelledby="antes-hoy-titulo">
        <SectionHeading
          id="antes-hoy-titulo"
          eyebrow="Antes y después"
          title="Lo que cambió, sin adornos."
          text="Cómo estaban antes de empezar y cómo están hoy. Todo se puede comprobar en su web."
        />
        <Reveal className="overflow-hidden rounded-[20px] border border-line bg-surface">
          <div className="grid grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)_minmax(0,1.25fr)] gap-6 border-b border-line px-7 py-4 text-[13px] font-semibold max-md:hidden" aria-hidden="true">
            <span />
            <span className="text-danger">Antes</span>
            <span className="text-teal">Hoy</span>
          </div>
          <dl className="m-0">
            {[...caso.antesYHoy, { aspecto: 'Resultado', antes: caso.desafio, hoy: caso.resultado }].map((f, i, lista) => {
              const final = i === lista.length - 1;
              return (
                <div
                  key={f.aspecto}
                  className={cn(
                    'grid gap-x-6 gap-y-3 px-7 py-5 md:grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)_minmax(0,1.25fr)] md:items-baseline max-md:px-5',
                    !final && 'border-b border-line',
                    final && 'bg-teal/[0.06]',
                  )}
                >
                  <dt className={cn('font-display font-semibold text-title', final ? 'text-[19px]' : 'text-[16px]')}>{f.aspecto}</dt>
                  <dd className="m-0 flex gap-2.5 text-[15px] leading-[1.55] text-muted">
                    {final ? (
                      <Minus className="mt-1 h-3.5 w-3.5 shrink-0 text-muted" strokeWidth={2.6} aria-hidden="true" />
                    ) : (
                      <X className="mt-1 h-3.5 w-3.5 shrink-0 text-danger" strokeWidth={2.6} aria-hidden="true" />
                    )}
                    <span>
                      <span className="sr-only">Antes: </span>
                      {f.antes}
                    </span>
                  </dd>
                  <dd className={cn('m-0 flex gap-2.5 leading-[1.55] text-list', final ? 'text-[16px] font-semibold text-title' : 'text-[15px]')}>
                    <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-teal" strokeWidth={2.8} aria-hidden="true" />
                    <span>
                      <span className="sr-only">Hoy: </span>
                      {f.hoy}
                    </span>
                  </dd>
                </div>
              );
            })}
          </dl>
        </Reveal>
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
                  <CapturaNavegador captura={c} />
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
