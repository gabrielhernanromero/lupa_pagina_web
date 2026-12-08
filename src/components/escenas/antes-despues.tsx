import Image from 'next/image';
import { Check, Lock, MapPin, Play, Sparkles, Star, X } from 'lucide-react';

import { Comparador } from '@/components/escenas/comparador';
import { Lienzo } from '@/components/escenas/lienzo';
import { WebEjemploCelular } from '@/components/escenas/web-ejemplo';
import { fotos } from '@/data/ejemplos-contenido';
import { brasaCero } from '@/data/empresas-ejemplo';
import type { IconoServicio } from '@/data/servicios';
import { cn } from '@/lib/utils';

/**
 * Antes y después de cada servicio, para el comparador de las páginas de servicios.
 * Las dos escenas de cada par se dibujan en el mismo lienzo y con los elementos en el mismo
 * lugar, así la barra compara lo mismo de los dos lados. Son ejemplos inventados.
 */
const ANCHO = 420;
const ALTO = 300;

function Nota({ bien, className, children }: { bien?: boolean; className?: string; children: React.ReactNode }) {
  return (
    <span
      className={cn(
        'absolute flex max-w-[118px] items-center gap-1.5 rounded-[10px] border bg-surface px-2 py-1.5 text-[10.5px] font-medium leading-[1.25] text-list shadow-mock',
        bien ? 'border-teal/35' : 'border-danger/35',
        className,
      )}
    >
      <span className={cn('flex h-4 w-4 shrink-0 items-center justify-center rounded-full', bien ? 'bg-teal/15' : 'bg-danger/15')}>
        {bien ? <Check className="h-2.5 w-2.5 text-teal" strokeWidth={3} /> : <X className="h-2.5 w-2.5 text-danger" strokeWidth={3} />}
      </span>
      {children}
    </span>
  );
}

function Telefono({ children }: { children: React.ReactNode }) {
  return (
    <div className="absolute left-[125px] top-[14px] flex h-[272px] w-[170px] flex-col overflow-hidden rounded-[24px] border-[6px] border-[#1B2436] bg-white shadow-mock">
      {children}
    </div>
  );
}

// ── Sitios web ─────────────────────────────────────────

