#!/usr/bin/env node
/**
 * Genera las imágenes de un artículo del blog a partir de archivos HTML.
 *
 *   node scripts/blog-imagenes/generar.mjs scripts/blog-imagenes/<slug> [carpeta-de-salida] [--png]
 *
 * Cada .html de la carpeta (menos los que empiezan con _) es una imagen, y el WebP
 * sale con el mismo nombre. El tamaño se define en cada HTML con:
 *
 *   <meta name="lienzo" content="720x900@2.5">
 *
 * ancho x alto en px de CSS, y la escala (720x900@2.5 → archivo de 1800x2250).
 * Con alto "auto" (720xauto@2.5) la imagen mide lo que mida el contenido.
 * Las imágenes que van dentro del texto se diseñan a 720 px de ancho para que se lean
 * en el celular; las portadas, a 1200x675@1.3333 (1600x900).
 *
 * Con --png guarda además una copia PNG chica de cada una, para revisarlas.
 * Usa Playwright (del proyecto o de la caché de npx) y sharp (viene con Next).
 * Las fotos de las maquetas están en fotos/ (Unsplash, ver CREDITOS.txt).
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

import sharp from 'sharp';

const require = createRequire(import.meta.url);

function cargarPlaywright() {
  try {
    return require('playwright-core');
  } catch {
    // No está en el proyecto: se busca la versión más nueva en la caché de npx.
  }
  const base = path.join(os.homedir(), '.npm', '_npx');
  const candidatos = (fs.existsSync(base) ? fs.readdirSync(base) : [])
    .map((d) => path.join(base, d, 'node_modules', 'playwright-core'))
    .filter((d) => fs.existsSync(path.join(d, 'package.json')))
    .map((d) => ({ d, v: JSON.parse(fs.readFileSync(path.join(d, 'package.json'), 'utf8')).version }))
    .sort((a, b) => b.v.localeCompare(a.v, undefined, { numeric: true }));
  for (const { d } of candidatos) {
    try {
      return require(d);
    } catch {
      // probar con la siguiente
    }
  }
  throw new Error('No encontré Playwright. Corré una vez: npx -y playwright install chromium');
}

const args = process.argv.slice(2);
const conPng = args.includes('--png');
const [carpeta, salidaArg] = args.filter((a) => !a.startsWith('--'));
if (!carpeta) {
  console.error('Uso: node scripts/blog-imagenes/generar.mjs <carpeta-con-html> [carpeta-de-salida] [--png]');
  process.exit(1);
}
const entrada = path.resolve(carpeta);
const salida = path.resolve(salidaArg ?? path.join(entrada, 'salida'));
fs.mkdirSync(salida, { recursive: true });

const archivos = fs
  .readdirSync(entrada)
  .filter((f) => f.endsWith('.html') && !f.startsWith('_'))
  .sort();
if (!archivos.length) {
  console.error(`No hay archivos .html en ${entrada}`);
  process.exit(1);
}

const { chromium } = cargarPlaywright();
const browser = await chromium.launch();
let problemas = 0;

try {
  for (const archivo of archivos) {
    const ruta = path.join(entrada, archivo);
    const html = fs.readFileSync(ruta, 'utf8');
    const m = html.match(/<meta\s+name="lienzo"\s+content="(\d+)x(\d+|auto)(?:@([\d.]+))?"/);
    if (!m) {
      console.warn(`✕ ${archivo}: falta <meta name="lienzo" content="ANCHOxALTO@ESCALA">`);
      problemas++;
      continue;
    }
    const auto = m[2] === 'auto';
    const ancho = Number(m[1]);
    const escala = Number(m[3] ?? 2);
    let alto = auto ? 600 : Number(m[2]);

    const page = await browser.newPage({ viewport: { width: ancho, height: alto }, deviceScaleFactor: escala });
    await page.goto(pathToFileURL(ruta).href, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForFunction(() => [...document.images].every((img) => img.complete));
    if (auto) {
      // El lienzo crece con el contenido: se mide y se ajusta la ventana.
      await page.evaluate(() => document.documentElement.classList.add('auto'));
      alto = await page.evaluate(() => Math.ceil(document.querySelector('.lienzo').getBoundingClientRect().height));
      await page.setViewportSize({ width: ancho, height: alto });
      await page.waitForTimeout(150);
    }

    // Aviso si algo se sale del lienzo (texto cortado).
    const desborde = await page.evaluate(() => ({
      w: document.documentElement.scrollWidth,
      h: document.documentElement.scrollHeight,
    }));
    if (desborde.w > ancho || desborde.h > alto) {
      console.warn(`! ${archivo}: el contenido mide ${desborde.w}x${desborde.h} y el lienzo ${ancho}x${alto}`);
      problemas++;
    }

    const png = await page.screenshot({ type: 'png' });
    await page.close();

    const nombre = archivo.replace(/\.html$/, '');
    const destino = path.join(salida, `${nombre}.webp`);
    const info = await sharp(png).webp({ quality: 82, effort: 6 }).toFile(destino);
    if (conPng) {
      fs.mkdirSync(path.join(salida, 'revisar'), { recursive: true });
      await sharp(png).resize(1200, 1200, { fit: 'inside' }).png().toFile(path.join(salida, 'revisar', `${nombre}.png`));
    }
    console.log(`✓ ${nombre}.webp  ${info.width}x${info.height}  ${Math.round(info.size / 1024)} KB`);
  }
} finally {
  await browser.close();
}

if (problemas) {
  console.warn(`\n${problemas} imagen(es) para revisar.`);
  process.exitCode = 1;
}
