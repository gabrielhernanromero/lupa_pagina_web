# Lupa Servicios Digitales: sitio web

Home de una sola página (con anclas) para **Lupa Servicios Digitales**, más un **blog con panel propio** para escribir y publicar artículos. Objetivo único: que el visitante escriba por WhatsApp o complete el formulario.

**Producción:** https://lupaserviciosdigitales.com

## Stack

- **Next.js 16** (App Router, 100 % estático) + **React 19** + **TypeScript**
- **Tailwind CSS 3** + componentes estilo **shadcn/ui** (Radix): Sheet, Tabs, Button, Input y Textarea
- Aparición al scrollear con CSS + `IntersectionObserver` (`components/motion/`), sin librería de animación
- **lucide-react** (íconos)
- **@next/third-parties** (Google Analytics 4)
- Blog: **Supabase** (base de datos + imágenes), **Auth.js / NextAuth v5** (login del panel), **TipTap** (editor de texto) y **dnd-kit** (editor de bloques)
- Deploy en **Vercel**

## Cómo correrlo

Requiere Node 20.9 o superior.

```bash
npm install
cp .env.example .env.local   # completar NEXT_PUBLIC_GA_ID si se quiere medir en local
npm run dev                  # http://localhost:3000
```

| Script | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción (todas las rutas salen estáticas) |
| `npm run start` | Sirve el build |
| `npm run lint` | ESLint |
| `npm run typecheck` | Chequeo de tipos |
| `npm run generate:firma` | Regenera `public/firma/logo-firma.png` |
| `npm run indexnow` | Avisa a Bing (IndexNow) todas las páginas del sitemap publicado. Usarlo después de publicar páginas nuevas; los artículos se avisan solos. |

## Variables de entorno

| Variable | Uso |
| --- | --- |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp Business de Lupa en formato wa.me (`5491172634803` = 11 7263-4803). Si no está, se usa ese mismo por defecto. El número visible del sitio se arma solo a partir de este. |
| `NEXT_PUBLIC_GA_ID` | Opcional. ID de GA4 (`G-XXXXXXXXXX`); si está, tiene prioridad sobre `siteConfig.googleAnalyticsId`. Sirve para medir en local o en preview. |
| `SUPABASE_URL` | URL del proyecto de Supabase del blog. |
| `SUPABASE_PUBLISHABLE_KEY` | Clave *publishable* (o *anon* en proyectos viejos). Solo puede leer artículos publicados. |
| `SUPABASE_SECRET_KEY` | Clave *secret* (o *service_role*). **Secreta**: solo la usa el servidor detrás del login. |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | Acceso de emergencia al panel `/admin`. El equipo entra con sus propios usuarios (ver *Usuarios*). |
| `AUTH_SECRET` | Firma de la sesión del panel. Se genera con `openssl rand -base64 32`. |
| `SMTP_PASS` | Opcional. Contraseña de contacto@ para que cada consulta nueva llegue por mail (Hostinger). Sin esto, las consultas igual quedan en el panel. |

Sin las variables de Supabase el sitio funciona igual: el blog se muestra vacío y el panel avisa que falta conectarlo.

En Vercel: *Project → Settings → Environment Variables*.

## Dónde se edita cada cosa

**Ningún texto, precio ni dato de contacto está escrito dentro de los componentes.** Los artículos del blog se escriben desde `/admin`; el resto vive en:

