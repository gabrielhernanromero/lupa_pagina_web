const S = 'boton-de-whatsapp-en-tu-web';
const WA = '<svg class="wa-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>';
const ENVIAR = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 20.5 21 12 3 3.5v6.6l12 1.9-12 1.9z"/></svg>';

// Un mensaje ya escrito, como queda en la caja de WhatsApp.
const caja = (t) => `<div class="cj"><div class="tx">${t}</div><div class="en">${ENVIAR}</div></div>`;
const cajaCss = `.cj{display:flex;align-items:flex-end;gap:10px;background:#efe7de;border-radius:18px;padding:12px}
  .cj .tx{flex:1;background:#fff;border-radius:16px;padding:11px 15px;font:500 18px/1.42 Inter;color:#111b21}
  .cj .tx mark{background:#ccfbf1;color:#0f5f56;border-radius:5px;padding:0 3px;font-weight:700}
  .cj .en{width:44px;height:44px;border-radius:50%;background:#00a884;color:#fff;display:grid;place-items:center;flex:none}
  .cj .en svg{width:20px;height:20px}`;

export default [
  {
    nombre: `${S}-portada`, lienzo: '1200x675@1.3333',
    estilo: `${cajaCss}.pt-visual{gap:0;align-items:stretch}
      .web{background:#fff;border-radius:20px;padding:20px 22px 22px;font-family:Manrope;color:var(--bc-ink);box-shadow:0 24px 60px rgba(0,0,0,.5)}
      .web .bc-chip{font-size:12px;padding:5px 11px}
      .web h4{font:800 27px/1.12 Manrope;letter-spacing:-.02em;margin-top:11px}.web h4 span{color:var(--bc)}
      .web .bc-btn{font-size:17px;padding:15px 16px;border-radius:13px;margin-top:16px;gap:9px}
      .web .bc-btn .wa-ico{width:19px;height:19px}
      .web .bc-btn{outline:3px solid var(--teal);outline-offset:4px}
      .baja{display:flex;align-items:center;gap:12px;justify-content:center;padding:16px 0;font:700 16px Inter;color:var(--teal)}
      .baja i{font:800 26px/1 Inter;font-style:normal}
      .wsp{border-radius:20px;overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,.5)}
      .wsp .chat-head{padding:12px 16px}.wsp .chat-head .av{width:36px;height:36px}.wsp .chat-head b{font-size:16px}.wsp .chat-head small{font-size:12px}
      .wsp .cj{border-radius:0;padding:14px}.wsp .cj .tx{outline:3px solid var(--teal);outline-offset:2px}`,
    datos: {
      portada: true, kicker: 'El botón de WhatsApp',
      titulo: 'Un toque y *ya te están escribiendo.*',
      bajada: 'Dónde poner el botón en tu web y qué mensaje dejar escrito.',
      visual: [{ tipo: 'html', html: `<div class="web"><span class="bc-chip">Respondemos en el día · Zona Oeste</span>
          <h4>Recarga y control de matafuegos en <span>Zona Oeste</span></h4>
          <div class="bc-btn">${WA}Pedir presupuesto por WhatsApp</div></div>
        <div class="baja"><i>↓</i>Se abre el chat con el mensaje ya escrito</div>
        <div class="wsp"><div class="chat-head"><div class="av"><svg width="12" height="12" viewBox="0 0 12 12"><path d="M6 2 L10 9 H2 Z" fill="#fff"/></svg></div><div><b>Brasa Cero</b><small>Cuenta de empresa</small></div></div>
        ${caja('Hola, vengo de la web. Quiero presupuesto para recargar matafuegos.')}</div>` }],
    },
  },
  {
    nombre: `${S}-mensajes`,
    estilo: `${cajaCss}.msj{display:flex;flex-direction:column;gap:14px}
      .msj .it{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:14px 16px 16px}
      .msj small{display:flex;align-items:center;gap:9px;font:700 14px Inter;letter-spacing:.1em;text-transform:uppercase;color:var(--body);margin-bottom:10px}
      .msj small i{width:22px;height:22px;border-radius:6px;background:#1d2731;border:1px solid var(--line);display:grid;place-items:center;font:800 12px Inter;font-style:normal;color:var(--teal)}`,
    datos: {
      kicker: 'El mensaje ya escrito', titulo: 'Un mensaje *para cada página*',
      bajada: 'Tu cliente solo toca «enviar». Y vos sabés de dónde llegó.',
      partes: [
        { tipo: 'html', html: `<div class="msj">
          <div class="it"><small><i>1</i>Botón de la portada</small>${caja('Hola, <mark>vengo de la web</mark>. Quiero pedir un presupuesto.')}</div>
          <div class="it"><small><i>2</i>Página de recarga</small>${caja('Hola, <mark>vengo de la web</mark>. Quiero presupuesto para recargar matafuegos.')}</div>
          <div class="it"><small><i>3</i>Página de fumigación</small>${caja('Hola, <mark>vengo de la web</mark>. Quiero presupuesto para fumigar un consorcio.')}</div></div>` },
        { tipo: 'grilla', cols: 3, items: [
          { ok: true, t: 'Corto' },
          { ok: true, t: 'En primera persona' },
          { ok: true, t: 'Se manda tal cual' },
        ] },
        { tipo: 'nota', t: '*«Vengo de la web»* te dice de dónde llegó cada consulta.' },
      ],
    },
  },
  {
    nombre: `${S}-errores`,
    estilo: `.er{display:flex;flex-direction:column;gap:12px}
      .er .it{display:grid;grid-template-columns:1fr 252px;gap:16px;align-items:center;background:var(--card);border:1px solid var(--line);border-radius:20px;padding:14px 14px 14px 18px}
      .er .tx{display:flex;gap:12px;align-items:flex-start}
      .er .tx .ico{width:28px;height:28px;margin-top:1px}
      .er b{display:block;font:700 20px/1.28 Inter;color:var(--title)}
      .er p{font:500 16.5px/1.4 Inter;color:var(--teal);margin-top:5px}
      .er .vis{height:96px;border-radius:14px;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px;position:relative;overflow:hidden;font-family:Manrope;color:#1c2127}
      .v-img{width:200px;height:62px;border-radius:9px;background:linear-gradient(135deg,#fde68a,#fdba74);display:grid;place-items:center;font:italic 800 21px Georgia;color:#7c2d12;position:relative}
      .v-img::after{content:'imagen';position:absolute;right:6px;bottom:3px;font:700 10px Inter;color:#9a3412;opacity:.75;font-style:normal}
      .v-link{font:600 17px/1 ui-monospace,Menlo,monospace;color:#1c2127;letter-spacing:-.02em}
      .v-link s{color:#dc2626;text-decoration-thickness:3px;background:#fee2e2;border-radius:3px}
      .v-link + small{font:700 12px Inter;color:#b91c1c}
      .v-form{width:190px}.v-form .c{height:16px;border-radius:5px;border:1.5px solid #d6d3d1;margin-bottom:6px}
      .v-form .b{height:26px;border-radius:7px;background:var(--bc);color:#fff;font:800 12px Manrope;display:flex;align-items:center;padding-left:12px}
      .v-flot{position:absolute;right:30px;bottom:9px;width:44px;height:44px;border-radius:50%;background:var(--wa);display:grid;place-items:center;color:#fff;box-shadow:0 4px 12px rgba(0,0,0,.3)}
      .v-flot .wa-ico{width:22px;height:22px}
      .v-msg{align-self:stretch;margin:0 12px;background:#d9fdd3;border-radius:10px 3px 10px 10px;padding:8px 10px;font:500 14px/1.3 Inter;color:#111b21;text-align:right}
      .v-msg small{display:block;font:600 11.5px Inter;color:#b91c1c;margin-top:3px}
      .v-bt{display:flex;align-items:center;gap:6px;border-radius:9px;background:var(--wa);color:#fff;font:800 12.5px Manrope;padding:8px 10px;white-space:nowrap}
      .v-bt.x{opacity:.55}.v-bt .wa-ico{width:14px;height:14px}`,
    datos: {
      kicker: 'Errores comunes', titulo: 'Cinco errores *que frenan los mensajes*',
      bajada: 'Y cómo se arregla cada uno.',
      partes: [
        { tipo: 'html', html: `<div class="er">
          <div class="it"><div class="tx"><span class="ico no">✕</span><div><b>El número en una imagen</b><p>Que sea un botón o un link.</p></div></div>
            <div class="vis"><div class="v-img">11 4000-0000</div></div></div>
          <div class="it"><div class="tx"><span class="ico no">✕</span><div><b>Un link mal armado</b><p>Sin el 0 ni el 15. Probalo siempre.</p></div></div>
            <div class="vis"><div class="v-link">wa.me/549<s>0</s>11<s>15</s>4000…</div><small>El chat puede no abrir</small></div></div>
          <div class="it"><div class="tx"><span class="ico no">✕</span><div><b>El flotante tapa otro botón</b><p>Revisá cada página en el celular.</p></div></div>
            <div class="vis"><div class="v-form"><div class="c"></div><div class="c"></div><div class="b">Enviar</div></div><div class="v-flot">${WA}</div></div></div>
          <div class="it"><div class="tx"><span class="ico no">✕</span><div><b>Nadie contesta</b><p>Dejá un mensaje de bienvenida y otro para fuera de horario.</p></div></div>
            <div class="vis"><div class="v-msg">Hola, quiero un presupuesto.<small>Sin respuesta hace 3 días</small></div></div></div>
          <div class="it"><div class="tx"><span class="ico no">✕</span><div><b>Un botón que dice solo «WhatsApp»</b><p>Decí qué pasa al tocarlo.</p></div></div>
            <div class="vis"><div class="v-bt x">${WA}WhatsApp</div><div class="v-bt">${WA}Pedir presupuesto por WhatsApp</div></div></div></div>` },
      ],
    },
  },
];
