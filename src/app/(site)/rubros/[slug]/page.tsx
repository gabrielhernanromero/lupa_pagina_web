import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, ChevronRight } from 'lucide-react';

import { BlogDestacados } from '@/components/blog/blog-destacados';
import { ICON_GRADIENT } from '@/components/brand/gradient-defs';
import { WhatsApp } from '@/components/brand/icons';
import { Reveal } from '@/components/motion/reveal';
import { Section, SectionHeading } from '@/components/section';
import { FaqAccordion } from '@/components/sections/faq-accordion';
import { iconosServicio } from '@/components/sections/servicios';
import { buttonVariants } from '@/components/ui/button';
import { WhatsAppLink } from '@/components/whatsapp-link';
import { CasoResumen } from '@/components/casos/caso-resumen';
import { BusquedasTipeadas } from '@/components/escenas/busquedas-tipeadas';
import { EscenaWeb } from '@/components/escenas/escenas-servicio';
import { PaginaEjemplo } from '@/components/escenas/pagina-ejemplo';
import { websPorRubro } from '@/data/empresas-ejemplo';
import { siteConfig } from '@/config/site';
import { casos } from '@/data/casos';
import { getRubro, rubros } from '@/data/rubros';
import { servicios } from '@/data/servicios';
import { getPostsParaEnlazar } from '@/lib/blog/queries';
import { serializeJsonLd } from '@/lib/jsonld';
import { cn } from '@/lib/utils';
import { tituloSeo } from '@/lib/seo';

interface Props {
  params: Promise<{ slug: string }>;
}

/** Solo existen las páginas definidas en data/rubros.ts. */
export const dynamicParams = false;

