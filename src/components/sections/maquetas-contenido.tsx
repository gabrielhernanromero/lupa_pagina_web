import Image from 'next/image';
import { Check, Heart, MessageCircle, Play, Repeat2, Send } from 'lucide-react';

import { fotos, piezas, type TipoEjemplo } from '@/data/ejemplos-contenido';
import { cn } from '@/lib/utils';

/**
 * Ejemplos de los formatos de cada abono: piezas reales de clientes (con su permiso)
 * y maquetas con fotos reales de trabajos adentro.
 * Cada una se dibuja en un lienzo fijo de ANCHO × ALTO px y se escala con CSS al ancho
 * donde se muestre (miniatura en la tarjeta o vista ampliada), así el texto queda nítido.
 * Los títulos y textos alternativos están en data/ejemplos-contenido.ts.
 */
const ANCHO = 260;
const ALTO = 234;

export function Maqueta({ tipo, alt, className }: { tipo: TipoEjemplo; alt: string; className?: string }) {
  const Dibujo = maquetas[tipo];
  return (
    <div
      role="img"
      aria-label={alt}
      className={cn('relative w-full overflow-hidden bg-ink', className)}
      style={{ aspectRatio: `${ANCHO} / ${ALTO}`, containerType: 'inline-size' }}
    >
      <div
        className="absolute left-0 top-0 origin-top-left p-3.5"
        // tan(atan2(a, b)) da a / b sin unidades: escala el lienzo al ancho del contenedor.
        style={{ width: ANCHO, height: ALTO, transform: `scale(tan(atan2(100cqw, ${ANCHO}px)))` }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-12 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(45,212,191,0.12),transparent_70%)]"
        />
        <div className="relative h-full">
          <Dibujo />
        </div>
      </div>
    </div>
  );
}

// ── Piezas comunes ─────────────────────────────────────

/** Foto real dentro de una maqueta: llena su contenedor y se recorta al centro. */
function Foto({ src, className }: { src: string; className?: string }) {
  return (
    <span className={cn('relative block h-full w-full overflow-hidden', className)}>
      <Image src={src} alt="" fill sizes="(max-width: 640px) 70vw, 400px" className="object-cover" />
    </span>
  );
}

/** Pieza real: la imagen tal cual la hizo Lupa para el cliente. */
interface Pieza {
  src: string;
  ancho: number;
  alto: number;
  cliente: string;
}

