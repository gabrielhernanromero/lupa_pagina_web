import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { PostCard } from '@/components/blog/post-card';
import { Section, SectionHeading } from '@/components/section';
import type { PostSummary } from '@/lib/blog/types';

interface BlogDestacadosProps {
  /** id de la sección (también lo usa la medición: view_section). */
  id: string;
  eyebrow: string;
  titulo: string;
  texto?: string;
  posts: PostSummary[];
  alt?: boolean;
  className?: string;
}

/** Artículos del blog enlazados desde otras páginas. Sin artículos publicados, no se muestra. */
export function BlogDestacados({ id, eyebrow, titulo, texto, posts, alt, className }: BlogDestacadosProps) {
  if (posts.length === 0) return null;
  return (
    <Section id={id} alt={alt} className={className} containerClassName="gap-10" aria-labelledby={`${id}-titulo`}>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading id={`${id}-titulo`} eyebrow={eyebrow} title={titulo} text={texto} />
        <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal hover:text-sky">
          Ver todos los artículos <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
      <ul className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(min(100%,320px),1fr))] gap-6 p-0">
        {posts.map((p) => (
          <li key={p.id}>
            <PostCard post={p} headingLevel="h3" />
          </li>
        ))}
      </ul>
    </Section>
  );
}
