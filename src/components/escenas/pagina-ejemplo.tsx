import Image from 'next/image';
import { ChevronDown, Clock, MapPin, Play, ShieldCheck, Check } from 'lucide-react';

import { Linkedin, WhatsApp } from '@/components/brand/icons';
import { Lienzo } from '@/components/escenas/lienzo';
import { MarcoNavegador } from '@/components/escenas/marcos';
import type { BloqueEjemplo, EmpresaEjemplo, WebEjemploRubro } from '@/data/empresas-ejemplo';
import { cn } from '@/lib/utils';

/**
 * La web completa de una empresa de ejemplo, de arriba abajo, con un número en cada parte
 * que coincide con la lista "Lo que tu cliente necesita ver" de la página del rubro.
 */
const ANCHO = 380;
const ALTO = 640;
const TINTA = '#1C2127';
const GRIS = '#5D6772';
const LINEA = '#E7E5E4';

function Marca({ n }: { n: number }) {
  return (
    <span className="absolute -right-1.5 -top-1.5 z-10 flex h-[19px] w-[19px] items-center justify-center rounded-full bg-teal text-[10px] font-bold text-ink shadow-[0_2px_6px_rgba(0,0,0,0.35)] ring-[3px] ring-teal/25">
      {n}
    </span>
  );
}

