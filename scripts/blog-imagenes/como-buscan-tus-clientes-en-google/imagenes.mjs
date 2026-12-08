const S = 'como-buscan-tus-clientes-en-google';
const PORTADA = '1200x675@1.3333';
const SLIDER = '720x405@2.5';
const sinMarco = '.lienzo{padding:18px 22px}.partes{margin-top:0}.marca{display:none}';
const WA = '<svg class="wa-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>';

// Empresa inventada de control de plagas para el ejemplo de antes y después.
const plagas = (cuerpo) => `<div class="bc" style="--bc:#15803d;--bc-cream:#f1faf3">
  <div class="bc-header" style="padding:10px 26px"><div class="bc-logo"><i></i>Bichos Fuera</div><div style="display:flex;gap:16px;font:600 10.5px Manrope;color:var(--bc-muted)"><span>Servicios</span><span>Zonas</span><span>Contacto</span></div></div>${cuerpo}</div>`;

const pares = [
  ['mantenimiento de equipos extintores', 'recarga de matafuegos'],
  ['acceso por cuerdas', 'arreglar filtración en la medianera del edificio'],
  ['desobstrucción de redes cloacales', 'se tapó la cloaca del galpón'],
  ['servicio integral', 'el nombre de su barrio'],
];

export default [
  {
    nombre: `${S}-portada`, lienzo: PORTADA,
    estilo: '.lbl{font:700 15px Inter;color:var(--body);letter-spacing:.03em}.neq{font:800 46px/1 Sora;color:var(--red);text-align:center}',
    datos: {
      portada: true, kicker: 'Que te encuentren en Google',
      titulo: 'Tu cliente busca *con otras palabras.*',
      bajada: 'Cómo descubrir cómo te buscan y dónde poner esas palabras.',
      visual: [
        { tipo: 'html', html: '<div class="lbl">Lo que escribe tu cliente</div>' },
        { tipo: 'buscador', t: 'fumigar cucarachas restaurante urgente' },
        { tipo: 'html', html: '<div class="neq">≠</div>' },
        { tipo: 'html', html: '<div class="lbl">Lo que dice tu web</div>' },
        { tipo: 'navegador', url: 'tuempresa.com.ar', html: '<div class="bc-hero" style="padding:18px 20px"><div class="bc-h1" style="font-size:23px;margin:0">Soluciones integrales de manejo integrado de plagas urbanas</div><div class="bc-linea" style="width:90%;margin-top:12px"></div><div class="bc-linea" style="width:65%"></div></div>' },
        { tipo: 'etq', ok: false, t: 'Ni una palabra en común' },
      ],
    },
  },
  {
    nombre: `${S}-palabras`,
    estilo: `.cab,.par{display:grid;grid-template-columns:1fr 30px 1fr;align-items:center;gap:8px}
      .cab span{font:700 15px Inter;letter-spacing:.12em;text-transform:uppercase;color:var(--body)}.cab span+span+span{color:var(--teal)}
      .par{margin-top:12px}.vos{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:14px 16px;font:600 19px/1.3 Inter;color:#c3ccd5}
      .cli{background:#fff;color:#1f2937;border-radius:16px 16px 16px 4px;padding:14px 16px;font:700 19px/1.3 Inter;box-shadow:0 10px 26px rgba(0,0,0,.35)}
      .fl{color:var(--teal);font:800 24px Inter;text-align:center}`,
    datos: {
      kicker: 'Dos formas de nombrar lo mismo', titulo: 'Vos decís una cosa, *tu cliente escribe otra*',
      partes: [
        { tipo: 'html', html: `<div class="cab"><span>Vos decís</span><span></span><span>Tu cliente escribe</span></div>` +
          pares.map(([a, b]) => `<div class="par"><div class="vos">${a}</div><div class="fl">→</div><div class="cli">${b}</div></div>`).join('') },
        { tipo: 'nota', t: 'No hay que sacar las palabras del oficio: que estén *las dos*.' },
      ],
    },
  },
  {
    nombre: `${S}-fuentes`,
    estilo: `.lbl{display:flex;align-items:center;gap:12px;font:700 21px Inter;margin-top:6px}
      .auto{background:#fff;border-radius:20px;overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,.5)}
      .auto .in{display:flex;align-items:center;gap:12px;padding:14px 18px;font:500 19px Inter;color:#202124;border-bottom:1px solid #eee}
      .auto .in svg{width:20px;height:20px;color:#5f6368}.auto .in i{width:2px;height:22px;background:#1a73e8}
      .auto .s{display:flex;align-items:center;gap:12px;padding:11px 18px;font:500 18px Inter;color:#202124}
      .auto .s svg{width:17px;height:17px;color:#9aa0a6}.auto .s b{font-weight:700}
      .ej{font:600 13px Inter;color:#9aa6b2;text-align:right;margin-top:10px}`,
    datos: {
      kicker: 'Cómo te buscan', titulo: 'Dos fuentes que *ya tenés a mano*',
      partes: [
        { tipo: 'html', html: '<div class="lbl"><span class="num">1</span>Los mensajes de tus clientes</div>' },
        { tipo: 'chat', nombre: 'Clientes nuevos', sub: 'Cómo te piden las cosas, palabra por palabra', inicial: 'C', color: '#64748b', ancho: 640,
          mensajes: [
            { t: '¿Hacen limpieza de vidrios en altura?', h: '09:14', hl: true },
            { t: '¿Cuánto sale recargar 3 matafuegos de 5 kilos?', h: '11:02', hl: true },
            { t: '¿Trabajan en Pilar?', h: '16:40', hl: true },
          ] },
        { tipo: 'html', html: '<div class="lbl"><span class="num">2</span>Lo que Google sugiere al escribir</div>' },
        { tipo: 'html', html: `<div class="auto"><div class="in"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="7.5"/><path d="m20.5 20.5-4.2-4.2"/></svg>recarga de matafuegos<i></i></div>` +
          ['precio', 'cerca de mí', 'para consorcio', 'en morón'].map((s) => `<div class="s"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="7.5"/><path d="m20.5 20.5-4.2-4.2"/></svg><span>recarga de matafuegos <b>${s}</b></span></div>`).join('') + '</div><div class="ej">Ejemplo ilustrativo</div>' },
        { tipo: 'nota', t: 'Probalo en una pestaña de incógnito, *sin apretar Enter*.' },
      ],
    },
  },
  {
    nombre: `${S}-formula`,
    estilo: `.f{display:flex;flex-direction:column;align-items:stretch;gap:6px}
      .pz{border-radius:16px;padding:12px 16px;display:flex;justify-content:space-between;align-items:center;gap:12px}
      .pz small{font:700 14px Inter;letter-spacing:.1em;text-transform:uppercase;opacity:.85}.pz b{font:800 22px Sora}
      .mas{text-align:center;font:800 26px/1 Sora;color:var(--body)}
      .a{background:rgba(45,212,191,.14);border:1.5px solid var(--teal-line);color:#ccfbf1}
      .b{background:rgba(99,102,241,.16);border:1.5px solid rgba(129,140,248,.5);color:#e0e7ff}
      .c{background:rgba(251,146,60,.14);border:1.5px solid rgba(251,146,60,.5);color:#ffedd5}`,
    datos: {
      kicker: 'Cómo elegir las palabras', titulo: 'Las búsquedas que traen *consultas*',
      bajada: 'Suelen juntar al menos dos de estas tres piezas.',
      partes: [
        { tipo: 'html', html: `<div class="f">
          <div class="pz a"><small>Servicio o problema</small><b>recarga de matafuegos</b></div><div class="mas">+</div>
          <div class="pz b"><small>Para quién</small><b>para consorcios</b></div><div class="mas">+</div>
          <div class="pz c"><small>Dónde</small><b>en Morón</b></div><div class="mas">=</div></div>` },
        { tipo: 'buscador', t: 'recarga de matafuegos para consorcios en Morón' },
        { tipo: 'lista', items: [
          { ok: false, t: '«Matafuegos», solo', d: 'Puede ser alguien que quiere comprar uno, un estudiante o un curioso.' },
          { ok: true, t: 'Servicio + para quién + dónde', d: 'Es alguien que necesita exactamente lo que hacés.' },
        ] },
      ],
    },
  },
  {
    nombre: `${S}-donde-ponerlas`,
    datos: {
      kicker: 'Dónde poner esas palabras', titulo: 'Empezá por el *título de cada página*',
      bajada: 'Es el texto azul que tu cliente ve en Google.',
      partes: [
        { tipo: 'busqueda', consulta: 'recarga de matafuegos morón', items: [
          { sitio: 'Brasa Cero', url: 'brasacero.com.ar', titulo: 'Inicio | Brasa Cero', desc: 'Bienvenidos a nuestro sitio web. Somos una empresa con amplia trayectoria en el rubro.', sello: { ok: false, t: 'No dice qué hacés' } },
          { sitio: 'Brasa Cero', url: 'brasacero.com.ar › recarga-de-matafuegos', titulo: 'Recarga y mantenimiento de matafuegos en Morón | Brasa Cero', desc: 'Recargamos tus matafuegos en 48 h, con tarjeta de control. Comercios y consorcios de Morón y alrededores.', sello: { ok: true, t: 'Con las palabras del cliente' } },
        ] },
        { tipo: 'html', html: '<div style="font:700 21px Inter;margin-top:10px">Y después, en estos cuatro lugares:</div>' },
        { tipo: 'lista', items: [
          { n: 2, t: 'El título visible y el primer párrafo' },
          { n: 3, t: 'Una página por cada servicio' },
          { n: 4, t: 'Las preguntas frecuentes, como las hace el cliente' },
          { n: 5, t: 'Tu Perfil de Negocio de Google' },
        ] },
      ],
    },
  },
  {
    nombre: `${S}-antes`, lienzo: SLIDER, estilo: sinMarco,
    datos: { partes: [{ tipo: 'navegador', url: 'bichosfuera.com.ar', alto: 330, html: plagas(`
      <div style="display:grid;grid-template-columns:1.15fr 1fr;gap:26px;padding:24px 28px;align-items:center">
        <div><div class="bc-h1" style="font-size:27px;margin:0">Soluciones integrales en manejo de plagas urbanas</div>
        <div class="bc-p" style="font-size:12px;margin-top:10px">Somos una empresa líder con amplia trayectoria, comprometida con la calidad y la excelencia en cada servicio.</div>
        <div class="bc-btn sec" style="margin-top:14px;width:150px">Más información</div></div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">${'<div style="height:66px;border-radius:10px;background:#f3f4f6;display:grid;place-items:center"><i style="width:24px;height:24px;border-radius:50%;background:#d1d5db"></i></div>'.repeat(6)}</div>
      </div>`) }] },
  },
  {
    nombre: `${S}-despues`, lienzo: SLIDER, estilo: sinMarco,
    datos: { partes: [{ tipo: 'navegador', url: 'bichosfuera.com.ar', alto: 330, html: plagas(`
      <div style="display:grid;grid-template-columns:1.15fr 1fr;gap:24px;padding:20px 28px;align-items:center;background:var(--bc-cream);height:290px">
        <div><div class="bc-chip">Zona Oeste · Respondemos en el día</div>
        <div class="bc-h1" style="font-size:23px">Fumigación de <span>cucarachas, roedores y mosquitos</span> para comercios, consorcios e industrias</div>
        <div class="bc-p" style="font-size:11px">Fumigamos restaurantes, depósitos y edificios en Morón, Ituzaingó y Merlo. Te dejamos el comprobante de cada servicio.</div>
        <div class="bc-btn" style="margin-top:12px;font-size:11.5px">${WA}Pedir presupuesto por WhatsApp</div></div>
        <div style="background:#fff;border-radius:12px;padding:16px;box-shadow:0 10px 24px rgba(0,0,0,.12);font-family:Manrope">
          <div style="font:800 9px Manrope;letter-spacing:.14em;color:var(--bc);text-transform:uppercase">Comprobante de servicio</div>
          <div style="font:800 15px Manrope;margin-top:6px">Restaurante · Morón</div>
          ${['Desinsectación: cucarachas', 'Control de roedores', 'Próxima visita: 30 días'].map((t) => `<div style="display:flex;gap:7px;align-items:center;font:600 11px Manrope;margin-top:8px"><span style="width:15px;height:15px;border-radius:50%;background:#dcfce7;color:#15803d;display:grid;place-items:center;font-size:9px">✓</span>${t}</div>`).join('')}
        </div>
      </div>`) }] },
  },
];
