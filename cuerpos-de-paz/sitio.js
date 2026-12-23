/* Comportamiento común a todas las páginas de Cuerpos de Paz:
 * botón de modo claro/oscuro y alto de la cabecera. */
(function () {
  const raiz = document.documentElement;

  // ── Alto de la cabecera (para lo que queda fijo bajo ella) ──
  const cabecera = document.querySelector('.cabecera');
  if (cabecera) {
    const medir = () => raiz.style.setProperty('--alto-cabecera', `${cabecera.offsetHeight}px`);
    medir();
    if ('ResizeObserver' in window) new ResizeObserver(medir).observe(cabecera);
    else addEventListener('resize', medir);
  }

  // ── Modo claro / oscuro ───────────────────────────────
  const boton = document.querySelector('.tema');
  const etiqueta = () => (raiz.dataset.tema === 'oscuro' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
  if (boton) {
    boton.setAttribute('aria-label', etiqueta());
    boton.addEventListener('click', () => {
      raiz.dataset.tema = raiz.dataset.tema === 'oscuro' ? 'claro' : 'oscuro';
      try { localStorage.setItem('cdp.tema', raiz.dataset.tema); } catch (e) {}
      boton.setAttribute('aria-label', etiqueta());
    });
  }
})();
