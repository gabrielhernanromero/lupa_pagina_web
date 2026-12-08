const S = 'google-ads-o-seo';
// Colores de las dos series (validados con el validador de paletas, modo oscuro).
const ADS = '#ea7a3c';
const SEO = '#1fb5a3';
const svg = (d) => `<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;

// Consultas por mes, ilustrativas: Ads constante mientras se paga (meses 1 a 6) y cero después.
const adsSerie = [20, 22, 21, 23, 22, 22, 0, 0, 0, 0, 0, 0];
const seoSerie = [1, 2, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21];

function grafico({ w, h, padL = 20, padR = 90, padT = 20, padB = 34, etiquetas = true, meses = true }) {
  const max = 26;
  const x = (i) => padL + (i * (w - padL - padR)) / 11;
  const y = (v) => padT + (h - padT - padB) * (1 - v / max);
  // Ads: escalón vertical al dejar de pagar (entre el mes 6 y el 7).
  const corte = (x(5) + x(6)) / 2;
  const adsPts = [...adsSerie.slice(0, 6).map((v, i) => `${x(i)},${y(v)}`), `${corte},${y(22)}`, `${corte},${y(0)}`, ...adsSerie.slice(6).map((v, i) => `${x(i + 6)},${y(v)}`)].join(' ');
  const seoPts = seoSerie.map((v, i) => `${x(i)},${y(v)}`).join(' ');
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="display:block;overflow:visible">
    <line x1="${padL}" x2="${w - padR}" y1="${y(0)}" y2="${y(0)}" stroke="rgba(255,255,255,.18)" stroke-width="1"/>
    <line x1="${corte}" x2="${corte}" y1="${padT - 6}" y2="${y(0)}" stroke="rgba(255,255,255,.35)" stroke-width="1.5" stroke-dasharray="5 5"/>
    ${etiquetas ? `<text x="${padL + 10}" y="${padT + 18}" fill="#c9d3dc" font-family="Inter" font-weight="700" font-size="14">Pagando la campaña</text>
    <text x="${corte + 10}" y="${padT + 18}" fill="#c9d3dc" font-family="Inter" font-weight="700" font-size="14">Dejás de pagar</text>` : ''}
    <polyline points="${seoPts}" fill="none" stroke="${SEO}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
    <polyline points="${adsPts}" fill="none" stroke="${ADS}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
    <circle cx="${x(11)}" cy="${y(21)}" r="5" fill="${SEO}" stroke="#0a1016" stroke-width="2"/>
    <circle cx="${x(11)}" cy="${y(0)}" r="5" fill="${ADS}" stroke="#0a1016" stroke-width="2"/>
    <text x="${x(11) + 12}" y="${y(21) + 5}" fill="#f3f6f9" font-family="Inter" font-weight="800" font-size="16">SEO</text>
    <text x="${x(11) + 12}" y="${y(0) + 5}" fill="#f3f6f9" font-family="Inter" font-weight="800" font-size="16">Ads</text>
    ${meses ? [0, 3, 6, 9, 11].map((i) => `<text x="${x(i)}" y="${h - 10}" fill="#8a96a3" font-family="Inter" font-weight="600" font-size="13" text-anchor="middle">Mes ${i + 1}</text>`).join('') : ''}
  </svg>`;
}

// Mini gráfico para la portada (una serie por tarjeta).
function mini(serie, color, corte) {
  const w = 190, h = 90, max = 24;
  const x = (i) => 4 + (i * (w - 8)) / 11;
  const y = (v) => 6 + (h - 12) * (1 - v / max);
  const pts = corte
    ? [...serie.slice(0, 6).map((v, i) => `${x(i)},${y(v)}`), `${(x(5) + x(6)) / 2},${y(22)}`, `${(x(5) + x(6)) / 2},${y(0)}`, ...serie.slice(6).map((v, i) => `${x(i + 6)},${y(v)}`)].join(' ')
    : serie.map((v, i) => `${x(i)},${y(v)}`).join(' ');
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><line x1="0" x2="${w}" y1="${y(0)}" y2="${y(0)}" stroke="rgba(255,255,255,.15)"/><polyline points="${pts}" fill="none" stroke="${color}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
}

