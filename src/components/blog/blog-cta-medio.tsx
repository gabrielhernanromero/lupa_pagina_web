import { WhatsApp } from '@/components/brand/icons';
import { buttonVariants } from '@/components/ui/button';
import { WhatsAppLink } from '@/components/whatsapp-link';
import { cn } from '@/lib/utils';

/**
 * Recuadro a mitad del artículo: para quien está leyendo y ya se ve reflejado,
 * sin tener que llegar al final. El mensaje dice qué artículo estaba leyendo.
 */
export function BlogCtaMedio({ title }: { title: string }) {
  return (
    <aside
      aria-label="Diagnóstico sin cargo"
      data-medir-vista="blog-medio"
      className="flex flex-col gap-5 rounded-[18px] border border-teal/30 bg-teal/[0.05] p-[clamp(20px,3vw,28px)] sm:flex-row sm:items-center sm:justify-between sm:gap-8"
    >
      <div className="flex flex-col gap-1.5">
        <p className="m-0 text-balance font-display text-[clamp(19px,2.2vw,22px)] font-semibold leading-[1.3] text-title">
          ¿Lo vemos en tu empresa?
        </p>
        <p className="m-0 text-[15px] leading-[1.6] text-body">
          Miramos tu web, tu ficha de Google y tus redes, y te decimos por WhatsApp qué está bien, qué falta y qué haríamos
          primero.
        </p>
      </div>
      <WhatsAppLink
        mensaje={`Hola Lupa, estaba leyendo "${title}" en el blog y quiero un diagnóstico para mi empresa.`}
        origen="blog_medio"
        className={cn(buttonVariants({ variant: 'primary', size: 'md' }), 'shrink-0 self-start sm:self-auto')}
      >
        <WhatsApp className="h-[18px] w-[18px]" aria-hidden="true" />
        Pedí tu diagnóstico sin cargo
      </WhatsAppLink>
    </aside>
  );
}
