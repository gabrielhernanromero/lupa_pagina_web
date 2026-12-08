import { siteConfig } from '@/config/site';

/** Caracteres que Google suele mostrar del título antes de cortarlo con "…". */
const LARGO_TITULO = 60;

/**
 * Título para la pestaña y para Google. La marca se suma solo si entra:
 * primero el nombre completo, si no "Lupa", y si tampoco entra, el título solo
 * (Google igual muestra el nombre del sitio arriba del resultado).
 */
export function tituloSeo(titulo: string): { absolute: string } {
  for (const marca of [siteConfig.name, siteConfig.shortName]) {
    const completo = `${titulo} | ${marca}`;
    if (completo.length <= LARGO_TITULO) return { absolute: completo };
  }
  return { absolute: titulo };
}
