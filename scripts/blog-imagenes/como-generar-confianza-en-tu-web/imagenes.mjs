const S = 'como-generar-confianza-en-tu-web';

export default [
  {
    nombre: `${S}-portada`, lienzo: '1200x675@1.3333',
    estilo: `.pt-visual{gap:0}.pt-txt{width:520px}.pt-txt h1{font-size:54px}.pt-txt p{width:440px}
      .esc{position:relative;height:520px}
      .foto{position:absolute;left:0;top:0;width:330px;height:420px;border-radius:20px;overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,.55)}
      .foto img{width:100%;height:100%;object-fit:cover;display:block}
      .foto .lb{position:absolute;left:12px;bottom:12px;display:flex;align-items:center;gap:8px;background:#fff;color:#1c2127;border-radius:99px;padding:7px 13px 7px 8px;font:700 14px Inter}
      .foto .lb .ico{width:22px;height:22px;font-size:12px}
      .foto .tag{position:absolute;left:12px;top:12px;background:rgba(10,16,22,.78);color:#fff;border-radius:99px;padding:6px 12px;font:700 13px Inter}
      .esc .p-resena{position:absolute;right:0;top:150px;width:300px;padding:16px 18px}
      .esc .p-resena p{font-size:15.5px}
      .dato{position:absolute;right:16px;bottom:0;width:250px;background:var(--card);border:1.5px solid var(--teal-line);border-radius:18px;padding:14px 16px}
      .dato b{display:block;font:800 30px/1 Sora;color:var(--teal)}
      .dato span{display:block;font:600 15px/1.35 Inter;color:var(--title);margin-top:6px}`,
    datos: {
      portada: true, kicker: 'Confianza',
      titulo: 'Que confíen en vos *antes de escribirte.*',
      bajada: 'Fotos de tus trabajos, opiniones de Google y datos concretos en tu web.',
      visual: [{ tipo: 'html', html: `<div class="esc">
        <div class="foto"><img src="../fotos/matafuegos-columna.jpg"><span class="tag">Foto nuestra</span><span class="lb"><span class="ico ok">✓</span>Control anual · Haedo</span></div>
        <div class="p-resena"><div class="rs-top"><span class="rs-av" style="background:#0f766e">M</span><div><b>Marta L.</b><small>Administradora de consorcio</small></div></div>
          <div class="rs-est"><span class="estrellas">★★★★★</span> <small>hace 2 semanas</small></div>
          <p>Les escribí a la mañana y a la tarde ya habían retirado los matafuegos. Muy prolijos.</p></div>
        <div class="dato"><b>1.200</b><span>matafuegos recargados el año pasado</span></div></div>` }],
    },
  },
  {
    nombre: `${S}-datos-concretos`,
    estilo: `.par{display:flex;flex-direction:column;gap:12px}
      .par .f{display:grid;grid-template-columns:minmax(0,1fr) 34px minmax(0,1fr);align-items:stretch;gap:8px}
      .par .a,.par .b{border-radius:16px;padding:14px 16px;font:600 18.5px/1.35 Inter;display:flex;align-items:center}
      .par i{align-self:center}
      .par .a{background:var(--card);border:1.5px solid var(--red-line);color:#c4ccd4;text-decoration:line-through;text-decoration-color:rgba(248,113,113,.8);text-decoration-thickness:2px}
      .par .b{background:linear-gradient(180deg,rgba(45,212,191,.1),var(--card));border:1.5px solid var(--teal-line);color:var(--title)}
      .par .b em{font-style:normal;color:var(--teal);font-weight:800}
      .par i{font:800 26px/1 Inter;font-style:normal;color:var(--teal);text-align:center}
      .cab{display:grid;grid-template-columns:minmax(0,1fr) 34px minmax(0,1fr);gap:8px;margin-bottom:10px}
      .cab span{font:700 14px Inter;letter-spacing:.1em;text-transform:uppercase}
      .cab span:first-child{color:#fca5a5}.cab span:last-child{color:var(--teal);grid-column:3}`,
    datos: {
      kicker: 'Datos concretos', titulo: 'Frases que se olvidan, *datos que se recuerdan*',
      bajada: 'Si lo puede decir cualquier empresa, no suma.',
      partes: [
        { tipo: 'html', html: `<div class="cab"><span>Lo que dicen todos</span><span>Lo que se recuerda</span></div>
          <div class="par">
          <div class="f"><div class="a"><span>Más de 20 años de trayectoria</span></div><i>→</i><div class="b"><span>Recargamos <em>1.200 matafuegos</em> el año pasado</span></div></div>
          <div class="f"><div class="a"><span>Líderes del mercado</span></div><i>→</i><div class="b"><span>Trabajamos con <em>40 consorcios</em> de Morón</span></div></div>
          <div class="f"><div class="a"><span>Calidad y compromiso</span></div><i>→</i><div class="b"><span><em>Garantía por escrito</em> en cada instalación</span></div></div>
          <div class="f"><div class="a"><span>Atención personalizada</span></div><i>→</i><div class="b"><span>Respondemos <em>en el día</em> por WhatsApp</span></div></div></div>` },
        { tipo: 'nota', t: 'Solo números reales que puedas sostener. Ejemplos de *una empresa inventada*.' },
      ],
    },
  },
  {
    nombre: `${S}-opiniones`,
    estilo: `.tst{background:#fff;border-radius:18px;padding:18px 20px;color:#1c2127;font-family:Manrope;box-shadow:0 18px 44px rgba(0,0,0,.45)}
      .tst q{display:block;font:italic 600 21px/1.4 Georgia;color:#334155;quotes:'«' '»'}
      .tst small{display:block;font:700 15px Manrope;color:#64748b;margin-top:10px}
      .por{margin-top:10px;font:600 17px/1.4 Inter;color:#fca5a5}
      .p-panel.bien .por{color:#99f6e4}
      .ver{margin-top:10px;display:inline-flex;align-items:center;gap:8px;font:700 16px Inter;color:#8ab4f8}
      .viejo{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
      .viejo div{background:var(--card);border:1.5px solid var(--red-line);border-radius:16px;padding:13px 14px}
      .viejo b{display:block;font:800 20px/1.2 Sora;color:#fecaca}
      .viejo span{display:block;font:500 15px/1.35 Inter;color:var(--body);margin-top:5px}
      .sub{font:700 20px Inter;color:var(--title);margin-top:4px}`,
    datos: {
      kicker: 'Lo que resta confianza', titulo: 'Opiniones *con nombre y en Google*',
      bajada: 'Una opinión sin autor parece inventada, aunque no lo sea.',
      partes: [
        { tipo: 'comparar',
          mal: { titulo: 'Sin nombre', partes: [{ tipo: 'html', html: '<div class="tst"><q>Excelente servicio, muy recomendables.</q><small>— Cliente satisfecho</small></div><div class="por">¿Quién lo dijo? ¿Cuándo? No se puede comprobar.</div>' }] },
          bien: { titulo: 'De Google, con nombre', partes: [
            { tipo: 'resena', color: '#0f766e', autor: 'Marta L.', detalle: 'Administradora de consorcio · 4 opiniones', estrellas: 5, cuando: 'hace 2 semanas', texto: 'Les escribí a la mañana y a la tarde ya habían retirado los matafuegos. Muy prolijos con las tarjetas.' },
            { tipo: 'html', html: '<div class="ver">Ver las 48 opiniones en Google →</div>' },
          ] } },
        { tipo: 'html', html: '<div class="sub">Y que nada parezca abandonado:</div>' },
        { tipo: 'html', html: `<div class="viejo">
          <div><b>© 2019</b><span>en el pie de la web</span></div>
          <div><b>Novedades</b><span>sin publicar hace años</span></div>
          <div><b>Un teléfono</b><span>que ya no existe</span></div></div>` },
        { tipo: 'nota', t: 'Nombres y opiniones *inventados para el ejemplo*.' },
      ],
    },
  },
];
