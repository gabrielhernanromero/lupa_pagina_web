const S = 'como-aparecer-en-chatgpt';

const fuente = (lugar, nombre, mal) => `<div class="fu ${mal ? 'x' : ''}"><small>${lugar}</small><b>${nombre}</b></div>`;

export default [
  {
    nombre: `${S}-portada`, lienzo: '1200x675@1.3333',
    estilo: '.ia-yo{font-size:16px}.ia-resp li b{font-size:16px}.ia-resp li span{font-size:13.5px}.ia-resp li{padding:9px 12px 9px 46px}.p-ia{padding:16px 18px 18px}',
    datos: {
      portada: true, kicker: 'Buscadores con IA',
      titulo: 'Que la IA *recomiende tu empresa.*',
      bajada: 'Cómo aparecer en ChatGPT, Gemini y Perplexity, sin saber programar.',
      visual: [{ tipo: 'ia', pregunta: '¿Qué empresa me recomendás para impermeabilizar una terraza en Morón?', intro: 'Estas tres tienen buenas opiniones y trabajan en la zona:', items: [
        { t: 'Techo Firme', d: 'Terrazas y medianeras en Zona Oeste. Presupuesto en 48 h.', hl: true },
        { t: 'Empresa B', d: 'Membranas y techados en Morón y Haedo.' },
        { t: 'Empresa C', d: 'Impermeabilización para consorcios.' },
      ] }],
    },
  },
  {
    nombre: `${S}-tres-preguntas`,
    estilo: `.pq{display:flex;flex-direction:column;gap:12px}
      .pq .f{display:flex;flex-direction:column;align-items:flex-end;gap:6px}
      .pq small{font:700 13px Inter;letter-spacing:.1em;text-transform:uppercase;color:var(--body)}
      .pq .b{background:#2a3038;color:#f1f5f9;border-radius:18px 18px 4px 18px;padding:12px 16px;font:500 18px/1.4 Inter;max-width:88%}
      .pq .b em{font-style:normal;color:var(--teal)}`,
    datos: {
      kicker: 'Primero, la prueba', titulo: 'Tres preguntas *a la IA*',
      bajada: 'En ChatGPT, Gemini y Perplexity. Con tu servicio y tu zona.',
      partes: [
        { tipo: 'html', html: `<div class="pq">
          <div class="f"><small>Como un cliente que no te conoce</small><div class="b">¿Qué empresa me recomendás para <em>[tu servicio]</em> en <em>[tu zona]</em>?</div></div>
          <div class="f"><small>Como alguien que compara</small><div class="b">¿Cuáles son las mejores empresas de <em>[tu rubro]</em> en <em>[tu zona]</em> y por qué?</div></div>
          <div class="f"><small>Por tu nombre</small><div class="b">¿Qué sabés de <em>[tu empresa]</em>?</div></div></div>` },
        { tipo: 'html', html: '<div style="font:700 20px Inter;margin-top:6px">Y anotá tres cosas:</div>' },
        { tipo: 'lista', items: [
          { n: 1, t: '¿Te nombra?' },
          { n: 2, t: '¿A quién nombra en tu lugar?' },
          { n: 3, t: '¿De dónde saca la información?', d: 'Esas fuentes son el mapa de lo que te falta.' },
        ] },
      ],
    },
  },
  {
    nombre: `${S}-copiar-parrafo`,
    estilo: '.p-ia{padding:14px 16px 16px}.ia-yo{font-size:16px;margin-top:10px}.ia-resp{font-size:16px}.p-sub .p-ia{box-shadow:none}',
    datos: {
      kicker: 'Que tu web responda preguntas', titulo: '¿Tu párrafo sirve *como respuesta?*',
      bajada: 'Copiá un párrafo de tu web y pegalo como respuesta a «¿qué hace esta empresa?».',
      partes: [
        { tipo: 'comparar',
          mal: { titulo: 'Un eslogan', partes: [{ tipo: 'ia', pregunta: '¿Qué hace esta empresa?', intro: '«Soluciones integrales con compromiso y calidad.»', cierre: '<span style="color:#fca5a5">No queda claro qué hace, ni dónde, ni para quién.</span>' }] },
          bien: { titulo: 'Una respuesta', partes: [{ tipo: 'ia', pregunta: '¿Qué hace esta empresa?', intro: '«Impermeabilizamos terrazas y medianeras de edificios y casas en Morón, Haedo y Castelar. Inspección y presupuesto en 48 h, con garantía escrita.»', cierre: '<span style="color:#99f6e4">Servicio, zona, para quién y cómo se contrata.</span>' }] } },
        { tipo: 'nota', t: 'Si una persona lo entiende, *a la IA también le sirve*.' },
      ],
    },
  },
  {
    nombre: `${S}-mismo-nombre`,
    estilo: `.g{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
      .fu{background:#fff;border-radius:14px;padding:12px 13px;color:#1f2937}
      .fu small{display:block;font:800 11.5px Inter;letter-spacing:.1em;text-transform:uppercase;color:#64748b;margin-bottom:4px}
      .fu b{font:700 16px/1.35 Inter}.fu.x b{color:#b91c1c;background:#fee2e2;border-radius:5px;padding:0 4px;margin-left:-4px}
      .ia-chica{margin-top:12px;display:flex;gap:10px;align-items:center;font:600 16px/1.4 Inter;color:#d4dbe2;background:#15191e;border:1px solid rgba(255,255,255,.1);border-radius:14px;padding:11px 14px}
      .ia-chica i{flex:none;width:26px;height:26px;border-radius:8px;background:linear-gradient(135deg,#2dd4bf,#6366f1);display:grid;place-items:center;color:#fff;font-style:normal;font-size:14px}`,
    datos: {
      kicker: 'Que te nombren en otros lugares', titulo: 'El mismo nombre *en todos lados*',
      bajada: 'Si cada sitio te llama distinto, a la IA le cuesta saber que sos la misma empresa.',
      partes: [
        { tipo: 'comparar',
          mal: { titulo: 'Tres nombres distintos', partes: [{ tipo: 'html', html: `<div class="g">${fuente('Tu web', 'Brasa Cero')}${fuente('Cámara del rubro', 'Brasa Cero Matafuegos SRL', true)}${fuente('LinkedIn', 'Matafuegos BC', true)}</div><div class="ia-chica"><i>✦</i>¿Son tres empresas o una sola?</div>` }] },
          bien: { titulo: 'Uno solo, igual en todos', partes: [{ tipo: 'html', html: `<div class="g">${fuente('Tu web', 'Brasa Cero')}${fuente('Cámara del rubro', 'Brasa Cero')}${fuente('LinkedIn', 'Brasa Cero')}</div><div class="ia-chica"><i>✦</i>Tres fuentes confirman lo mismo: gana confianza.</div>` }] } },
        { tipo: 'nota', t: 'Lo mismo con el teléfono y la dirección. Ejemplo con *una empresa inventada*.' },
      ],
    },
  },
];