| Archivo | Contenido |
| --- | --- |
| `src/config/site.ts` | Nombre, dominio, WhatsApp, email, redes, mensajes de WhatsApp y menú |
| `src/data/planes.ts` | Planes por categoría, notas de cada tab, precio inicial promocional (`promoInicial`), alcance de los abonos de gestión digital (`alcanceGestion`), extras y línea de vigencia de precios |
| `src/data/ejemplos-contenido.ts` | "Ejemplos de contenido incluido" de los abonos: títulos, descripciones y textos alternativos, piezas reales de clientes (`piezas`) y fotos reales para las maquetas (`fotos`) |
| `src/data/servicios.ts` | Los 4 pilares de servicio |
| `src/data/paginas-servicios.ts` | Contenido de las páginas `/servicios/...` |
| `src/data/rubros.ts` | Contenido de las páginas por rubro `/rubros/...` |
| `src/data/faq.ts` | Preguntas frecuentes (alimenta el acordeón **y** el JSON-LD `FAQPage`) |
| `src/data/casos.ts` | Casos de clientes (tarjeta de la home y página `/casos/...` con cifras, qué hicimos, hitos y capturas en `public/casos/`) y la frase de la franja de confianza |
| `src/data/home.ts` | Problemas, pasos del proceso, beneficios, equipo y opciones del formulario |

Al cambiar precios o planes se actualizan solos la página, el JSON-LD (`OfferCatalog`) y `/llms.txt`.

Formato de precios: `Intl.NumberFormat('es-AR', ARS)`. `mostrarPrecio: false` muestra "Consultar", `precio: null` muestra "A cotizar" y los planes mensuales llevan "/mes".

**Abonos de gestión digital** (Básico, Presencia Activa y Presencia Total; primera pestaña de Planes):

- `precio` es el precio inicial promocional y `precioRegular` el regular de referencia, que se muestra tachado con la etiqueta "Precio inicial promocional" (sin porcentajes de descuento). En el JSON-LD el regular va como `StrikethroughPrice`.
- `promoInicial.condicion` es la vigencia de la promoción y aparece debajo de cada precio; con `null` no se publica.
- `destacado` + `etiquetaDestacado` marcan el plan "Recomendado".
- `frecuencias` arma la tablita de cantidades por canal.
- Cada tarjeta tiene "Ejemplos de contenido incluido": miniaturas de los ejemplos del plan (`ejemplos`) que se abren en grande, con anterior/siguiente. `ejemplosDe` suma los de otro plan (Presencia Activa incluye los del Básico; Presencia Total, los de Presencia Activa) en una miniatura "+N".
- Hay dos clases de ejemplo (en `components/sections/maquetas-contenido.tsx`, sobre un lienzo fijo de 260 × 234 px que se escala con CSS):
  - **Piezas reales** de Iron Tower y Fire Vertical (publicaciones, historias, contenido educativo y el blog), con su permiso. Llevan la etiqueta "Pieza real · cliente" y la miniatura dice "Real".
  - **Maquetas** (novedad de Google, reel, planificación, historias diarias, LinkedIn y calendario), con fotos reales de trabajos adentro. Llevan "Ejemplo ilustrativo".
- Las imágenes están en `public/ejemplos/`, optimizadas. Las fotos de las maquetas son recortes sin caras, nombres ni marcas de terceros. El material original está en el Drive de Lupa (carpetas "Iron Tower/planes" y "Fire Vertical").
- Debajo de las tarjetas (home y `/servicios/marketing-contenido`) van la etapa inicial de 14 días, qué necesitamos del cliente y qué no incluye (`alcanceGestion`).

## Estructura

```
src/
  app/
    (site)/               Web pública (header, footer y botón de WhatsApp)
      page.tsx            Home (secciones + JSON-LD)
      blog/               Listado y artículos (+ imagen para redes de cada artículo)
      privacidad/         Política de privacidad
    admin/                Panel: login, artículos y plantillas
    api/                  posts, templates, upload y auth (solo para el panel)
    layout.tsx            Fuentes y metadata base
    not-found.tsx         404 propia
    sitemap.ts · robots.ts · llms.txt/route.ts
    opengraph-image.tsx · twitter-image.tsx · apple-icon.tsx · icon.svg
  proxy.ts                Redirige /admin al login si no hay sesión
  components/
    layout/      Header, footer, menú mobile, botón flotante y SiteShell
    sections/    Una sección de la home por archivo
    blog/        Cards, listado, encabezado, compartir y bloques del artículo
    admin/       Editor, editor de bloques, subida de imágenes y plantillas
    ui/          Componentes base (shadcn/ui)
    motion/      Reveal (aparición al scrollear)
    brand/       Logo, gradientes e íconos
  config/site.ts
  data/
  lib/
    blog/        Supabase, consultas, validación, limpieza de HTML, bloques y plantillas
    auth.ts      Login del panel
    whatsapp.ts, format.ts, analytics.ts, jsonld.ts, og.tsx
supabase/schema.sql      Tablas y reglas de la base del blog
scripts/generate-firma.mjs
public/firma/logo-firma.png   Logo para la firma de mail (600×180, usar a 300×90)
```

