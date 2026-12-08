import { Check } from 'lucide-react';

import { WhatsApp } from '@/components/brand/icons';
import type { EmpresaEjemplo } from '@/data/empresas-ejemplo';
import { cn } from '@/lib/utils';

const TINTA = '#1C2127';
const GRIS = '#5D6772';
const LINEA = '#ECE3DC';

function Logo({ empresa, chico }: { empresa: EmpresaEjemplo; chico?: boolean }) {
  return (
    <span className={cn('flex items-center gap-1.5 font-extrabold', chico ? 'text-[9.5px]' : 'text-[10.5px]')}>
      <span
        className="flex h-[15px] w-[15px] items-center justify-center rounded-[4px] text-[8px] font-extrabold text-white"
        style={{ background: empresa.color }}
      >
        {empresa.nombre[0]}
      </span>
      {empresa.nombre}
    </span>
  );
}

function Titular({ empresa, className }: { empresa: EmpresaEjemplo; className?: string }) {
  const [antes, marca, despues] = empresa.titular;
  return (
    <span className={cn('block font-extrabold tracking-[-0.02em]', className)}>
      {antes}
      <span style={{ color: empresa.color }}>{marca}</span>
      {despues}
    </span>
  );
}

function Chip({ empresa }: { empresa: EmpresaEjemplo }) {
  return (
    <span
      className="inline-flex w-fit items-center gap-1 rounded-full border bg-white px-1.5 py-[2px] text-[7px] font-bold"
      style={{ color: empresa.colorTexto, borderColor: `${empresa.color}33` }}
    >
      <span className="h-1 w-1 rounded-full bg-[#16A34A]" />
      {empresa.chip}
    </span>
  );
}

function Boton({ empresa, className }: { empresa: EmpresaEjemplo; className?: string }) {
  return (
    <span
      className={cn('flex items-center justify-center gap-1 rounded-[6px] px-2 py-[6px] font-extrabold text-white', className)}
      style={{ background: empresa.color, boxShadow: `0 4px 10px ${empresa.color}47` }}
    >
      <WhatsApp className="h-[9px] w-[9px]" />
      {empresa.boton}
    </span>
  );
}

/** La web de una empresa de ejemplo, como se ve en la compu. Va dentro de un MarcoNavegador. */
export function WebEjemploEscritorio({ empresa }: { empresa: EmpresaEjemplo }) {
  return (
    <div className="flex h-full flex-col bg-white" style={{ color: TINTA }}>
      <div className="flex items-center justify-between border-b px-3.5 py-2" style={{ borderColor: LINEA }}>
        <Logo empresa={empresa} />
        <span className="flex items-center gap-3 text-[8px] font-semibold" style={{ color: GRIS }}>
          <span>Servicios</span>
          <span>Zonas</span>
          <span>Preguntas</span>
          <span className="rounded-[5px] px-1.5 py-[3px] text-white" style={{ background: empresa.color }}>
            Contacto
          </span>
        </span>
      </div>
      <div className="flex flex-col gap-1.5 px-3.5 py-3" style={{ background: empresa.crema }}>
        <Chip empresa={empresa} />
        <Titular empresa={empresa} className="max-w-[230px] text-[17px] leading-[1.1]" />
        <span className="max-w-[240px] text-[8.5px] font-medium leading-[1.45]" style={{ color: GRIS }}>
          {empresa.bajada}
        </span>
        <Boton empresa={empresa} className="mt-1 w-fit text-[8.5px]" />
      </div>
      <div className="grid flex-1 grid-cols-3 gap-2 px-3.5 py-2.5">
        {empresa.servicios.map((s) => (
          <span key={s} className="flex flex-col gap-1 rounded-[7px] border p-2" style={{ borderColor: LINEA }}>
            <span
              className="flex h-3.5 w-3.5 items-center justify-center rounded-full"
              style={{ background: `${empresa.color}1A`, color: empresa.color }}
            >
              <Check className="h-2 w-2" strokeWidth={3.5} />
            </span>
            <span className="text-[8px] font-bold leading-tight">{s}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/** La misma web en el celular. Va dentro de un MarcoCelular. */
export function WebEjemploCelular({ empresa }: { empresa: EmpresaEjemplo }) {
  return (
    <div className="flex h-full flex-col bg-white" style={{ color: TINTA }}>
      <div className="flex items-center justify-between border-b px-2.5 py-1.5" style={{ borderColor: LINEA }}>
        <Logo empresa={empresa} chico />
        <span className="flex h-4 w-4 items-center justify-center rounded-[4px] text-white" style={{ background: empresa.color }}>
          <WhatsApp className="h-2.5 w-2.5" />
        </span>
      </div>
      <div className="flex flex-col gap-1.5 px-2.5 py-2.5" style={{ background: empresa.crema }}>
        <Titular empresa={empresa} className="text-[13px] leading-[1.12]" />
        <span className="text-[7.5px] font-medium leading-[1.4]" style={{ color: GRIS }}>
          {empresa.bajada}
        </span>
        <Boton empresa={empresa} className="mt-0.5 text-[7px]" />
      </div>
      <div className="flex flex-col gap-1.5 px-2.5 py-2">
        {empresa.servicios.slice(0, 2).map((s) => (
          <span key={s} className="flex items-center gap-1.5 rounded-[6px] border px-1.5 py-1.5 text-[7.5px] font-bold" style={{ borderColor: LINEA }}>
            <Check className="h-2 w-2 shrink-0" strokeWidth={3.5} style={{ color: empresa.color }} />
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}
