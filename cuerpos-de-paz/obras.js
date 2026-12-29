/* Obra: catálogo disperso con fotos que rotan en cada tarjeta,
 * interruptor "Disponible" y ficha de cada obra (galería + detalles) en #obra/<id>. */
(function () {
  const C = window.CONTACTO;
  const TAGS = window.TAGS || {};
  const OBRAS = window.OBRAS || [];

  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));
  const $ = (id) => document.getElementById(id);

  const ESTADOS = { disponible: 'Disponible', reservada: 'Reservada', vendida: 'Vendida' };

  const ICONO_WA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.5-.3Z"/></svg>';
  const ICONO_MAIL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm1 2.4V17h16V7.4l-8 5.3-8-5.3ZM5.6 7 12 11.3 18.4 7H5.6Z"/></svg>';
  const FLECHA_ANT = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>';
  const FLECHA_SIG = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>';

  // ── Datos derivados ───────────────────────────────────
  const foto = (o, i) => `img/obra/${o.id}/${String(i + 1).padStart(2, '0')}.webp`;
  const nombreTags = (o) => (o.tags || []).map((t) => (TAGS[t] ? TAGS[t].nombre : t)).join(' · ');
  const estadoDe = (o) => (ESTADOS[o.estado] ? o.estado : null);

  function mensaje(o) {
    if (o.estado === 'vendida') {
      return `Hola Paz, vi la obra «${o.nombre}» en tu sitio. Sé que ya no está disponible, pero ¿haces piezas similares por encargo?`;
    }
    return `Hola Paz, me interesa la obra «${o.nombre}» que vi en tu sitio. ¿Está disponible?`;
  }
  const enlaceWhatsapp = (o) => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(mensaje(o))}`;
  const enlaceCorreo = (o) => `mailto:${C.correo}?subject=${encodeURIComponent(`Cuerpos de Paz — ${o.nombre}`)}&body=${encodeURIComponent(mensaje(o) + '\n\n')}`;

  const etiquetaEstado = (o) => {
    const e = estadoDe(o);
    return e ? `<span class="estado estado--${e}">${ESTADOS[e]}</span>` : '';
  };

  // ── Tarjetas ──────────────────────────────────────────
  function tarjeta(o) {
    const varias = o.fotos > 1;
    return `
      <article class="obra aparece" data-id="${esc(o.id)}">
        <div class="obra-foto">
          <a class="obra-abrir" href="#obra/${esc(o.id)}" aria-label="Ver ${esc(o.nombre)}: galería y detalles">
            <img src="${foto(o, 0)}" alt="${esc(o.nombre)}" loading="lazy" decoding="async">
          </a>
          ${varias ? `
          <button class="rotar rotar--ant" type="button" data-paso="-1" aria-label="Foto anterior de ${esc(o.nombre)}">${FLECHA_ANT}</button>
          <button class="rotar rotar--sig" type="button" data-paso="1" aria-label="Foto siguiente de ${esc(o.nombre)}">${FLECHA_SIG}</button>
          <span class="puntos" aria-hidden="true">${'<i></i>'.repeat(o.fotos)}</span>` : ''}
        </div>
        <div class="obra-pie">
          <h2 class="obra-nombre titulo"><a href="#obra/${esc(o.id)}">${esc(o.nombre)}</a></h2>
          ${etiquetaEstado(o)}
        </div>
        <p class="obra-tipo">${esc(nombreTags(o))}</p>
      </article>`;
  }

  const ENCARGO = `
      <article class="obra obra--encargo aparece">
        <a class="encargo" href="encargo.html">
          <span class="etiqueta">A pedido</span>
          <span class="encargo-titulo titulo">Encarga tu obra</span>
          <span class="encargo-texto">Un rostro, una maceta o una pieza pensada para ti y tu espacio.</span>
          <span class="encargo-ir">Solicitar →</span>
        </a>
      </article>`;

  const catalogo = $('catalogo');
  // La tarjeta "Encarga tu obra" va al final de todas las obras
  catalogo.innerHTML = OBRAS.map(tarjeta).join('') + ENCARGO;
  const items = [...catalogo.querySelectorAll('.obra')];
  const tarjetas = items.filter((el) => el.dataset.id);
  const indiceFoto = new Map(OBRAS.map((o) => [o.id, 0]));
  const obraPorId = new Map(OBRAS.map((o) => [o.id, o]));

  // Fotos completas, sin recorte: el marco toma la proporción de la portada
  // y las demás fotos se ajustan dentro de él.
  tarjetas.forEach((art) => {
    const img = art.querySelector('.obra-abrir img');
    const fijar = () => {
      if (art.dataset.proporcion || !img.naturalWidth) return;
      art.dataset.proporcion = '1';
      art.querySelector('.obra-foto').style.aspectRatio = `${img.naturalWidth} / ${img.naturalHeight}`;
    };
    if (img.complete) fijar(); else img.addEventListener('load', fijar, { once: true });
  });

  function mostrarFotoTarjeta(art, i) {
    const o = obraPorId.get(art.dataset.id);
    const n = (i + o.fotos) % o.fotos;
    indiceFoto.set(o.id, n);
    const img = art.querySelector('.obra-abrir img');
    img.src = foto(o, n);
    img.alt = `${o.nombre} (foto ${n + 1} de ${o.fotos})`;
    art.querySelectorAll('.puntos i').forEach((p, k) => p.classList.toggle('activo', k === n));
    // Precargar la siguiente para que el cambio sea inmediato
    new Image().src = foto(o, (n + 1) % o.fotos);
  }
  tarjetas.forEach((art) => {
    if (art.querySelector('.puntos')) art.querySelector('.puntos i').classList.add('activo');
  });

  catalogo.addEventListener('click', (e) => {
    const b = e.target.closest('.rotar');
    if (!b) return;
    const art = b.closest('.obra');
    mostrarFotoTarjeta(art, indiceFoto.get(art.dataset.id) + Number(b.dataset.paso));
  });

  // ── Disposición dispersa ──────────────────────────────
  /*
   * Posiciones en una grilla de 12 columnas (solo en pantallas anchas).
   * Cada fila tiene 1 o 2 piezas; `y` desplaza la pieza hacia abajo dentro de su fila.
   * El patrón se repite y se recalcula al filtrar.
   */
  const PATRON = [
    [{ col: '2 / span 4' }, { col: '8 / span 4', y: '22vh' }],
    [{ col: '4 / span 5' }],
    [{ col: '1 / span 4', y: '12vh' }, { col: '7 / span 4' }],
    [{ col: '3 / span 4' }, { col: '9 / span 4', y: '28vh' }],
    [{ col: '6 / span 5' }],
    [{ col: '1 / span 4' }, { col: '8 / span 4', y: '16vh' }],
  ];

  function disponer(lista) {
    let k = 0;
    for (let fila = 1, i = 0; k < lista.length; fila++, i++) {
      for (const slot of PATRON[i % PATRON.length]) {
        if (k >= lista.length) break;
        const s = lista[k++].style;
        s.setProperty('--col', slot.col);
        s.setProperty('--row', fila);
        s.setProperty('--y', slot.y || '0px');
      }
    }
  }

  // ── Aparición al hacer scroll ─────────────────────────
  const io = 'IntersectionObserver' in window
    ? new IntersectionObserver((entradas) => {
      entradas.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.05 })
    : null;
  const observar = (el) => (io ? io.observe(el) : el.classList.add('visible'));

  // ── Interruptor "Disponible" ──────────────────────────
  const interruptor = $('solo-disponibles');

  function aplicarFiltro(animar) {
    const solo = interruptor.getAttribute('aria-pressed') === 'true';
    const visibles = [];
    items.forEach((el) => {
      const o = el.dataset.id && obraPorId.get(el.dataset.id);
      const ok = !o || !solo || o.estado === 'disponible';
      el.hidden = !ok;
      if (ok) visibles.push(el);
    });
    disponer(visibles);
    const n = visibles.filter((el) => el.dataset.id).length;
    $('conteo').textContent = `${n} ${n === 1 ? 'obra' : 'obras'}`;
    // Que las piezas vuelvan a aparecer a medida que se hace scroll
    if (animar) visibles.forEach((el) => { el.classList.remove('visible'); observar(el); });
  }

  const filtros = $('filtros');
  const fijo = () => filtros.getBoundingClientRect().top <= parseFloat(getComputedStyle(filtros).top) + 1;

  interruptor.addEventListener('click', () => {
    const estabaFijo = fijo();
    interruptor.setAttribute('aria-pressed', String(interruptor.getAttribute('aria-pressed') !== 'true'));
    aplicarFiltro(true);
    // Si ya se había bajado, volver al inicio del catálogo para ver el resultado
    if (estabaFijo) {
      const y = $('catalogo').getBoundingClientRect().top + scrollY - filtros.offsetHeight - parseFloat(getComputedStyle(filtros).top) - 24;
      scrollTo({ top: y, behavior: 'smooth' });
    }
  });

  // ── Botón "volver arriba" ─────────────────────────────
  const arriba = $('arriba');
  const actualizarArriba = () => arriba.classList.toggle('visible', scrollY > innerHeight * 0.8);
  addEventListener('scroll', actualizarArriba, { passive: true });
  actualizarArriba();
  arriba.addEventListener('click', () => {
    scrollTo({ top: 0, behavior: 'smooth' });
    document.querySelector('.marca a').focus({ preventScroll: true });
  });
  aplicarFiltro(false);
  items.forEach(observar);

  // ── Ficha de la obra ──────────────────────────────────
  const ficha = $('ficha');
  let actual = null;   // obra abierta
  let fotoFicha = 0;
  let abiertaDesdeAqui = false; // si se abrió desde el catálogo, cerrar = volver atrás

  function htmlFicha(o) {
    const varias = o.fotos > 1;
    const miniaturas = varias
      ? `<div class="ficha-miniaturas">${Array.from({ length: o.fotos }, (_, i) => `
          <button type="button" data-i="${i}" aria-label="Ver foto ${i + 1} de ${o.fotos}"><img src="${foto(o, i)}" alt="" loading="lazy" decoding="async"></button>`).join('')}
        </div>`
      : '';
    const dato = (t, v) => (v ? `<div><dt>${t}</dt><dd>${esc(v)}</dd></div>` : '');
    return `
      <div class="ficha-cuerpo">
        <button class="ficha-cerrar" type="button" aria-label="Cerrar">
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 3 10 10M13 3 3 13" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>
        </button>
        <div class="ficha-galeria">
          <figure class="ficha-principal">
            <img id="ficha-img" src="${foto(o, 0)}" alt="${esc(o.nombre)}">
            ${varias ? `
            <button class="rotar rotar--ant" type="button" data-paso="-1" aria-label="Foto anterior">${FLECHA_ANT}</button>
            <button class="rotar rotar--sig" type="button" data-paso="1" aria-label="Foto siguiente">${FLECHA_SIG}</button>
            <figcaption class="ficha-contador etiqueta" aria-live="polite"></figcaption>` : ''}
          </figure>
          ${miniaturas}
        </div>
        <div class="ficha-info">
          <p class="etiqueta">${esc(nombreTags(o))}</p>
          <h2 class="titulo" id="ficha-nombre">${esc(o.nombre)}</h2>
          ${etiquetaEstado(o)}
          <p class="ficha-desc">${esc(o.descripcion)}</p>
          <dl class="ficha-datos">
            ${dato('Técnica', o.tecnica)}${dato('Diámetro', o.diametro)}${dato('Altura', o.altura)}${dato('Año', o.anio)}${dato('Fotografía', o.fotografia || 'Paz Tobar')}
          </dl>
          <div class="botones">
            <a class="boton" href="${enlaceWhatsapp(o)}" target="_blank" rel="noopener">${ICONO_WA}WhatsApp</a>
            <a class="boton boton--claro" href="${enlaceCorreo(o)}">${ICONO_MAIL}Correo</a>
          </div>
        </div>
      </div>`;
  }

  function mostrarFotoFicha(i) {
    const o = actual;
    fotoFicha = (i + o.fotos) % o.fotos;
    const img = $('ficha-img');
    img.src = foto(o, fotoFicha);
    img.alt = `${o.nombre} (foto ${fotoFicha + 1} de ${o.fotos})`;
    const cont = ficha.querySelector('.ficha-contador');
    if (cont) cont.textContent = `${fotoFicha + 1} / ${o.fotos}`;
    ficha.querySelectorAll('.ficha-miniaturas button').forEach((b, k) => {
      b.setAttribute('aria-current', String(k === fotoFicha));
    });
  }

  function abrir(o) {
    actual = o;
    ficha.innerHTML = htmlFicha(o);
    // Empieza en la misma foto que se estaba viendo en la tarjeta
    if (o.fotos > 1) mostrarFotoFicha(indiceFoto.get(o.id) || 0);
    document.title = `${o.nombre} — Cuerpos de Paz`;
    document.documentElement.classList.add('ficha-abierta');
    if (!ficha.open) ficha.showModal();
    ficha.scrollTop = 0;
  }

  function cerrarVista() {
    actual = null;
    document.title = 'Obra — Cuerpos de Paz';
    document.documentElement.classList.remove('ficha-abierta');
    if (ficha.open) ficha.close();
  }

  // El usuario pide cerrar (botón, Esc, clic fuera)
  function cerrar() {
    const id = actual && actual.id;
    if (abiertaDesdeAqui) {
      abiertaDesdeAqui = false;
      history.back(); // hashchange → cerrarVista()
    } else {
      history.replaceState(null, '', location.pathname + location.search);
      cerrarVista();
    }
    // Devolver el foco a la tarjeta de la obra
    const enlace = id && catalogo.querySelector(`.obra[data-id="${CSS.escape(id)}"] .obra-abrir`);
    if (enlace) enlace.focus({ preventScroll: true });
  }

  function segunHash() {
    const m = location.hash.match(/^#obra\/(.+)$/);
    const o = m && obraPorId.get(decodeURIComponent(m[1]));
    if (o) abrir(o);
    else if (actual) cerrarVista();
  }

  catalogo.addEventListener('click', (e) => {
    if (e.target.closest('a[href^="#obra/"]')) abiertaDesdeAqui = true;
  });
  window.addEventListener('hashchange', segunHash);

  ficha.addEventListener('click', (e) => {
    if (e.target === ficha) return cerrar(); // clic en el fondo
    if (e.target.closest('.ficha-cerrar')) return cerrar();
    const r = e.target.closest('.rotar');
    if (r) return mostrarFotoFicha(fotoFicha + Number(r.dataset.paso));
    const m = e.target.closest('.ficha-miniaturas button');
    if (m) mostrarFotoFicha(Number(m.dataset.i));
  });
  ficha.addEventListener('cancel', (e) => { e.preventDefault(); cerrar(); });
  ficha.addEventListener('keydown', (e) => {
    if (!actual || actual.fotos < 2) return;
    if (e.key === 'ArrowLeft') mostrarFotoFicha(fotoFicha - 1);
    if (e.key === 'ArrowRight') mostrarFotoFicha(fotoFicha + 1);
  });

  segunHash(); // enlace directo a una obra
})();
