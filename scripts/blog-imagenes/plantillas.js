/*
 * Plantillas de las imágenes del blog. Cada HTML trae sus datos en
 *   <script type="application/json" id="imagen">{ ... }</script>
 * y esto arma la imagen con los estilos de base.css.
 *
 * Imagen común: { kicker, titulo, bajada, partes: [ ... ] }
 * Portada (1200x675): { portada: true, kicker, titulo, bajada, visual: [ ... ] }
 * En los textos, *así* queda en turquesa y **así** en negrita.
 *
 * Partes: pasos, comparar, lista, grilla, busqueda, local, chat, ia, perfil,
 * resena, celular, navegador, buscador, etq, nota, fila, html.
 */
(function () {
  const fmt = (s = '') => String(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<em>$1</em>');
  const estrellas = (n = 5) => `<span class="estrellas">${'★'.repeat(Math.round(n))}${'☆'.repeat(5 - Math.round(n))}</span>`;
  const icono = (ok) => (ok === true ? '<span class="ico ok">✓</span>' : ok === false ? '<span class="ico no">✕</span>' : '');
  const LUPA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="7.5"/><path d="m20.5 20.5-4.2-4.2"/></svg>';
  const CHAT = '<svg class="wa-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>';
  const ENVIAR = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 20.5 21 12 3 3.5v6.6l12 1.9-12 1.9z"/></svg>';

  const P = {
    pasos: (d) => `<div class="p-pasos">${d.items.map((it, i) => `
      <div class="p-paso"><span class="num">${it.n ?? i + 1}</span><div><b>${fmt(it.t)}</b>${it.d ? `<p>${fmt(it.d)}</p>` : ''}</div></div>`).join('')}</div>`,

    comparar: (d) => ['mal', 'bien'].filter((k) => d[k]).map((k) => {
      const x = d[k];
      return `<div class="p-panel ${k}"><span class="etq ${k === 'mal' ? 'no' : 'ok'}"><span class="ico">${k === 'mal' ? '✕' : '✓'}</span>${fmt(x.titulo)}</span>
        ${x.items ? `<ul class="p-items">${x.items.map((t) => `<li>${fmt(t)}</li>`).join('')}</ul>` : ''}
        ${x.partes ? `<div class="p-sub">${x.partes.map(parte).join('')}</div>` : ''}</div>`;
    }).join(''),

    lista: (d) => `<div class="p-lista">${d.items.map((it) => `
      <div class="p-li">${icono(it.ok)}${it.n ? `<span class="num chico">${it.n}</span>` : ''}<div><b>${fmt(it.t)}</b>${it.d ? `<p>${fmt(it.d)}</p>` : ''}</div></div>`).join('')}</div>`,

    grilla: (d) => `<div class="p-grilla" style="grid-template-columns:repeat(${d.cols || 2},1fr)">${d.items.map((it) => `
      <div class="p-celda ${it.ok === true ? 'bien' : it.ok === false ? 'mal' : ''}">${it.ico ? `<span class="p-ico">${it.ico}</span>` : icono(it.ok)}<b>${fmt(it.t)}</b>${it.d ? `<p>${fmt(it.d)}</p>` : ''}</div>`).join('')}</div>`,

    buscador: (d) => `<div class="p-buscador">${LUPA}<span>${fmt(d.t)}</span></div>`,

    busqueda: (d) => `<div class="p-hoja">${d.consulta ? `<div class="barra-b">${LUPA}${fmt(d.consulta)}</div>` : ''}
      ${d.items.map((r) => `<div class="p-res ${r.sello ? (r.sello.ok ? 'bien' : 'mal') : ''}">
        ${r.sello ? `<span class="sello">${icono(r.sello.ok)}${fmt(r.sello.t)}</span>` : ''}
        ${r.anuncio ? '<span class="patro">Patrocinado</span>' : ''}
        <div class="sitio"><span class="fav"><i style="background:${r.color || 'var(--bc)'}"></i></span><span><b>${fmt(r.sitio)}</b><small>${fmt(r.url)}</small></span></div>
        <h3>${fmt(r.titulo)}</h3>${r.desc ? `<p>${fmt(r.desc)}</p>` : ''}</div>`).join('')}</div>`,

    local: (d) => `<div class="p-hoja">${d.consulta ? `<div class="barra-b">${LUPA}${fmt(d.consulta)}</div>` : ''}
      <div class="p-mapa">${(d.items || []).map((_, i) => `<span class="pin" style="left:${[22, 55, 76][i] ?? 40}%;top:${[40, 62, 30][i] ?? 50}%">${String.fromCharCode(65 + i)}</span>`).join('')}</div>
      ${d.items.map((r, i) => `<div class="p-neg ${r.sello ? (r.sello.ok ? 'bien' : 'mal') : ''}"><span class="letra">${String.fromCharCode(65 + i)}</span>
        <div class="dat"><b>${fmt(r.nombre)}</b><small><span class="nota">${r.nota ?? ''}</span> ${r.nota ? estrellas(r.nota) : ''} ${r.resenas != null ? `(${r.resenas})` : ''}</small><small>${fmt(r.info || '')}</small></div>
        ${r.sello ? `<span class="sello">${icono(r.sello.ok)}${fmt(r.sello.t)}</span>` : ''}</div>`).join('')}</div>`,

    chat: (d) => `<div class="p-chat" style="max-width:${d.ancho || 520}px">
      <div class="chat-head"><div class="av" style="background:${d.color || 'var(--bc)'}">${d.inicial ? `<span style="font:800 13px Inter;color:#fff">${d.inicial}</span>` : '<svg width="12" height="12" viewBox="0 0 12 12"><path d="M6 2 L10 9 H2 Z" fill="#fff"/></svg>'}</div><div><b>${fmt(d.nombre || 'Brasa Cero')}</b><small>${fmt(d.sub || 'Cuenta de empresa')}</small></div></div>
      <div class="chat">${d.mensajes.map((m) => m.dia ? `<div class="dia">${m.dia}</div>` : `<div class="msg ${m.yo ? 'out' : 'in'} ${m.hl ? 'hl' : ''}">${m.auto ? '<span class="auto">Mensaje automático</span>' : ''}${fmt(m.t)}<span class="h">${m.h || ''}</span></div>`).join('')}</div>
      ${d.escribiendo ? `<div class="composer"><div class="caja ${d.escribiendoHl ? 'anillo' : ''}">${fmt(d.escribiendo)}</div><div class="env">${ENVIAR}</div></div>` : ''}</div>`,

    ia: (d) => `<div class="p-ia"><div class="ia-top"><span class="ia-logo">✦</span>Asistente de IA</div>
      <div class="ia-yo">${fmt(d.pregunta)}</div>
      <div class="ia-resp">${d.intro ? `<p>${fmt(d.intro)}</p>` : ''}${d.items ? `<ol>${d.items.map((it) => `<li class="${it.hl ? 'hl' : ''} ${it.falta ? 'falta' : ''}"><b>${fmt(it.t)}</b>${it.d ? `<span>${fmt(it.d)}</span>` : ''}</li>`).join('')}</ol>` : ''}${d.cierre ? `<p>${fmt(d.cierre)}</p>` : ''}</div></div>`,

    perfil: (d) => `<div class="p-perfil">${d.fotos !== false ? `<div class="pf-fotos"><img src="../fotos/${d.foto || 'matafuegos-columna.jpg'}"><img src="../fotos/${d.foto2 || 'matafuegos-pasillo.jpg'}"></div>` : ''}
      <div class="pf-cuerpo"><h3>${fmt(d.nombre)}</h3>
      <div class="pf-nota"><b>${d.nota}</b> ${estrellas(d.nota)} <span>${d.resenas} opiniones</span></div>
      <div class="pf-cat">${fmt(d.categoria)}</div>
      <div class="pf-bots">${(d.botones || ['Llamar', 'Sitio web', 'Cómo llegar', 'Compartir']).map((b) => `<span>${b}</span>`).join('')}</div>
      ${(d.filas || []).map((f) => `<div class="pf-fila ${f.hl ? 'hl' : ''}"><span class="pf-i">${f.i || '•'}</span><span>${fmt(f.t)}</span></div>`).join('')}</div></div>`,

    resena: (d) => `<div class="p-resena ${d.hl ? 'hl' : ''}"><div class="rs-top"><span class="rs-av" style="background:${d.color || '#7c3aed'}">${(d.autor || 'A')[0]}</span><div><b>${fmt(d.autor)}</b><small>${fmt(d.detalle || '')}</small></div></div>
      <div class="rs-est">${estrellas(d.estrellas ?? 5)} <small>${fmt(d.cuando || '')}</small></div><p>${fmt(d.texto)}</p>
      ${d.respuesta ? `<div class="rs-resp"><b>Respuesta del propietario</b><p>${fmt(d.respuesta)}</p></div>` : ''}</div>`,

    celular: (d) => `<div class="p-centro"><div class="cel" style="width:${d.ancho || 300}px"><div class="pantalla ${d.clase || 'bc'}" style="${d.alto ? `height:${d.alto}px;` : ''}${d.fondo ? `background:${d.fondo};` : ''}"><div class="isla"></div><div class="estado" ${d.estado ? `style="${d.estado}"` : ''}><span>10:42</span><span>●●●</span></div>${d.html || (d.partes || []).map(parte).join('')}</div></div></div>`,

    navegador: (d) => `<div class="nav"><div class="barra"><i></i><i></i><i></i><span class="url">${d.url || ''}</span></div><div class="${d.clase || 'bc'}" style="${d.alto ? `height:${d.alto}px;overflow:hidden;` : ''}">${d.html || (d.partes || []).map(parte).join('')}</div></div>`,

    etq: (d) => `<div class="p-centro"><span class="etq ${d.ok ? 'ok' : 'no'}"><span class="ico">${d.ok ? '✓' : '✕'}</span>${fmt(d.t)}</span></div>`,

    nota: (d) => `<div class="p-nota">${fmt(d.t)}</div>`,

    fila: (d) => `<div class="p-fila" style="gap:${d.gap ?? 16}px;align-items:${d.align || 'stretch'}">${d.partes.map((x) => `<div style="flex:${x.flex || 1};min-width:0">${parte(x)}</div>`).join('')}</div>`,

    flecha: (d) => `<div class="p-flecha" style="${d.vertical ? 'transform:rotate(90deg)' : ''}">→</div>`,

    html: (d) => d.html,
  };

  function parte(x) {
    const f = P[x.tipo];
    if (!f) return `<div style="color:red">Parte desconocida: ${x.tipo}</div>`;
    return `<div class="parte pt-${x.tipo}" style="${x.estilo || ''}">${f(x)}</div>`;
  }

  function armar() {
    const el = document.getElementById('imagen');
    if (!el) return;
    const d = JSON.parse(el.textContent);
    const marca = '<div class="marca">lupa<b>serviciosdigitales</b>.com</div>';
    if (d.portada) {
      document.body.classList.add('es-portada');
      document.body.insertAdjacentHTML('beforeend', `
        <div class="lienzo portada">
          <div class="pt-txt"><div class="kicker">${fmt(d.kicker || 'Lupa · Blog')}</div><h1>${fmt(d.titulo)}</h1>${d.bajada ? `<p>${fmt(d.bajada)}</p>` : ''}</div>
          <div class="pt-visual" style="${d.visualEstilo || ''}">${(d.visual || []).map(parte).join('')}</div>
          ${marca}
        </div>`);
      return;
    }
    document.body.insertAdjacentHTML('beforeend', `
      <div class="lienzo">
        ${d.kicker ? `<div class="kicker">${fmt(d.kicker)}</div>` : ''}
        ${d.titulo ? `<div class="titulo">${fmt(d.titulo)}</div>` : ''}
        ${d.bajada ? `<div class="bajada">${fmt(d.bajada)}</div>` : ''}
        <div class="partes">${(d.partes || []).map(parte).join('')}</div>
        ${marca}
      </div>`);
  }
  document.addEventListener('DOMContentLoaded', armar);
})();
