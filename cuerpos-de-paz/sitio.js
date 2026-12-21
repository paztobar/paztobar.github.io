/* Comportamiento común a todas las páginas de Cuerpos de Paz:
 * botón de modo claro/oscuro y submenú de Obras. */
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

  // ── Submenú de Obras ──────────────────────────────────
  const sub = document.querySelector('.con-sub');
  if (!sub) return;
  const abrir = sub.querySelector('.sub-abrir');
  const fijar = (abierto) => {
    sub.classList.toggle('abierto', abierto);
    abrir.setAttribute('aria-expanded', String(abierto));
  };
  abrir.addEventListener('click', (e) => {
    e.stopPropagation();
    fijar(!sub.classList.contains('abierto'));
  });
  document.addEventListener('click', (e) => { if (!sub.contains(e.target)) fijar(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && sub.classList.contains('abierto')) { fijar(false); abrir.focus(); }
  });
  sub.querySelectorAll('.submenu a').forEach((a) => a.addEventListener('click', () => {
    fijar(false);
    a.blur(); // que :focus-within no lo deje abierto
  }));
})();
