/* Maquillaje: pestañas (Audiovisual / Editorial / Escénico) y visor de fotos. */
(function () {
  const raiz = document.documentElement;

  // ── Alto de la cabecera (para el desplazamiento a las anclas) ──
  const cabecera = document.querySelector('.cabecera');
  if (cabecera) {
    const medir = () => raiz.style.setProperty('--alto-cabecera', `${cabecera.offsetHeight}px`);
    medir();
    if ('ResizeObserver' in window) new ResizeObserver(medir).observe(cabecera);
    else addEventListener('resize', medir);
  }

  // ── Pestañas ──
  const trabajo = document.getElementById('trabajo');
  const pestanas = [...document.querySelectorAll('.pestana')];
  const enlacesMenu = [...document.querySelectorAll('.menu a[data-seccion]')];
  const colores = { audiovisual: '--celeste', editorial: '--rosa', escenico: '--lila' };
  let actual = null;

  function activar(seccion, { foco = false } = {}) {
    if (!colores[seccion]) return;
    actual = seccion;
    pestanas.forEach((p) => {
      const on = p.dataset.seccion === seccion;
      p.setAttribute('aria-selected', on);
      p.tabIndex = on ? 0 : -1;
      if (on && foco) p.focus();
    });
    document.querySelectorAll('.panel').forEach((panel) => {
      panel.classList.toggle('activo', panel.dataset.seccion === seccion);
    });
    enlacesMenu.forEach((a) => {
      if (a.dataset.seccion === seccion) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
    raiz.style.setProperty('--tono', `var(${colores[seccion]})`);
  }

  pestanas.forEach((p, i) => {
    p.addEventListener('click', () => {
      activar(p.dataset.seccion);
      history.replaceState(null, '', `#${p.dataset.seccion}`);
    });
    p.addEventListener('keydown', (e) => {
      const paso = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      let destino = null;
      if (paso) destino = pestanas[(i + paso + pestanas.length) % pestanas.length];
      if (e.key === 'Home') destino = pestanas[0];
      if (e.key === 'End') destino = pestanas[pestanas.length - 1];
      if (!destino) return;
      e.preventDefault();
      activar(destino.dataset.seccion, { foco: true });
      history.replaceState(null, '', `#${destino.dataset.seccion}`);
    });
  });

  // Los enlaces #audiovisual, #editorial y #escenico abren su pestaña
  function desdeHash(desplazar) {
    const seccion = decodeURIComponent(location.hash.slice(1));
    if (!colores[seccion]) return false;
    activar(seccion);
    if (desplazar) trabajo.scrollIntoView();
    return true;
  }
  addEventListener('hashchange', () => desdeHash(true));
  if (!desdeHash(true)) activar(pestanas[0].dataset.seccion);

  // ── Visor de fotos: pantalla completa, zoom y arrastre ──
  const visor = document.getElementById('visor');
  if (!visor || typeof visor.showModal !== 'function') return;
  const area = visor.querySelector('.visor-foto');
  const img = area.querySelector('img');
  const contador = visor.querySelector('.visor-contador');
  const nombre = visor.querySelector('.visor-seccion');
  const leyenda = visor.querySelector('.visor-leyenda');
  const btnMenos = visor.querySelector('.visor-menos');
  const btnMas = visor.querySelector('.visor-mas');
  const btnPantalla = visor.querySelector('.visor-pantalla');
  let fotos = [];
  let indice = 0;

  // Zoom: la foto se escala (s) y se desplaza (tx, ty) dentro del área.
  const MAX = 5;
  let s = 1, tx = 0, ty = 0;

  function medidas() {
    const cw = area.clientWidth, ch = area.clientHeight;
    const nw = img.naturalWidth || 1, nh = img.naturalHeight || 1;
    const k = Math.min(cw / nw, ch / nh);
    return { cw, ch, dw: nw * k, dh: nh * k };
  }
  // Mantiene la foto centrada si cabe y sin bordes vacíos si es más grande que la pantalla.
  function limitar() {
    const { cw, ch, dw, dh } = medidas();
    const eje = (t, c, d) => (s * d <= c)
      ? (c - s * c) / 2
      : Math.min(-s * (c - d) / 2, Math.max(c - s * (c + d) / 2, t));
    tx = eje(tx, cw, dw);
    ty = eje(ty, ch, dh);
  }
  function aplicar(animar) {
    limitar();
    img.style.transition = animar ? 'transform .25s ease' : 'none';
    img.style.transform = `translate(${tx}px, ${ty}px) scale(${s})`;
    visor.classList.toggle('con-zoom', s > 1.001);
    btnMenos.disabled = s <= 1.001;
    btnMas.disabled = s >= MAX - 0.001;
  }
  function zoomEn(s2, px, py, animar) {
    s2 = Math.min(MAX, Math.max(1, s2));
    tx = px - (px - tx) * (s2 / s);
    ty = py - (py - ty) * (s2 / s);
    s = s2;
    aplicar(animar);
  }
  function reiniciar() { s = 1; tx = 0; ty = 0; aplicar(false); }
  const centro = () => [area.clientWidth / 2, area.clientHeight / 2];
  function punto(e) {
    const r = area.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  }

  function mostrar(i) {
    indice = (i + fotos.length) % fotos.length;
    const origen = fotos[indice].querySelector('img');
    img.src = origen.currentSrc || origen.src;
    img.alt = origen.alt;
    const { desc = '', foto: credito = '' } = fotos[indice].dataset;
    leyenda.textContent = [desc, credito && `Foto: ${credito}`].filter(Boolean).join(' · ');
    leyenda.hidden = !leyenda.textContent;
    reiniciar();
    contador.textContent = `${String(indice + 1).padStart(2, '0')} / ${String(fotos.length).padStart(2, '0')}`;
    // Precarga la siguiente
    new Image().src = fotos[(indice + 1) % fotos.length].querySelector('img').src;
  }
  img.addEventListener('load', () => aplicar(false));
  addEventListener('resize', () => { if (visor.open) aplicar(false); });

  document.querySelectorAll('.panel').forEach((panel) => {
    const botones = [...panel.querySelectorAll('.foto')];
    botones.forEach((b, i) => b.addEventListener('click', () => {
      fotos = botones;
      nombre.textContent = panel.dataset.nombre;
      visor.style.setProperty('--tono', `var(${colores[panel.dataset.seccion]})`);
      visor.showModal();
      raiz.classList.add('visor-abierto');
      mostrar(i);
    }));
  });

  visor.querySelector('.visor-ant').addEventListener('click', () => mostrar(indice - 1));
  visor.querySelector('.visor-sig').addEventListener('click', () => mostrar(indice + 1));
  visor.querySelector('.visor-cerrar').addEventListener('click', () => visor.close());
  btnMas.addEventListener('click', () => zoomEn(s * 1.6, ...centro(), true));
  btnMenos.addEventListener('click', () => zoomEn(s / 1.6, ...centro(), true));
  visor.addEventListener('close', () => {
    if (pantallaCompleta()) salirPantalla();
    raiz.classList.remove('visor-abierto');
    fotos[indice] && fotos[indice].focus();
  });
  visor.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') mostrar(indice - 1);
    else if (e.key === 'ArrowRight') mostrar(indice + 1);
    else if (e.key === '+' || e.key === '=') zoomEn(s * 1.6, ...centro(), true);
    else if (e.key === '-') zoomEn(s / 1.6, ...centro(), true);
    else if (e.key === '0') { s = 1; aplicar(true); }
  });

  // Rueda del ratón o gesto de pellizco del trackpad
  area.addEventListener('wheel', (e) => {
    e.preventDefault();
    zoomEn(s * Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0015)), ...punto(e), false);
  }, { passive: false });

  // Arrastre, pellizco, doble toque/clic y deslizar para cambiar de foto
  const punteros = new Map();
  let gesto = null;
  let ultimoToque = null;
  let esperaCierre = null;

  function iniciarGesto() {
    const ps = [...punteros.values()];
    if (ps.length === 1) {
      gesto = { tipo: 'uno', x0: ps[0].x, y0: ps[0].y, tx0: tx, ty0: ty, movido: false };
    } else if (ps.length === 2) {
      const [a, b] = ps;
      const r = area.getBoundingClientRect();
      gesto = {
        tipo: 'pinza', d0: Math.hypot(a.x - b.x, a.y - b.y) || 1, s0: s, tx0: tx, ty0: ty,
        cx0: (a.x + b.x) / 2 - r.left, cy0: (a.y + b.y) / 2 - r.top,
      };
    }
  }
  function fueraDeLaFoto(px, py) {
    const { cw, ch, dw, dh } = medidas();
    return Math.abs(px - cw / 2) > dw / 2 || Math.abs(py - ch / 2) > dh / 2;
  }

  area.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    area.setPointerCapture(e.pointerId);
    punteros.set(e.pointerId, { x: e.clientX, y: e.clientY });
    iniciarGesto();
  });
  area.addEventListener('pointermove', (e) => {
    if (!punteros.has(e.pointerId) || !gesto) return;
    punteros.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (gesto.tipo === 'uno') {
      const dx = e.clientX - gesto.x0, dy = e.clientY - gesto.y0;
      if (Math.hypot(dx, dy) > 6) gesto.movido = true;
      if (s > 1.001 && gesto.movido) {
        visor.classList.add('arrastrando');
        tx = gesto.tx0 + dx; ty = gesto.ty0 + dy;
        aplicar(false);
      }
    } else if (gesto.tipo === 'pinza' && punteros.size === 2) {
      const [a, b] = [...punteros.values()];
      const r = area.getBoundingClientRect();
      const s2 = Math.min(MAX, Math.max(1, gesto.s0 * Math.hypot(a.x - b.x, a.y - b.y) / gesto.d0));
      const cx = (a.x + b.x) / 2 - r.left, cy = (a.y + b.y) / 2 - r.top;
      tx = cx - (gesto.cx0 - gesto.tx0) * (s2 / gesto.s0);
      ty = cy - (gesto.cy0 - gesto.ty0) * (s2 / gesto.s0);
      s = s2;
      aplicar(false);
    }
  });
  function soltar(e) {
    if (!punteros.has(e.pointerId)) return;
    const g = gesto;
    punteros.delete(e.pointerId);
    visor.classList.remove('arrastrando');
    if (punteros.size) { iniciarGesto(); if (gesto) gesto.movido = true; return; }
    gesto = null;
    if (!g || g.tipo !== 'uno' || e.type === 'pointercancel') return;
    const dx = e.clientX - g.x0, dy = e.clientY - g.y0;
    if (g.movido) {
      // Deslizar (sin zoom) cambia de foto
      if (s <= 1.001 && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) mostrar(indice + (dx < 0 ? 1 : -1));
      return;
    }
    // Toque o clic: doble = acercar/alejar; simple fuera de la foto = cerrar
    const [px, py] = punto(e);
    const ahora = Date.now();
    if (ultimoToque && ahora - ultimoToque.t < 320 && Math.hypot(px - ultimoToque.x, py - ultimoToque.y) < 30) {
      clearTimeout(esperaCierre);
      ultimoToque = null;
      if (s > 1.001) { s = 1; aplicar(true); } else zoomEn(2.5, px, py, true);
      return;
    }
    ultimoToque = { t: ahora, x: px, y: py };
    clearTimeout(esperaCierre);
    if (s <= 1.001 && fueraDeLaFoto(px, py)) esperaCierre = setTimeout(() => visor.close(), 320);
  }
  area.addEventListener('pointerup', soltar);
  area.addEventListener('pointercancel', soltar);

  // Pantalla completa (si el navegador la permite)
  const pantallaCompleta = () => document.fullscreenElement || document.webkitFullscreenElement;
  function salirPantalla() { (document.exitFullscreen || document.webkitExitFullscreen).call(document); }
  if (!(document.fullscreenEnabled || document.webkitFullscreenEnabled)) btnPantalla.hidden = true;
  btnPantalla.addEventListener('click', () => {
    if (pantallaCompleta()) salirPantalla();
    else (visor.requestFullscreen || visor.webkitRequestFullscreen).call(visor);
  });
  const alCambiarPantalla = () => {
    const on = !!pantallaCompleta();
    btnPantalla.setAttribute('aria-pressed', on);
    btnPantalla.setAttribute('aria-label', on ? 'Salir de pantalla completa' : 'Pantalla completa');
    btnPantalla.title = btnPantalla.getAttribute('aria-label');
    if (visor.open) aplicar(false);
  };
  document.addEventListener('fullscreenchange', alCambiarPantalla);
  document.addEventListener('webkitfullscreenchange', alCambiarPantalla);
})();
