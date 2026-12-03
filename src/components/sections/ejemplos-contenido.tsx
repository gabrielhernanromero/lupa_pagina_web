import { Check, Heart, MessageCircle, Play, Repeat2, Send } from 'lucide-react';

import { gruposEjemplos, textoEjemplos, type EjemploContenido, type TipoEjemplo } from '@/data/ejemplos-contenido';
import { cn } from '@/lib/utils';

/**
 * Galería "Conocé cómo trabajamos": maquetas ilustrativas de los formatos de cada abono.
 * Todo es HTML/SVG (sin fotos de clientes ni logos de terceros) y cada maqueta
 * lleva la etiqueta "Ejemplo ilustrativo". Los títulos y textos alternativos
 * están en data/ejemplos-contenido.ts; acá solo el texto de relleno de cada pieza.
 */
export function EjemplosContenido({ className }: { className?: string }) {
  return (
    <div
      id="ejemplos-contenido"
      className={cn(
        'flex scroll-mt-[90px] flex-col gap-9 rounded-[22px] border border-line bg-surface/50 p-[clamp(20px,3vw,32px)]',
        className,
      )}
    >
      <div className="flex max-w-[720px] flex-col gap-2.5">
        <p className="m-0 text-[13px] font-semibold uppercase tracking-[0.14em] text-teal">{textoEjemplos.eyebrow}</p>
        <h3 className="m-0 font-display text-[clamp(22px,2.6vw,28px)] font-bold leading-[1.2] text-title">
          {textoEjemplos.titulo}
        </h3>
        <p className="m-0 text-[15.5px] leading-[1.6]">{textoEjemplos.texto}</p>
      </div>

      {gruposEjemplos.map((g) => (
        <section key={g.id} id={g.id} aria-labelledby={`${g.id}-titulo`} className="flex scroll-mt-[90px] flex-col gap-4">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-line pb-3">
            <h4 id={`${g.id}-titulo`} className="m-0 font-display text-[17px] font-semibold text-title">
              {g.titulo}
            </h4>
            <p className="m-0 text-[13px] text-muted">{g.planes}</p>
          </div>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,240px),1fr))] gap-[18px]">
            {g.ejemplos.map((e) => (
              <Ejemplo key={e.tipo} ejemplo={e} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

function Ejemplo({ ejemplo: e }: { ejemplo: EjemploContenido }) {
  const Maqueta = maquetas[e.tipo];
  return (
    <figure className="m-0 flex flex-col gap-3">
      <div
        role="img"
        aria-label={e.alt}
        className="relative aspect-[10/9] overflow-hidden rounded-[16px] border border-line bg-ink px-3.5 pb-3.5 pt-10"
      >
        <span className="absolute left-3 top-3 rounded-full border border-line-strong bg-surface px-2 py-[3px] text-[9.5px] font-semibold uppercase tracking-[0.08em] text-body">
          {textoEjemplos.etiqueta}
        </span>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-12 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(45,212,191,0.12),transparent_70%)]"
        />
        <div className="relative h-full">
          <Maqueta />
        </div>
      </div>
      <figcaption className="flex flex-col gap-1">
        <span className="text-[15px] font-semibold text-title">{e.titulo}</span>
        <span className="text-[13.5px] leading-[1.5] text-body">{e.descripcion}</span>
      </figcaption>
    </figure>
  );
}

// ── Piezas comunes ─────────────────────────────────────

type Escena = 'fachada' | 'incendio' | 'industrial' | 'obra';

/** "Foto" de un trabajo, dibujada: no hay fotos reales ni de stock. */
function FotoTrabajo({ escena, className }: { escena: Escena; className?: string }) {
  return (
    <svg viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice" className={cn('block h-full w-full', className)}>
      <rect width="160" height="100" fill="#0F3242" />
      <circle cx="132" cy="16" r="26" fill="#2DD4BF" opacity="0.1" />
      {escena === 'fachada' && (
        <>
          <rect x="38" y="14" width="84" height="90" fill="#0D1422" stroke="#38BDF8" strokeOpacity="0.45" />
          {[0, 1, 2, 3].map((c) =>
            [0, 1, 2, 3, 4].map((f) => (
              <rect key={`${c}-${f}`} x={46 + c * 19} y={22 + f * 15} width="11" height="8" fill="#38BDF8" opacity="0.2" />
            )),
          )}
          <line x1="96" y1="9" x2="96" y2="58" stroke="#2DD4BF" strokeWidth="1.2" />
          <rect x="91" y="8" width="10" height="3" fill="#CBD5E1" opacity="0.8" />
          <circle cx="96" cy="60" r="3.2" fill="#2DD4BF" />
          <rect x="92.5" y="63.5" width="7" height="8" rx="1.8" fill="#2DD4BF" opacity="0.9" />
          <rect x="89" y="72" width="14" height="2" fill="#F1F5F9" opacity="0.75" />
        </>
      )}
      {escena === 'incendio' && (
        <>
          <rect y="80" width="160" height="20" fill="#0A1624" />
          <rect x="92" y="16" width="36" height="24" rx="3" fill="#0D1422" stroke="#2DD4BF" strokeOpacity="0.7" />
          <path
            d="M110 21c3.5 4.2 5.5 6.6 5.5 9.8a5.5 5.5 0 0 1-11 0c0-2 .9-3.4 2.1-4.5 0 1.8 1 3 2.1 3 0-3 -1-5.2 1.3-8.3z"
            fill="#2DD4BF"
            opacity="0.85"
          />
          <rect x="56" y="34" width="22" height="46" rx="7" fill="#38BDF8" opacity="0.85" />
          <rect x="61" y="27" width="12" height="8" rx="2" fill="#CBD5E1" />
          <path d="M73 30q16 2 13 20" stroke="#CBD5E1" strokeWidth="1.8" fill="none" />
          <rect x="60" y="48" width="14" height="13" rx="2" fill="#0D1422" opacity="0.55" />
          <rect x="40" y="76" width="54" height="4" rx="1" fill="#CBD5E1" opacity="0.25" />
        </>
      )}
      {escena === 'industrial' && (
        <>
          <rect y="86" width="160" height="14" fill="#0A1624" />
          <rect x="22" y="34" width="36" height="52" rx="4" fill="#0D1422" stroke="#38BDF8" strokeOpacity="0.5" />
          <ellipse cx="40" cy="34" rx="18" ry="5" fill="#11273A" stroke="#38BDF8" strokeOpacity="0.5" />
          <rect x="72" y="48" width="30" height="38" rx="3" fill="#0D1422" stroke="#38BDF8" strokeOpacity="0.5" />
          <path d="M58 58h14M102 62h22V30h18" stroke="#2DD4BF" strokeWidth="3" fill="none" strokeLinejoin="round" />
          <circle cx="124" cy="74" r="8" fill="#0D1422" stroke="#2DD4BF" strokeWidth="1.5" />
          <line x1="124" y1="74" x2="128" y2="70" stroke="#F1F5F9" strokeWidth="1.3" />
          <rect x="28" y="50" width="24" height="3" fill="#2DD4BF" opacity="0.5" />
        </>
      )}
      {escena === 'obra' && (
        <>
          <rect y="94" width="160" height="6" fill="#0A1624" />
          <path d="M38 96V14M44 96V14" stroke="#38BDF8" strokeOpacity="0.7" strokeWidth="1.4" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <line key={i} x1="38" y1={22 + i * 10} x2="44" y2={27 + i * 10} stroke="#38BDF8" strokeOpacity="0.5" />
          ))}
          <path d="M24 16h112" stroke="#38BDF8" strokeOpacity="0.8" strokeWidth="2" />
          <rect x="24" y="16" width="10" height="8" fill="#38BDF8" opacity="0.5" />
          <line x1="112" y1="17" x2="112" y2="46" stroke="#CBD5E1" strokeWidth="0.8" />
          <rect x="104" y="46" width="16" height="8" fill="#2DD4BF" opacity="0.85" />
          {[0, 1, 2].map((f) => (
            <rect key={f} x="78" y={58 + f * 12} width="64" height="12" fill="none" stroke="#CBD5E1" strokeOpacity="0.45" />
          ))}
          {[0, 1, 2, 3].map((c) => (
            <line key={c} x1={78 + c * 21.3} y1="58" x2={78 + c * 21.3} y2="94" stroke="#CBD5E1" strokeOpacity="0.45" />
          ))}
        </>
      )}
    </svg>
  );
}

