/**
 * Avisa a Bing y a los demás buscadores de IndexNow todas las páginas del sitemap publicado.
 * Uso: npm run indexnow   (después de un deploy con páginas nuevas o cambios grandes)
 * Los artículos del blog se avisan solos al guardarlos desde el panel.
 */
const SITE = 'https://lupaserviciosdigitales.com';
const KEY = '31784e675bde52d2080e09ef2443e037';

const xml = await (await fetch(`${SITE}/sitemap.xml`)).text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (urlList.length === 0) throw new Error('El sitemap no tiene direcciones.');

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(SITE).hostname, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: ${res.status} ${res.statusText} · ${urlList.length} direcciones`);
if (!res.ok) process.exit(1);