export function generateStaticParams() {
  return rubros.map((r) => ({ slug: r.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const rubro = getRubro((await params).slug);
  if (!rubro) return {};
  const url = `${siteConfig.url}/rubros/${rubro.id}`;
  return {
    title: tituloSeo(rubro.metaTitulo),
    description: rubro.metaDescripcion,
    alternates: { canonical: `/rubros/${rubro.id}` },
    openGraph: {
      type: 'website',
      url,
      title: `${rubro.metaTitulo} | ${siteConfig.name}`,
      description: rubro.metaDescripcion,
      siteName: siteConfig.name,
      locale: 'es_AR',
    },
    twitter: { title: `${rubro.metaTitulo} | ${siteConfig.name}`, description: rubro.metaDescripcion },
  };
}

export default async function RubroPage({ params }: Props) {
  const rubro = getRubro((await params).slug);
  if (!rubro) notFound();

  const articulos = await getPostsParaEnlazar(rubro.etiquetasBlog);
  const caso = rubro.mostrarCaso ? casos[0] : undefined;
  const web = websPorRubro[rubro.id];
  const otros = rubros.filter((r) => r.id !== rubro.id);
  const url = `${siteConfig.url}/rubros/${rubro.id}`;
  const orgId = `${siteConfig.url}/#organizacion`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${url}#servicio`,
        name: rubro.h1,
        description: rubro.metaDescripcion,
        url,
        serviceType: 'Diseño web, posicionamiento en Google y marketing digital',
        provider: { '@id': orgId },
        audience: { '@type': 'BusinessAudience', audienceType: `Empresas de ${rubro.nombre}` },
        areaServed: { '@type': 'Country', name: 'Argentina' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: siteConfig.url },
          { '@type': 'ListItem', position: 2, name: rubro.h1, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: rubro.preguntas.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />

      {/* Encabezado */}
      <section className="relative px-6 pb-[clamp(56px,8vw,88px)] pt-[clamp(40px,6vw,64px)]">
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
              <li aria-current="page" className="text-body">
                Empresas de {rubro.nombre}
              </li>
            </ol>
          </nav>

          <div className="grid items-center gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
            <div className="flex flex-col gap-5">
              <p className="m-0 text-[13px] font-semibold uppercase tracking-[0.14em] text-teal">Por rubro</p>
              <h1 className="m-0 text-balance font-display text-[clamp(34px,4.6vw,52px)] font-bold leading-[1.08] tracking-[-0.02em] text-title">
                {rubro.h1}
              </h1>
              {rubro.intro.map((p) => (
                <p key={p} className="m-0 text-[clamp(17px,1.8vw,19px)] leading-[1.6]">
                  {p}
                </p>
              ))}
              <div className="mt-2 flex flex-wrap gap-3">
                <WhatsAppLink
                  mensaje={rubro.mensaje}
                  origen="rubro"
                  params={{ rubro: rubro.id }}
                  className={buttonVariants({ variant: 'primary', size: 'lg' })}
                >
                  <WhatsApp className="h-5 w-5" aria-hidden="true" />
                  Pedí tu diagnóstico sin cargo
                </WhatsAppLink>
                <a href="#que-mostrar" className={buttonVariants({ variant: 'outline', size: 'lg' })}>
                  Qué tiene que tener tu web
                </a>
              </div>
            </div>
            {web && (
              <EscenaWeb
                empresa={web.empresa}
                rubro={rubro.nombre}
                className="overflow-hidden rounded-[20px] border border-line bg-surface shadow-mock"
              />
            )}
          </div>
        </div>
      </section>

      {/* Quiénes contratan */}
      <Section id="quienes" alt containerClassName="gap-10" aria-labelledby="quienes-titulo">
        <SectionHeading
          id="quienes-titulo"
          eyebrow="Tus clientes"
          title="Quiénes te contratan y cómo deciden."
          text="Cada uno llega por un camino distinto. La web tiene que convencer a los cuatro."
        />
        <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,250px),1fr))] gap-4 p-0">
          {rubro.quienes.map((q, i) => (
            <Reveal as="li" key={q.titulo} index={i} className="flex flex-col gap-2 rounded-[18px] border border-line bg-surface p-6">
              <h3 className="m-0 font-display text-[17px] font-semibold leading-[1.35] text-title">{q.titulo}</h3>
              <p className="m-0 text-[15px] leading-[1.6] text-list">{q.texto}</p>
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* Cómo te buscan */}
      <Section id="busquedas" aria-labelledby="busquedas-titulo">
        <div className="grid items-center gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <SectionHeading
            id="busquedas-titulo"
            eyebrow="Cómo te buscan"
            title="Lo que escriben en Google antes de llamarte."
            text="Ninguna de estas búsquedas incluye el nombre de tu empresa: son personas que todavía no te conocen. Ahí está el trabajo nuevo."
          />
          <Reveal>
            <BusquedasTipeadas busquedas={rubro.busquedas} />
          </Reveal>
        </div>
      </Section>

      {/* Qué tiene que mostrar la web */}
      <Section id="que-mostrar" alt containerClassName="gap-10" aria-labelledby="que-mostrar-titulo">
        <SectionHeading
          id="que-mostrar-titulo"
          eyebrow="Qué tiene que tener tu web"
          title="Lo que tu cliente necesita ver para elegirte."
          text={web ? `Cada número marca dónde va en la web de ${web.empresa.nombre}, una empresa de ejemplo.` : undefined}
        />
        <div className="grid items-start gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          {web && (
            <figure className="m-0 flex flex-col gap-3 lg:sticky lg:top-24">
              <PaginaEjemplo
                web={web}
                etiqueta={`Ejemplo: la web completa de ${web.empresa.nombre}, una empresa inventada de ${rubro.nombre}, con un número en cada parte que coincide con la lista.`}
                className="rounded-[20px] border border-line bg-ink/40"
              />
              <figcaption className="text-[12.5px] text-muted">Ejemplo con una empresa inventada</figcaption>
            </figure>
          )}
          <ol className="m-0 flex list-none flex-col gap-4 p-0">
            {rubro.queMostrar.map((m, i) => (
              <Reveal as="li" key={m.titulo} index={i} className="flex gap-4 rounded-[18px] border border-line bg-surface p-6">
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal font-display text-[14px] font-bold text-ink"
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <div className="flex flex-col gap-2">
                  <h3 className="m-0 font-display text-[17px] font-semibold leading-[1.35] text-title">{m.titulo}</h3>
                  <p className="m-0 text-[15px] leading-[1.6] text-list">{m.texto}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </Section>

      {/* Qué hacemos */}
      <Section id="que-hacemos" containerClassName="gap-10" aria-labelledby="que-hacemos-titulo">
        <SectionHeading
          id="que-hacemos-titulo"
          eyebrow="Qué hacemos"
          title={`Lo que hacemos por empresas de ${rubro.nombre}.`}
          text="Un solo equipo para la web, Google, las redes y los sistemas. Empezamos por lo que más rinde en tu caso."
        />
        <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-4 p-0">
          {rubro.queHacemos.map((h) => {
            const servicio = servicios.find((s) => s.id === h.servicio);
            if (!servicio) return null;
            const Icon = iconosServicio[servicio.icono];
            return (
              <li key={h.servicio}>
                <Link
                  href={`/servicios/${servicio.id}`}
                  className="group flex h-full flex-col gap-3 rounded-[18px] border border-line bg-surface p-6 transition-colors hover:border-teal/40"
                >
                  <Icon size={22} color={ICON_GRADIENT} strokeWidth={1.8} aria-hidden="true" />
                  <span className="font-display text-[18px] font-semibold text-title">{servicio.titulo}</span>
                  <span className="text-[14.5px] leading-[1.55] text-body">{h.texto}</span>
                  <span className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-teal">
                    Ver servicio y precios
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>

      {/* Caso */}
      {caso && (
        <Section id="caso" alt containerClassName="gap-8" aria-labelledby="caso-titulo">
          <SectionHeading id="caso-titulo" eyebrow="Un caso real del rubro" title={caso.cliente} text={caso.rubro} />
          <CasoResumen caso={caso} />
        </Section>
      )}

      {/* Preguntas (los fondos alternan según haya caso o no) */}
      <Section id="preguntas" alt={!caso} containerClassName="max-w-[820px] gap-9" aria-labelledby="preguntas-rubro-titulo">
        <SectionHeading id="preguntas-rubro-titulo" eyebrow="Preguntas frecuentes" title="Lo que nos preguntan en el rubro." />
        <FaqAccordion items={rubro.preguntas} />
      </Section>

      {/* Del blog */}
      <BlogDestacados
        id="articulos"
        alt={Boolean(caso)}
        className={cn(!caso && otros.length > 0 && 'border-b border-line')}
        eyebrow="Del blog"
        titulo="Para leer antes de decidir."
        texto="Guías escritas para dueños de pymes de servicios, sin tecnicismos."
        posts={articulos}
      />

      {/* Otros rubros */}
      {otros.length > 0 && (
        <Section containerClassName="gap-6" aria-labelledby="otros-rubros-titulo">
          <h2 id="otros-rubros-titulo" className="m-0 font-display text-[clamp(22px,2.6vw,28px)] font-bold text-title">
            También trabajamos con
          </h2>
          <ul className="m-0 flex list-none flex-wrap gap-3 p-0">
            {otros.map((r) => (
              <li key={r.id}>
                <Link href={`/rubros/${r.id}`} className={buttonVariants({ variant: 'outline' })}>
                  Empresas de {r.nombre}
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {/* Llamado final */}
      <section className="px-6 pb-[clamp(72px,9vw,112px)]">
        <div
          data-medir-vista={`rubro-${rubro.id}`}
          className="relative mx-auto max-w-[880px] overflow-hidden rounded-[22px] border border-teal/25 bg-surface px-7 py-10 text-center md:px-12"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 h-64 w-[min(560px,100%)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(45,212,191,0.18),transparent_70%)]"
          />
          <h2 className="relative m-0 text-balance font-display text-[clamp(24px,3vw,32px)] font-bold leading-[1.2] text-title">
            {siteConfig.lema}
          </h2>
          <p className="relative mx-auto mt-3 max-w-[480px] text-[16px] leading-[1.6]">
            Contanos qué hace tu empresa y te decimos por dónde empezar. El diagnóstico inicial es sin cargo.
          </p>
          <WhatsAppLink
            mensaje={rubro.mensaje}
            origen="rubro"
            params={{ rubro: rubro.id }}
            className={cn(buttonVariants({ variant: 'primary', size: 'lg' }), 'relative mt-7')}
          >
            <WhatsApp className="h-5 w-5" aria-hidden="true" />
            Escribinos por WhatsApp
          </WhatsAppLink>
        </div>
      </section>
    </>
  );
}