function iniciales(nombre: string): string {
  return nombre
    .split(/\s+/)
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

/** Barra con avatar y nombre, como encabezado de una publicación. */
function Perfil({ detalle, nombre = 'Tu empresa' }: { detalle: string; nombre?: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-diag text-[8px] font-bold text-ink">
        {iniciales(nombre)}
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="truncate text-[10.5px] font-semibold leading-tight text-title">{nombre}</span>
        <span className="truncate text-[9px] leading-tight text-muted">{detalle}</span>
      </span>
    </div>
  );
}

// ── Maquetas ───────────────────────────────────────────

function GoogleNovedad() {
  const galeria = [fotos.incendio, fotos.matafuego, fotos.equipoAltura, fotos.equipos];
  return (
    <div className="flex h-full flex-col gap-2 rounded-[10px] border border-line bg-surface-2 p-2.5">
      <Perfil detalle="Novedad en la ficha de Google · Hace 2 días" />
      <div className="flex gap-2.5 rounded-lg border border-line bg-ink/50 p-1.5">
        <div className="h-[70px] w-[86px] shrink-0 overflow-hidden rounded-md">
          <Foto src={fotos.incendio} />
        </div>
        <div className="flex min-w-0 flex-col gap-[3px]">
          <span className="text-[10px] font-semibold leading-[1.2] text-title">Capacitación contra incendios para brigadistas</span>
          <span className="line-clamp-2 text-[8.5px] leading-[1.3] text-body">
            Práctica con fuego real y cámara térmica, con el equipo de seguridad completo.
          </span>
          <span className="mt-auto self-start whitespace-nowrap rounded-full bg-sky/15 px-1.5 py-[1px] text-[7.5px] font-semibold text-sky">
            Más información
          </span>
        </div>
      </div>
      <div className="mt-auto flex flex-col gap-1">
        <span className="text-[8px] font-semibold uppercase tracking-[0.08em] text-muted">Galería de fotos de la empresa</span>
        <div className="grid grid-cols-4 gap-1">
          {galeria.map((src) => (
            <div key={src} className="aspect-[4/3] overflow-hidden rounded-[3px]">
              <Foto src={src} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Publicación real en un marco de feed (Instagram / Facebook). */
function PostReal({ pieza, ancho }: { pieza: Pieza; ancho: number }) {
  return (
    <div className="flex shrink-0 flex-col overflow-hidden rounded-[9px] border border-line bg-surface-2" style={{ width: ancho }}>
      <div className="flex items-center gap-1.5 px-1.5 py-1">
        <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-white/90 text-[5.5px] font-bold text-ink">
          {iniciales(pieza.cliente)}
        </span>
        <span className="truncate text-[7.5px] font-semibold text-title">{pieza.cliente}</span>
      </div>
      <div className="relative aspect-[4/5] w-full">
        <Image src={pieza.src} alt="" fill sizes="(max-width: 640px) 60vw, 320px" className="object-cover" />
      </div>
      <div className="flex items-center gap-1.5 px-1.5 py-1 text-muted">
        <Heart className="h-2.5 w-2.5" />
        <MessageCircle className="h-2.5 w-2.5" />
        <Send className="h-2.5 w-2.5" />
      </div>
    </div>
  );
}

function PublicacionesReales() {
  return (
    <div className="flex h-full items-center justify-center gap-2">
      {piezas.publicaciones.map((p) => (
        <PostReal key={p.src} pieza={p} ancho={110} />
      ))}
    </div>
  );
}

function EducativoReal() {
  return (
    <div className="flex h-full items-center justify-center">
      <PostReal pieza={piezas.educativo} ancho={128} />
    </div>
  );
}

function Historia({
  className,
  children,
  activa = 0,
}: {
  className?: string;
  children: React.ReactNode;
  activa?: number;
}) {
  return (
    <div
      className={cn(
        'relative flex aspect-[9/16] h-full shrink-0 flex-col overflow-hidden rounded-lg border border-line-strong bg-[#10243A]',
        className,
      )}
    >
      {children}
      <div className="absolute inset-x-1.5 top-1.5 z-10 flex gap-0.5">
        {[0, 1, 2].map((i) => (
          <span key={i} className={cn('h-[2px] flex-1 rounded-full', i <= activa ? 'bg-white/85' : 'bg-white/30')} />
        ))}
      </div>
    </div>
  );
}

function HistoriasReales() {
  return (
    <div className="flex h-full items-center justify-center gap-2.5">
      {piezas.historias.map((h, i) => (
        <Historia key={h.src} activa={i}>
          <Image src={h.src} alt="" fill sizes="(max-width: 640px) 50vw, 240px" className="object-cover" />
          <span className="absolute left-1.5 top-3.5 z-10 flex items-center gap-1">
            <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-white/90 text-[5px] font-bold text-ink">
              {iniciales(h.cliente)}
            </span>
            <span className="text-[6.5px] font-semibold text-white [text-shadow:0_1px_2px_rgba(0,0,0,.6)]">{h.cliente}</span>
          </span>
        </Historia>
      ))}
    </div>
  );
}

function Reel() {
  return (
    <div className="flex h-full items-center justify-center gap-4">
      <Historia className="shadow-float">
        <Foto src={fotos.incendio} className="absolute inset-0" />
        <span className="absolute left-1.5 top-3.5 text-[6.5px] font-bold uppercase tracking-[0.06em] text-white [text-shadow:0_1px_2px_rgba(0,0,0,.6)]">
          Reel · 20–30 s
        </span>
        <span className="absolute left-1/2 top-[40%] flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-ink/70">
          <Play className="h-3 w-3 fill-title text-title" />
        </span>
        <span className="absolute inset-x-1.5 bottom-3 rounded bg-[#0E5A66]/90 px-1 py-1 text-center text-[6.5px] font-semibold leading-[1.25] text-title">
          Capacitación contra incendios
        </span>
      </Historia>
      <ul className="m-0 flex list-none flex-col gap-2 p-0">
        {['Tus videos', 'Edición', 'Textos en pantalla'].map((paso) => (
          <li key={paso} className="flex items-center gap-1.5 text-[10px] font-medium text-list">
            <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-teal/15">
              <Check className="h-2.5 w-2.5 text-teal" strokeWidth={3} />
            </span>
            {paso}
          </li>
        ))}
      </ul>
    </div>
  );
}

function BlogReal() {
  const b = piezas.blog;
  return (
    <div className="flex h-full items-center">
      <div className="w-full overflow-hidden rounded-[10px] border border-line bg-surface-2">
        <div className="flex items-center gap-1 border-b border-line px-2 py-1.5">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-1.5 w-1.5 rounded-full bg-white/20" />
          ))}
          <span className="ml-1.5 truncate rounded-full bg-ink/70 px-2 py-[1px] text-[7.5px] text-muted">{b.ruta}</span>
        </div>
        <div className="relative aspect-[16/10] w-full">
          <Image src={b.src} alt="" fill sizes="(max-width: 640px) 80vw, 480px" className="object-cover object-top" />
        </div>
      </div>
    </div>
  );
}

type Canal = 'redes' | 'google' | 'blog' | 'linkedin';

const canales: Record<Canal, { label: string; clase: string }> = {
  redes: { label: 'Instagram y Facebook', clase: 'bg-teal' },
  google: { label: 'Google', clase: 'bg-sky' },
  blog: { label: 'Blog', clase: 'bg-list' },
  linkedin: { label: 'LinkedIn', clase: 'border border-sky bg-transparent' },
};

function Planificacion() {
  const filas: { dia: string; formato: string; canal: Canal }[] = [
    { dia: 'Lun', formato: 'Novedad: trabajo de la semana', canal: 'google' },
    { dia: 'Mar', formato: 'Historias: equipo en obra', canal: 'redes' },
    { dia: 'Mié', formato: 'Carrusel educativo', canal: 'redes' },
    { dia: 'Jue', formato: 'Artículo con SEO', canal: 'blog' },
    { dia: 'Vie', formato: 'Reel: antes y después', canal: 'redes' },
  ];
  return (
    <div className="flex h-full flex-col justify-center gap-1.5 rounded-[10px] border border-line bg-surface-2 p-2.5">
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-[10px] font-semibold text-title">Semana 2</span>
        <span className="truncate text-[8px] text-muted">Objetivo: mostrar especialidades</span>
      </div>
      {filas.map((f) => (
        <div key={f.dia} className="flex items-center gap-2 rounded-md bg-ink/60 px-1.5 py-1">
          <span className="w-6 shrink-0 text-[8.5px] font-bold text-teal">{f.dia}</span>
          <span className="min-w-0 flex-1 truncate text-[9px] text-list">{f.formato}</span>
          <span className={cn('h-2 w-2 shrink-0 rounded-full', canales[f.canal].clase)} />
        </div>
      ))}
    </div>
  );
}

function GrillaHistorias() {
  const dias = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
  // Original (lleno) o adaptación de una publicación del feed (con borde).
  const patron = ['o', 'a', 'o', 'o', 'o', 'a', 'a', 'o', 'o', 'o', 'a', 'o', 'o', 'o', 'a', 'a', 'o', 'o', 'o', 'a', 'o'];
  return (
    <div className="flex h-full flex-col gap-2">
      <div className="grid flex-1 grid-cols-7 gap-1.5">
        {dias.map((d, i) => (
          <div key={i} className="flex flex-col items-center gap-1">
            <span className="text-[8.5px] font-semibold text-muted">{d}</span>
            {[0, 1, 2].map((j) => (
              <span
                key={j}
                className={cn(
                  'w-full flex-1 rounded-[4px]',
                  patron[i * 3 + j] === 'o' ? 'bg-gradient-to-b from-teal/70 to-sky/40' : 'border border-teal/50 bg-teal/[0.06]',
                )}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-x-3 gap-y-1 text-[8.5px] text-body">
        <span className="flex items-center gap-1">
          <span className="h-2 w-2 rounded-[2px] bg-gradient-to-b from-teal/70 to-sky/40" /> Original
        </span>
        <span className="flex items-center gap-1">
          <Repeat2 className="h-2.5 w-2.5 text-teal" /> Adaptación del feed
        </span>
      </div>
    </div>
  );
}

function LinkedInPost() {
  return (
    <div className="flex h-full flex-col gap-2 rounded-[10px] border border-line bg-surface-2 p-2.5">
      <Perfil detalle="Página de empresa · LinkedIn" />
      <span className="text-[9px] leading-[1.35] text-list">
        Antes de cada trabajo revisamos el equipo: matafuegos, botiquín y señalización, listos para salir…
      </span>
      <div className="min-h-0 flex-1 overflow-hidden rounded-md">
        <Foto src={fotos.equipos} />
      </div>
      <div className="flex items-center justify-between px-1 text-muted">
        <Heart className="h-3 w-3" />
        <MessageCircle className="h-3 w-3" />
        <Repeat2 className="h-3 w-3" />
        <Send className="h-3 w-3" />
      </div>
    </div>
  );
}

function Calendario() {
  // Canales de cada día del mes (35 celdas: arranca un miércoles).
  const plan: Canal[][] = Array.from({ length: 35 }, (_, i) => {
    const dia = i - 1;
    if (dia < 1 || dia > 31) return [];
    const semana = i % 7;
    const c: Canal[] = ['google'];
    if (semana !== 6) c.push('redes');
    if (semana === 3) c.push('blog');
    if (semana === 1) c.push('linkedin');
    return c;
  });
  return (
    <div className="flex h-full flex-col gap-1.5">
      <div className="grid grid-cols-7 gap-[3px] text-center text-[7.5px] font-semibold text-muted">
        {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d, i) => (
          <span key={i}>{d}</span>
        ))}
      </div>
      <div className="grid flex-1 grid-cols-7 grid-rows-5 gap-[3px]">
        {plan.map((c, i) => (
          <div
            key={i}
            className={cn('flex flex-col gap-[3px] rounded-[3px] px-[3px] py-[2px]', c.length ? 'bg-surface-2' : 'bg-transparent')}
          >
            {c.length > 0 && <span className="text-[6.5px] leading-none text-muted">{i - 1}</span>}
            <span className="flex flex-wrap gap-[2px]">
              {c.map((canal) => (
                <span key={canal} className={cn('h-[5px] w-[5px] rounded-full', canales[canal].clase)} />
              ))}
            </span>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-x-2.5 gap-y-0.5 text-[8px] text-body">
        {(Object.keys(canales) as Canal[]).map((k) => (
          <span key={k} className="flex items-center gap-1">
            <span className={cn('h-[6px] w-[6px] rounded-full', canales[k].clase)} />
            {canales[k].label}
          </span>
        ))}
      </div>
    </div>
  );
}

const maquetas: Record<TipoEjemplo, () => React.ReactNode> = {
  'google-novedad': GoogleNovedad,
  publicacion: PublicacionesReales,
  historias: HistoriasReales,
  reel: Reel,
  'contenido-educativo': EducativoReal,
  'articulo-blog': BlogReal,
  planificacion: Planificacion,
  'grilla-historias': GrillaHistorias,
  linkedin: LinkedInPost,
  calendario: Calendario,
};
