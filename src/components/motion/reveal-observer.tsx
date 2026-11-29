'use client';

import { useEffect } from 'react';

/**
 * Muestra los elementos con [data-reveal] cuando entran en pantalla (les agrega `is-visible`).
 * Observa los que ya están y los que aparecen después (al navegar entre páginas).
 * Se monta una sola vez en el layout raíz.
 */
export function RevealObserver() {
  useEffect(() => {
    const root = document.documentElement;
    if (!('IntersectionObserver' in window)) {
      root.classList.add('reveal-off');
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -40px 0px', threshold: 0.12 },
    );
    const scan = (node: Element | Document) => {
      if (node instanceof Element && node.matches('[data-reveal]:not(.is-visible)')) io.observe(node);
      node.querySelectorAll('[data-reveal]:not(.is-visible)').forEach((el) => io.observe(el));
    };
    scan(document);
    const mo = new MutationObserver((mutations) => {
      for (const m of mutations) m.addedNodes.forEach((n) => n instanceof Element && scan(n));
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
  return null;
}
