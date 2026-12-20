(function () {
  const C = window.CONTACTO;

  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));

  const ESTADOS = {
    disponible: 'Disponible',
    reservada: 'Reservada',
    vendida: 'Vendida',
  };

  const ICONO_WA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.5-.3Z"/></svg>';
  const ICONO_MAIL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm1 2.4V17h16V7.4l-8 5.3-8-5.3ZM5.6 7 12 11.3 18.4 7H5.6Z"/></svg>';

  function mensaje(p) {
    if (p.estado === 'vendida') {
      return `Hola Paz, vi la maceta «${p.nombre}» de la Colección 2026 en tu sitio. Sé que ya no está disponible, pero ¿haces piezas similares por encargo?`;
    }
    return `Hola Paz, me interesa la maceta «${p.nombre}» de la Colección 2026 que vi en tu sitio. ¿Está disponible?`;
  }

  function enlaceWhatsapp(p) {
    return `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(mensaje(p))}`;
  }

  function enlaceCorreo(p) {
    const asunto = `Colección 2026 — ${p.nombre}`;
    return `mailto:${C.correo}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(mensaje(p) + '\n\n')}`;
  }

  /*
   * Posiciones "dispersas" en una grilla de 12 columnas (solo en pantallas anchas).
   * Cada fila tiene 1 o 2 piezas; `y` desplaza la pieza hacia abajo dentro de su fila.
   * El patrón se repite si hay más piezas.
   */
  const PATRON = [
    [{ col: '2 / span 5' }, { col: '8 / span 4', y: '24vh' }],
    [{ col: '5 / span 5' }],
    [{ col: '1 / span 4', y: '14vh' }, { col: '7 / span 5' }],
    [{ col: '3 / span 4' }, { col: '9 / span 4', y: '30vh' }],
    [{ col: '6 / span 6' }],
    [{ col: '1 / span 5' }, { col: '8 / span 4', y: '18vh' }],
  ];

  function posiciones(n) {
    const out = [];
    let fila = 1;
    for (let i = 0; out.length < n; i++, fila++) {
      for (const slot of PATRON[i % PATRON.length]) {
        if (out.length < n) out.push({ ...slot, row: fila });
      }
    }
    return out;
  }

  function pieza(p, pos) {
    const estado = ESTADOS[p.estado] ? p.estado : 'disponible';
    const foto = p.imagen
      ? `<img src="${esc(p.imagen)}" alt="${esc(p.alt || p.nombre)}" loading="lazy" decoding="async">`
      : '<div class="sin-foto">Foto pendiente</div>';
    return `
      <article class="pieza aparece" style="--col:${pos.col};--row:${pos.row};--y:${pos.y || 0}">
        <h4 class="pieza-nombre titulo-serif">${esc(p.nombre)}</h4>
        <figure>${foto}</figure>
        <div class="pieza-pie">
          <p class="pieza-desc">${esc(p.descripcion)}</p>
          <div class="pieza-acciones">
            <span class="estado estado--${estado}">${ESTADOS[estado]}</span>
            <div class="botones">
              <a class="boton" href="${enlaceWhatsapp(p)}" target="_blank" rel="noopener"
                 aria-label="Escribir por WhatsApp sobre ${esc(p.nombre)}">${ICONO_WA}WhatsApp</a>
              <a class="boton boton--claro" href="${enlaceCorreo(p)}"
                 aria-label="Escribir un correo sobre ${esc(p.nombre)}">${ICONO_MAIL}Correo</a>
            </div>
          </div>
        </div>
      </article>`;
  }

  function proyecto(p) {
    return `
      <article class="proyecto aparece">
        <figure><img src="${esc(p.imagen)}" alt="${esc(p.titulo)}" loading="lazy" decoding="async"></figure>
        <div class="proyecto-pie"><h3 class="titulo-serif">${esc(p.titulo)}</h3><span class="etiqueta">${esc(p.anio)}</span></div>
        <p>${esc(p.descripcion)}</p>
      </article>`;
  }

  function archivo(a) {
    return `
      <figure class="aparece">
        <img src="${esc(a.imagen)}" alt="${esc(a.titulo)}" loading="lazy" decoding="async">
        <figcaption><b>${esc(a.titulo)}</b>, ${esc(a.anio)}<br>${esc(a.tecnica)}</figcaption>
      </figure>`;
  }

  const $ = (id) => document.getElementById(id);
  const piezas = window.COLECCION_2026 || [];
  const pos = posiciones(piezas.length);
  $('coleccion').innerHTML = piezas.map((p, i) => pieza(p, pos[i])).join('');
  $('proyectos').innerHTML = (window.OTROS_PROYECTOS || []).map(proyecto).join('');
  $('archivo-lista').innerHTML = (window.ARCHIVO || []).map(archivo).join('');

  // Aparición al hacer scroll
  const items = document.querySelectorAll('.aparece');
  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('visible'));
    return;
  }
  const io = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.05 });
  items.forEach((el) => io.observe(el));
})();
