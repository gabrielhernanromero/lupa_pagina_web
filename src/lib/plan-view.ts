import { siteConfig } from '@/config/site';
import { promoInicial, type Plan } from '@/data/planes';
import type { PlanView } from '@/components/sections/planes-tabs';
import { detallePlan, formatARS, precioLabel, precioSufijo } from './format';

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
    ejemplos: p.ejemplos ?? '',
  };
}