## Blog y panel `/admin`

- **Blog público:** `/blog` (listado con filtro por etiqueta) y `/blog/[slug]` (artículo). Las páginas son estáticas y se regeneran solas al guardar desde el panel.
- **Panel:** `/admin` (pide login). Desde ahí se crean, editan, publican, pasan a borrador y borran artículos.
- **Dos formas de escribir:**
  - *Texto libre:* editor con formato (títulos, listas, links, imágenes, citas).
  - *Con bloques:* portada, texto, texto + imagen, galería, carrusel, resultados, video, antes/después, testimonio y ficha del proyecto, con vista previa en vivo. Hay 10 plantillas prediseñadas y se pueden guardar plantillas propias.
- **Escribir con IA:** el panel trae un prompt listo para ChatGPT, Claude o Gemini. Se pega la respuesta y completa título, URL, resumen, etiquetas y texto.
- Las fotos se achican y pasan a WebP en el navegador antes de subirse (máx. 2000 px).
- Cada artículo tiene su imagen para redes con el título, JSON-LD `BlogPosting` + `BreadcrumbList`, y entra solo al `sitemap.xml` y a `/llms.txt`.

### Puesta en marcha (una sola vez)

**Hoy el blog vive en el proyecto `irontowerblog`** (compartido con el blog de Iron Tower) y sus variables ya están cargadas en Vercel para Production y Preview.

Todo lo del blog en Supabase lleva el prefijo `lupa_` (tablas `lupa_posts` y `lupa_post_templates`, bucket `lupa-blog-images`). Por eso puede vivir en un proyecto que ya se usa para otra cosa, como el del blog de Iron Tower, sin tocar sus tablas ni sus imágenes.

1. Elegir el proyecto de Supabase donde va a vivir el blog (uno existente o uno nuevo).
2. *SQL Editor → New query*: pegar todo `supabase/schema.sql` y tocar **Run**. Crea las tablas, las reglas de seguridad y el bucket de imágenes. Se puede correr más de una vez.
3. *Project Settings → API Keys*: copiar la clave *publishable* (o *anon*) y la *secret* (o *service_role*). La URL del proyecto está en el botón **Connect**.
4. Cargar las variables de entorno de arriba en Vercel (y en `.env.local` para trabajar en local) y volver a publicar el sitio.

### Seguridad

- La web pública lee con la clave *publishable*: por las reglas de la base solo ve artículos publicados.
- La clave *secret* da acceso a todo el proyecto de Supabase (también a lo que no es de Lupa): solo vive en las variables de entorno del servidor, nunca en el navegador.
- Todo lo que escribe pasa por la API del panel, que verifica la sesión en cada pedido, valida los datos y limpia el HTML (saca scripts, estilos y eventos).
- Las imágenes se validan por su contenido real (JPG, PNG, WebP, GIF o AVIF, hasta 4 MB).
- `/admin` y `/api` están bloqueados en `robots.txt` y el panel lleva `noindex`.

## Páginas por servicio

`/servicios/sitios-web`, `/servicios/seo-geo`, `/servicios/marketing-contenido` y `/servicios/sistemas-automatizaciones-ia`. El contenido está en `src/data/paginas-servicios.ts` (título para Google, introducción, para quién es, planes, extras y preguntas). Los planes y precios se toman de `src/data/planes.ts`, así siempre coinciden con la home. Cada página tiene JSON-LD `Service`, `BreadcrumbList` y `FAQPage`, y está en el sitemap y en `/llms.txt`.

