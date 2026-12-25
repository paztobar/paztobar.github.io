/* Comportamiento común a todas las páginas de Cuerpos de Paz:
 * alto de la cabecera y aparición de las fotos de la galería (Taller). */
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

  // ── Galería: las fotos aparecen al hacer scroll ──
  const fotos = document.querySelectorAll('.galeria .aparece');
  if (fotos.length) {
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entradas) => {
        entradas.forEach((e) => {
          if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
        });
      }, { rootMargin: '0px 0px -10% 0px', threshold: 0.05 });
      fotos.forEach((el) => io.observe(el));
    } else {
      fotos.forEach((el) => el.classList.add('visible'));
    }
  }
})();
