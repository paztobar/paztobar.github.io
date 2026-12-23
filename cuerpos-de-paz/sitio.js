/* Comportamiento común a todas las páginas de Cuerpos de Paz:
 * botón de modo claro/oscuro. */
(function () {
  const raiz = document.documentElement;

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
