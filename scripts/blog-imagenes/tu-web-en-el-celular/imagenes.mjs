const S = 'tu-web-en-el-celular';
const SLIDER = '720x405@2.5';
const WA = '<svg class="wa-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>';
const TEL = '<svg class="wa-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z"/></svg>';
const svg = (d) => `<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;

// Empresa inventada de impermeabilización (azul) para las maquetas de este artículo.
const TF = '--bc:#1d4ed8;--bc-dark:#1e40af;--bc-cream:#eff6ff';
const tfCss = `.tf .bc-chip{color:#1e3a8a;border-color:#bfdbfe}.tf .bc-btn{box-shadow:0 6px 14px rgba(29,78,216,.28)}`;

// Versión buena para celular.
const movilBien = (extra = '') => `<div class="bc tf" style="${TF}">
  <div class="bc-header"><div class="bc-logo"><i></i>Techo Firme</div><div class="bc-wa-mini"></div></div>
  <div class="bc-hero"><div class="bc-chip">Zona Oeste · Respondemos en el día</div>
    <div class="bc-h1">Impermeabilización de <span>terrazas</span> en Zona Oeste</div>
    <div class="bc-p">Para edificios, consorcios y casas. Inspección y presupuesto en 48 h.</div>
    <div class="bc-btn" style="margin-top:10px">${WA}Pedir presupuesto por WhatsApp</div>
    <div class="bc-btn sec" style="margin-top:7px">${TEL}Llamar al 11 4000-0000</div></div>${extra}</div>`;

// Web de escritorio sin adaptar, achicada dentro del celular.
const escritorioAchicado = `<div style="width:420px;transform:scale(.4);transform-origin:0 0;font-family:Manrope;color:#333;background:#fff">
  <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 14px;background:#0f2a5c;color:#fff;font:800 13px Manrope">TECHO FIRME S.A.<span style="font:600 9px Manrope;opacity:.8">Inicio · Empresa · Misión · Servicios · Obras · Clientes · Novedades · Contacto</span></div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;padding:14px">
    <div style="font:500 9px/1.5 Manrope">Bienvenidos a Techo Firme S.A., empresa líder con más de 20 años de trayectoria en soluciones integrales para la construcción y el mantenimiento edilicio. Nuestra misión es brindar a nuestros clientes un servicio de excelencia, con los más altos estándares de calidad y compromiso con el medio ambiente.<br><br>Contamos con un equipo de profesionales altamente capacitados.</div>
    <div style="height:150px;border-radius:6px;background:#e5e7eb;display:grid;place-items:center"><div style="width:36px;height:36px;border-radius:50%;border:5px solid #cbd5e1;border-top-color:#64748b"></div></div>
  </div>
  <div style="margin:0 14px;height:60px;border-radius:6px;background:linear-gradient(90deg,#0f2a5c,#2563eb);display:grid;place-items:center;font:italic 800 20px Georgia;color:#fde047">Llámenos: 4000-0000</div>
  <div style="padding:14px;font:500 9px/1.5 Manrope">Realizamos todo tipo de trabajos de impermeabilización, membranas, techados, zinguería, pintura de fachadas, hidrolavado y mucho más. Consulte sin compromiso.</div>
</div>`;

const cookies = `<div style="position:absolute;left:0;right:0;bottom:0;background:#1f2937;color:#e5e7eb;padding:12px 12px 16px;font:500 10px/1.45 Inter;z-index:4">Este sitio utiliza cookies propias y de terceros para mejorar su experiencia de navegación. Al continuar navegando acepta su uso.<div style="display:flex;gap:6px;margin-top:8px"><span style="flex:1;text-align:center;background:#fff;color:#111;border-radius:6px;padding:6px;font-weight:700">Aceptar</span><span style="flex:1;text-align:center;border:1px solid #6b7280;border-radius:6px;padding:6px">Configurar</span></div></div>`;

const chip = (ok, t) => `<div class="ch ${ok ? 'ok' : 'no'}"><span class="ico">${ok ? '✓' : '✕'}</span>${t}</div>`;
const escena = (izq, tel, der) => `<div class="esc"><div class="col">${izq.join('')}</div>${tel}<div class="col">${der.join('')}</div></div>`;
const telefono = (html, estilo = '') => `<div class="cel" style="width:184px"><div class="pantalla" style="height:345px;${estilo}"><div class="isla"></div><div class="estado"><span>10:42</span><span>●●●</span></div>${html}</div></div>`;
const sliderCss = `.pantalla>.bc{zoom:.74}.lienzo{padding:16px 22px}.partes{margin-top:0}.marca{display:none}
  .esc{display:grid;grid-template-columns:1fr 184px 1fr;gap:20px;align-items:center;height:369px}
  .col{display:flex;flex-direction:column;gap:14px;padding-bottom:40px}
  .ch{display:flex;align-items:center;gap:10px;background:var(--card);border:1.5px solid var(--line);border-radius:14px;padding:11px 12px;font:700 15px/1.3 Inter;color:var(--title)}
  .ch.no{border-color:var(--red-line)}.ch.ok{border-color:var(--teal-line)}.ch .ico{width:24px;height:24px;font-size:13px}
  .cel{border-radius:30px;padding:7px}.cel .pantalla{border-radius:24px}.cel .estado{height:26px;font-size:9px;padding:0 16px}.cel .isla{width:64px;height:17px;top:6px}
  ${tfCss}`;

export default [
  {
    nombre: `${S}-portada`, lienzo: '1200x675@1.3333',
    estilo: `${tfCss}.pt-visual{gap:0}
      .lst{display:flex;flex-direction:column;gap:10px}
      .lst div{display:flex;align-items:center;gap:10px;background:var(--card);border:1px solid var(--teal-line);border-radius:14px;padding:10px 12px;font:700 15.5px/1.25 Inter}
      .lst .ico{width:24px;height:24px;font-size:13px}
      .reloj{display:inline-flex;align-items:center;gap:8px;align-self:flex-start;background:var(--teal);color:#052420;border-radius:99px;padding:7px 14px;font:800 16px Sora;margin-bottom:6px}`,
    datos: {
      portada: true, kicker: 'Que te encuentren en Google',
      titulo: '¿Tu web pasa *la prueba del celular?*',
      bajada: 'Seis puntos para revisar en 2 minutos, con datos móviles.',
      visual: [{ tipo: 'fila', gap: 22, align: 'center', partes: [
        { tipo: 'celular', ancho: 250, alto: 500, html: movilBien(`<div style="padding:12px 14px"><div class="bc-h2">Cómo trabajamos</div>${['Inspección sin cargo', 'Presupuesto por escrito', 'Garantía del trabajo'].map((t) => `<div class="bc-card" style="margin-top:7px;font:700 10.5px Manrope">${t}</div>`).join('')}</div>`) },
        { tipo: 'html', flex: 1.05, html: `<div class="lst"><span class="reloj">⏱ 2 minutos</span>${['Se entiende en 3 segundos', 'Se lee sin zoom', 'El teléfono se puede tocar', 'Carga rápido', 'Presupuesto en 1 minuto', 'Nada tapa la pantalla'].map((t) => `<div><span class="ico ok">✓</span>${t}</div>`).join('')}</div>` },
      ] }],
    },
  },
  {
    nombre: `${S}-antes`, lienzo: SLIDER, estilo: sliderCss,
    datos: { partes: [{ tipo: 'html', html: escena(
      [chip(false, 'Letra chiquita: hay que hacer zoom'), chip(false, 'La foto no termina de cargar')],
      telefono(`<div style="height:300px;overflow:hidden">${escritorioAchicado}</div>${cookies}`),
      [chip(false, 'El teléfono está dentro de una imagen'), chip(false, 'Un cartel tapa la pantalla')],
    ) }] },
  },
  {
    nombre: `${S}-despues`, lienzo: SLIDER, estilo: sliderCss,
    datos: { partes: [{ tipo: 'html', html: escena(
      [chip(true, 'Dice qué hacen y dónde'), chip(true, 'Se lee sin zoom')],
      telefono(movilBien(`<div style="padding:12px 14px"><div class="bc-h2">Cómo trabajamos</div>${['Inspección sin cargo', 'Presupuesto por escrito', 'Garantía del trabajo'].map((t) => `<div class="bc-card" style="margin-top:7px;font:700 10.5px Manrope">${t}</div>`).join('')}</div>`)),
      [chip(true, 'WhatsApp con un toque'), chip(true, 'Llamar con un toque')],
    ) }] },
  },
  {
    nombre: `${S}-version-celular`,
    estilo: `${tfCss}.lbl{font:700 15px Inter;letter-spacing:.1em;text-transform:uppercase;color:var(--body);margin-bottom:10px}
      .falta{margin:10px 12px;border:2px dashed #f87171;border-radius:10px;padding:10px;font:700 11px/1.35 Manrope;color:#b91c1c;background:#fff5f5;text-align:center}
      .lbl,.google{white-space:nowrap}.google{display:inline-flex;align-items:center;gap:8px;background:var(--teal);color:#052420;border-radius:99px;padding:6px 12px;font:800 13px Inter;margin-bottom:10px}`,
    datos: {
      kicker: 'Por qué el celular es lo primero', titulo: 'Para Google, tu web es *la del celular*',
      bajada: 'Si en el celular muestra menos, para Google tiene menos.',
      partes: [
        { tipo: 'fila', gap: 20, align: 'center', partes: [
          { tipo: 'html', flex: 1.35, html: '<div class="lbl" style="margin:0">En la computadora</div>' },
          { tipo: 'html', flex: 1.1, html: '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px"><div class="lbl" style="margin:0;letter-spacing:.06em">En el celular</div><span class="google" style="margin:0;font-size:12px">↓ Google mira esta</span></div>' },
        ] },
        { tipo: 'fila', gap: 20, align: 'flex-end', estilo: 'margin-top:-6px', partes: [
          { tipo: 'html', flex: 1.35, html: `<div class="nav"><div class="barra"><i></i><i></i><i></i><span class="url">techofirme.com.ar</span></div><div class="bc tf" style="${TF}">
            <div class="bc-header"><div class="bc-logo"><i></i>Techo Firme</div><div style="display:flex;gap:12px;font:600 9.5px Manrope;color:var(--bc-muted)"><span>Servicios</span><span>Obras</span><span>Contacto</span></div></div>
            <div class="bc-hero" style="padding:16px 16px 18px"><div class="bc-h1" style="font-size:19px;margin:0">Impermeabilización de <span>terrazas</span> en Zona Oeste</div><div class="bc-p">Para edificios, consorcios y casas.</div><div class="bc-btn" style="width:190px;margin-top:10px">${WA}Pedir presupuesto</div></div>
            <div style="padding:12px 16px"><div class="bc-h2" style="font-size:13px">Servicios</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin-top:7px">${['Terrazas', 'Medianeras', 'Techos de chapa'].map((t) => `<div class="bc-card" style="font:700 10px Manrope">${t}<div class="bc-linea"></div></div>`).join('')}</div>
            <div class="bc-h2" style="font-size:13px;margin-top:12px">Preguntas frecuentes</div>${['¿Cuánto dura una membrana?', '¿Trabajan con consorcios?'].map((t) => `<div class="bc-card" style="margin-top:6px;font:600 9.5px Manrope">${t}</div>`).join('')}</div></div></div>` },
          { tipo: 'html', flex: 1.1, html: '<div style="display:flex;flex-direction:column;align-items:center">' +
            `<div class="cel" style="width:210px;border-radius:32px;padding:7px"><div class="pantalla" style="border-radius:26px;height:400px"><div class="isla" style="width:60px;height:16px"></div><div class="estado" style="height:26px;font-size:9px"><span>10:42</span><span>●●●</span></div>
            <div class="bc tf" style="${TF}"><div class="bc-header"><div class="bc-logo"><i></i>Techo Firme</div><div class="bc-wa-mini"></div></div><div class="bc-hero"><div class="bc-h1" style="font-size:17px;margin:0">Impermeabilización de <span>terrazas</span> en Zona Oeste</div><div class="bc-btn" style="margin-top:9px">${WA}Pedir presupuesto</div></div>
            <div class="falta">✕ Los servicios no aparecen</div><div class="falta">✕ Las preguntas no aparecen</div></div></div></div></div>` },
        ] },
        { tipo: 'lista', items: [
          { ok: false, t: 'Lo que falta en el celular, para Google no está', d: 'Aunque en la computadora se vea impecable.' },
          { ok: true, t: 'Una sola web que se adapta a cada pantalla', d: 'Con el mismo contenido en las dos.' },
        ] },
      ],
    },
  },
  {
    nombre: `${S}-prueba`,
    estilo: '.p-celda{padding:16px 16px 18px}.p-celda b{font-size:19px}.p-celda p{font-size:15.5px}.p-ico{line-height:0}.p-ico.txt{font:800 26px/30px Sora}',
    datos: {
      kicker: 'La prueba de 2 minutos', titulo: 'Seis preguntas, *con tu celular en la mano*',
      bajada: 'Con datos móviles, no con el wifi de la oficina. Mejor si la hace alguien que no conoce tu web.',
      partes: [
        { tipo: 'grilla', cols: 2, items: [
          { ico: svg('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>'), t: '¿Se entiende en 3 segundos?', d: 'Qué hacés y dónde, sin scrollear.' },
          { ico: svg('<path d="M4 18 9 6l5 12M5.8 14h6.4"/><path d="M15 12.5c.6-1 1.6-1.5 2.8-1.5 1.9 0 3.2 1.1 3.2 3v4h0M21 15.5c-.9-.6-2-.8-3.2-.6-1.5.3-2.5 1.1-2.5 2.2 0 1.2 1 1.9 2.3 1.9 1.4 0 2.6-.8 3.4-2"/>'), t: '¿Se lee sin hacer zoom?', d: 'Sin agrandar con dos dedos.' },
          { ico: svg('<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z"/>'), t: '¿El teléfono y el WhatsApp se tocan?', d: 'Tocá el número: tiene que abrir la llamada.' },
          { ico: svg('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M10 2h4"/>'), t: '¿Carga antes de que te aburras?', d: 'Con más de 3 o 4 segundos en blanco, mucha gente vuelve atrás.' },
          { ico: svg('<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>'), t: '¿Pedir presupuesto lleva menos de un minuto?', d: 'Nombre, teléfono y qué necesitás alcanzan.' },
          { ico: svg('<rect x="3" y="3" width="18" height="18" rx="3"/><path d="m9 9 6 6M15 9l-6 6"/>'), t: '¿Nada tapa el contenido?', d: 'Ni carteles, ni cookies, ni un chat sobre el botón.' },
        ] },
        { tipo: 'nota', t: 'Si alguno falla, *ese es tu primer arreglo*.' },
      ],
    },
  },
  {
    nombre: `${S}-metricas`,
    estilo: `.m{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:16px 18px 18px}
      .m-top{display:flex;align-items:baseline;gap:12px}.m-top b{font:800 22px Sora;color:var(--title)}.m-top span{font:600 18px/1.3 Inter;color:#dbe3ea}
      .barra3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:3px;margin-top:14px}
      .barra3 div{height:34px;border-radius:8px;display:flex;align-items:center;justify-content:center;gap:6px;font:700 14px Inter}
      .b1{background:rgba(52,211,153,.18);border:1.5px solid #34d399;color:#d1fae5}.b2{background:rgba(251,191,36,.12);color:#fde68a}.b3{background:rgba(248,113,113,.12);color:#fecaca}
      .marcas{position:relative;height:22px;margin-top:6px;font:700 15px Inter;color:var(--body)}
      .marcas span{position:absolute;top:0;transform:translateX(-50%)}
      .meta{margin-top:10px;font:600 16px Inter;color:#a7f3d0}`,
    datos: {
      kicker: 'Cómo medir la velocidad', titulo: 'Las tres medidas de Google, *en criollo*',
      bajada: 'Las ves gratis en PageSpeed Insights, en la pestaña Celular.',
      partes: [
        { tipo: 'html', html: [
          ['LCP', 'Cuánto tarda en aparecer lo principal', '2,5 s', '4 s', 'Bien: 2,5 segundos o menos'],
          ['INP', 'Cuánto tarda en responder cuando tocás algo', '200 ms', '500 ms', 'Bien: 200 milisegundos o menos'],
          ['CLS', 'Cuánto se mueve el contenido mientras carga', '0,1', '0,25', 'Bien: 0,1 o menos'],
        ].map(([n, q, a, b, meta]) => `<div class="m" style="margin-bottom:12px"><div class="m-top"><b>${n}</b><span>${q}</span></div>
          <div class="barra3"><div class="b1">✓ Bien</div><div class="b2">A mejorar</div><div class="b3">✕ Mal</div></div>
          <div class="marcas"><span style="left:33.4%">${a}</span><span style="left:66.7%">${b}</span></div></div>`).join('') },
        { tipo: 'nota', t: 'No te obsesiones con el 100: una web con 85 que deja llamar *vale más* que una con 100 que no dice qué hacés.' },
      ],
    },
  },
  {
    nombre: `${S}-fotos`,
    estilo: `.ft{background:var(--card);border:1.5px solid var(--line);border-radius:18px;overflow:hidden}
      .ft.no{border-color:var(--red-line)}.ft.ok{border-color:var(--teal-line)}
      .ft img{display:block;width:100%;height:190px;object-fit:cover}
      .ft .d{padding:12px 14px 14px}.ft .n{font:600 14px Inter;color:var(--body)}.ft .p{font:800 34px Sora;margin-top:4px}
      .ft.no .p{color:#fca5a5}.ft.ok .p{color:var(--teal)}.ft .s{font:500 14px Inter;color:var(--body);margin-top:2px}
      .barras{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:16px 18px}
      .barras .r{display:grid;grid-template-columns:90px 1fr;align-items:center;gap:12px;margin-top:10px;font:700 16px Inter}
      .barras .r:first-child{margin-top:0}
      .barras i{display:block;height:22px;border-radius:0 6px 6px 0}`,
    datos: {
      kicker: 'Lo que más falla', titulo: 'La misma foto, de *5 MB a 150 KB*',
      bajada: 'Las fotos del celular pesan varios megas. Subidas así, la web tarda una eternidad.',
      partes: [
        { tipo: 'fila', gap: 14, partes: [
          { tipo: 'html', html: '<div class="ft no"><img src="../fotos/matafuegos-pasillo.jpg"><div class="d"><div class="n">IMG_4821.jpg · tal como salió del celular</div><div class="p">5 MB</div><div class="s">4000 × 3000 píxeles</div></div></div>' },
          { tipo: 'html', html: '<div class="ft ok"><img src="../fotos/matafuegos-pasillo.jpg"><div class="d"><div class="n">trabajo-pasillo.webp · lista para la web</div><div class="p">150 KB</div><div class="s">1200 × 900 píxeles</div></div></div>' },
        ] },
        { tipo: 'html', html: '<div class="barras"><div class="r"><span style="color:#fca5a5">5 MB</span><i style="width:100%;background:#f87171"></i></div><div class="r"><span style="color:var(--teal)">150 KB</span><i style="width:3%;min-width:8px;background:var(--teal)"></i></div></div>' },
        { tipo: 'lista', items: [
          { n: 1, t: 'Achicala al tamaño en que se muestra', d: 'Una foto que se ve a 1200 píxeles no necesita 4000.' },
          { n: 2, t: 'Guardala en un formato liviano, como WebP', d: 'A simple vista, no se nota la diferencia.' },
        ] },
      ],
    },
  },
];
