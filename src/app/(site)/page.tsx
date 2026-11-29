import type { Metadata } from 'next';

import { BlogDestacados } from '@/components/blog/blog-destacados';
import { Casos } from '@/components/sections/casos';
import { Confianza } from '@/components/sections/confianza';
import { Contacto } from '@/components/sections/contacto';
import { Preguntas } from '@/components/sections/faq';
import { Hero } from '@/components/sections/hero';
import { Nosotros } from '@/components/sections/nosotros';
import { Planes } from '@/components/sections/planes';
import { PorQue } from '@/components/sections/porque';
import { Problema } from '@/components/sections/problema';
import { Proceso } from '@/components/sections/proceso';
import { Servicios } from '@/components/sections/servicios';
import { getPublishedPosts } from '@/lib/blog/queries';
import { buildJsonLd, serializeJsonLd } from '@/lib/jsonld';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default async function HomePage() {
  const articulos = await getPublishedPosts(3);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildJsonLd()) }} />
      <Hero />
      <Confianza />
      <Problema />
      <Servicios />
      <Proceso />
      <Planes />
      <Casos />
      <PorQue />
      <Nosotros />
      <BlogDestacados
        id="blog"
        className="border-t border-line"
        eyebrow="Del blog"
        titulo="Lo que aprendimos, para que lo uses."
        texto="Guías cortas sobre web, Google y redes para pymes de servicios."
        posts={articulos}
      />
      <Preguntas />
      <Contacto />
    </>
  );
}
