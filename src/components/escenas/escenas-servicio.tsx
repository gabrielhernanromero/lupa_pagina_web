import Image from 'next/image';
import { MapPin, Sparkles, Star } from 'lucide-react';

import { Lienzo } from '@/components/escenas/lienzo';
import { MarcoCelular, MarcoNavegador } from '@/components/escenas/marcos';
import { WebEjemploCelular, WebEjemploEscritorio } from '@/components/escenas/web-ejemplo';
import { piezas } from '@/data/ejemplos-contenido';
import { brasaCero, type EmpresaEjemplo } from '@/data/empresas-ejemplo';
import type { IconoServicio } from '@/data/servicios';
import { cn } from '@/lib/utils';

/**
 * Qué te llevás con cada servicio, dibujado: la web en la compu y en el celular, la ficha del mapa
 * y una respuesta con IA, piezas reales de redes y un bot que responde a la noche.
 * Las empresas y los datos son de ejemplo, salvo las piezas de redes (reales, con permiso).
 */
const ANCHO = 440;
const ALTO = 230;

function WebDe({ empresa }: { empresa: EmpresaEjemplo }) {
  return (
    <div className="relative h-full">
      <MarcoNavegador url={empresa.dominio} className="absolute left-5 top-4 h-[200px] w-[318px]">
        <WebEjemploEscritorio empresa={empresa} />
      </MarcoNavegador>
      <MarcoCelular className="absolute right-5 top-[30px] h-[188px] w-[100px]">
        <WebEjemploCelular empresa={empresa} />
      </MarcoCelular>
    </div>
  );
}

function Web() {
  return <WebDe empresa={brasaCero} />;
}

function Estrellas({ className }: { className?: string }) {
  return (
    <span className={className}>
      {[0, 1, 2, 3, 4].map((s) => (
        <Star key={s} className="h-2.5 w-2.5 fill-current" strokeWidth={0} />
      ))}
    </span>
  );
}

function Mapa() {
  return (
    <svg viewBox="0 0 230 64" className="block h-16 w-full" aria-hidden="true">
      <rect width="230" height="64" fill="#0F1A2A" />
      <path d="M0 42 L230 30" stroke="#1E2C42" strokeWidth="7" />
      <path d="M70 0 L92 64" stroke="#1E2C42" strokeWidth="6" />
      <path d="M160 0 L150 64" stroke="#1E2C42" strokeWidth="4" />
      <path d="M0 14 L70 8" stroke="#18253A" strokeWidth="3" />
      <path d="M180 64 L230 50" stroke="#18253A" strokeWidth="3" />
      <circle cx="122" cy="34" r="16" fill="rgba(45,212,191,0.12)" />
    </svg>
  );
}

function Posicionamiento() {
  return (
    <div className="relative h-full">
      <div className="absolute left-5 top-4 flex w-[232px] flex-col overflow-hidden rounded-[10px] border border-line-strong bg-surface-2 shadow-mock">
        <div className="relative">
          <Mapa />
          <MapPin className="absolute left-[50%] top-[9px] h-6 w-6 -translate-x-1/2 fill-teal text-ink" strokeWidth={1.6} />
        </div>
        <div className="flex flex-col gap-1 px-3 py-2.5">
          <span className="font-display text-[12.5px] font-semibold text-title">Tu empresa</span>
          <span className="flex items-center gap-1 text-[9px] text-list">
            4,9 <Estrellas className="flex text-teal" /> <span className="text-muted">(38 reseñas)</span>
          </span>
          <span className="text-[9px] text-muted">Recarga de matafuegos · Zona Oeste</span>
          <span className="text-[9px] font-semibold text-teal">
            Abierto <span className="font-normal text-muted">· Cierra a las 18</span>
          </span>
          <span className="mt-1 flex gap-1">
            {['Cómo llegar', 'Llamar', 'WhatsApp'].map((b) => (
              <span key={b} className="rounded-full border border-line-strong px-2 py-[2px] text-[8px] font-medium text-list">
                {b}
              </span>
            ))}
          </span>
        </div>
      </div>
      <div className="absolute bottom-4 right-5 flex w-[196px] flex-col gap-1.5 rounded-[10px] border border-teal/30 bg-[#0E1B26] p-3 shadow-mock">
        <span className="flex items-center gap-1 text-[8.5px] font-semibold text-sky">
          <Sparkles className="h-2.5 w-2.5" />
          Respuesta con IA
        </span>
        <span className="text-[9.5px] leading-[1.45] text-list">
          Para recargar matafuegos en Zona Oeste, una opción con muy buenas reseñas es{' '}
          <span className="font-semibold text-title">Tu empresa</span>: retira y entrega en 48 horas.
        </span>
        <span className="w-fit rounded-full bg-ink/70 px-2 py-[2px] text-[7.5px] text-muted">tuempresa.com.ar</span>
      </div>
    </div>
  );
}