/** Barra de direcciones: el dominio queda en el mismo lugar en el antes y en el después. */
function BarraCelular({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex h-[17px] shrink-0 items-center bg-[#EEF0F3] px-2">
      {children}
      <span className="absolute left-[54px] text-[7px] text-[#555]">brasacero.com.ar</span>
    </div>
  );
}

function WebAntes() {
  return (
    <div className="relative h-full">
      <Telefono>
        <BarraCelular>
          <span className="text-[6.5px] font-bold text-[#B91C1C]">No seguro</span>
        </BarraCelular>
        <div className="w-[300px] shrink-0 font-serif text-[#222]">
          <div className="bg-[#1E3A8A] px-2 py-1.5">
            <span className="block text-[11px] font-bold tracking-[0.04em] text-[#FDE68A]">BRASA CERO S.R.L.</span>
            <span className="flex gap-2 text-[6px] text-white underline">
              <span>Inicio</span>
              <span>Quiénes somos</span>
              <span>Servicios</span>
              <span>Galería</span>
              <span>Contáctenos</span>
            </span>
          </div>
          <div className="bg-[#CBD5E1] px-2 py-4 text-center text-[12px] font-bold italic text-[#1E3A8A]">
            ¡Bienvenidos a nuestro sitio web!
          </div>
          <div className="grid grid-cols-3 gap-1.5 px-2 py-2 text-[5.5px] leading-[1.35] text-[#444]">
            <span>
              Somos una empresa con más de 20 años de trayectoria en el rubro de la seguridad contra incendios, brindando
              soluciones integrales a nuestros clientes.
            </span>
            <span>
              Contamos con personal idóneo y equipamiento de primera línea para atender cada necesidad con la mayor seriedad y
              responsabilidad.
            </span>
            <span>
              Para consultas comuníquese al teléfono de nuestras oficinas de lunes a viernes en el horario de 9 a 17 hs.
            </span>
          </div>
          <div className="px-2 pb-1 text-[5.5px] text-[#1E3A8A] underline">Ver catálogo completo (PDF)</div>
          <div className="px-2 text-[5.5px] text-[#666]">© 2014 Todos los derechos reservados</div>
        </div>
      </Telefono>
      <Nota className="left-1.5 top-[78px]">La letra no se lee</Nota>
      <Nota className="left-1.5 top-[178px]">Dice «No seguro»</Nota>
      <Nota className="right-1.5 top-[108px]">Se corta a los costados</Nota>
      <Nota className="right-1.5 top-[208px]">Sin botón de WhatsApp</Nota>
    </div>
  );
}

function WebDespues() {
  return (
    <div className="relative h-full">
      <Telefono>
        <BarraCelular>
          <Lock className="h-2 w-2 text-[#555]" strokeWidth={2.6} />
        </BarraCelular>
        <div className="h-[178px] w-[113px] origin-top-left scale-[1.405]">
          <WebEjemploCelular empresa={brasaCero} />
        </div>
      </Telefono>
      <Nota bien className="left-1.5 top-[78px]">
        Se lee sin zoom
      </Nota>
      <Nota bien className="left-1.5 top-[178px]">
        Sitio seguro
      </Nota>
      <Nota bien className="right-1.5 top-[108px]">
        Dice qué hacen y dónde
      </Nota>
      <Nota bien className="right-1.5 top-[208px]">
        WhatsApp con un toque
      </Nota>
    </div>
  );
}

// ── Posicionamiento ────────────────────────────────────

interface Negocio {
  nombre: string;
  nota: string;
  resenas: number;
}

const competencia: Negocio[] = [
  { nombre: 'Fénix Rojo Extintores', nota: '4,6', resenas: 112 },
  { nombre: 'Competencia S.A.', nota: '4,2', resenas: 57 },
  { nombre: 'Otra Empresa', nota: '4,4', resenas: 23 },
];

function MapaBusqueda({ tuyo }: { tuyo?: boolean }) {
  const pines = [
    { x: 70, y: 20 },
    { x: 250, y: 12 },
    { x: 330, y: 32 },
  ];
  return (
    <div className="relative">
      <svg viewBox="0 0 388 76" className="block h-[56px] w-full" preserveAspectRatio="none" aria-hidden="true">
        <rect width="388" height="76" fill="#0F1A2A" />
        <path d="M0 50 L388 34" stroke="#1E2C42" strokeWidth="8" />
        <path d="M120 0 L150 76" stroke="#1E2C42" strokeWidth="7" />
        <path d="M280 0 L268 76" stroke="#1E2C42" strokeWidth="5" />
        <path d="M0 16 L120 8" stroke="#18253A" strokeWidth="3" />
        <path d="M300 76 L388 60" stroke="#18253A" strokeWidth="3" />
      </svg>
      {pines.map((p) => (
        <MapPin
          key={p.x}
          className="absolute h-4 w-4 -translate-x-1/2 fill-[#475569] text-[#0F1A2A]"
          style={{ left: p.x, top: p.y }}
          strokeWidth={1.6}
        />
      ))}
      {tuyo && (
        <MapPin className="absolute left-[190px] top-[6px] h-7 w-7 -translate-x-1/2 fill-teal text-ink" strokeWidth={1.6} />
      )}
    </div>
  );
}

function FilaNegocio({ negocio, destacado }: { negocio: Negocio; destacado?: boolean }) {
  return (
    <div
      className={cn(
        'flex items-center justify-between gap-2 rounded-[9px] border px-3 py-1.5 leading-[1.25]',
        destacado ? 'border-teal/35 bg-teal/[0.08]' : 'border-transparent',
      )}
    >
      <span className="flex min-w-0 flex-col gap-0.5">
        <span className={cn('truncate text-[12px] font-semibold', destacado ? 'text-title' : 'text-list')}>{negocio.nombre}</span>
        <span className="flex items-center gap-1 text-[9px] text-muted">
          {negocio.nota}
          <span className={cn('flex', destacado ? 'text-teal' : 'text-[#94A3B8]')}>
            {[0, 1, 2, 3, 4].map((s) => (
              <Star key={s} className="h-2 w-2 fill-current" strokeWidth={0} />
            ))}
          </span>
          ({negocio.resenas}) · Matafuegos · Zona Oeste
        </span>
      </span>
      {destacado && (
        <span className="flex shrink-0 gap-1">
          {['Llamar', 'WhatsApp'].map((b) => (
            <span key={b} className="rounded-full border border-teal/40 px-2 py-[2px] text-[8.5px] font-medium text-teal">
              {b}
            </span>
          ))}
        </span>
      )}
    </div>
  );
}

function BusquedaMapa({ children, tuyo }: { children: React.ReactNode; tuyo?: boolean }) {
  return (
    <div className="flex h-full flex-col gap-2.5 px-4 pb-4 pt-4">
      <div className="overflow-hidden rounded-[10px] border border-line-strong bg-surface-2">
        <div className="border-b border-line px-3 py-1.5 text-[10px] text-list">recarga de matafuegos cerca de mí</div>
        <MapaBusqueda tuyo={tuyo} />
        <div className="flex flex-col gap-0.5 p-1.5">{children}</div>
      </div>
    </div>
  );
}

function SeoAntes() {
  return (
    <BusquedaMapa>
      {competencia.map((n) => (
        <FilaNegocio key={n.nombre} negocio={n} />
      ))}
      <div className="mt-1 flex items-center justify-between rounded-[9px] border border-dashed border-danger/40 px-3 py-2 leading-[1.25]">
        <span className="text-[11px] text-muted">Tu empresa</span>
        <span className="rounded-full bg-danger/10 px-2 py-[2px] text-[9px] font-semibold text-danger">No aparece en el mapa</span>
      </div>
    </BusquedaMapa>
  );
}

function SeoDespues() {
  return (
    <BusquedaMapa tuyo>
      <FilaNegocio destacado negocio={{ nombre: 'Tu empresa', nota: '4,9', resenas: 38 }} />
      {competencia.slice(0, 2).map((n) => (
        <FilaNegocio key={n.nombre} negocio={n} />
      ))}
      <div className="mt-1 flex items-center gap-1.5 rounded-[9px] border border-sky/30 bg-sky/[0.06] px-3 py-2 text-[10px] leading-[1.25] text-list">
        <Sparkles className="h-3 w-3 shrink-0 text-sky" />
        La respuesta con IA también te nombra
      </div>
    </BusquedaMapa>
  );
}

// ── Marketing y contenido ──────────────────────────────

function Perfil({ ultimo, bien, children }: { ultimo: string; bien?: boolean; children: React.ReactNode }) {
  return (
    <div className="flex h-full flex-col gap-2.5 px-4 pb-4 pt-4">
      <div className="flex items-center gap-2.5">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line-strong bg-surface-2 text-[10px] font-bold text-muted">
          TE
        </span>
        <span className="flex flex-col">
          <span className="text-[12px] font-semibold text-title">tuempresa</span>
          <span className="text-[9px] text-muted">Empresa de matafuegos · Zona Oeste</span>
        </span>
        <span
          className={cn(
            'ml-auto w-[136px] whitespace-nowrap rounded-full py-[3px] text-center text-[9px] font-semibold',
            bien ? 'bg-teal/10 text-teal' : 'bg-danger/10 text-danger',
          )}
        >
          Último posteo: {ultimo}
        </span>
      </div>
      <div className="grid flex-1 grid-cols-3 grid-rows-3 gap-1">{children}</div>
    </div>
  );
}

function RedesAntes() {
  const posteos = [
    '¡Felices fiestas!',
    'Cerrado por feriado',
    'Promo invierno',
    'Feliz día del padre',
    '¡Feliz año nuevo!',
    'Feliz día del trabajador',
    'Feliz día de la madre',
    'Vacaciones de invierno',
    '¡Feliz Navidad!',
  ];
  return (
    <Perfil ultimo="hace 8 meses">
      {posteos.map((p) => (
        <span
          key={p}
          className="flex items-center justify-center rounded-[4px] bg-[#162030] px-2 text-center text-[10px] font-semibold leading-tight text-muted"
        >
          {p}
        </span>
      ))}
    </Perfil>
  );
}

function Foto({ src, children }: { src: string; children?: React.ReactNode }) {
  return (
    <span className="relative overflow-hidden rounded-[4px] bg-ink">
      <Image src={src} alt="" fill sizes="(max-width: 640px) 30vw, 180px" className="object-cover" />
      {children}
    </span>
  );
}

function Pieza({ className, children }: { className: string; children: React.ReactNode }) {
  return (
    <span className={cn('flex flex-col justify-center gap-1 rounded-[4px] px-2.5 text-[10.5px] font-bold leading-[1.2]', className)}>
      {children}
    </span>
  );
}

function RedesDespues() {
  return (
    <Perfil ultimo="hoy" bien>
      <Foto src={fotos.incendio}>
        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-1.5 pb-1 pt-3 text-[8.5px] font-semibold text-white">
          Capacitación con fuego real
        </span>
      </Foto>
      <Pieza className="bg-teal text-ink">¿Cada cuánto se recarga un matafuego?</Pieza>
      <Foto src={fotos.matafuego}>
        <span className="absolute left-1/2 top-1/2 flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black/60">
          <Play className="h-2.5 w-2.5 fill-white text-white" />
        </span>
      </Foto>
      <Pieza className="bg-surface-2 text-title">
        <span className="text-[8px] font-semibold text-teal">Trabajo de la semana</span>
        Recarga de 40 equipos en una planta
      </Pieza>
      <Foto src={fotos.equipoAltura} />
      <Pieza className="bg-brand-diag text-ink">3 errores al elegir un matafuego</Pieza>
      <Foto src={fotos.fuego} />
      <Pieza className="bg-white text-[#1C2127]">
        <span className="text-[8px] font-semibold text-[#9A3412]">Preguntas frecuentes</span>
        ¿Retiran los equipos?
      </Pieza>
      <Pieza className="border border-teal/40 bg-ink text-title">
        <span className="text-[8px] font-semibold text-teal">Cómo trabajamos</span>
        Retiro, recarga y entrega
      </Pieza>
    </Perfil>
  );
}

// ── Sistemas ───────────────────────────────────────────

function Burbuja({ de, hora, children }: { de: 'cliente' | 'empresa'; hora: string; children: React.ReactNode }) {
  const empresa = de === 'empresa';
  return (
    <span
      className={cn(
        'max-w-[74%] rounded-[10px] px-2.5 py-1.5 text-[10.5px] leading-[1.35]',
        empresa ? 'self-end rounded-br-[3px] bg-teal/15 text-title' : 'self-start rounded-bl-[3px] bg-surface-2 text-list',
      )}
    >
      {children}
      <span className="ml-2 whitespace-nowrap text-[8px] text-muted">{hora}</span>
    </span>
  );
}

function Chat({ subtitulo, bien, children }: { subtitulo: string; bien?: boolean; children: React.ReactNode }) {
  return (
    <div className="flex h-full flex-col px-4 pb-4 pt-4">
      <div className="flex flex-1 flex-col overflow-hidden rounded-[12px] border border-line-strong bg-[#0B1320]">
        <span className="flex items-center gap-2 border-b border-line px-3 py-2 leading-[1.3]">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-surface-2 text-[8px] font-bold text-muted">TE</span>
          <span className="flex flex-col">
            <span className="text-[11px] font-semibold text-title">Tu empresa</span>
            <span className={cn('text-[8.5px]', bien ? 'text-teal' : 'text-muted')}>{subtitulo}</span>
          </span>
        </span>
        <span className="flex flex-1 flex-col gap-2 p-3">{children}</span>
      </div>
    </div>
  );
}

const PRIMER_MENSAJE = 'Hola, ¿hacen recarga de matafuegos? Son 12, para una oficina en Morón.';

function SistemasAntes() {
  return (
    <Chat subtitulo="WhatsApp Business">
      <Burbuja de="cliente" hora="23:14">
        {PRIMER_MENSAJE}
      </Burbuja>
      <span className="self-center rounded-full bg-surface-2 px-2.5 py-[3px] text-[8.5px] font-medium text-muted">Al día siguiente</span>
      <Burbuja de="empresa" hora="11:05">
        ¡Hola! Sí, hacemos recargas. ¿Para cuándo los necesitás?
      </Burbuja>
      <Burbuja de="cliente" hora="11:20">
        Gracias, ya lo resolví con otra empresa.
      </Burbuja>
    </Chat>
  );
}

function SistemasDespues() {
  return (
    <Chat subtitulo="Asistente automático · responde al instante" bien>
      <Burbuja de="cliente" hora="23:14">
        {PRIMER_MENSAJE}
      </Burbuja>
      <Burbuja de="empresa" hora="23:14">
        ¡Hola! Sí, con retiro y entrega. Mañana a primera hora te mandamos el presupuesto.
      </Burbuja>
      <Burbuja de="cliente" hora="23:15">
        ¡Perfecto, gracias!
      </Burbuja>
      <span className="mt-auto flex items-center gap-2 rounded-[9px] border border-teal/30 bg-teal/[0.07] px-2.5 py-1.5 text-[10px] text-list">
        <Check className="h-3 w-3 shrink-0 text-teal" strokeWidth={3} />
        Consulta guardada: presupuestar mañana a las 9
      </span>
    </Chat>
  );
}

// ── Datos de cada servicio ─────────────────────────────

interface Par {
  titulo: string;
  texto: string;
  /** Qué se compara, para lectores de pantalla. */
  que: string;
  Antes: () => React.ReactNode;
  Despues: () => React.ReactNode;
  etiquetaAntes: string;
  etiquetaDespues: string;
  leyenda: string;
}

const pares: Record<IconoServicio, Par> = {
  web: {
    titulo: 'La misma empresa, antes y después.',
    texto: 'Así se ve en el celular una web vieja, y así una hecha para que te escriban.',
    que: 'la web en el celular',
    Antes: WebAntes,
    Despues: WebDespues,
    etiquetaAntes: 'Antes: una web vieja en el celular, marcada como no segura, con letra que no se lee, cortada a los costados y sin botón de WhatsApp.',
    etiquetaDespues: 'Después: la web nueva en el celular, segura, que se lee sin zoom, dice qué hacen y dónde, y tiene el botón de WhatsApp.',
    leyenda: 'Ejemplo con una empresa inventada',
  },
  seo: {
    titulo: 'Lo que ve tu cliente cuando te busca.',
    texto: 'Antes, el mapa es de la competencia. Después, aparecés con tus reseñas y un botón para escribirte.',
    que: 'la búsqueda en el mapa',
    Antes: SeoAntes,
    Despues: SeoDespues,
    etiquetaAntes: 'Antes: al buscar recarga de matafuegos cerca de mí, el mapa muestra tres empresas de la competencia y tu empresa no aparece.',
    etiquetaDespues: 'Después: tu empresa aparece primera en el mapa con 4,9 estrellas y botones para llamar o escribir, y la respuesta con IA también la nombra.',
    leyenda: 'Ejemplo ilustrativo',
  },
  marketing: {
    titulo: 'Tu perfil, antes y después.',
    texto: 'Saludos de fechas especiales cada tanto, o tus trabajos reales todas las semanas.',
    que: 'el perfil de Instagram',
    Antes: RedesAntes,
    Despues: RedesDespues,
    etiquetaAntes: 'Antes: un perfil con saludos de fechas especiales y el último posteo de hace 8 meses.',
    etiquetaDespues:
      'Después: el mismo perfil con fotos de trabajos, un reel, consejos, preguntas frecuentes y una reseña, y el último posteo de hoy.',
    leyenda: 'Ejemplo ilustrativo con fotos reales de trabajos',
  },
  sistemas: {
    titulo: 'La misma consulta, a las 11 de la noche.',
    texto: 'Sin bot, la respuesta llega al otro día y el cliente ya resolvió con otro. Con bot, queda atendido y anotado.',
    que: 'la conversación de WhatsApp',
    Antes: SistemasAntes,
    Despues: SistemasDespues,
    etiquetaAntes: 'Antes: una consulta de las 23:14 se responde al día siguiente a las 11:05 y el cliente contesta que ya lo resolvió con otra empresa.',
    etiquetaDespues: 'Después: el asistente automático responde a las 23:14, el cliente agradece y la consulta queda guardada para presupuestar a las 9.',
    leyenda: 'Ejemplo ilustrativo',
  },
};

export function textosAntesDespues(icono: IconoServicio) {
  const { titulo, texto } = pares[icono];
  return { titulo, texto };
}

/** El comparador de un servicio, con su leyenda (si es un ejemplo o algo real). */
export function AntesDespues({ icono, className }: { icono: IconoServicio; className?: string }) {
  const { Antes, Despues, etiquetaAntes, etiquetaDespues, leyenda, que } = pares[icono];
  return (
    <figure className={cn('m-0 flex flex-col gap-3', className)}>
      <Comparador
        que={que}
        antes={
          <Lienzo ancho={ANCHO} alto={ALTO} etiqueta={etiquetaAntes}>
            <Antes />
          </Lienzo>
        }
        despues={
          <Lienzo ancho={ANCHO} alto={ALTO} etiqueta={etiquetaDespues}>
            <Despues />
          </Lienzo>
        }
      />
      <figcaption className="flex flex-wrap justify-between gap-x-4 gap-y-1 text-[12.5px] text-muted">
        <span>{leyenda}</span>
        <span>Mové la barra para comparar</span>
      </figcaption>
    </figure>
  );
}
