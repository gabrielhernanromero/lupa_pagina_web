const S = 'como-conseguir-resenas-en-google';
const BIEN = '#1fb5a3';
function qr(n = 21) {
  let semilla = 7;
  const azar = () => ((semilla = (semilla * 9301 + 49297) % 233280) / 233280);
  const esq = (r, c, R, C) => { const y = r - R, x = c - C; if (y < 0 || x < 0 || y > 6 || x > 6) return null; return y === 0 || y === 6 || x === 0 || x === 6 || (y >= 2 && y <= 4 && x >= 2 && x <= 4); };
  let celdas = '';
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    const e = esq(r, c, 0, 0) ?? esq(r, c, 0, n - 7) ?? esq(r, c, n - 7, 0);
    const negro = e ?? ((r === 7 || c === 7 || r === n - 8 || c === n - 8) && (r < 8 || c < 8) && (r < 8 || c > n - 9) ? false : azar() > 0.5);
    if (negro) celdas += `<rect x="${c}" y="${r}" width="1" height="1"/>`;
  }
  return `<svg width="88" height="88" viewBox="-1 -1 ${n + 2} ${n + 2}" style="flex:none;background:#fff;shape-rendering:crispEdges"><g fill="#111">${celdas}</g></svg>`;
}
const MAL = '#ea7a3c';

// Reseñas por mes, ilustrativas: muchas de golpe y después nada, frente a pocas pero todos los meses.
const golpe = [0, 0, 30, 0, 0, 0, 0, 0, 0, 0, 0, 0];
const constante = [5, 4, 6, 5, 5, 4, 6, 5, 5, 6, 4, 5];
function barras(serie, color) {
  const w = 270, h = 150, max = 30, gap = 4, bw = (w - gap * 11) / 12;
  return `<svg width="${w}" height="${h + 24}" viewBox="0 0 ${w} ${h + 24}" style="display:block">
    <line x1="0" x2="${w}" y1="${h}" y2="${h}" stroke="rgba(255,255,255,.2)"/>
    ${serie.map((v, i) => { const bh = (v / max) * (h - 6); return v ? `<rect x="${i * (bw + gap)}" y="${h - bh}" width="${bw}" height="${bh}" rx="4" fill="${color}"/>` : ''; }).join('')}
    <text x="0" y="${h + 19}" fill="#8a96a3" font-family="Inter" font-weight="600" font-size="12">Ene</text>
    <text x="${w}" y="${h + 19}" fill="#8a96a3" font-family="Inter" font-weight="600" font-size="12" text-anchor="end">Dic</text></svg>`;
}

