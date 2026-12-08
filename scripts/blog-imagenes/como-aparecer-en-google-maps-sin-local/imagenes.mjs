const S = 'como-aparecer-en-google-maps-sin-local';
const svg = (d) => `<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;

// Mapa con la base, el área de servicio y las zonas.
const mapa = ({ w, h, zonas, lejos = [] }) => `<div style="position:relative;width:${w}px;height:${h}px;border-radius:16px;overflow:hidden;background:
  linear-gradient(90deg,rgba(0,0,0,.05) 1px,transparent 1px) 0 0/36px 36px,linear-gradient(rgba(0,0,0,.05) 1px,transparent 1px) 0 0/36px 36px,#e8f0e8">
  <div style="position:absolute;left:-10%;top:58%;width:120%;height:16px;background:#fff;transform:rotate(-7deg)"></div>
  <div style="position:absolute;left:62%;top:-10%;width:14px;height:120%;background:#fff;transform:rotate(12deg)"></div>
  <div style="position:absolute;left:50%;top:50%;width:${h * 0.95}px;height:${h * 0.8}px;transform:translate(-50%,-50%);border-radius:46% 54% 50% 50%;background:rgba(13,148,136,.16);border:2.5px dashed #0d9488"></div>
  ${zonas.map(([t, x, y]) => `<span style="position:absolute;left:${x}%;top:${y}%;transform:translate(-50%,-50%);background:#fff;color:#115e59;border:1.5px solid #5eead4;border-radius:99px;padding:4px 10px;font:700 13px Inter;white-space:nowrap">${t}</span>`).join('')}
  ${lejos.map(([t, x, y]) => `<span style="position:absolute;left:${x}%;top:${y}%;transform:translate(-50%,-50%);background:#fff;color:#64748b;border:1.5px dashed #94a3b8;border-radius:99px;padding:4px 10px;font:700 13px Inter;white-space:nowrap">${t}</span>`).join('')}