## Páginas por rubro

`/rubros/trabajos-en-altura`, `/rubros/prevencion-de-incendios`, `/rubros/control-de-plagas` y `/rubros/mantenimiento-industrial`: lo mismo que hacemos para cualquier pyme de servicios, contado con los clientes, las búsquedas y las señales de confianza de cada rubro. El contenido está en `src/data/rubros.ts`. Para sumar un rubro alcanza con agregarlo ahí: aparece solo en el footer, en el sitemap y en `/llms.txt`. **Cada rubro tiene que tener contenido propio** (no el mismo texto con otro nombre): Google penaliza las páginas casi iguales. Después de publicar uno nuevo, correr `npm run indexnow`.

## Bandeja de consultas

El formulario de contacto (nombre, WhatsApp y qué necesita) es para quien prefiere que le escribamos nosotros: guarda cada consulta en Supabase (`lupa_consultas`) y no abre WhatsApp (desde el 08/12/2026; quien quiere escribir primero tiene los botones de WhatsApp). En `/admin/consultas` se ven todas, se responden por WhatsApp con un clic, se marcan como respondidas o archivadas y se les agrega una nota interna. Si está `SMTP_PASS`, cada consulta nueva también llega por mail. Freno de spam: campo trampa invisible, tiempo mínimo de llenado y hasta 5 envíos cada 10 minutos por conexión (sin guardar la IP).

## Usuarios

En `/admin/usuarios` se crean los usuarios del equipo (nombre, email, cargo, LinkedIn y contraseña). Cada artículo puede firmarse con un autor: el blog muestra la firma y Google recibe el autor como `Person`. Las contraseñas se guardan cifradas (scrypt) y cada persona puede cambiar la suya. Un usuario desactivado pierde el acceso al instante.

## Analítica (GA4)

GA4 se carga con el ID de `siteConfig.googleAnalyticsId` (`G-BC5Z8EG14L`, propiedad en la cuenta de Google de Gabriel; solo en el sitio publicado, así las pruebas locales y los preview de Vercel no ensucian los datos) o con `NEXT_PUBLIC_GA_ID`, que tiene prioridad. Sin ninguno de los dos, no se carga nada. El panel `/admin` nunca se mide.

Además de lo que GA4 mide solo (visitas, origen del tráfico, dispositivo, scroll al 90 %, links a otros sitios), la web manda estos eventos:

| Evento | Cuándo | Parámetros |
| --- | --- | --- |
| `click_whatsapp` | Clic en cualquier botón de WhatsApp | `origen`: `header` · `hero` · `plan` · `casos` · `footer` · `flotante` · `formulario` · `contacto` · `404` · `blog` · `blog_medio` · `servicio` · `rubro` (y `plan`, `servicio` o `rubro` según de dónde viene) |
| `form_start` | Primera vez que se toca un campo del formulario | — |
| `form_error` | Se intentó enviar con un campo mal | `campo` |
| `submit_form` | Formulario enviado | `necesidad` |
| `view_plan_tab` | Cambio de pestaña en Planes | `tab` |
| `view_ejemplo` | Se abre en grande un ejemplo de contenido de un plan | `plan`, `texto` (el ejemplo) |
| `faq_open` | Se abre una pregunta frecuente | `pregunta` |
| `view_section` | La visita llega a una sección (home y páginas de servicio) | `seccion` (el id: `servicios`, `planes`, `casos`, `contacto`…) |
| `view_cta` | Se ve un llamado a la acción | `cta`: `blog` o `servicio-<id>` |
| `click_link` | Clic en un link (no WhatsApp) | `tipo` (`interno`, `externo`, `ancla`, `email`, `telefono`), `texto`, `destino`, `zona` (`articulo`, `contenido`, `menu`, `footer`) |
| `read_progress` | Se leyó el 25, 50, 75 y 100 % de un artículo | `slug`, `percent` |
| `read_section` | El lector llega a un subtítulo (h2) del artículo | `slug`, `seccion`, `orden` |
| `read_time` | 15 s, 30 s, 1, 2, 5 y 10 min de lectura con la pestaña a la vista | `slug`, `segundos` |
| `share` | Se comparte un artículo | `method` (`whatsapp`, `linkedin`, `copiar`), `slug` |
| `filter_blog` | Filtro por etiqueta en `/blog` | `etiqueta` |
| `page_not_found` | Alguien llega a una página que no existe | `ruta`, `desde` |

