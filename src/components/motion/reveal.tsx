import type { CSSProperties } from 'react';

interface RevealProps {
  /** Posición en la cascada: cada ítem espera 80 ms más que el anterior. */
  index?: number;
  as?: 'div' | 'li' | 'article' | 'p';
  className?: string;
  style?: CSSProperties;
  children: React.ReactNode;
}

/**
 * Aparición al scrollear: opacity 0→1 y translateY 24px→0 en 0,6 s.
 * Es solo CSS (globals.css) más un observador mínimo (RevealObserver, en el layout) que agrega
 * la clase `is-visible`: no carga ninguna librería de animación.
 * Con prefers-reduced-motion o sin JavaScript, el contenido se muestra directo.
 */
export function Reveal({ index = 0, as: Tag = 'div', className, style, children }: RevealProps) {
  return (
    <Tag
      data-reveal=""
      className={className}
      style={index ? ({ ...style, '--reveal-delay': `${index * 80}ms` } as CSSProperties) : style}
    >
      {children}
    </Tag>
  );
}
