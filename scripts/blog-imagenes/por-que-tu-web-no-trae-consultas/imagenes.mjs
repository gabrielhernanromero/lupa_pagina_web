const S = 'por-que-tu-web-no-trae-consultas';
const WA = '<svg class="wa-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>';

// Foto de banco genérica: dos personas de traje dándose la mano, dibujadas.
const banco = `<svg viewBox="0 0 200 120" preserveAspectRatio="xMidYMax meet" style="position:absolute;inset:0;width:100%;height:100%">
  <circle cx="70" cy="46" r="15" fill="#64748b"/><path d="M38 120c0-30 14-46 32-46s32 16 32 46z" fill="#475569"/>
  <circle cx="132" cy="44" r="15" fill="#7c8ba1"/><path d="M100 120c0-31 14-47 32-47s32 16 32 47z" fill="#334155"/>
  <path d="M88 96h26" stroke="#e2e8f0" stroke-width="7" stroke-linecap="round"/></svg>`;

const campo = (t, ok) => `<div class="cp"><label>${t}</label><div class="in ${ok ? 'ok' : ''}"></div></div>`;
const formCss = `.fm{background:#fff;border-radius:16px;padding:14px 14px 16px;font-family:Manrope;color:#1c2127}
  .cp{margin-bottom:9px}.cp label{display:block;font:700 15px Manrope;color:#334155;margin-bottom:4px}
  .cp .in{height:30px;border-radius:8px;border:1.5px solid #d6d3d1;background:#fafaf9}
  .cp .in.ok{border-color:#cbd5e1}
  .fm .env{margin-top:4px;height:42px;border-radius:10px;display:flex;align-items:center;justify-content:center;gap:8px;font:800 16px Manrope}
  .fm .env.gris{background:#e5e7eb;color:#6b7280}
  .fm .env.bc{background:var(--bc);color:#fff}
  .fm .env .wa-ico{width:17px;height:17px}`;