function PiezaReal({
  src,
  cliente,
  className,
  formato,
}: {
  src: string;
  cliente: string;
  className?: string;
  formato: 'post' | 'historia';
}) {
  return (
    <div className={`absolute flex flex-col overflow-hidden rounded-[8px] border border-line-strong bg-surface-2 shadow-mock ${className}`}>
      {formato === 'post' && (
        <span className="flex items-center gap-1 px-1.5 py-1">
          <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-white/90 text-[5px] font-bold text-ink">
            {cliente === 'Iron Tower' ? 'IT' : 'FV'}
          </span>
          <span className="text-[7px] font-semibold text-title">{cliente}</span>
        </span>
      )}
      <span className={`relative block w-full ${formato === 'post' ? 'aspect-[4/5]' : 'aspect-[9/16]'}`}>
        <Image src={src} alt="" fill sizes="(max-width: 640px) 30vw, 170px" className="object-cover" />
      </span>
    </div>
  );
}

function Redes() {
  return (
    <div className="relative h-full">
      <PiezaReal formato="historia" src={piezas.historias[1].src} cliente="Fire Vertical" className="left-[46px] top-[22px] w-[104px]" />
      <PiezaReal formato="post" src={piezas.publicaciones[0].src} cliente="Iron Tower" className="left-[166px] top-[30px] w-[114px]" />
      <PiezaReal formato="post" src={piezas.publicaciones[1].src} cliente="Iron Tower" className="left-[296px] top-[30px] w-[114px]" />
    </div>
  );
}

function Mensaje({ de, hora, children }: { de: 'cliente' | 'bot'; hora: string; children: React.ReactNode }) {
  const bot = de === 'bot';
  return (
    <span
      className={`flex max-w-[82%] flex-col gap-0.5 rounded-[9px] px-2 py-1.5 text-[9px] leading-[1.4] ${
        bot ? 'self-end rounded-br-[3px] bg-teal/15 text-title' : 'self-start rounded-bl-[3px] bg-surface-2 text-list'
      }`}
    >
      {children}
      <span className="self-end text-[7px] text-muted">{hora}</span>
    </span>
  );
}

