export type OrigenWhatsApp =
  | 'header'
  | 'hero'
  | 'plan'
  | 'casos'
  | 'footer'
  | 'flotante'
  | 'formulario'
  /** Link "Abrí el chat de WhatsApp" al lado del formulario. */
  | 'contacto'
  | '404'
  | 'blog'
  /** Recuadro a mitad de los artículos. */
  | 'blog_medio'
  | 'servicio'
  | 'rubro';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Al navegar entre páginas, la nueva arranca un instante con el scroll de la anterior.
 * Lo que mide "hasta dónde llegó" espera estos milisegundos para no contar de más.
 */
export const ESPERA_AL_NAVEGAR = 400;

/** GA4 corta los valores de los parámetros en 100 caracteres: mejor cortarlos acá, prolijos. */
const MAX_VALOR = 100;

/** GA4 se carga después de que la página es interactiva: lo que pase antes se guarda y se manda apenas cargue. */
const pendientes: Array<[string, Record<string, string>]> = [];
let reintentos = 0;
let esperando = false;

function vaciarPendientes() {
  esperando = false;
  if (typeof window.gtag === 'function') {
    for (const [name, params] of pendientes.splice(0)) window.gtag('event', name, params);
    reintentos = 0;
    return;
  }
  // Sin GA configurado nunca va a cargar: después de ~10 s se descarta la cola.
  if (++reintentos > 20) {
    pendientes.length = 0;
    return;
  }
  esperando = true;
  setTimeout(vaciarPendientes, 500);
}

/** Envía un evento a GA4. Sin GA configurado, no hace nada. */
export function trackEvent(name: string, params: Record<string, string> = {}): void {
  if (typeof window === 'undefined') return;
  const clean: Record<string, string> = {};
  for (const [k, v] of Object.entries(params)) clean[k] = v.slice(0, MAX_VALOR);

  if (typeof window.gtag === 'function' && pendientes.length === 0) {
    window.gtag('event', name, clean);
    return;
  }
  pendientes.push([name, clean]);
  if (!esperando) vaciarPendientes();
}

/** Texto visible de un elemento, en una línea. */
export function textoDe(el: Element): string {
  return (el.getAttribute('aria-label') || el.textContent || '').replace(/\s+/g, ' ').trim();
}
