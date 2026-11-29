import 'server-only';

import { revalidatePath, revalidateTag } from 'next/cache';
import { after } from 'next/server';

import { avisarIndexNow } from '@/lib/indexnow';
import { BLOG_CACHE_TAG } from './supabase';

/**
 * Después de guardar, regenera las páginas públicas afectadas en la próxima visita
 * y avisa a los buscadores (IndexNow) que esas direcciones cambiaron.
 */
export function revalidateBlog(slugs: (string | null | undefined)[] = []) {
  const articulos = [...new Set(slugs.filter((s): s is string => Boolean(s)))].map((slug) => `/blog/${slug}`);

  // Datos: la próxima lectura va directo a Supabase (sin mostrar la versión vieja).
  revalidateTag(BLOG_CACHE_TAG, { expire: 0 });
  // Páginas: se regeneran en la próxima visita. La home y los servicios muestran artículos del blog.
  revalidatePath('/blog');
  for (const path of articulos) revalidatePath(path);
  revalidatePath('/');
  revalidatePath('/servicios/[slug]', 'page');
  revalidatePath('/rubros/[slug]', 'page');
  revalidatePath('/llms.txt');

  // Después de responder, para no demorar el guardado.
  after(() => avisarIndexNow([...articulos, '/blog']));
}
