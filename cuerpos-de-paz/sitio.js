/* Comportamiento común a todas las páginas de Cuerpos de Paz:
 * alto de la cabecera. */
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
})();