En la *Medición mejorada* del flujo web, **"Interacciones con formularios" va apagada**: GA4 mandaría su propio `form_start` y se contaría doble con el de la web. Lo demás (vistas, desplazamientos, clics de salida, búsquedas, videos, descargas) queda prendido.

Para medir un elemento nuevo, alcanza con `data-medir-vista="nombre"` en cualquier elemento: cuando se ve, manda `view_cta` con ese nombre.

### Configuración en GA4 (una sola vez)

Estado al 30/11/2026: hecho todo menos el tráfico interno. Retención de eventos y usuarios en 14 meses; `click_whatsapp` y `submit_form` como eventos clave (contados una vez por sesión, sin valor); las 22 dimensiones creadas con nombre en castellano (Artículo = `slug`, Origen WhatsApp = `origen`, Porcentaje leído = `percent`, Sección vista = `seccion`, Llamado a la acción = `cta`, etc.); vínculo con la propiedad de dominio de Search Console. Google signals, apagado.


1. *Administrar → Eventos*: marcar `click_whatsapp` y `submit_form` como **eventos clave** (son las consultas).
2. *Administrar → Definiciones personalizadas → Crear dimensión personalizada* (alcance **Evento**), una por parámetro: `origen`, `plan`, `servicio`, `rubro`, `tab`, `necesidad`, `campo`, `pregunta`, `seccion`, `orden`, `cta`, `tipo`, `texto`, `destino`, `zona`, `slug`, `percent`, `segundos`, `method`, `etiqueta`, `ruta`, `desde`. Sin esto, los parámetros no aparecen en los informes (y no se recuperan para atrás).
3. *Administrar → Flujos de datos → Web → Configurar etiqueta → Definir el tráfico interno*: cargar la IP de la oficina y de las casas del equipo, y activar el filtro, para no medirse a sí mismos.
4. *Administrar → Vínculos con productos → Search Console*: vincular la propiedad de `lupaserviciosdigitales.com` para ver con qué búsquedas de Google llega cada página.

## SEO / GEO

- Un solo `<h1>`, `lang="es-AR"`, canonical, Open Graph y Twitter con imagen 1200×630.
- JSON-LD: `ProfessionalService` + `OfferCatalog`, un `Service` por pilar y `FAQPage`.
- `robots.txt` permite Googlebot, Bingbot, GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot y Google-Extended (bloquea `/admin`).
- Todo el contenido está en el HTML estático, incluidos los planes de todos los tabs y las respuestas del FAQ, para que lo lean los buscadores con IA que no ejecutan JavaScript.
- El `<h1>` de la home dice qué hacemos ("Páginas web, SEO y marketing para pymes de servicios") y el lema va como título grande dentro del mismo `<h1>`.
- **Enlaces internos al blog:** la home muestra los 3 últimos artículos y cada página de servicio los de sus etiquetas (`etiquetasBlog` en `data/paginas-servicios.ts`); si no hay del tema, los más nuevos. Al publicar desde el panel se regeneran solas.
- **IndexNow:** al publicar, editar o borrar un artículo publicado se avisa a Bing y a los demás buscadores de IndexNow (`lib/indexnow.ts`, solo desde el sitio publicado). La clave está en `public/<clave>.txt`. ChatGPT busca en buena parte con Bing, por eso suma para GEO. Google no usa IndexNow: para Google está el sitemap en Search Console.
- Las imágenes dentro del texto de los artículos se cargan al acercarse y en el tamaño de cada pantalla (`lib/blog/imagenes-html.ts`).

