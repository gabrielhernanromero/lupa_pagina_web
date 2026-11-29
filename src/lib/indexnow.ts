import 'server-only';

import { siteConfig } from '@/config/site';

/**
 * IndexNow: avisa a Bing (y a otros buscadores que lo usan) que una página es nueva, cambió o se borró,
 * para que la revisen enseguida en vez de esperar a encontrarla solos. ChatGPT busca en buena parte con Bing.
 * La clave es pública: el archivo public/<clave>.txt demuestra que el aviso viene del dueño del dominio.
 * Google no usa IndexNow (para Google está el sitemap en Search Console).
 */
export const INDEXNOW_KEY = '31784e675bde52d2080e09ef2443e037';

/** Solo avisa desde el sitio publicado: las pruebas locales y los preview no mandan nada. */
export async function avisarIndexNow(paths: string[]): Promise<void> {
  if (process.env.VERCEL_ENV !== 'production' || paths.length === 0) return;
  const urlList = [...new Set(paths)].map((p) => (p.startsWith('http') ? p : `${siteConfig.url}${p === '/' ? '' : p}`));
  try {
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        host: siteConfig.domain,
        key: INDEXNOW_KEY,
        keyLocation: `${siteConfig.url}/${INDEXNOW_KEY}.txt`,
        urlList,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok && res.status !== 202) console.error('[indexnow] respuesta', res.status, await res.text().catch(() => ''));
  } catch (error) {
    console.error('[indexnow] no se pudo avisar:', error);
  }
}