const tag = (t, pago) => `<span class="tg ${pago ? 'pago' : ''}">${t}</span>`;

export default [
  {
    nombre: `${S}-portada`, lienzo: '1200x675@1.3333',
    estilo: `.pt-visual{width:540px;right:48px}.cd{background:var(--card);border:1px solid var(--line);border-radius:22px;padding:24px 24px;display:grid;grid-template-columns:1fr 190px;gap:18px;align-items:center}
      .cd b{display:flex;align-items:center;gap:12px;font:800 30px Sora}.cd b i{width:14px;height:14px;border-radius:50%}
      .cd p{font:500 19px/1.42 Inter;color:var(--body);margin-top:8px}.cd p strong{color:var(--title)}
      .vs{font:800 28px Sora;color:var(--body);text-align:center}`,
    datos: {
      portada: true, kicker: 'Que te encuentren en Google',
      titulo: '¿Google Ads *o SEO?*',
      bajada: 'Qué le conviene a una empresa de servicios, y en qué orden.',
      visual: [
        { tipo: 'html', html: `<div class="cd"><div><b><i style="background:${ADS}"></i>Google Ads</b><p><strong>Pagás cada clic.</strong> Trae consultas desde el primer día y desaparece cuando dejás de pagar.</p></div>${mini(adsSerie, ADS, true)}</div>` },
        { tipo: 'html', html: '<div class="vs">o</div>' },
        { tipo: 'html', html: `<div class="cd"><div><b><i style="background:${SEO}"></i>SEO</b><p><strong>No pagás por clic.</strong> Tarda meses, pero lo que construís se acumula.</p></div>${mini(seoSerie, SEO, false)}</div>` },
      ],
    },
  },
  {
    nombre: `${S}-lugares`,
    estilo: `.zona{position:relative;border-radius:14px;padding:12px 14px;margin-top:14px;outline:2px solid #99f6e4;background:#f4fdfb}
      .zona.pago{outline-color:#fdba74;background:#fff8f2}
      .tg{position:absolute;right:12px;top:-14px;padding:5px 12px;border-radius:99px;font:800 14px Inter;background:#ccfbf1;color:#115e59}
      .tg.pago{background:#ffedd5;color:#9a3412}
      .zt{font:700 12px Inter;letter-spacing:.08em;text-transform:uppercase;color:#5f6368}
      .ln{height:8px;border-radius:4px;background:#e8eaed;margin-top:7px}
      .ia-h{display:flex;align-items:center;gap:8px;font:700 14px Inter;color:#202124}.ia-h span{width:22px;height:22px;border-radius:7px;background:linear-gradient(135deg,#2dd4bf,#6366f1);color:#fff;display:grid;place-items:center;font-size:12px}
      .h3{font:500 18px/1.3 Inter;color:#1a0dab;margin-top:6px}.sm{font:500 12.5px Inter;color:#4d5156}
      .mp{height:70px;border-radius:10px;margin-top:8px;background:linear-gradient(90deg,rgba(0,0,0,.05) 1px,transparent 1px) 0 0/28px 28px,linear-gradient(rgba(0,0,0,.05) 1px,transparent 1px) 0 0/28px 28px,#e8f0e8;position:relative}
      .mp i{position:absolute;width:18px;height:18px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:#ea4335}
      .ng{display:flex;justify-content:space-between;font:600 14px Inter;color:#1a0dab;margin-top:8px}.ng span{color:#4d5156;font-weight:500}`,
    datos: {
      kicker: 'Dónde te puede mostrar Google', titulo: 'Cuatro lugares: *uno se paga*',
      bajada: 'Los anuncios cobran cada clic. Los otros tres, no.',
      partes: [{ tipo: 'html', html: `<div class="p-hoja">
        <div class="barra-b"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="7.5"/><path d="m20.5 20.5-4.2-4.2"/></svg>fumigación de cucarachas morón</div>
        <div class="zona">${tag('Gratis')}<div class="ia-h"><span>✦</span>Resumen creado con IA</div><div class="ln" style="width:96%"></div><div class="ln" style="width:88%"></div><div class="ln" style="width:60%"></div></div>
        <div class="zona pago">${tag('Se paga cada clic', true)}<div class="zt" style="color:#202124">Patrocinado</div><div class="sm">bichosfuera.com.ar</div><div class="h3">Fumigación urgente en Zona Oeste | Bichos Fuera</div></div>
        <div class="zona">${tag('Gratis')}<div class="zt">Mapa</div><div class="mp"><i style="left:22%;top:30%"></i><i style="left:60%;top:45%"></i><i style="left:80%;top:20%"></i></div>
          <div class="ng">Bichos Fuera<span>4,8 ★ · Morón</span></div><div class="ng">Control de Plagas Oeste<span>4,6 ★ · Haedo</span></div></div>
        <div class="zona">${tag('Gratis')}<div class="zt">Resultados</div><div class="sm" style="margin-top:4px">bichosfuera.com.ar › cucarachas</div><div class="h3">Fumigación de cucarachas para comercios y consorcios</div></div>
      </div><div style="font:600 13px Inter;color:#9aa6b2;text-align:right;margin-top:10px">Ejemplo con empresas inventadas</div>` }],
    },
  },
  {
    nombre: `${S}-curva`,
    estilo: `.gr{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:18px 16px 8px;position:relative}
      .gr .eje{font:700 13px Inter;color:#8a96a3;letter-spacing:.06em;text-transform:uppercase;margin:0 0 6px 6px}
      .gr .ilu{position:absolute;right:16px;top:16px;font:600 12.5px Inter;color:#8a96a3}`,
    datos: {
      kicker: 'Cómo funciona cada uno', titulo: 'Qué pasa *cuando dejás de pagar*',
      bajada: 'Consultas por mes, en un caso ilustrativo.',
      partes: [
        { tipo: 'html', html: `<div class="gr"><div class="eje">Consultas por mes</div><div class="ilu">Ilustrativo, no son datos reales</div>${grafico({ w: 606, h: 300 })}</div>` },
        { tipo: 'lista', items: [
          { t: `<span style="color:${ADS}">●</span> Google Ads: pagás por cada clic`, d: 'Tu lugar depende de cuánto ofrecés y de la calidad del anuncio. Cuando dejás de pagar, desaparecés ese día.' },
          { t: `<span style="color:${SEO}">●</span> SEO: los lugares que no se pagan`, d: 'Tarda meses y nadie te garantiza un puesto. Pero lo que construís se acumula.' },
        ] },
      ],
    },
  },
  {
    nombre: `${S}-cuando-ads`,
    estilo: '.p-ico{line-height:0;color:#fdba74}.p-celda b{font-size:20px}.p-celda p{font-size:16px}',
    datos: {
      kicker: 'Cuándo conviene Google Ads', titulo: 'Cuatro casos en los que *pagar rinde*',
      partes: [
        { tipo: 'grilla', cols: 2, items: [
          { ico: svg('<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>'), t: 'Urgencias', d: 'Una planta parada, un caño roto. Quien está apurado toca lo primero que le resuelve.' },
          { ico: svg('<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4"/>'), t: 'Temporadas', d: 'Fumigación antes del verano. Prendés la campaña cuando sube la demanda y la apagás después.' },
          { ico: svg('<path d="M3 3v18h18"/><path d="m7 14 4-4 3 3 5-6"/>'), t: 'Para aprender rápido', d: 'En pocas semanas ves qué búsquedas traen consultas. Eso después lo usás para el SEO.' },
          { ico: svg('<path d="M12 22V11"/><path d="M12 11C12 6 8 4 4 4c0 5 3 7 8 7Z"/><path d="M12 13c0-4 3-6 8-6 0 4-3 6-8 6Z"/>'), t: 'Mientras lo gratuito crece', d: 'Si tu web recién arranca, una campaña chica y medida te cubre mientras tanto.' },
        ] },
        { tipo: 'nota', t: 'Siempre con una web que convierta y *midiendo cada consulta*.' },
      ],
    },
  },
  {
    nombre: `${S}-negativas`,
    estilo: `.tb{background:#fff;border-radius:18px;overflow:hidden;color:#202124;box-shadow:0 24px 60px rgba(0,0,0,.5)}
      .tb .cab{display:flex;justify-content:space-between;padding:12px 16px;background:#f8f9fa;border-bottom:1px solid #e8eaed;font:700 13px Inter;color:#5f6368;letter-spacing:.04em;text-transform:uppercase}
      .tb .f{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px 16px;border-bottom:1px solid #f1f3f4;font:600 17px Inter}
      .tb .f:last-child{border-bottom:0;background:#effcf9}
      .tb .f mark{background:#fee2e2;color:#991b1b;border-radius:5px;padding:0 4px}
      .tb .e{flex:none;display:inline-flex;align-items:center;gap:6px;padding:5px 10px 5px 5px;border-radius:99px;font:700 13px Inter}
      .tb .e .ico{width:20px;height:20px;font-size:11px}
      .tb .e.no{background:#fee2e2;color:#991b1b}.tb .e.ok{background:#ccfbf1;color:#115e59}
      .lneg{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:center}
      .lneg span{border:1.5px solid var(--red-line);background:var(--red-soft);color:#fecaca;border-radius:10px;padding:8px 14px;font:700 18px Inter}
      .lneg small{width:100%;text-align:center;font:700 14px Inter;letter-spacing:.12em;text-transform:uppercase;color:var(--body)}`,
    datos: {
      kicker: 'Palabras clave negativas', titulo: 'Los clics que *no querés pagar*',
      bajada: 'Búsquedas de una campaña de fumigación que no traen clientes.',
      partes: [
        { tipo: 'html', html: `<div class="tb"><div class="cab"><span>Búsqueda</span><span>¿Sirve?</span></div>
          ${[['<mark>curso</mark> de fumigador', false, 'No'], ['<mark>empleo</mark> fumigador zona oeste', false, 'No'], ['fumigación <mark>gratis</mark> municipio', false, 'No'], ['<mark>cómo hacer</mark> veneno casero para cucarachas', false, 'No'], ['fumigación de cucarachas para restaurante', true, 'Cliente posible']]
            .map(([q, ok, t]) => `<div class="f"><span>${q}</span><span class="e ${ok ? 'ok' : 'no'}"><span class="ico ${ok ? 'ok' : 'no'}">${ok ? '✓' : '✕'}</span>${t}</span></div>`).join('')}</div>` },
        { tipo: 'html', html: `<div class="lneg"><small>Tu lista de palabras negativas</small>${['curso', 'empleo', 'gratis', 'cómo hacer'].map((t) => `<span>− ${t}</span>`).join('')}</div>` },
        { tipo: 'nota', t: 'Con esa lista, tu anuncio *deja de salir* en esas búsquedas.' },
      ],
    },
  },
  {
    nombre: `${S}-orden`,
    estilo: `.p-paso b{font-size:21px}.p-paso p{font-size:17px}
      .p-paso.ads{border-color:rgba(234,122,60,.55)}.p-paso.ads .num{background:${ADS};color:#2a1206;box-shadow:0 0 0 5px rgba(234,122,60,.22)}`,
    datos: {
      kicker: 'En qué orden', titulo: 'Así lo haríamos *nosotros*',
      bajada: 'Cada escalón se apoya en el anterior.',
      partes: [
        { tipo: 'html', html: `<div class="p-pasos">${[
          ['La base', 'Perfil de Negocio completo, una web que se entienda en el celular y cada consulta medida.'],
          ['SEO y contenido', 'Una página por servicio con las palabras de tus clientes, reseñas y menciones.'],
          ['Ads, chico y medido', 'Solo si hace falta: urgencias o temporada, con pocas búsquedas y palabras negativas.', 'ads'],
          ['Ajustar con datos', 'Lo que funciona en Ads te dice qué reforzar en la web. Lo que ya llega gratis no necesita anuncios.'],
        ].map(([t, d, c], k) => `<div class="p-paso ${c || ''}" style="margin-left:${k * 34}px"><span class="num">${k + 1}</span><div><b>${t}</b><p>${d}</p></div></div>`).join('')}</div>` },
      ],
    },
  },
];
