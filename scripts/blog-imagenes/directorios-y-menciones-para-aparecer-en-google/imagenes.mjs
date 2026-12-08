const S = 'directorios-y-menciones-para-aparecer-en-google';

const nodos = [
  ['Cámara del rubro', 50, 4], ['Clientes', 92, 30], ['Proveedores', 86, 78], ['Diario de la zona', 14, 78], ['LinkedIn', 8, 30],
];

const fuente = (lugar, nombre, tel, zona, malos = []) => `<div class="src"><small>${lugar}</small>
  <div class="${malos.includes('n') ? 'x' : ''}">${nombre}</div><div class="${malos.includes('t') ? 'x' : ''}">${tel}</div><div class="${malos.includes('z') ? 'x' : ''}">${zona}</div></div>`;

export default [
  {
    nombre: `${S}-portada`, lienzo: '1200x675@1.3333',
    estilo: `.hub{position:relative;height:440px}
      .hub svg{position:absolute;inset:0;width:100%;height:100%}
      .centro{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:200px;height:200px;border-radius:50%;background:radial-gradient(circle,#15403d,#0f1a21 72%);border:2px solid var(--teal);display:grid;place-items:center;text-align:center}
      .centro b{font:800 24px Sora;display:block}.centro small{font:600 13px Inter;color:#a7f3e9}
      .n{position:absolute;transform:translate(-50%,-50%);background:#fff;color:#1f2937;border-radius:14px;padding:11px 15px;font:700 16px Inter;white-space:nowrap;box-shadow:0 14px 34px rgba(0,0,0,.45)}
      .n::before{content:'✓';display:inline-grid;place-items:center;width:20px;height:20px;border-radius:50%;background:var(--teal);color:#052420;font-size:11px;margin-right:8px;vertical-align:1px}`,
    datos: {
      portada: true, kicker: 'Que te encuentren en Google',
      titulo: 'Que otros <em>nombren a tu empresa.</em>',
      bajada: 'Dónde conviene aparecer, cómo pedirlo y qué datos revisar primero.',
      visual: [{ tipo: 'html', html: `<div class="hub"><svg>${nodos.map(([, x, y]) => `<line x1="50%" y1="50%" x2="${x}%" y2="${y}%" stroke="rgba(45,212,191,.45)" stroke-width="2" stroke-dasharray="6 6"/>`).join('')}</svg>
        <div class="centro"><div><b>Tu empresa</b><small>nombrada en otros sitios</small></div></div>
        ${nodos.map(([t, x, y]) => `<div class="n" style="left:${x}%;top:${y}%">${t}</div>`).join('')}</div>` }],
    },
  },
  {
    nombre: `${S}-dos-empresas`,
    datos: {
      kicker: 'Dos empresas parecidas', titulo: '¿A cuál *llamarías primero?*',
      bajada: 'Alguien de compras busca un proveedor que no conoce.',
      partes: [
        { tipo: 'comparar',
          mal: { titulo: 'Empresa A: solo habla ella', items: ['Su propia web, y nada más'] },
          bien: { titulo: 'Empresa B: otros hablan de ella', items: ['Su propia web', 'El listado de socios de la cámara del rubro', 'Una nota en un diario de la zona', 'Un cliente que le agradece un trabajo en LinkedIn'] } },
        { tipo: 'nota', t: 'Con Google y con la IA *pasa algo parecido*.' },
      ],
    },
  },
  {
    nombre: `${S}-datos-iguales`,
    estilo: `.g{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
      .src{background:#fff;border-radius:14px;padding:12px 13px;color:#1f2937;font:600 15px/1.45 Inter}
      .src small{display:block;font:800 11.5px Inter;letter-spacing:.1em;text-transform:uppercase;color:#64748b;margin-bottom:4px}
      .src .x{color:#b91c1c;background:#fee2e2;border-radius:5px;padding:0 4px;margin-left:-4px}`,
    datos: {
      kicker: 'Antes de pedir nada', titulo: 'Tus datos, *iguales en todos lados*',
      partes: [
        { tipo: 'comparar',
          mal: { titulo: 'Tres versiones de la misma empresa', partes: [{ tipo: 'html', html: `<div class="g">
            ${fuente('Google', 'Brasa Cero SRL', '11 4000-0000', 'Morón')}
            ${fuente('Facebook', 'Brasa Cero Matafuegos', '11 4555-1234', 'Haedo', ['n', 't', 'z'])}
            ${fuente('Directorio viejo', 'Brasa Cero S.R.L.', '4000-0000', 'Castelar', ['n', 't', 'z'])}</div>` }] },
          bien: { titulo: 'Una sola versión, copiada igual', partes: [{ tipo: 'html', html: `<div class="g">
            ${['Google', 'Tu web', 'Facebook'].map((l) => fuente(l, 'Brasa Cero', '11 4000-0000', 'Zona Oeste')).join('')}</div>` }] } },
        { tipo: 'nota', t: 'Nombre, teléfono, zona y web: *los mismos, con el mismo formato*.' },
      ],
    },
  },
  {
    nombre: `${S}-donde-aparecer`,
    estilo: '.p-paso{padding:13px 16px}.p-paso b{font-size:20px}.p-paso p{font-size:16px}',
    datos: {
      kicker: 'Dónde conviene aparecer', titulo: 'De *más a menos* valioso',
      partes: [{ tipo: 'pasos', items: [
        { t: 'La cámara o asociación de tu rubro', d: 'En el listado de socios, con link a tu web.' },
        { t: 'Las entidades que te certifican', d: 'Muchas publican el listado de empresas inscriptas.' },
        { t: 'Tus proveedores', d: 'Su sección de instaladores o distribuidores.' },
        { t: 'Tus clientes', d: 'Su web, su lista de proveedores o un posteo.' },
        { t: 'Medios locales y del rubro', d: 'Una obra, una capacitación, una donación.' },
        { t: 'Tus propios perfiles', d: 'Con los mismos datos y un link a tu web.' },
        { t: 'Guías de empresas de tu zona', d: 'Pocas y buenas.' },
      ] }],
    },
  },
  {
    nombre: `${S}-mensaje`,
    datos: {
      kicker: 'Un mensaje listo', titulo: 'La mayoría de las veces, *alcanza con pedirlo*',
      partes: [
        { tipo: 'chat', nombre: 'Cámara del rubro', sub: 'Secretaría', inicial: 'C', color: '#2563eb', ancho: 640, mensajes: [
          { yo: true, t: 'Hola, ¿cómo están? Les escribo de Brasa Cero. Somos socios de la cámara y nos gustaría aparecer en el listado de empresas. Les dejo los datos para copiar tal cual: Brasa Cero · 11 4000-0000 · Zona Oeste · brasacero.com.ar. Si les sirve, también les mandamos una foto de un trabajo. ¡Gracias!', h: '10:12' },
          { t: '¡Hola! Sí, lo sumamos esta semana. Mandanos la foto por acá.', h: '11:40' },
        ] },
        { tipo: 'lista', items: [
          { ok: true, t: 'Pasá los datos escritos', d: 'Así los copian sin errores.' },
          { ok: true, t: 'Ofrecé una foto', d: 'La mención queda más completa.' },
        ] },
      ],
    },
  },
  {
    nombre: `${S}-quien-te-nombra`,
    datos: {
      kicker: 'Cómo saber quién te nombra', titulo: 'Buscá tu nombre *entre comillas*',
      bajada: 'Y sacá tu propia web de los resultados.',
      partes: [
        { tipo: 'busqueda', consulta: '"Brasa Cero" -site:brasacero.com.ar', items: [
          { sitio: 'Cámara del rubro', url: 'camara-ejemplo.org.ar › socios', titulo: 'Empresas socias', desc: '… Brasa Cero · Recarga y control de matafuegos · Zona Oeste …', color: '#2563eb', sello: { ok: true, t: 'Te nombra' } },
          { sitio: 'Diario de la zona', url: 'diario-ejemplo.com.ar › comunidad', titulo: 'Capacitación gratuita en uso de matafuegos para comercios', desc: 'La empresa Brasa Cero dictó una charla abierta a comerciantes del barrio …', color: '#7c3aed', sello: { ok: true, t: 'Te nombra' } },
          { sitio: 'Directorio viejo', url: 'guia-ejemplo.com › matafuegos', titulo: 'Brasa Cero S.R.L. - Castelar', desc: 'Tel. 4000-0000 …', color: '#94a3b8', sello: { ok: false, t: 'Datos viejos: pedí que los corrijan' } },
        ] },
      ],
    },
  },
];
