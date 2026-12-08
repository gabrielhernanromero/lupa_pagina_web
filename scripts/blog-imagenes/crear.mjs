#!/usr/bin/env node
/**
 * Arma los HTML de las imágenes de un artículo a partir de su lista de imágenes.
 *
 *   node scripts/blog-imagenes/crear.mjs scripts/blog-imagenes/<slug>
 *
 * La carpeta tiene un imagenes.mjs que exporta una lista:
 *   export default [{ nombre, lienzo: '720xauto@2.5', estilo?: 'css extra', datos: { ...ver plantillas.js } }]
 * Después se generan los WebP con generar.mjs.
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const carpeta = path.resolve(process.argv[2] ?? '');
const lista = (await import(pathToFileURL(path.join(carpeta, 'imagenes.mjs')).href + `?t=${Date.now()}`)).default;

for (const img of lista) {
  const json = JSON.stringify(img.datos).replace(/<\//g, '<\\/');
  const html = `<!doctype html><html lang="es"><head><meta charset="utf-8">
<meta name="lienzo" content="${img.lienzo || '720xauto@2.5'}">
<link rel="stylesheet" href="../base.css"><script src="../plantillas.js"></script>${img.estilo ? `\n<style>${img.estilo}</style>` : ''}
</head><body>
<script type="application/json" id="imagen">${json}</script>
</body></html>
`;
  fs.writeFileSync(path.join(carpeta, `${img.nombre}.html`), html);
  console.log(`✓ ${img.nombre}.html`);
}
