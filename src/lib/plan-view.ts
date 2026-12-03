import { siteConfig } from '@/config/site';
import type { TipoEjemplo } from '@/data/ejemplos-contenido';
import { planes, promoInicial, type Plan } from '@/data/planes';
import type { PlanView } from '@/components/sections/planes-tabs';
import { detallePlan, formatARS, precioLabel, precioSufijo } from './format';

/** Ejemplos de un plan y, en cadena, los de los planes que incluye (Presencia Total → Activa → Básico). */
function ejemplosDelPlan(id?: string): TipoEjemplo[] {
  const p = planes.find((x) => x.id === id);
  return p ? [...(p.ejemplos ?? []), ...ejemplosDelPlan(p.ejemplosDe)] : [];
}

/**
 * Datos de un plan listos para la tarjeta. Los precios se formatean en el servidor
 * y llegan como texto al componente cliente (así no cambian al hidratar).
 */
export function toPlanView(p: Plan): PlanView {
  const conPromo = Boolean(p.precioRegular && p.mostrarPrecio);
  return {
    id: p.id,
    nombre: p.nombre,
    paraQuien: p.paraQuien,
    precio: precioLabel(p),
    sufijo: precioSufijo(p),
    precioRegular: conPromo && p.precioRegular ? formatARS(p.precioRegular) : '',
    etiquetaPromo: promoInicial.etiqueta,
    // La condición de la promoción (si Lupa la confirmó) va debajo del precio.
    detalle: conPromo && promoInicial.condicion ? promoInicial.condicion : detallePlan(p),
    frecuencias: p.frecuencias ?? [],
    incluye: p.incluye,
    nota: p.nota ?? '',
    destacado: Boolean(p.destacado),
    etiquetaDestacado: p.etiquetaDestacado ?? 'Más elegido',
    ctaTexto: p.ctaTexto ?? 'Quiero este plan',
    mensaje: siteConfig.mensajes.plan(p.nombre),
    ejemplos: p.ejemplos ?? [],
    ejemplosHeredados: ejemplosDelPlan(p.ejemplosDe),
    ejemplosHeredadosDe: planes.find((x) => x.id === p.ejemplosDe)?.nombre ?? '',
  };
}