function Sistemas() {
  const datos = [
    ['Cliente', 'Oficina en Morón'],
    ['Pedido', 'Recarga de 12 equipos'],
    ['Estado', 'Presupuestar'],
  ];
  return (
    <div className="relative h-full">
      <div className="absolute left-5 top-3.5 flex h-[202px] w-[252px] flex-col overflow-hidden rounded-[10px] border border-line-strong bg-[#0B1320] shadow-mock">
        <span className="flex items-center gap-2 border-b border-line px-2.5 py-1.5">
          <span
            className="flex h-5 w-5 items-center justify-center rounded-full text-[8px] font-bold text-white"
            style={{ background: brasaCero.color }}
          >
            B
          </span>
          <span className="flex flex-col">
            <span className="text-[9.5px] font-semibold text-title">{brasaCero.nombre}</span>
            <span className="text-[7.5px] text-teal">Asistente automático · responde al instante</span>
          </span>
        </span>
        <span className="flex flex-1 flex-col justify-end gap-1.5 p-2">
          <Mensaje de="cliente" hora="23:14">
            Hola, ¿hacen recarga de matafuegos? Son 12, para una oficina en Morón.
          </Mensaje>
          <Mensaje de="bot" hora="23:14">
            ¡Hola! Sí, con retiro y entrega. Mañana a primera hora te mandamos el presupuesto.
          </Mensaje>
          <Mensaje de="cliente" hora="23:15">
            ¡Gracias!
          </Mensaje>
        </span>
      </div>
      <div className="absolute right-5 top-[46px] flex w-[146px] flex-col gap-1.5 rounded-[10px] border border-line-strong bg-surface-2 p-2.5 shadow-mock">
        <span className="flex items-center justify-between">
          <span className="text-[9px] font-semibold text-title">Consulta nueva</span>
          <span className="h-1.5 w-1.5 rounded-full bg-teal" />
        </span>
        <span className="text-[7.5px] text-muted">Guardada sola en tu sistema</span>
        {datos.map(([k, v]) => (
          <span key={k} className="flex flex-col rounded-md bg-ink/60 px-1.5 py-1">
            <span className="text-[7px] text-muted">{k}</span>
            <span className="text-[8.5px] font-medium text-list">{v}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

const escenas: Record<IconoServicio, { Escena: () => React.ReactNode; etiqueta: string; leyenda: string }> = {
  web: {
    leyenda: 'Ejemplo con una empresa inventada',
    Escena: Web,
    etiqueta:
      'Ejemplo: la web de una empresa de recarga de matafuegos en la compu y en el celular, con el botón para pedir presupuesto por WhatsApp.',
  },
  seo: {
    leyenda: 'Ejemplo ilustrativo',
    Escena: Posicionamiento,
    etiqueta:
      'Ejemplo: tu empresa en el mapa de Google con 4,9 estrellas y botones para llamar o escribir, y una respuesta de inteligencia artificial que la recomienda.',
  },
  marketing: {
    leyenda: 'Piezas reales de Iron Tower y Fire Vertical',
    Escena: Redes,
    etiqueta: 'Una historia de Fire Vertical y dos publicaciones de Iron Tower: piezas reales hechas por Lupa.',
  },
  sistemas: {
    leyenda: 'Ejemplo con una empresa inventada',
    Escena: Sistemas,
    etiqueta:
      'Ejemplo: un bot de WhatsApp que responde una consulta a las 23:14 y la guarda sola en el sistema de la empresa, lista para presupuestar.',
  },
};

/** La escena con su leyenda: dice si es un ejemplo o un trabajo real. */
export function EscenaServicio({ icono, className }: { icono: IconoServicio; className?: string }) {
  const { Escena, etiqueta, leyenda } = escenas[icono];
  return (
    <figure className={cn('m-0', className)}>
      <Lienzo ancho={ANCHO} alto={ALTO} etiqueta={etiqueta}>
        <Escena />
      </Lienzo>
      <figcaption className="px-5 pb-3 text-[12px] text-muted">{leyenda}</figcaption>
    </figure>
  );
}

/** La web de una empresa de ejemplo en la compu y en el celular (encabezado de las páginas por rubro). */
export function EscenaWeb({ empresa, rubro, className }: { empresa: EmpresaEjemplo; rubro: string; className?: string }) {
  return (
    <figure className={cn('m-0', className)}>
      <Lienzo
        ancho={ANCHO}
        alto={ALTO}
        etiqueta={`Ejemplo: la web de ${empresa.nombre}, una empresa inventada de ${rubro}, en la compu y en el celular, con el botón para pedir presupuesto por WhatsApp.`}
      >
        <WebDe empresa={empresa} />
      </Lienzo>
      <figcaption className="px-5 pb-3 text-[12px] text-muted">Ejemplo con una empresa inventada</figcaption>
    </figure>
  );
}
