'use client';

import { useEffect, useState } from 'react';

import { WhatsApp } from '@/components/brand/icons';
import { WhatsAppLink } from '@/components/whatsapp-link';
import { siteConfig } from '@/config/site';
import { cn } from '@/lib/utils';

/**
 * Cuánto hay que bajar (en pantallas) para que aparezca el botón. En la primera pantalla ya están
 * el "Escribinos" del header y el botón grande de la portada, y en el celular el flotante tapaba el ejemplo de Google.
 */
const UMBRAL_PANTALLAS = 0.75;

export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const actualizar = () => setVisible(window.scrollY > window.innerHeight * UMBRAL_PANTALLAS);
    actualizar();
    window.addEventListener('scroll', actualizar, { passive: true });
    window.addEventListener('resize', actualizar);
    return () => {
      window.removeEventListener('scroll', actualizar);
      window.removeEventListener('resize', actualizar);
    };
  }, []);

  return (
    <WhatsAppLink
      mensaje={siteConfig.mensajes.diagnostico}
      origen="flotante"
      aria-label="Escribinos por WhatsApp"
      // Oculto con "invisible": así tampoco se puede llegar con el teclado ni lo lee un lector de pantalla.
      className={cn(
        'fixed bottom-[18px] right-[18px] z-50 flex h-14 w-14 items-center justify-center rounded-full bg-brand-diag shadow-float transition-[opacity,transform,visibility] duration-300 hover:scale-[1.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 focus-visible:ring-offset-ink motion-reduce:transition-none',
        visible ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-4 opacity-0',
      )}
    >
      <WhatsApp className="h-[26px] w-[26px]" color="#060A13" aria-hidden="true" />
    </WhatsAppLink>
  );
}
