'use client';

import { useEffect, useRef } from 'react';

import { trackEvent } from '@/lib/analytics';

/** page_not_found: qué dirección no existe y desde dónde llegó la persona (para encontrar links rotos). */
export function MedirNoEncontrada() {
  const enviado = useRef(false);
  useEffect(() => {
    if (enviado.current) return;
    enviado.current = true;
    let desde = '(directo)';
    try {
      if (document.referrer) {
        const ref = new URL(document.referrer);
        desde = ref.origin === window.location.origin ? ref.pathname : ref.hostname;
      }
    } catch {
      // referrer inválido: queda "(directo)"
    }
    trackEvent('page_not_found', { ruta: window.location.pathname, desde });
  }, []);
  return null;
}
