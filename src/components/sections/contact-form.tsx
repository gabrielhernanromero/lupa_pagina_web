'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

import { WhatsApp } from '@/components/brand/icons';
import { Input } from '@/components/ui/input';
import { buttonVariants } from '@/components/ui/button';
import { WhatsAppLink } from '@/components/whatsapp-link';
import { necesidades } from '@/data/home';
import { trackEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';

/**
 * Formulario corto para quien prefiere que le escribamos nosotros: nombre, WhatsApp y qué necesita.
 * La consulta queda en la bandeja del panel (y llega el aviso por mail); no abre WhatsApp.
 * Quien quiere escribir primero tiene los botones de WhatsApp en toda la web.
 */

interface FormState {
  nombre: string;
  whatsapp: string;
  necesidad: string;
}

type Campo = keyof FormState;
type Estado = 'editando' | 'enviando' | 'enviado' | 'error';

const vacio: FormState = { nombre: '', whatsapp: '', necesidad: '' };

function validar(f: FormState): { campo: Campo; mensaje: string } | null {
  if (!f.nombre.trim()) return { campo: 'nombre', mensaje: 'Completá tu nombre.' };
  if (f.whatsapp.replace(/\D/g, '').length < 8) return { campo: 'whatsapp', mensaje: 'Dejanos un WhatsApp con código de área.' };
  if (!f.necesidad) return { campo: 'necesidad', mensaje: 'Elegí qué necesitás.' };
  return null;
}

/** Mensaje para el WhatsApp de respaldo (si la persona prefiere escribir o si no se pudo guardar). */
function armarMensaje(f: FormState): string {
  return [
    'Hola Lupa, les dejé mis datos en la web.',
    `Nombre: ${f.nombre.trim()}`,
    f.necesidad && `Necesito: ${f.necesidad}`,
  ]
    .filter(Boolean)
    .join('\n');
}

const labelClasses = 'flex flex-col gap-[7px] text-[13px] font-medium text-list';

export function ContactForm() {
  const [form, setForm] = useState<FormState>(vacio);
  const [error, setError] = useState<{ campo: Campo; mensaje: string } | null>(null);
  const [estado, setEstado] = useState<Estado>('editando');
  const [errorEnvio, setErrorEnvio] = useState('');
  const [trampa, setTrampa] = useState('');
  const abierto = useRef(0);
  const empezado = useRef(false);
  const listoRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    abierto.current = Date.now();
  }, []);

  // Al terminar, el foco pasa al aviso para que los lectores de pantalla lo lean.
  useEffect(() => {
    if (estado === 'enviado') listoRef.current?.focus();
  }, [estado]);

  /** form_start: la primera vez que la persona toca un campo. */
  const onFocus = () => {
    if (empezado.current) return;
    empezado.current = true;
    trackEvent('form_start', {});
  };

  const set = (k: Campo) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value;
    setForm((s) => ({ ...s, [k]: v }));
    setError(null);
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (estado === 'enviando') return;
    const err = validar(form);
    if (err) {
      setError(err);
      trackEvent('form_error', { campo: err.campo });
      e.currentTarget.querySelector<HTMLElement>(`[data-campo="${err.campo}"]`)?.focus();
      return;
    }

    setEstado('enviando');
    setErrorEnvio('');
    try {
      const res = await fetch('/api/consultas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombre: form.nombre.trim(),
          whatsapp: form.whatsapp.trim(),
          necesidad: form.necesidad,
          pagina: window.location.pathname,
          website: trampa,
          t: abierto.current ? Date.now() - abierto.current : undefined,
        }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error || 'No pudimos guardar tus datos.');
      }
      trackEvent('submit_form', { necesidad: form.necesidad });
      setEstado('enviado');
    } catch (e) {
      setErrorEnvio(e instanceof Error && e.message !== 'Failed to fetch' ? e.message : 'No pudimos guardar tus datos.');
      setEstado('error');
    }
  };

  const invalid = (c: Campo) => (error?.campo === c ? true : undefined);
  const primerNombre = form.nombre.trim().split(/\s+/)[0];

  if (estado === 'enviado') {
    return (
      <div
        role="status"
        className="flex flex-col gap-4 rounded-[20px] border border-teal/35 bg-surface p-[clamp(22px,3vw,32px)]"
      >
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-teal/15 text-teal" aria-hidden="true">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>
        <h3 ref={listoRef} tabIndex={-1} className="m-0 font-display text-[24px] font-semibold text-title outline-none">
          Listo, {primerNombre}.
        </h3>
        <p className="m-0 text-[16px] leading-[1.6]">
          Te escribimos al <strong className="font-semibold text-title">{form.whatsapp.trim()}</strong> dentro del día hábil para
          arrancar con el diagnóstico.
        </p>
        <p className="m-0 border-t border-line pt-4 text-[14.5px] leading-[1.6] text-body">
          ¿Preferís arrancar ahora?{' '}
          <WhatsAppLink mensaje={armarMensaje(form)} origen="formulario" className="font-semibold">
            Escribinos por WhatsApp
          </WhatsAppLink>
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      onFocus={onFocus}
      noValidate
      aria-label="Pedir que te escribamos"
      aria-busy={estado === 'enviando'}
      className="relative flex flex-col gap-5 rounded-[20px] border border-line bg-surface p-[clamp(22px,3vw,32px)]"
    >
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))] gap-3.5">
        <label className={labelClasses}>
          Tu nombre
          <Input
            name="nombre"
            data-campo="nombre"
            value={form.nombre}
            onChange={set('nombre')}
            autoComplete="name"
            required
            aria-invalid={invalid('nombre')}
            aria-describedby={invalid('nombre') && 'form-error'}
          />
        </label>
        <label className={labelClasses}>
          Tu WhatsApp
          <Input
            type="tel"
            name="whatsapp"
            data-campo="whatsapp"
            inputMode="tel"
            placeholder="11 2345-6789"
            value={form.whatsapp}
            onChange={set('whatsapp')}
            autoComplete="tel"
            required
            aria-invalid={invalid('whatsapp')}
            aria-describedby={invalid('whatsapp') && 'form-error'}
          />
        </label>
      </div>

      <fieldset className="m-0 flex flex-col border-0 p-0">
        <legend className="mb-2.5 p-0 text-[13px] font-medium text-list">¿Qué necesitás?</legend>
        <div className="flex flex-wrap gap-2">
          {necesidades.map((label, i) => {
            const selected = form.necesidad === label;
            return (
              <button
                key={label}
                type="button"
                data-campo={i === 0 ? 'necesidad' : undefined}
                aria-pressed={selected}
                onClick={() => {
                  setForm((s) => ({ ...s, necesidad: label }));
                  setError(null);
                }}
                className={cn(
                  'cursor-pointer rounded-full border px-3.5 py-[9px] text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal',
                  selected
                    ? 'border-teal bg-teal/[0.14] text-title'
                    : 'border-line-strong bg-transparent text-body hover:border-teal/60 hover:text-title',
                )}
              >
                {label}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Campo trampa para robots: oculto para las personas y para los lectores de pantalla. */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden">
        <label>
          Sitio web
          <input type="text" name="website" tabIndex={-1} autoComplete="off" value={trampa} onChange={(e) => setTrampa(e.target.value)} />
        </label>
      </div>

      {error && (
        <p id="form-error" role="alert" className="m-0 text-sm text-danger">
          {error.mensaje}
        </p>
      )}

      {estado === 'error' && (
        <div role="alert" className="flex flex-col gap-3 rounded-[12px] border border-danger/40 bg-danger/[0.06] p-4 text-sm leading-[1.55]">
          <p className="m-0 text-title">{errorEnvio} Escribinos por WhatsApp y te respondemos igual.</p>
          <WhatsAppLink
            mensaje={armarMensaje(form)}
            origen="formulario"
            className={cn(buttonVariants({ variant: 'outline', size: 'md' }), 'self-start border-white/[0.16]')}
          >
            <WhatsApp className="h-[18px] w-[18px]" aria-hidden="true" />
            Escribir por WhatsApp
          </WhatsAppLink>
        </div>
      )}

      <button
        type="submit"
        // aria-disabled y no disabled: así el botón no pierde el foco mientras se envía.
        aria-disabled={estado === 'enviando'}
        className={cn(buttonVariants({ variant: 'primary', size: 'lg' }), 'w-full p-[15px] aria-disabled:cursor-wait aria-disabled:opacity-70')}
      >
        {estado === 'enviando' ? 'Enviando…' : 'Quiero que me escriban'}
      </button>
      <p className="m-0 text-[12.5px] leading-[1.55] text-muted">
        Te escribimos a ese número dentro del día hábil. Guardamos tus datos solo para responderte.{' '}
        <Link href="/privacidad">Política de privacidad</Link>
      </p>
    </form>
  );
}
