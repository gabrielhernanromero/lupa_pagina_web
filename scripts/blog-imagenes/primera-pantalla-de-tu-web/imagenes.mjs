const S = 'primera-pantalla-de-tu-web';
const WA = '<svg class="wa-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>';
const TEL = '<svg class="wa-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z"/></svg>';

// Foto de banco genérica: dos personas de traje, dibujadas.
const banco = (alto) => `<div style="height:${alto}px;position:relative;overflow:hidden;background:linear-gradient(160deg,#cbd5e1,#94a3b8)">
  <svg viewBox="0 0 200 120" preserveAspectRatio="xMidYMax slice" style="position:absolute;inset:0;width:100%;height:100%">
    <circle cx="70" cy="46" r="15" fill="#64748b"/><path d="M38 120c0-30 14-46 32-46s32 16 32 46z" fill="#475569"/>
    <circle cx="132" cy="44" r="15" fill="#7c8ba1"/><path d="M100 120c0-31 14-47 32-47s32 16 32 47z" fill="#334155"/>
    <path d="M88 96h26" stroke="#e2e8f0" stroke-width="7" stroke-linecap="round"/></svg>
  <span style="position:absolute;left:8px;top:8px;background:rgba(15,23,42,.7);color:#fff;border-radius:99px;padding:3px 8px;font:700 9px Inter">Foto de banco</span></div>`;

const webMal = `<div style="font-family:Manrope;background:#fff;color:#333;height:100%">
  <div style="display:flex;justify-content:space-between;align-items:center;padding:12px;background:#1f2937;color:#fff"><b style="font:800 14px Manrope;letter-spacing:.06em">BRASA CERO S.A.</b><span style="font-size:16px">☰</span></div>
  ${banco(170)}
  <div style="padding:14px 12px"><div style="font:800 20px/1.15 Manrope;color:#111">Soluciones integrales para su empresa</div>
  <div style="font:500 10.5px/1.5 Manrope;color:#6b7280;margin-top:7px">Calidad y compromiso desde 1998.</div>
  <div style="display:inline-block;margin-top:12px;border:1.5px solid #111;border-radius:7px;padding:8px 16px;font:800 10.5px Manrope">Ver más</div></div></div>`;

const webBien = `<div class="bc" style="height:100%">
  <div class="bc-header"><div class="bc-logo"><i></i>Brasa Cero</div><div class="bc-wa-mini"></div></div>
  <div class="bc-hero"><div class="bc-chip">Respondemos en el día · Zona Oeste</div>
    <div class="bc-h1">Recarga y control de matafuegos en <span>Zona Oeste</span></div>
    <div class="bc-p">Retiramos tus matafuegos y te los devolvemos en 48 horas, con tarjeta de control al día.</div>
    <div class="bc-btn" style="margin-top:10px">${WA}Pedir presupuesto por WhatsApp</div>
    <div class="bc-btn sec" style="margin-top:7px">${TEL}Llamar</div>
    <div style="font:700 9.5px Manrope;margin-top:9px"><span class="estrellas">★★★★★</span> 4,9 en Google · +1.200 recargas</div></div>
  <div class="bc-foto" style="height:120px;margin:10px 12px"><img src="../fotos/matafuegos-columna.jpg"></div></div>`;

const celCss = `.cel{border-radius:34px;padding:8px}.cel .pantalla{border-radius:27px}.cel .estado{height:28px;font-size:10px;padding:0 18px}.cel .isla{width:70px;height:18px;top:6px}`;