/** Renglón de texto de relleno. */
function Linea({ w, className }: { w: string; className?: string }) {
  return <span className={cn('block h-[5px] rounded-full bg-white/15', className)} style={{ width: w }} />;
}

/** Barra de "Tu empresa" con avatar, como encabezado de una publicación. */
function Perfil({ detalle }: { detalle: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-diag text-[8px] font-bold text-ink">
        TE
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="truncate text-[10.5px] font-semibold leading-tight text-title">Tu empresa</span>
        <span className="truncate text-[9px] leading-tight text-muted">{detalle}</span>
      </span>
    </div>
  );
}

// ── Maquetas ───────────────────────────────────────────

function GoogleNovedad() {
  const galeria: Escena[] = ['obra', 'industrial', 'incendio', 'fachada', 'obra'];
  return (
    <div className="flex h-full flex-col gap-2.5 rounded-[10px] border border-line bg-surface-2 p-2.5">
      <Perfil detalle="Ficha de Google · Novedad" />
      <div className="flex gap-2.5">
        <div className="h-[52px] w-[72px] shrink-0 overflow-hidden rounded-md">
          <FotoTrabajo escena="fachada" />
        </div>
        <div className="flex min-w-0 flex-col gap-1">
          <span className="text-[10.5px] font-semibold leading-tight text-title">Trabajo realizado: mantenimiento de fachada</span>
          <span className="line-clamp-2 text-[9px] leading-snug text-body">Compartimos una intervención de nuestro equipo…</span>
        </div>
      </div>
      <div className="mt-auto flex flex-col gap-1">
        <span className="text-[8.5px] font-semibold uppercase tracking-[0.08em] text-muted">Galería de fotos</span>
        <div className="grid grid-cols-5 gap-1">
          {galeria.map((g, i) => (
            <div key={i} className="aspect-[4/3] overflow-hidden rounded-[3px]">
              <FotoTrabajo escena={g} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Carrusel({ etiqueta, placas }: { etiqueta: string; placas: { titulo: string; contenido: React.ReactNode }[] }) {
  return (
    <div className="flex h-full flex-col justify-center gap-2">
      <span className="text-[8px] font-bold uppercase tracking-[0.08em] text-teal">Carrusel · {etiqueta}</span>
      <div className="flex gap-1.5">
        {placas.map((p, i) => (
          <div
            key={p.titulo}
            className="flex aspect-[4/5] w-1/3 flex-col gap-1 overflow-hidden rounded-md border border-teal/40 bg-[#10243A] p-1.5"
          >
            <span className="text-[9px] font-semibold leading-[1.15] text-title">{p.titulo}</span>
            <div className="flex min-h-0 flex-1 flex-col justify-center gap-1">{p.contenido}</div>
            <span className="text-[7px] leading-none text-teal">
              {i + 1}/{placas.length}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function CarruselTrabajo() {
  return (
    <Carrusel
      etiqueta="Trabajo realizado"
      placas={[
        {
          titulo: 'En altura',
          contenido: (
            <div className="h-full min-h-0 overflow-hidden rounded">
              <FotoTrabajo escena="fachada" />
            </div>
          ),
        },
        {
          titulo: 'Qué se hizo',
          contenido: (
            <>
              <Linea w="92%" className="h-1" />
              <Linea w="80%" className="h-1" />
              <Linea w="86%" className="h-1" />
              <Linea w="60%" className="h-1" />
            </>
          ),
        },
        {
          titulo: 'El resultado',
          contenido: (
            <div className="h-full min-h-0 overflow-hidden rounded">
              <FotoTrabajo escena="obra" />
            </div>
          ),
        },
      ]}
    />
  );
}

function CarruselEducativo() {
  return (
    <Carrusel
      etiqueta="Contenido educativo"
      placas={[
        {
          titulo: '¿Por qué revisar?',
          contenido: (
            <>
              <Linea w="90%" className="h-1" />
              <Linea w="74%" className="h-1" />
              <Linea w="82%" className="h-1" />
            </>
          ),
        },
        {
          titulo: 'Qué verificar',
          contenido: [0, 1, 2].map((i) => (
            <span key={i} className="flex items-center gap-1">
              <Check className="h-2 w-2 shrink-0 text-teal" strokeWidth={3} />
              <Linea w={`${70 - i * 8}%`} className="h-1" />
            </span>
          )),
        },
        {
          titulo: 'Consultanos',
          contenido: (
            <span className="self-start rounded-full bg-brand px-1.5 py-[2px] text-[6.5px] font-bold text-ink">Tu empresa</span>
          ),
        },
      ]}
    />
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
      <div className="absolute inset-x-1.5 top-1.5 z-10 flex gap-0.5">
        {[0, 1, 2].map((i) => (
          <span key={i} className={cn('h-[2px] flex-1 rounded-full', i <= activa ? 'bg-white/80' : 'bg-white/25')} />
        ))}
      </div>
      {children}
    </div>
  );
}

function Historias() {
  return (
    <div className="flex h-full items-center justify-center">
      <Historia className="-mr-5 h-[86%] -rotate-6 opacity-80">
        <FotoTrabajo escena="obra" className="absolute inset-0" />
        <span className="absolute bottom-2 left-1.5 rounded bg-ink/80 px-1 py-[1px] text-[7px] font-semibold text-title">
          Hoy en obra
        </span>
      </Historia>
      <Historia className="z-10 shadow-float" activa={1}>
        <div className="flex h-full flex-col justify-center gap-1.5 px-2.5">
          <span className="text-[7px] font-bold uppercase tracking-[0.06em] text-teal">Consejo</span>
          <span className="text-[10px] font-semibold leading-[1.2] text-title">Revisá tus equipos a tiempo</span>
          <Linea w="90%" className="h-1" />
          <Linea w="70%" className="h-1" />
        </div>
      </Historia>
      <Historia className="-ml-5 h-[86%] rotate-6 opacity-80" activa={2}>
        <div className="flex h-full flex-col items-center justify-center gap-2 px-2 text-center">
          <span className="text-[8.5px] font-semibold leading-[1.2] text-title">¿Necesitás un presupuesto?</span>
          <span className="rounded-full bg-brand px-2 py-[2px] text-[7px] font-bold text-ink">Escribinos</span>
        </div>
      </Historia>
    </div>
  );
}

function Reel() {
  return (
    <div className="flex h-full items-center justify-center gap-4">
      <Historia className="shadow-float">
        <FotoTrabajo escena="industrial" className="absolute inset-0" />
        <span className="absolute left-1.5 top-3.5 text-[6.5px] font-bold uppercase tracking-[0.06em] text-teal">
          Reel · 20–30 s
        </span>
        <span className="absolute left-1/2 top-[38%] flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-ink/70">
          <Play className="h-3 w-3 fill-title text-title" />
        </span>
        <span className="absolute inset-x-1.5 bottom-3 rounded bg-[#0E5A66] px-1 py-1 text-center text-[6.5px] font-semibold leading-[1.25] text-title">
          Mantenimiento y seguridad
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

function ArticuloBlog() {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[10px] border border-line bg-surface-2">
      <div className="flex items-center gap-1 border-b border-line px-2 py-1.5">
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-1.5 w-1.5 rounded-full bg-white/20" />
        ))}
        <span className="ml-1.5 rounded-full bg-ink/70 px-2 py-[1px] text-[7.5px] text-muted">Tu web · Blog</span>
      </div>
      <div className="flex min-h-0 flex-1 gap-2.5 p-2.5">
        <div className="w-[38%] shrink-0 overflow-hidden rounded-md">
          <FotoTrabajo escena="industrial" />
        </div>
        <div className="flex min-w-0 flex-col gap-1.5">
          <span className="self-start rounded-full bg-teal/15 px-1.5 py-[1px] text-[7px] font-semibold text-teal">Mantenimiento</span>
          <span className="text-[10.5px] font-semibold leading-[1.2] text-title">Mantenimiento preventivo: qué revisar y cada cuánto</span>
          <span className="text-[8px] text-muted">5 min de lectura</span>
          <Linea w="100%" />
          <Linea w="88%" />
          <Linea w="94%" />
          <Linea w="60%" />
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
        Terminamos el mantenimiento de la fachada de un edificio corporativo. Así trabajamos en altura…
      </span>
      <div className="min-h-0 flex-1 overflow-hidden rounded-md">
        <FotoTrabajo escena="fachada" />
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
  'carrusel-trabajo': CarruselTrabajo,
  historias: Historias,
  reel: Reel,
  'carrusel-educativo': CarruselEducativo,
  'articulo-blog': ArticuloBlog,
  planificacion: Planificacion,
  'grilla-historias': GrillaHistorias,
  linkedin: LinkedInPost,
  calendario: Calendario,
};