export default [
  {
    nombre: `${S}-portada`, lienzo: '1200x675@1.3333',
    estilo: `.pt-visual{gap:0;width:520px;right:44px}
      .esc{position:relative;padding:44px 0 40px}
      .nav{border-radius:16px}.nav .barra{height:34px}.nav .url{font-size:12px;height:20px;line-height:20px}
      .w{font-family:Manrope;color:#333;background:#fff}
      .w .hd{display:flex;justify-content:space-between;align-items:center;padding:12px 18px;background:#1f2937;color:#fff}
      .w .hd b{font:800 16px Manrope;letter-spacing:.06em}.w .hd span{font:600 11px Manrope;opacity:.75}
      .w .ft{height:170px;position:relative;background:linear-gradient(160deg,#cbd5e1,#94a3b8)}
      .w .tx{padding:16px 18px 20px}
      .w h4{font:800 27px/1.12 Manrope;color:#111}
      .w .vm{display:inline-block;margin-top:12px;border:1.5px solid #111;border-radius:8px;padding:8px 18px;font:800 13px Manrope}
      .bb{position:absolute;display:flex;align-items:center;gap:9px;background:#fff;color:#7f1d1d;border:2px solid #fca5a5;border-radius:16px;padding:10px 15px;font:700 18px Inter;box-shadow:0 14px 34px rgba(0,0,0,.45);white-space:nowrap}
      .bb::before{content:'?';width:24px;height:24px;border-radius:50%;background:var(--red);color:#3b0a0a;display:grid;place-items:center;font:800 14px Inter}`,
    datos: {
      portada: true, kicker: 'La guía completa',
      titulo: 'Te visitan, *pero no te escriben.*',
      bajada: 'Los 7 motivos por los que tu web no trae consultas y cómo arreglar cada uno.',
      visual: [{ tipo: 'html', html: `<div class="esc">
        <div class="nav"><div class="barra"><i></i><i></i><i></i><span class="url">brasacero-ejemplo.com.ar</span></div>
          <div class="w"><div class="hd"><b>BRASA CERO S.A.</b><span>Inicio · Empresa · Misión · Contacto</span></div>
          <div class="ft">${banco}</div>
          <div class="tx"><h4>Soluciones integrales para su empresa</h4><span class="vm">Ver más</span></div></div></div>
        <span class="bb" style="left:-28px;top:120px">¿Qué hacen?</span>
        <span class="bb" style="right:-16px;top:196px">¿Trabajan en mi zona?</span>
        <span class="bb" style="left:40px;bottom:6px">¿Cómo les escribo?</span></div>` }],
    },
  },
  {
    nombre: `${S}-formulario`,
    estilo: `${formCss}.p-sub{margin-top:12px}
      .p-fila .p-panel{height:100%}
      .cuenta{font:700 16px/1.35 Inter;margin-top:12px}
      .mal .cuenta{color:#fca5a5}.bien .cuenta{color:#99f6e4}
      .desp{font:700 15px Inter;letter-spacing:.08em;text-transform:uppercase;color:var(--body);margin-top:22px}
      .mini{margin-top:10px;background:#efe7de;border-radius:14px;padding:10px;display:flex;flex-direction:column;gap:7px}
      .mini div{max-width:90%;padding:8px 10px;border-radius:10px;font:500 15px/1.35 Inter;color:#111b21}
      .mini .o{align-self:flex-end;background:#d9fdd3;border-top-right-radius:3px}.mini .i{align-self:flex-start;background:#fff;border-top-left-radius:3px}`,
    datos: {
      kicker: 'Motivo 4', titulo: 'Cada campo de más *es una excusa*',
      bajada: 'Pedí lo justo para poder responder. El resto, cuando ya estén hablando.',
      partes: [
        { tipo: 'fila', gap: 14, align: 'stretch', partes: [
          { tipo: 'comparar', mal: { titulo: '9 campos', partes: [{ tipo: 'html', html: `<div class="fm">${['Nombre', 'Apellido', 'Razón social', 'CUIT', 'Dirección', 'Localidad', 'Email', 'Teléfono', '¿Cómo nos conociste?'].map((t) => campo(t)).join('')}<div class="env gris">Enviar</div></div><div class="cuenta">«Lo lleno después…» y no vuelve.</div>` }] } },
          { tipo: 'comparar', bien: { titulo: '3 campos', partes: [{ tipo: 'html', html: `<div class="fm">${['Nombre', 'Tu WhatsApp', '¿Qué necesitás?'].map((t) => campo(t, true)).join('')}<div class="env bc">${WA}Enviar consulta</div></div><div class="cuenta">Se completa enseguida.</div><div class="desp">Lo demás, por WhatsApp:</div><div class="mini"><div class="o">¡Hola, Laura! ¿En qué zona es?</div><div class="i">En Haedo, cerca de la estación.</div></div>` }] } },
        ] },
      ],
    },
  },
  {
    nombre: `${S}-que-pasa-despues`,
    estilo: `.bt{display:flex;align-items:center;justify-content:center;gap:10px;border-radius:14px;background:var(--bc);color:#fff;font:800 19px Manrope;padding:15px 16px;box-shadow:0 8px 20px rgba(226,84,27,.3)}
      .bt .wa-ico{width:20px;height:20px}
      .dudas{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}
      .dudas span{background:var(--red-soft);border:1.5px solid var(--red-line);color:#fecaca;border-radius:14px 14px 14px 4px;padding:8px 13px;font:600 17px Inter}
      .prom{display:flex;flex-direction:column;gap:8px;margin-top:14px}
      .prom span{display:flex;align-items:center;gap:10px;font:700 17.5px Manrope;color:#1c2127}.prom{padding:0 4px}
      .prom .ico{width:24px;height:24px;font-size:13px}
      .tarj{background:#fff;border-radius:18px;padding:16px}
      .tarj .chip{display:inline-flex;align-items:center;gap:6px;font:700 13px Manrope;color:#9a3412;background:#fff6ef;border:1px solid #f1d9c9;border-radius:99px;padding:4px 10px;margin-bottom:10px}`,
    datos: {
      kicker: 'Motivo 7', titulo: 'Decí qué pasa *cuando te escriben*',
      bajada: 'Antes de escribir, la gente quiere saber a qué se compromete.',
      partes: [
        { tipo: 'comparar',
          mal: { titulo: 'Solo el botón', partes: [{ tipo: 'html', html: `<div class="tarj"><div class="bt">${WA}Escribinos</div></div><div class="dudas"><span>¿Me contestan hoy?</span><span>¿Cobran el presupuesto?</span><span>¿Llegan a mi zona?</span></div>` }] },
          bien: { titulo: 'El botón y qué pasa después', partes: [{ tipo: 'html', html: `<div class="tarj"><div class="bt">${WA}Pedir presupuesto por WhatsApp</div><div class="prom"><span><span class="ico ok">✓</span>Respondemos en el día</span><span><span class="ico ok">✓</span>Presupuesto sin cargo</span><span><span class="ico ok">✓</span>Trabajamos en Morón, Haedo y Castelar</span></div></div>` }] } },
        { tipo: 'nota', t: 'Solo lo que *puedas cumplir*.' },
      ],
    },
  },
  {
    nombre: `${S}-medir`,
    estilo: `.md{display:flex;flex-direction:column;gap:14px}
      .md .it{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:16px 18px}
      .md .cb{display:flex;align-items:center;gap:12px}
      .md .cb b{font:700 21px/1.25 Inter;color:var(--title)}
      .md .cb .num{width:32px;height:32px;font-size:16px;box-shadow:0 0 0 4px rgba(45,212,191,.22)}
      .md .cb small{display:block;font:500 16px/1.35 Inter;color:var(--body);margin-top:2px}
      .md .vis{margin-top:12px}
      .kpi{display:flex;align-items:center;gap:16px;background:#fff;border-radius:14px;padding:12px 16px;color:#202124}
      .kpi .ic{width:42px;height:42px;border-radius:12px;background:var(--wa);color:#fff;display:grid;place-items:center}
      .kpi .ic .wa-ico{width:22px;height:22px}
      .kpi div small{display:block;font:600 14px Inter;color:#5f6368}
      .kpi div b{display:block;font:800 28px/1.1 Sora;color:#202124}
      .kpi .bars{margin-left:auto;display:flex;align-items:flex-end;gap:5px;height:44px}
      .kpi .bars i{width:12px;border-radius:3px 3px 0 0;background:#5eead4}
      .kpi .bars i:last-child{background:#0d9488}
      .ch{background:#efe7de;border-radius:14px;padding:12px;display:flex;flex-direction:column;gap:8px}
      .ch .m{align-self:flex-start;max-width:88%;background:#fff;border-radius:3px 12px 12px 12px;padding:9px 12px;font:500 17px/1.4 Inter;color:#111b21}
      .ch .m mark{background:#ccfbf1;color:#0f5f56;border-radius:5px;padding:0 3px;font-weight:700}
      .ch .tg{align-self:flex-start;display:inline-flex;align-items:center;gap:7px;background:#0f766e;color:#fff;border-radius:99px;padding:5px 12px;font:700 14px Inter}
      .an{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
      .an div{background:#fff;border-radius:12px;padding:10px 12px;color:#1f2937}
      .an small{display:block;font:700 13.5px Inter;color:#64748b}
      .an b{display:block;font:800 26px/1.2 Sora;color:#1f2937;margin-top:2px}`,
    datos: {
      kicker: 'Medirlo', titulo: '¿Tu web *te trae consultas?*',
      bajada: 'Tres formas simples de saberlo.',
      partes: [
        { tipo: 'html', html: `<div class="md">
          <div class="it"><div class="cb"><span class="num">1</span><div><b>Contá los toques al botón</b><small>Con Google Analytics, que es gratis.</small></div></div>
            <div class="vis"><div class="kpi"><span class="ic">${WA}</span><div><small>Toques al botón de WhatsApp</small><b>23 este mes</b></div><span class="bars">${[14, 22, 18, 30, 26, 38].map((h) => `<i style="height:${h}px"></i>`).join('')}</span></div></div></div>
          <div class="it"><div class="cb"><span class="num">2</span><div><b>Usá el mensaje ya escrito</b><small>Cada consulta con esa frase vino de la web.</small></div></div>
            <div class="vis"><div class="ch"><div class="m">Hola, <mark>vengo de la web</mark>. Quiero presupuesto para recargar matafuegos.</div><span class="tg">✓ Vino de la web</span></div></div></div>
          <div class="it"><div class="cb"><span class="num">3</span><div><b>Preguntá «¿cómo nos encontraste?»</b><small>Y anotalo. En un par de meses, sabés qué funciona.</small></div></div>
            <div class="vis"><div class="an"><div><small>La web</small><b>13</b></div><div><small>Recomendación</small><b>6</b></div><div><small>Google Maps</small><b>4</b></div></div></div></div></div>` },
        { tipo: 'nota', t: 'Números de *ejemplo ilustrativo*.' },
      ],
    },
  },
];
