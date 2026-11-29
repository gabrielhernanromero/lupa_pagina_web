/**
 * Las imágenes que van dentro del texto de un artículo son <img> comunes (vienen del editor).
 * Acá se les agrega carga diferida y, si están en Supabase, tamaños para cada pantalla
 * a través del optimizador de Next (/_next/image), igual que las imágenes de los bloques.
 * Sin esto, en el celular se bajaba la imagen de 1600 px aunque se viera de 340.
 */

/** Anchos del optimizador de Next (deviceSizes por defecto). */
const ANCHOS = [640, 828, 1080, 1200, 1920];
/** El texto de un artículo mide como máximo 760 px (con 24 px de margen a cada lado en el celular). */
const SIZES = '(max-width: 808px) calc(100vw - 48px), 760px';

function esDeSupabase(src: string): boolean {
  try {
    const { protocol, hostname, pathname } = new URL(src);
    return protocol === 'https:' && hostname.endsWith('.supabase.co') && pathname.startsWith('/storage/v1/object/public/');
  } catch {
    return false;
  }
}

function urlOptimizada(src: string, ancho: number): string {
  return `/_next/image?url=${encodeURIComponent(src)}&amp;w=${ancho}&amp;q=75`;
}

function desescapar(v: string): string {
  return v.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
}

export function optimizarImagenesHtml(html: string): string {
  if (!html.includes('<img')) return html;
  return html.replace(/<img\b([^>]*?)\s*\/?>/gi, (tag, attrs: string) => {
    if (/\bsrcset=/i.test(attrs)) return tag; // ya optimizada
    let extra = '';
    if (!/\bloading=/i.test(attrs)) extra += ' loading="lazy"';
    if (!/\bdecoding=/i.test(attrs)) extra += ' decoding="async"';

    const src = desescapar(attrs.match(/\bsrc="([^"]*)"/i)?.[1] ?? '');
    if (src && esDeSupabase(src)) {
      const ancho = Number(attrs.match(/\bwidth="(\d+)"/i)?.[1]) || Infinity;
      // Sin agrandar: hasta el primer ancho que cubre el original.
      const anchos = ANCHOS.filter((w, i) => w <= ancho || ANCHOS[i - 1] < ancho);
      const srcset = anchos.map((w) => `${urlOptimizada(src, w)} ${w}w`).join(', ');
      const base = urlOptimizada(src, anchos.includes(1080) ? 1080 : anchos[anchos.length - 1]);
      attrs = attrs.replace(/\bsrc="[^"]*"/i, `src="${base}"`);
      extra += ` srcset="${srcset}" sizes="${SIZES}"`;
    }
    return `<img${attrs}${extra} />`;
  });
}