## Decisiones respecto del handoff

- **Next.js 16 en lugar de 14:** la rama 14 ya no tiene soporte y `npm audit` le marca vulnerabilidades críticas que solo se corrigen en 16.x. El código usa el mismo App Router.
- **Acordeón del FAQ propio** en vez del de shadcn: el de Radix no renderiza las respuestas cerradas, y para GEO tienen que estar en el HTML.
- **`/llms.txt` como ruta generada** (sale estática en el build) en vez de un archivo en `public/`: así nunca queda con precios viejos.
- Los **links pendientes** (LinkedIn/Instagram de Lupa y LinkedIn de Priscila) no se muestran mientras estén en `null`, para no publicar links rotos.
- Los inputs del formulario usan 16 px en mobile (15 px desde 640 px) para que iOS no haga zoom al tocar un campo.

## Pendientes

- [x] Apellido de Priscila (Pachilla) en `src/data/home.ts`
- [ ] `[LINKEDIN_PRISCILA]` en `src/data/home.ts` (`linkedin`)
- [ ] `[LINKEDIN_LUPA]` e `[INSTAGRAM_LUPA]` en `src/config/site.ts` (`redes`)
- [x] Vigencia de precios en `src/data/planes.ts` (`vigenciaPrecios`): precios finales, vigentes actualmente
- [ ] Cuántos meses dura el precio inicial promocional de los abonos (`promoInicial.condicion` en `src/data/planes.ts`; hoy dice "los primeros meses")
- [ ] Criterio de inicio y facturación del abono durante los 14 días de la etapa inicial
- [x] Piezas y fotos reales de Iron Tower y Fire Vertical en los ejemplos de los planes (con permiso de las dos empresas)
- [ ] Tipo de factura en "¿Cómo se paga?" (`src/data/faq.ts`) cuando Lupa sea monotributista
- [ ] Revisar el texto de `/privacidad` (es un borrador base)
- [ ] Fotos del equipo (hoy son avatares con iniciales): una foto cuadrada por persona (mínimo 300 × 300 px) en `public/equipo/` y su ruta en el campo `foto` de cada integrante en `src/data/home.ts` (por ejemplo `foto: '/equipo/gabriel.jpg'`). Con eso reemplaza sola las iniciales
- [ ] Logo de Iron Tower (con permiso)
- [x] ID de GA4 en `siteConfig.googleAnalyticsId` (cuenta de Gabriel)
- [x] Configuración de GA4 (retención 14 meses, eventos clave, 22 dimensiones, vínculo con Search Console)
- [x] Search Console (propiedad de dominio, TXT en Hostinger) con sitemap enviado, y Bing Webmaster importado
- [ ] Tráfico interno en GA4 (IPs del equipo), opcional
- [ ] Probar el formulario de contacto en la web publicada y confirmar que llega el aviso a contacto@ (hace falta `SMTP_PASS` en Vercel). Desde el 08/12 el formulario ya no abre WhatsApp: si el mail no llega, la consulta solo queda en la bandeja del panel
- [ ] Testimonio de Iron Tower: una o dos frases textuales del dueño, con nombre, cargo y permiso, en `testimonio` de `src/data/casos.ts` (se muestra solo cuando está cargado)
- [ ] Segundo caso (Fire Vertical): permiso para mostrarlo como caso y un resultado concreto con fecha
- [ ] Perfil de Negocio de Lupa en Google, y pedirles reseñas a Iron Tower y Fire Vertical

## Fase 2

- ✅ Blog y panel `/admin` (Supabase + NextAuth v5 + TipTap).
- ✅ Páginas por servicio, bandeja de consultas y usuarios del panel.
- Carpeta reservada, sin páginas ni links visibles: `/casos/[slug]`.