export default [
  {
    nombre: `${S}-portada`, lienzo: '1200x675@1.3333',
    estilo: `.res{background:#fff;border-radius:18px;padding:16px 20px;color:#202124;display:flex;align-items:center;gap:16px;box-shadow:0 18px 44px rgba(0,0,0,.45)}
      .res b{font:500 48px Inter}.res .estrellas{font-size:22px}.res small{display:block;font:500 15px Inter;color:#5f6368}
      .p-resena p{font-size:15.5px}.rs-resp p{font-size:14.5px}`,
    datos: {
      portada: true, kicker: 'Que te encuentren en Google',
      titulo: 'Reseñas en Google, *con un sistema.*',
      bajada: 'Cómo pedirlas después de cada trabajo, y qué responder a las malas.',
      visual: [
        { tipo: 'html', html: '<div class="res"><b>4,8</b><div><span class="estrellas">★★★★★</span><small>41 opiniones · todas respondidas</small></div></div>' },
        { tipo: 'resena', autor: 'Laura G.', detalle: 'Administradora de consorcio', estrellas: 5, cuando: 'hace 5 días', texto: 'Vinieron en el día, dejaron todo limpio y nos mandaron el certificado por mail.', respuesta: '¡Gracias, Laura! Fue un gusto trabajar con ustedes en el edificio.', color: '#0d9488' },
      ],
    },
  },
  {
    nombre: `${S}-dos-empresas`,
    datos: {
      kicker: 'Dos empresas que no conocés', titulo: '¿A cuál *llamarías?*',
      bajada: 'Buscás quién limpie los tanques de agua de una fábrica.',
      partes: [
        { tipo: 'local', consulta: 'limpieza de tanques de agua lanús', items: [
          { nombre: 'Empresa A', nota: '4,0', resenas: 4, info: 'Última opinión: hace 3 años · sin respuestas', sello: { ok: false, t: 'Parece abandonada' } },
          { nombre: 'Empresa B', nota: '4,8', resenas: 41, info: 'Varias opiniones de este mes · todas respondidas', sello: { ok: true, t: 'Parece activa y seria' } },
        ] },
        { tipo: 'nota', t: 'El cliente no puede ver el trabajo antes: *se guía por lo que cuentan otros*.' },
      ],
    },
  },
  {
    nombre: `${S}-link-directo`,
    datos: {
      kicker: 'El mismo día', titulo: 'Mandá el *link directo*',
      bajada: 'Abre la ventana para opinar. Sin buscarte ni adivinar dónde se hace.',
      partes: [
        { tipo: 'chat', nombre: 'Martín · Edificio Rivadavia', sub: 'Cliente', inicial: 'M', color: '#6366f1', ancho: 640, mensajes: [
          { yo: true, t: 'Hola Martín, gracias por confiar en Brasa Cero para la recarga de los matafuegos. Si tenés un minuto, ¿nos dejarías tu opinión en Google? Nos ayuda mucho a que otros nos encuentren: **g.page/r/tu-link/review**', h: '17:02', hl: true },
          { t: '¡Listo! Ya la dejé 👍', h: '17:20' },
        ] },
        { tipo: 'html', html: `<div style="display:flex;gap:16px;align-items:center;background:#fff;color:#202124;border-radius:16px;padding:14px 16px">
          ${qr()}
          <div><b style="font:700 17px Inter">Y el QR en lo que entregás</b><div style="font:500 15px/1.45 Inter;color:#4d5156;margin-top:4px">Remitos, facturas, certificados, tarjetas y hasta la ploteada de la camioneta.</div></div></div>` },
        { tipo: 'nota', t: 'Guardalo en las respuestas rápidas de *WhatsApp Business*. Ejemplo con la empresa inventada Brasa Cero.' },
      ],
    },
  },
  {
    nombre: `${S}-respuesta`,
    estilo: '.p-resena p{font-size:15.5px}.rs-resp p{font-size:15px}.p-panel .p-resena{box-shadow:none}',
    datos: {
      kicker: 'Las malas', titulo: 'La respuesta es para *los próximos cien*',
      partes: [
        { tipo: 'resena', autor: 'Martín R.', detalle: '2 opiniones', estrellas: 2, cuando: 'hace 2 días', texto: 'Me cambiaron el turno a último momento y nadie avisó. Perdí la mañana esperando.', color: '#64748b' },
        { tipo: 'comparar',
          mal: { titulo: 'En caliente', partes: [{ tipo: 'html', html: '<div style="font:500 17px/1.5 Inter;color:#fecaca;font-style:italic">«Martín, eso no fue así. Vos tampoco atendías el teléfono.»</div>' }] },
          bien: { titulo: 'En cuatro partes', partes: [{ tipo: 'lista', items: [
            { n: 1, t: 'Agradecé y reconocé', d: '«Gracias por contarlo y perdón por la demora.»' },
            { n: 2, t: 'Explicá qué cambiaron', d: '«Ya cambiamos la forma de confirmar los turnos.»' },
            { n: 3, t: 'Ofrecé seguir por privado', d: '«Escribinos al [teléfono] y lo vemos juntos.»' },
            { n: 4, t: 'Cerrá corto', d: 'No hace falta ganar la discusión.' },
          ] }] } },
      ],
    },
  },
  {
    nombre: `${S}-constancia`,
    estilo: `.gr{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:16px 16px 12px;flex:1}
      .gr b{display:flex;align-items:center;gap:8px;font:800 19px Sora}.gr b i{width:11px;height:11px;border-radius:50%}
      .gr p{font:500 15px/1.4 Inter;color:var(--body);margin:4px 0 12px}`,
    datos: {
      kicker: '¿Cuántas reseñas necesitás?', titulo: 'Importa más *la constancia*',
      bajada: 'Reseñas por mes durante un año, en un caso ilustrativo.',
      partes: [
        { tipo: 'html', html: `<div style="display:flex;gap:14px">
          <div class="gr"><b><i style="background:${MAL}"></i>30 de golpe</b><p>Y después nada. Google desconfía de los picos.</p>${barras(golpe, MAL)}</div>
          <div class="gr"><b><i style="background:${BIEN}"></i>5 por mes</b><p>Todos los meses. La última siempre es reciente.</p>${barras(constante, BIEN)}</div></div>` },
        { tipo: 'lista', items: [
          { ok: true, t: 'Tu vara es tu competencia', d: 'Buscá tu servicio en tu zona y mirá cuántas reseñas tienen las tres empresas del mapa.' },
        ] },
      ],
    },
  },
];
