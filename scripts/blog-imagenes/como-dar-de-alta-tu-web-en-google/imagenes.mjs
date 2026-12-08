const S = 'como-dar-de-alta-tu-web-en-google';
const LUPA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="7.5"/><path d="m20.5 20.5-4.2-4.2"/></svg>';

const resultados = (items) => items.map(([url, t]) => `<div class="rs"><small>${url}</small><b>${t}</b></div>`).join('');
const css = `.mini{background:#fff;border-radius:16px;padding:12px 14px 14px;color:#202124;box-shadow:0 18px 44px rgba(0,0,0,.45);height:100%}
  .mini .q{display:flex;align-items:center;gap:8px;border:1px solid #dfe1e5;border-radius:99px;padding:7px 12px;font:600 14px Inter}
  .mini .q svg{width:15px;height:15px;color:#5f6368;flex:none}
  .rs{margin-top:10px}.rs small{display:block;font:500 11.5px Inter;color:#4d5156}.rs b{display:block;font:500 16px/1.3 Inter;color:#1a0dab;margin-top:2px}
  .vacio{margin-top:14px;font:500 14px/1.5 Inter;color:#4d5156}.vacio b{color:#202124}`;
const code = 'font:600 17px/1.5 ui-monospace,Menlo,monospace';

export default [
  {
    nombre: `${S}-portada`, lienzo: '1200x675@1.3333',
    estilo: `${css}.pt-txt{width:520px}.pt-txt h1{font-size:58px}.pt-visual{width:520px;right:50px}
      .mini{padding:18px 20px 20px}.mini .q{font-size:19px;padding:11px 16px}.mini .q svg{width:18px;height:18px}
      .rs{margin-top:14px}.rs b{font-size:21px}.rs small{font-size:14px}
      .pasos{display:flex;gap:8px}.pasos span{flex:1;text-align:center;background:var(--card);border:1px solid var(--teal-line);border-radius:12px;padding:10px 6px;font:700 15px Inter;color:#c9fbf2}
      .pasos span b{display:block;font:800 13px Inter;color:var(--teal);letter-spacing:.08em;margin-bottom:2px}`,
    datos: {
      portada: true, kicker: 'Que te encuentren en Google',
      titulo: 'Dale de alta tu web *en Google.*',
      bajada: 'Gratis, en una tarde, con Search Console. Paso a paso.',
      visual: [
        { tipo: 'html', html: `<div class="mini"><div class="q">${LUPA}site:tuempresa.com.ar</div>${resultados([['tuempresa.com.ar', 'Recarga de matafuegos en Zona Oeste'], ['tuempresa.com.ar › servicios', 'Nuestros servicios'], ['tuempresa.com.ar › contacto', 'Pedí tu presupuesto']])}</div>` },
        { tipo: 'html', html: '<div class="pasos"><span><b>1</b>Verificar</span><span><b>2</b>Sitemap</span><span><b>3</b>Indexación</span><span><b>4</b>Esperar</span></div>' },
        { tipo: 'etq', ok: true, t: 'Google ya conoce tu web' },
      ],
    },
  },
  {
    nombre: `${S}-prueba-site`,
    estilo: css,
    datos: {
      kicker: 'Paso 0', titulo: 'Escribí *site:* y tu dominio',
      bajada: 'Todo junto y sin «www». Hay dos respuestas posibles.',
      partes: [
        { tipo: 'fila', gap: 14, partes: [
          { tipo: 'html', html: `<div class="mini"><div class="q">${LUPA}site:tuempresa.com.ar</div>${resultados([['tuempresa.com.ar', 'Inicio'], ['tuempresa.com.ar › servicios', 'Servicios']])}</div>` },
          { tipo: 'html', html: `<div class="mini"><div class="q">${LUPA}site:tuempresa.com.ar</div><div class="vacio">Tu búsqueda no coincide con ningún documento.<br><br><b>Sin resultados.</b></div></div>` },
        ] },
        { tipo: 'fila', gap: 14, partes: [
          { tipo: 'lista', items: [{ ok: true, t: 'Google ya la conoce', d: 'Si no te encuentran, el problema es otro: el posicionamiento.' }] },
          { tipo: 'lista', items: [{ ok: false, t: 'Todavía no la tiene', d: 'Seguí con los pasos de alta en Search Console.' }] },
        ] },
      ],
    },
  },
  {
    nombre: `${S}-cuenta-tuya`,
    estilo: `.us{background:#fff;border-radius:18px;overflow:hidden;color:#202124;box-shadow:0 24px 60px rgba(0,0,0,.5)}
      .us .cab{padding:14px 18px;background:#f8f9fa;border-bottom:1px solid #e8eaed;font:700 16px Inter}
      .us .f{display:flex;align-items:center;gap:14px;padding:14px 18px;border-bottom:1px solid #f1f3f4}
      .us .av{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;color:#fff;font:800 17px Inter;flex:none}
      .us .f div b{display:block;font:700 17px Inter}.us .f div small{display:block;font:500 14px Inter;color:#5f6368;margin-top:2px}
      .us .rol{margin-left:auto;padding:5px 12px;border-radius:99px;font:700 13.5px Inter}
      .us .f.hl{background:#effcf9}`,
    datos: {
      kicker: 'Antes de empezar', titulo: 'La cuenta, *a nombre de tu empresa*',
      bajada: 'Tu proveedor entra como usuario. Si algún día cambiás, la información sigue siendo tuya.',
      partes: [
        { tipo: 'html', html: `<div class="us"><div class="cab">Usuarios con acceso a tuempresa.com.ar</div>
          <div class="f hl"><span class="av" style="background:#0d9488">T</span><div><b>Tu empresa</b><small>administracion@tuempresa.com.ar</small></div><span class="rol" style="background:#ccfbf1;color:#115e59">Propietario</span></div>
          <div class="f"><span class="av" style="background:#6366f1">P</span><div><b>Quien te hizo la web</b><small>proveedor@estudio.com</small></div><span class="rol" style="background:#e0e7ff;color:#3730a3">Usuario</span></div></div>` },
        { tipo: 'comparar',
          mal: { titulo: 'La cuenta es del proveedor', items: ['Si cambiás de proveedor, perdés el historial', 'Dependés de él para ver tus datos'] },
          bien: { titulo: 'La cuenta es tuya', items: ['Sumás y sacás usuarios cuando quieras', 'Con mirarla una vez por mes alcanza'] } },
      ],
    },
  },
  {
    nombre: `${S}-sitemap`,
    estilo: `.pl{display:flex;flex-direction:column;gap:10px}
      .pl .r{display:grid;grid-template-columns:1fr auto;gap:12px;align-items:center;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:13px 16px}
      .pl .u{${code};color:#e2e8f0}.pl .u em{font-style:normal;color:var(--teal)}
      .pl .d{font:600 15px Inter;color:var(--body);text-align:right}
      .xml{background:#fff;color:#202124;padding:14px 16px;${code};font-size:14px}
      .xml div{color:#1a0dab;text-decoration:underline}`,
    datos: {
      kicker: 'Paso 2', titulo: '¿Cuál es *tu sitemap*?',
      bajada: 'Casi siempre es una de estas tres direcciones.',
      partes: [
        { tipo: 'html', html: `<div class="pl">
          <div class="r"><span class="u">tuempresa.com.ar<em>/sitemap.xml</em></span><span class="d">La más común<br>(por ejemplo, Wix)</span></div>
          <div class="r"><span class="u">tuempresa.com.ar<em>/sitemap_index.xml</em></span><span class="d">WordPress<br>con Yoast SEO</span></div>
          <div class="r"><span class="u">tuempresa.com.ar<em>/wp-sitemap.xml</em></span><span class="d">WordPress sin<br>complementos</span></div></div>` },
        { tipo: 'html', html: '<div style="font:700 20px Inter;margin-top:6px">Abrila en el navegador. Si ves una lista de links, es esa:</div>' },
        { tipo: 'navegador', url: 'tuempresa.com.ar/sitemap.xml', clase: 'xml', html: ['https://tuempresa.com.ar/', 'https://tuempresa.com.ar/servicios', 'https://tuempresa.com.ar/recarga-de-matafuegos', 'https://tuempresa.com.ar/contacto'].map((u) => `<div>${u}</div>`).join('') },
        { tipo: 'nota', t: 'Después la pegás en Search Console, en *Sitemaps*, y la enviás.' },
      ],
    },
  },
  {
    nombre: `${S}-bloqueos`,
    estilo: `.wp{background:#fff;border-radius:16px;padding:16px 18px;color:#1d2327;box-shadow:0 18px 44px rgba(0,0,0,.45)}
      .wp small{display:block;font:600 13px Inter;color:#646970;margin-bottom:8px}
      .wp label{display:flex;gap:12px;align-items:flex-start;font:500 16px/1.4 Inter}
      .wp i{flex:none;width:22px;height:22px;border:2px solid #8c8f94;border-radius:4px;display:grid;place-items:center;font:900 15px Inter;color:#2271b1;font-style:normal;margin-top:1px}
      .rb{background:#fff;color:#202124;padding:14px 16px;${code}}
      .rb .mal{background:#fee2e2;color:#991b1b;border-radius:5px;padding:0 5px}
      .sub{font:700 20px Inter;display:flex;align-items:center;gap:12px;margin-top:4px}`,
    datos: {
      kicker: 'Si pasaron semanas y no aparece', titulo: 'Dos llaves que *dejan afuera a Google*',
      bajada: 'Se activan mientras se arma la web, y después nadie se acuerda.',
      partes: [
        { tipo: 'html', html: '<div class="sub"><span class="num chico">1</span>La casilla de WordPress</div>' },
        { tipo: 'html', html: '<div class="wp"><small>Ajustes → Lectura → Visibilidad en los motores de búsqueda</small><label><i>✓</i>Disuadir a los motores de búsqueda de indexar este sitio</label></div>' },
        { tipo: 'etq', ok: false, t: 'Tildada, le pide a Google que no la muestre' },
        { tipo: 'html', html: '<div class="sub" style="margin-top:10px"><span class="num chico">2</span>El archivo robots.txt</div>' },
        { tipo: 'navegador', url: 'tuempresa.com.ar/robots.txt', clase: 'rb', html: 'User-agent: *<br><span class="mal">Disallow: /</span>' },
        { tipo: 'etq', ok: false, t: '«Disallow: /» le cierra la puerta a Google' },
      ],
    },
  },
];
