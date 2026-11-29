'use client';

import { useEffect, useRef, useState } from 'react';

import { ESPERA_AL_NAVEGAR, textoDe, trackEvent } from '@/lib/analytics';

const MILESTONES = [25, 50, 75, 100];
/** Segundos de lectura real (pestaña a la vista) que se registran. */
const TIEMPOS = [15, 30, 60, 120, 300, 600];

/**
 * Barra de progreso de lectura, más las mediciones de cada artículo en GA4:
 * - read_progress: se leyó el 25, 50, 75 y 100 % de la página.
 * - read_section: el lector llegó a un subtítulo (h2) del artículo. Muestra dónde abandonan.
 * - read_time: 15 s, 30 s, 1, 2, 5 y 10 minutos con la pestaña a la vista.
 */
export function ReadingProgress({ slug }: { slug: string }) {
  const [progress, setProgress] = useState(0);
  const sent = useRef(new Set<number>());

  useEffect(() => {
    sent.current = new Set();
    let frame = 0;
    const desde = Date.now();
    const update = () => {
      frame = 0;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const pct = total > 0 ? Math.min(100, (window.scrollY / total) * 100) : 100;
      setProgress(pct);
      if (Date.now() - desde < ESPERA_AL_NAVEGAR) return;
      for (const m of MILESTONES) {
        if (pct >= m && !sent.current.has(m)) {
          sent.current.add(m);
          trackEvent('read_progress', { slug, percent: String(m) });
        }
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [slug]);

  // Subtítulos a los que llega el lector.
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    let observer: IntersectionObserver | null = null;
    const timer = window.setTimeout(() => {
      const titulos = Array.from(document.querySelectorAll('article h2'));
      const o = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            o.unobserve(entry.target);
            trackEvent('read_section', {
              slug,
              seccion: textoDe(entry.target),
              orden: String(titulos.indexOf(entry.target) + 1),
            });
          }
        },
        // Cuenta cuando el subtítulo llega a la mitad de la pantalla.
        { rootMargin: '0px 0px -50% 0px' },
      );
      titulos.forEach((t) => o.observe(t));
      observer = o;
    }, ESPERA_AL_NAVEGAR);
    return () => {
      window.clearTimeout(timer);
      observer?.disconnect();
    };
  }, [slug]);

  // Tiempo de lectura real: solo corre con la pestaña a la vista.
  useEffect(() => {
    let segundos = 0;
    const timer = window.setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      segundos += 1;
      if (TIEMPOS.includes(segundos)) trackEvent('read_time', { slug, segundos: String(segundos) });
      if (segundos >= TIEMPOS[TIEMPOS.length - 1]) window.clearInterval(timer);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [slug]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px]">
      <div className="h-full origin-left bg-brand" style={{ transform: `scaleX(${progress / 100})` }} />
    </div>
  );
}