function Contenido({ bloque, empresa }: { bloque: BloqueEjemplo; empresa: EmpresaEjemplo }) {
  const color = empresa.color;
  switch (bloque.tipo) {
    case 'tarjetas':
      return (
        <span className={cn('grid gap-1.5', bloque.items.length === 4 ? 'grid-cols-2' : 'grid-cols-3')}>
          {bloque.items.map((it) => (
            <span key={it} className="flex items-center gap-1 rounded-[5px] border px-1.5 py-1.5 text-[7.5px] font-bold" style={{ borderColor: LINEA }}>
              <Check className="h-2 w-2 shrink-0" strokeWidth={3.5} style={{ color }} />
              {it}
            </span>
          ))}
        </span>
      );
    case 'sellos':
      return (
        <span className="flex flex-wrap gap-1">
          {bloque.items.map((it) => (
            <span
              key={it}
              className="flex items-center gap-1 rounded-full border px-1.5 py-[3px] text-[7px] font-bold"
              style={{ borderColor: `${color}40`, background: `${color}0D`, color: empresa.colorTexto }}
            >
              <ShieldCheck className="h-2.5 w-2.5" strokeWidth={2.4} />
              {it}
            </span>
          ))}
        </span>
      );
    case 'fotos':
      return (
        <span className="grid grid-cols-2 gap-1.5">
          <span className="relative h-[66px] overflow-hidden rounded-[5px]">
            <Image src={bloque.foto} alt="" fill sizes="200px" className="object-cover" />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-1.5 pb-1 pt-3 text-[7px] font-semibold text-white">
              {bloque.pie}
            </span>
          </span>
          <span className="flex h-[66px] flex-col items-center justify-center gap-1 rounded-[5px]" style={{ background: empresa.crema }}>
            <span className="flex h-6 w-6 items-center justify-center rounded-full" style={{ background: color }}>
              <Play className="h-2.5 w-2.5 fill-white text-white" />
            </span>
            <span className="text-[7px] font-bold">{bloque.video}</span>
          </span>
        </span>
      );
    case 'zonas':
      return (
        <span className="flex flex-wrap gap-1">
          {bloque.items.map((it) => (
            <span key={it} className="flex items-center gap-0.5 rounded-full border px-1.5 py-[3px] text-[7px] font-semibold" style={{ borderColor: LINEA }}>
              <MapPin className="h-2 w-2" strokeWidth={2.6} style={{ color }} />
              {it}
            </span>
          ))}
        </span>
      );
    case 'aviso': {
      const Icono = bloque.icono === 'escudo' ? ShieldCheck : Clock;
      return (
        <span className="flex items-center gap-2 rounded-[6px] px-2 py-1.5" style={{ background: empresa.crema }}>
          <Icono className="h-4 w-4 shrink-0" strokeWidth={2.2} style={{ color }} />
          <span className="text-[8px] font-semibold leading-[1.35]">{bloque.texto}</span>
        </span>
      );
    }
    case 'filas':
      return (
        <span className="flex flex-col">
          {bloque.items.map(([k, v]) => (
            <span key={k} className="flex justify-between gap-2 border-b py-[3px] text-[7.5px] last:border-b-0" style={{ borderColor: LINEA }}>
              <span style={{ color: GRIS }}>{k}</span>
              <span className="text-right font-bold">{v}</span>
            </span>
          ))}
        </span>
      );
    case 'formulario':
      return (
        <span className="grid grid-cols-2 gap-1.5">
          {bloque.campos.map((c, i) => (
            <span key={c} className={cn('flex flex-col gap-0.5', i === 0 && 'col-span-2')}>
              <span className="text-[6.5px] font-semibold" style={{ color: GRIS }}>
                {c}
              </span>
              <span className="h-[14px] rounded-[4px] border bg-white" style={{ borderColor: LINEA }} />
            </span>
          ))}
          <span
            className="col-span-2 mt-0.5 flex items-center justify-center gap-1 rounded-[5px] py-[5px] text-[7.5px] font-extrabold text-white"
            style={{ background: color }}
          >
            <WhatsApp className="h-2.5 w-2.5" />
            Enviar por WhatsApp
          </span>
        </span>
      );
    case 'preguntas':
      return (
        <span className="flex flex-col">
          {bloque.items.map((q) => (
            <span key={q} className="flex items-center justify-between gap-2 border-b py-[3px] text-[7.5px] font-semibold last:border-b-0" style={{ borderColor: LINEA }}>
              {q}
              <ChevronDown className="h-2.5 w-2.5 shrink-0" style={{ color: GRIS }} />
            </span>
          ))}
        </span>
      );
    case 'perfil':
      return (
        <span className="flex items-center gap-2">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[5px] bg-[#0A66C2] text-white">
            <Linkedin size={12} strokeWidth={2.2} />
          </span>
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="text-[8px] font-bold">{empresa.nombre}</span>
            <span className="truncate text-[7px]" style={{ color: GRIS }}>
              {bloque.texto}
            </span>
          </span>
          <span className="rounded-full border px-2 py-[2px] text-[7px] font-bold" style={{ borderColor: '#0A66C2', color: '#0A66C2' }}>
            Seguir
          </span>
        </span>
      );
  }
}

function Pagina({ web }: { web: WebEjemploRubro }) {
  const { empresa, bloques } = web;
  const [antes, marca, despues] = empresa.titular;
  return (
    <div className="h-full p-3">
      <MarcoNavegador url={empresa.dominio} className="h-full">
        <div className="flex h-full flex-col bg-white" style={{ color: TINTA }}>
          <div className="flex items-center justify-between border-b px-3 py-1.5" style={{ borderColor: LINEA }}>
            <span className="flex items-center gap-1.5 text-[10px] font-extrabold">
              <span
                className="flex h-[14px] w-[14px] items-center justify-center rounded-[4px] text-[7.5px] text-white"
                style={{ background: empresa.color }}
              >
                {empresa.nombre[0]}
              </span>
              {empresa.nombre}
            </span>
            <span className="flex items-center gap-2.5 text-[7.5px] font-semibold" style={{ color: GRIS }}>
              <span>Servicios</span>
              <span>Zonas</span>
              <span className="flex h-4 w-4 items-center justify-center rounded-[4px] text-white" style={{ background: empresa.color }}>
                <WhatsApp className="h-2.5 w-2.5" />
              </span>
            </span>
          </div>
          <div className="flex flex-col gap-1 px-3 py-2.5" style={{ background: empresa.crema }}>
            <span className="text-[13.5px] font-extrabold leading-[1.15] tracking-[-0.02em]">
              {antes}
              <span style={{ color: empresa.color }}>{marca}</span>
              {despues}
            </span>
            <span className="text-[7.5px] font-medium leading-[1.4]" style={{ color: GRIS }}>
              {empresa.bajada}
            </span>
          </div>
          <div className="flex flex-col gap-2.5 px-3 py-3">
            {bloques.map((b) => (
              <span key={b.marca} className="relative flex flex-col gap-1.5 rounded-[7px] border p-2" style={{ borderColor: LINEA }}>
                <Marca n={b.marca} />
                <span className="text-[8.5px] font-extrabold">{b.titulo}</span>
                <Contenido bloque={b} empresa={empresa} />
              </span>
            ))}
          </div>
          <div className="mt-auto flex items-center justify-between gap-2 px-3 py-2.5 text-[7.5px] text-white/70" style={{ background: TINTA }}>
            <span>
              <span className="font-bold text-white">{empresa.nombre}</span> · {empresa.chip}
            </span>
            <span className="flex items-center gap-1 rounded-[5px] px-2 py-1 font-bold text-white" style={{ background: empresa.color }}>
              <WhatsApp className="h-2.5 w-2.5" />
              Escribinos
            </span>
          </div>
        </div>
      </MarcoNavegador>
    </div>
  );
}

export function PaginaEjemplo({ web, etiqueta, className }: { web: WebEjemploRubro; etiqueta: string; className?: string }) {
  return (
    <Lienzo ancho={ANCHO} alto={ALTO} etiqueta={etiqueta} className={className}>
      <Pagina web={web} />
    </Lienzo>
  );
}
