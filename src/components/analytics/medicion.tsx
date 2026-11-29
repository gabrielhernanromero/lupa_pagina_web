'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

import { ESPERA_AL_NAVEGAR, textoDe, trackEvent } from '@/lib/analytics';

/**
 * Mediciones de toda la web pública (se monta una sola vez en SiteShell, solo si GA4 está configurado):
 * - view_section: hasta qué sección baja cada visita (secciones con id, por ejemplo las de la home).
 * - view_cta: qué llamados a la acción llegan a verse (elementos con data-medir-vista="nombre").
 * - click_link: clics en links internos, externos, mail y teléfono. WhatsApp ya se mide aparte (click_whatsapp).
 */

type TipoLink = 'interno' | 'externo' | 'ancla' | 'email' | 'telefono';

function tipoDeLink(a: HTMLAnchorElement): TipoLink | null {
  const href = a.getAttribute('href') ?? '';
  if (/wa\.me|api\.whatsapp\.com/i.test(href)) return null;
  if (href.startsWith('mailto:')) return 'email';
  if (href.startsWith('tel:')) return 'telefono';
  if (href.startsWith('#')) return 'ancla';
  try {
    const url = new URL(a.href);
    if (url.origin !== window.location.origin) return 'externo';
    return url.pathname === window.location.pathname && url.hash ? 'ancla' : 'interno';
  } catch {
    return null;
  }
}

function destinoDe(a: HTMLAnchorElement, tipo: TipoLink): string {
  if (tipo === 'email' || tipo === 'telefono') return a.getAttribute('href') ?? '';
  const url = new URL(a.href);
  return tipo === 'externo' ? `${url.hostname}${url.pathname}` : `${url.pathname}${url.hash}`;
}

/** Dónde está el link: dentro de un artículo, en el contenido, en el menú o en el pie. */
function zonaDe(el: Element): string {
  if (el.closest('article')) return 'articulo';
  if (el.closest('[role="dialog"]')) return 'menu';
  if (el.closest('main')) return 'contenido';
  if (el.closest('footer')) return 'footer';
  if (el.closest('header')) return 'menu';
  return 'otro';
}

export function Medicion() {
  const pathname = usePathname();

  // Clics en links (una sola escucha para toda la página).
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href]');
      if (!(a instanceof HTMLAnchorElement)) return;
      const tipo = tipoDeLink(a);
      if (!tipo) return;
      trackEvent('click_link', { tipo, texto: textoDe(a) || '(sin texto)', destino: destinoDe(a, tipo), zona: zonaDe(a) });
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  // Secciones y llamados a la acción que se ven (una vez por página visitada).
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    let observer: IntersectionObserver | null = null;
    // Al navegar, la página nueva arranca un instante con el scroll de la anterior: se espera a que vuelva arriba.
    const timer = window.setTimeout(() => {
      const o = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            o.unobserve(entry.target);
            const el = entry.target as HTMLElement;
            if (el.dataset.medirVista) trackEvent('view_cta', { cta: el.dataset.medirVista });
            else trackEvent('view_section', { seccion: el.id });
          }
        },
        // Cuenta cuando el borde de arriba pasa el 60 % de la pantalla (sirve también para secciones muy altas).
        { rootMargin: '0px 0px -40% 0px' },
      );
      document.querySelectorAll('main section[id], [data-medir-vista]').forEach((el) => o.observe(el));
      observer = o;
    }, ESPERA_AL_NAVEGAR);
    return () => {
      window.clearTimeout(timer);
      observer?.disconnect();
    };
  }, [pathname]);

  return null;
}
