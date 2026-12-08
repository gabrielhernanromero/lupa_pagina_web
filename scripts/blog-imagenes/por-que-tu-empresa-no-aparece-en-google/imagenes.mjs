const S = 'por-que-tu-empresa-no-aparece-en-google';
const svg = (d, w = 30) => `<svg viewBox="0 0 24 24" width="${w}" height="${w}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const I = {
  ojo: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><path d="m3 3 18 18"/>',
  pregunta: '<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',
  estrella: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
  perfil: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
  web: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18"/>',
  texto: '<path d="M4 6h16M4 12h10M4 18h7"/>',
  zona: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
  resena: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
  cel: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>',
};

export default [
  {
    nombre: `${S}-portada`, lienzo: '1200x675@1.3333',
    estilo: `.p-hoja{padding:16px 18px 10px}.p-neg{margin-top:6px;padding:10px}.p-neg .dat b{font-size:18px}.p-mapa{height:110px}
      .vos{margin-top:8px;border:2.5px dashed #f87171;border-radius:12px;padding:12px 14px;display:flex;align-items:center;gap:12px;background:#fff5f5}
      .vos b{font:700 18px Inter;color:#991b1b}.vos small{display:block;font:500 13.5px Inter;color:#b91c1c;margin-top:2px}`,
    datos: {
      portada: true, kicker: 'La guía completa',
      titulo: '¿Por qué tu empresa *no aparece en Google?*',
      bajada: 'Las 7 causas más comunes, cómo se arregla cada una y un plan de 30 días.',
      visual: [
        { tipo: 'local', consulta: 'recarga de matafuegos cerca de mí', items: [
          { nombre: 'Empresa A', nota: '4,8', resenas: 52, info: 'Recarga de matafuegos · Abierto' },
          { nombre: 'Empresa B', nota: '4,6', resenas: 31, info: 'Atiende en tu zona' },
          { nombre: 'Empresa C', nota: '4,7', resenas: 18, info: 'Matafuegos y señalización' },
        ] },
        { tipo: 'html', estilo: 'margin-top:-14px', html: '<div class="vos"><span class="ico no">✕</span><div><b>Tu empresa</b><small>No está en esta pantalla. Ese trabajo no existió para vos.</small></div></div>' },
      ],
    },
  },
  {
    nombre: `${S}-tres-cosas`,
    estilo: '.p-paso{align-items:center}.p-paso .num{width:52px;height:52px;border-radius:16px;background:var(--red-soft);color:#fca5a5;box-shadow:none;border:1.5px solid var(--red-line)}.p-paso b{font-size:22px}.p-paso p{font-size:17px}',
    datos: {
      kicker: 'La respuesta corta', titulo: 'Casi siempre falla *una de tres cosas*',
      partes: [
        { tipo: 'pasos', items: [
          { n: svg(I.ojo, 28), t: 'Google no sabe que existís', d: 'No tenés Perfil de Negocio, o tu web no está indexada.' },
          { n: svg(I.pregunta, 28), t: 'No entiende qué hacés ni dónde', d: 'Tu web no lo dice con claridad.' },
          { n: svg(I.estrella, 28), t: 'No tiene motivos para elegirte', d: 'Pocas reseñas y pocas menciones en otros sitios.' },
        ] },
        { tipo: 'etq', ok: true, t: 'Las tres tienen arreglo, y ninguna obliga a pagar publicidad' },
      ],
    },
  },
  {
    nombre: `${S}-prueba`,
    estilo: `.pr{display:flex;flex-direction:column;gap:10px}
      .pr .f{display:grid;grid-template-columns:38px 1fr auto;gap:14px;align-items:center;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:13px 16px}
      .pr .f b{display:block;font:700 19px/1.3 Inter}.pr .f p{font:500 15.5px/1.4 Inter;color:var(--body);margin-top:3px}
      .pr .c{font:700 14px Inter;color:#c9fbf2;background:var(--teal-soft);border:1.5px solid var(--teal-line);border-radius:99px;padding:6px 11px;white-space:nowrap}
      .pr code{font:600 15px ui-monospace,Menlo,monospace;color:var(--teal)}`,
    datos: {
      kicker: 'Antes de seguir', titulo: 'La prueba de *5 minutos*',
      bajada: 'Con el celular. Si un paso falla, te dice por qué causa empezar.',
      partes: [
        { tipo: 'html', html: `<div class="pr">${[
          ['Buscá tu servicio como un cliente', 'En incógnito: qué hacés y dónde. ¿Aparecés en el mapa o en la lista?', 'Causas 3 y 4'],
          ['Buscá el nombre de tu empresa', '¿Aparece tu ficha, con tus datos de hoy?', 'Causa 1'],
          ['Escribí <code>site:</code> y tu dominio', 'Lo que aparece es lo que Google tiene guardado.', 'Causa 2'],
          ['Abrí tu web en el celular', '¿Se entiende en tres segundos? ¿Llamás con un toque?', 'Causa 7'],
          ['Mirá a los tres primeros del mapa', 'Cuántas reseñas tienen y qué tan completos están.', 'Causas 5 y 6'],
        ].map(([t, d, c], i) => `<div class="f"><span class="num chico" style="width:34px;height:34px">${i + 1}</span><div><b>${t}</b><p>${d}</p></div><span class="c">→ ${c}</span></div>`).join('')}</div>` },
      ],
    },
  },
  {
    nombre: `${S}-siete-causas`,
    estilo: `.cz{display:grid;grid-template-columns:1fr 1fr;gap:10px}
      .cz div{display:flex;gap:12px;align-items:center;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:12px 14px}
      .cz div:last-child{grid-column:1/-1}
      .cz .ic{flex:none;width:46px;height:46px;border-radius:13px;background:var(--teal-soft);border:1px solid var(--teal-line);display:grid;place-items:center;color:var(--teal)}
      .cz b{display:block;font:700 17.5px/1.3 Inter}.cz small{display:block;font:800 12px Inter;letter-spacing:.1em;color:var(--teal);margin-bottom:2px}`,
    datos: {
      kicker: 'Las 7 causas más comunes', titulo: 'Fijate *cuáles te tocan*',
      bajada: 'Cada una tiene su arreglo. Abajo, una por una.',
      partes: [{ tipo: 'html', html: `<div class="cz">${[
        [I.perfil, 'Sin Perfil de Negocio, o sin verificar'],
        [I.web, 'Tu web no existe para Google'],
        [I.texto, 'Tu web no dice qué hacés ni dónde'],
        [I.zona, 'Google no sabe dónde trabajás'],
        [I.resena, 'Pocas reseñas, o ninguna'],
        [I.link, 'Nadie habla de tu empresa'],
        [I.cel, 'Tu web no se usa bien en el celular'],
      ].map(([ic, t], i) => `<div><span class="ic">${svg(ic, 24)}</span><span><small>CAUSA ${i + 1}</small><b>${t}</b></span></div>`).join('')}</div>` }],
    },
  },
];