</div>`;

export default [
  {
    nombre: `${S}-portada`, lienzo: '1200x675@1.3333',
    estilo: `.pf{position:absolute;left:-18px;bottom:-26px;width:300px;background:#fff;border-radius:16px;padding:14px 16px;color:#202124;box-shadow:0 20px 50px rgba(0,0,0,.5)}
      .pf h3{font:500 21px Inter}.pf .n{font:500 14px Inter;color:#4d5156;margin-top:3px}.pf .n b{color:#202124}
      .pf .z{display:flex;gap:8px;align-items:center;margin-top:10px;font:600 14px Inter;color:#115e59;background:#effcf9;border-radius:10px;padding:8px 10px}
      .pf .o{display:flex;gap:8px;align-items:center;margin-top:6px;font:600 14px Inter;color:#4d5156;padding:0 10px}`,
    datos: {
      portada: true, kicker: 'Que te encuentren en Google',
      titulo: 'Aparecé en Google Maps *sin local.*',
      bajada: 'El perfil para empresas que van al cliente: dirección oculta y tus zonas de trabajo.',
      visual: [{ tipo: 'html', estilo: 'position:relative;margin-left:30px', html: mapa({ w: 470, h: 400, zonas: [['Morón', 42, 40], ['Haedo', 60, 30], ['Castelar', 30, 58], ['Ituzaingó', 22, 36], ['Hurlingham', 66, 62]] }) +
        '<div class="pf"><h3>Brasa Cero</h3><div class="n"><b>4,8</b> <span class="estrellas">★★★★★</span> (41) · Matafuegos</div><div class="z">✓ Atiende en Zona Oeste</div><div class="o">🔒 Dirección oculta</div></div>' }],
    },
  },
  {
    nombre: `${S}-mapa-tres`,
    datos: {
      kicker: 'El mapa de Google', titulo: 'Tu cliente llama a *una de estas tres*',
      bajada: 'Y no hace falta tener local para estar ahí.',
      partes: [
        { tipo: 'local', consulta: 'recarga de matafuegos cerca de mí', items: [
          { nombre: 'Fénix Rojo Extintores', nota: '4,7', resenas: 63, info: 'Recarga de matafuegos · San Isidro', sello: { ok: true, t: 'Tiene local' } },
          { nombre: 'Brasa Cero', nota: '4,8', resenas: 41, info: 'Atiende en tu zona · sin dirección visible', sello: { ok: true, t: 'Sin local' } },
          { nombre: 'Ombú Matafuegos', nota: '4,5', resenas: 22, info: 'Recarga de matafuegos · Martínez' },
        ] },
        { tipo: 'nota', t: 'Empresas inventadas. El perfil sin local se llama *empresa de servicio en el área*.' },
      ],
    },
  },
  {
    nombre: `${S}-tres-decisiones`,
    estilo: `.pr{background:#fff;border-radius:16px;padding:14px 16px;color:#202124;box-shadow:0 18px 44px rgba(0,0,0,.4)}
      .pr small{display:block;font:700 12px Inter;letter-spacing:.08em;text-transform:uppercase;color:#5f6368}
      .pr .op{display:flex;gap:10px;margin-top:10px}.pr .op span{flex:1;text-align:center;border:1.5px solid #dadce0;border-radius:10px;padding:9px;font:700 16px Inter;color:#5f6368}
      .pr .op span.si{border-color:#0d9488;background:#effcf9;color:#115e59}
      .nm{display:flex;flex-direction:column;gap:8px}.nm div{display:flex;align-items:center;gap:10px;background:#fff;border-radius:12px;padding:10px 12px;color:#202124;font:600 16px Inter}
      .nm div.x{outline:2px solid #fecaca;background:#fff5f5}.nm div.ok{outline:2px solid #99f6e4;background:#effcf9}.nm .ico{width:22px;height:22px;font-size:12px}
      .zs{display:flex;flex-wrap:wrap;gap:8px}.zs span{border-radius:99px;padding:6px 12px;font:700 15px Inter;background:var(--teal-soft);border:1.5px solid var(--teal-line);color:#c9fbf2}
      .zs span.x{background:var(--red-soft);border-color:var(--red-line);color:#fecaca;text-decoration:line-through}
      .sub{font:700 20px Inter;display:flex;align-items:center;gap:12px}`,
    datos: {
      kicker: 'Paso a paso', titulo: 'Las tres decisiones *que más pesan*',
      partes: [
        { tipo: 'html', html: '<div class="sub"><span class="num chico">1</span>El nombre real, sin agregados</div>' },
        { tipo: 'html', html: '<div class="nm"><div class="x"><span class="ico no">✕</span>Brasa Cero Recarga de Matafuegos 24 h Zona Oeste</div><div class="ok"><span class="ico ok">✓</span>Brasa Cero</div></div>' },
        { tipo: 'html', html: '<div class="sub" style="margin-top:8px"><span class="num chico">2</span>La pregunta clave</div>' },
        { tipo: 'html', html: '<div class="pr"><small>¿Tenés un lugar que los clientes puedan visitar?</small><div class="op"><span>Sí</span><span class="si">No ✓</span></div></div>' },
        { tipo: 'nota', t: 'Con «No», tu dirección *queda oculta*.' },
        { tipo: 'html', html: '<div class="sub"><span class="num chico">3</span>Las zonas donde de verdad trabajás</div>' },
        { tipo: 'html', html: `<div class="zs">${['Morón', 'Haedo', 'Castelar', 'Ituzaingó', 'Hurlingham', 'Merlo'].map((z) => `<span>${z}</span>`).join('')}<span class="x">Todo el país</span></div>` },
        { tipo: 'nota', t: 'Hasta 20 zonas, a no más de *unas 2 horas de viaje* de tu base.' },
      ],
    },
  },
  {
    nombre: `${S}-verificacion`,
    estilo: '.p-ico{line-height:0}.p-celda b{font-size:19px}.p-celda p{font-size:15.5px}',
    datos: {
      kicker: 'Si te toca verificar con video', titulo: 'Qué mostrar *si no tenés local*',
      bajada: 'Google pide ver que la empresa existe y que la manejás vos.',
      partes: [
        { tipo: 'grilla', cols: 2, items: [
          { ico: svg('<path d="M3 16V7a1 1 0 0 1 1-1h10v10M14 9h4l3 4v3h-7"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>'), t: 'Tu vehículo', d: 'Con el nombre de la empresa, si lo tiene.' },
          { ico: svg('<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-2.5z"/>'), t: 'Herramientas y equipos', d: 'Sobre todo los que llevan tu marca.' },
          { ico: svg('<path d="M8 3 4 6l2 4 2-1v12h8V9l2 1 2-4-4-3c0 2-2 3-4 3S8 5 8 3Z"/>'), t: 'Material de la empresa', d: 'Ropa de trabajo, folletos, tarjetas.' },
          { ico: svg('<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/>'), t: 'Un presupuesto u orden', d: 'Documentación que no sea sensible.' },
        ] },
        { tipo: 'nota', t: 'La revisión puede tardar *hasta 5 días hábiles*.' },
      ],
    },
  },
  {
    nombre: `${S}-zonas-lejanas`,
    estilo: '.mp{display:flex;justify-content:center}',
    datos: {
      kicker: 'Por qué no aparezco en todas mis zonas', titulo: 'Marcar una zona *no alcanza*',
      bajada: 'Google ordena por relevancia, distancia y prominencia. La distancia sigue pesando.',
      partes: [
        { tipo: 'html', html: `<div class="mp">${mapa({ w: 640, h: 300, zonas: [['Tu base: Morón', 50, 50], ['Haedo', 63, 34], ['Castelar', 36, 64]], lejos: [['Pilar', 14, 14], ['La Plata', 88, 86]] })}</div>` },
        { tipo: 'lista', items: [
          { ok: true, t: 'Cerca de tu base', d: 'Es donde más fácil aparecés.' },
          { n: '+', t: 'En las zonas lejanas necesitás más', d: 'Más reseñas, una web que nombre esos lugares y menciones en otros sitios.' },
        ] },
        { tipo: 'nota', t: 'Y no hay atajo pago: el posicionamiento local *no se compra*.' },
      ],
    },
  },
];