export default [
  {
    nombre: `${S}-portada`, lienzo: '1200x675@1.3333',
    estilo: `${celCss}.pt-visual{width:520px;right:48px}
      .dos{display:grid;grid-template-columns:1fr 1fr;gap:26px;align-items:start}
      .col{display:flex;flex-direction:column;align-items:center;gap:14px}
      .col .etq{font-size:18px;padding:10px 16px}
      .col .etq .ico{width:24px;height:24px;font-size:13px}
      .mal .cel{opacity:.92}`,
    datos: {
      portada: true, kicker: 'La primera pantalla',
      titulo: 'Lo que se ve *antes de bajar.*',
      bajada: 'Qué hacés, dónde trabajás y cómo escribirte. Si falta una, se van.',
      visual: [{ tipo: 'html', html: `<div class="dos">
        <div class="col mal"><div class="cel" style="width:236px"><div class="pantalla" style="height:450px"><div class="isla"></div><div class="estado"><span>10:42</span><span>●●●</span></div>${webMal}</div></div><span class="etq no"><span class="ico">✕</span>Se van</span></div>
        <div class="col"><div class="cel" style="width:236px;border-color:var(--teal-line)"><div class="pantalla" style="height:450px"><div class="isla"></div><div class="estado"><span>10:42</span><span>●●●</span></div>${webBien}</div></div><span class="etq ok"><span class="ico">✓</span>Te escriben</span></div></div>` }],
    },
  },
  {
    nombre: `${S}-sacar`,
    estilo: `${celCss}.esc{display:grid;grid-template-columns:262px 1fr;gap:22px;align-items:center}
      .mk{position:absolute;z-index:6;width:30px;height:30px;border-radius:50%;background:var(--red);color:#3b0a0a;display:grid;place-items:center;font:800 15px Inter;box-shadow:0 0 0 4px rgba(248,113,113,.3)}
      .lst{display:flex;flex-direction:column;gap:10px}
      .lst .it{display:flex;gap:12px;align-items:flex-start;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:12px 14px}
      .lst .n{flex:none;width:28px;height:28px;border-radius:50%;background:var(--red);color:#3b0a0a;display:grid;place-items:center;font:800 14px Inter}
      .lst b{display:block;font:700 18.5px/1.25 Inter;color:var(--title)}
      .lst p{font:500 15.5px/1.38 Inter;color:var(--teal);margin-top:3px}`,
    datos: {
      kicker: 'Lo que conviene sacar', titulo: 'Lo que *estorba arriba*',
      bajada: 'Ocupa el lugar del título y del botón, o hace que se vayan.',
      partes: [
        { tipo: 'html', html: `<div class="esc">
          <div class="cel" style="width:262px;position:relative"><div class="pantalla" style="height:520px"><div class="isla"></div><div class="estado"><span>10:42</span><span>●●●</span></div>
            <div style="font-family:Manrope;background:#fff;color:#333;position:relative;height:492px">
              <div style="background:#1f2937;color:#fff;padding:14px 12px 10px;text-align:center"><div style="font:800 22px/1 Manrope;letter-spacing:.08em">BRASA CERO</div><div style="font:700 8px Manrope;letter-spacing:.2em;opacity:.7;margin-top:4px">MATAFUEGOS · SEGURIDAD · DESDE 1998</div>
                <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:3px 9px;margin-top:9px;font:600 8.5px Manrope;opacity:.85">${['Inicio', 'Empresa', 'Misión', 'Servicios', 'Productos', 'Obras', 'Clientes', 'Novedades', 'Trabajá con nosotros', 'Contacto'].map((t) => `<span>${t}</span>`).join('')}</div></div>
              <div style="position:relative">${banco(165)}
                <div style="position:absolute;inset:0;display:grid;place-items:center"><div style="width:42px;height:42px;border-radius:50%;border:5px solid rgba(255,255,255,.5);border-top-color:#fff"></div></div>
                <span style="position:absolute;left:8px;top:50%;transform:translateY(-50%);width:24px;height:24px;border-radius:50%;background:rgba(0,0,0,.45);color:#fff;display:grid;place-items:center;font:800 14px Inter">‹</span>
                <span style="position:absolute;right:8px;top:50%;transform:translateY(-50%);width:24px;height:24px;border-radius:50%;background:rgba(0,0,0,.45);color:#fff;display:grid;place-items:center;font:800 14px Inter">›</span>
                <div style="position:absolute;bottom:8px;left:0;right:0;display:flex;justify-content:center;gap:5px">${[1, 0, 0, 0].map((a) => `<i style="width:7px;height:7px;border-radius:50%;background:#fff;opacity:${a ? 1 : 0.45}"></i>`).join('')}</div></div>
              <div style="padding:12px"><div style="font:800 17px/1.15 Manrope;color:#111">Soluciones integrales para su empresa</div>
                <div style="display:inline-block;margin-top:10px;border:1.5px solid #111;border-radius:7px;padding:7px 16px;font:800 10px Manrope">Ver más</div></div>
              <div style="position:absolute;left:0;right:0;bottom:0;background:#111827;color:#e5e7eb;padding:11px 12px 18px;font:500 9.5px/1.45 Inter">¡Suscribite a nuestro newsletter y enterate de todas las novedades!
                <div style="display:flex;gap:6px;margin-top:8px"><span style="flex:1;background:#fff;color:#111;border-radius:6px;padding:6px;text-align:center;font-weight:700">Suscribirme</span><span style="flex:1;border:1px solid #6b7280;border-radius:6px;padding:6px;text-align:center">Cerrar</span></div></div>
            </div></div>
            <span class="mk" style="left:224px;top:50px">3</span>
            <span class="mk" style="left:66px;top:282px">1</span>
            <span class="mk" style="left:152px;top:214px">2</span>
            <span class="mk" style="left:104px;top:372px">4</span>
            <span class="mk" style="left:222px;top:420px">5</span></div>
          <div class="lst">
            <div class="it"><span class="n">1</span><div><b>Carrusel que pasa solo</b><p>Mejor una imagen fija con un buen título.</p></div></div>
            <div class="it"><span class="n">2</span><div><b>Video de fondo pesado</b><p>Tarda y gasta datos. Ponelo más abajo.</p></div></div>
            <div class="it"><span class="n">3</span><div><b>Logo enorme y menú largo</b><p>Le sacan lugar al título y al botón.</p></div></div>
            <div class="it"><span class="n">4</span><div><b>«Ver más» como único botón</b><p>Mejor «Pedir presupuesto por WhatsApp».</p></div></div>
            <div class="it"><span class="n">5</span><div><b>Carteles que aparecen solos</b><p>Si tapan la portada, muchos se van.</p></div></div></div></div>` },
        { tipo: 'nota', t: 'Ejemplo con *una empresa inventada*.' },
      ],
    },
  },
  {
    nombre: `${S}-cinco-segundos`,
    estilo: `.top{display:flex;align-items:center;gap:20px;background:var(--card);border:1px solid var(--line);border-radius:22px;padding:18px 20px}
      .reloj{flex:none;width:104px;height:104px;border-radius:50%;display:grid;place-items:center;background:conic-gradient(var(--teal) 0 300deg,rgba(45,212,191,.15) 300deg);position:relative}
      .reloj::before{content:'';position:absolute;inset:9px;border-radius:50%;background:var(--card)}
      .reloj b{position:relative;font:800 34px/1 Sora;color:var(--title)}.reloj b small{font-size:18px;color:var(--teal);margin-left:2px}
      .top p{font:600 20px/1.4 Inter;color:var(--title)}.top p span{display:block;font-weight:500;font-size:17px;color:var(--body);margin-top:6px}
      .pq{display:flex;flex-direction:column;gap:12px}
      .pq .f{display:flex;flex-direction:column;gap:8px}
      .pq .yo{align-self:flex-end;background:#2a3038;color:#f1f5f9;border-radius:18px 18px 4px 18px;padding:12px 16px;font:600 19px/1.35 Inter}
      .pq .el{align-self:flex-start;display:inline-flex;align-items:center;gap:10px;border-radius:18px 18px 18px 4px;padding:11px 16px;font:600 18px/1.35 Inter}
      .pq .el .ico{width:24px;height:24px;font-size:13px}
      .pq .el.ok{background:var(--teal-soft);border:1.5px solid var(--teal-line);color:#c9fbf2}
      .pq .el.no{background:var(--red-soft);border:1.5px solid var(--red-line);color:#fecaca}
      .ahi{display:flex;align-items:center;gap:12px;background:linear-gradient(180deg,rgba(45,212,191,.1),var(--card));border:1.5px solid var(--teal-line);border-radius:18px;padding:14px 18px;font:700 19px/1.35 Inter;color:var(--title)}
      .ahi em{font-style:normal;color:var(--teal)}`,
    datos: {
      kicker: 'La prueba más simple', titulo: 'La prueba de *los 5 segundos*',
      partes: [
        { tipo: 'html', html: '<div class="top"><div class="reloj"><b>5<small>s</small></b></div><p>Mostrale tu portada en el celular a alguien que no la conozca.<span>Después, sacásela y hacele tres preguntas.</span></p></div>' },
        { tipo: 'html', html: `<div class="pq">
          <div class="f"><div class="yo">¿Qué hace esta empresa?</div><div class="el ok"><span class="ico">✓</span>«Recarga matafuegos»</div></div>
          <div class="f"><div class="yo">¿En qué zona trabaja?</div><div class="el ok"><span class="ico">✓</span>«En Zona Oeste»</div></div>
          <div class="f"><div class="yo">¿Cómo le escribirías?</div><div class="el no"><span class="ico">✕</span>«Mmm… no me acuerdo»</div></div></div>` },
        { tipo: 'html', html: '<div class="ahi"><span class="ico ok" style="width:30px;height:30px">→</span><span>Si duda en una, <em>eso es lo que hay que cambiar.</em></span></div>' },
        { tipo: 'nota', t: 'Repetila con dos o tres personas. *No hace falta más.*' },
      ],
    },
  },
];
