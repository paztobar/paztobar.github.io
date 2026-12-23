/*
 * Contenido de "Cuerpos de Paz".
 * Editar aquí: nombres, descripciones, disponibilidad y fotos.
 * Todo lo que está entre [corchetes] es texto de ejemplo por completar.
 *
 * Fotos: cada obra tiene su carpeta img/obra/<id>/ con 01.webp, 02.webp, …
 * (WebP, ~1600 px de lado mayor). `fotos` es cuántas hay; la 01 es la portada.
 *   cwebp -q 78 -resize 0 1600 foto.jpg -o img/obra/<id>/03.webp
 *
 * tipo:   'rostro' | 'maceta' | 'escultura' | 'utilitario'
 *         (los rostros también aparecen al filtrar por Macetas)
 * estado: 'disponible' | 'reservada' | 'vendida' | null (sin etiqueta)
 */

window.CONTACTO = {
  whatsapp: '56983256340',
  correo: 'ptobarmiranda@gmail.com',
  instagram: 'paztobarmiranda',
};

window.TIPOS = {
  rostro: { nombre: 'Rostro', plural: 'Rostros', tambien: ['maceta'] },
  maceta: { nombre: 'Maceta', plural: 'Macetas' },
  escultura: { nombre: 'Escultura', plural: 'Esculturas' },
  utilitario: { nombre: 'Utilitario', plural: 'Utilitarios' },
};

// Datos por completar en cada obra (se muestran en su ficha).
const POR_COMPLETAR = {
  descripcion: '[Texto breve sobre la obra: de dónde nace, qué la inspira.]',
  tecnica: '[Gres esmaltado]',
  medidas: '[__ × __ cm]',
  anio: '[20XX]',
};

window.OBRAS = [
  // ── Rostros (cabezas-maceta) ──────────────────────────
  { id: 'ancestro', nombre: 'Ancestro', tipo: 'rostro', estado: 'disponible', fotos: 5 },
  { id: 'surcos', nombre: 'Surcos', tipo: 'rostro', estado: 'disponible', fotos: 3 },
  { id: 'serena', nombre: 'Serena', tipo: 'rostro', estado: 'vendida', fotos: 3 },
  { id: 'nacar', nombre: 'Nácar', tipo: 'rostro', estado: 'disponible', fotos: 3 },
  { id: 'coraje', nombre: 'Coraje', tipo: 'rostro', estado: 'vendida', fotos: 4 },
  { id: 'pecas', nombre: 'Pecas', tipo: 'rostro', estado: 'vendida', fotos: 4 },
  { id: 'chopin', nombre: 'Chopin', tipo: 'rostro', estado: 'vendida', fotos: 7 },
  { id: 'duda', nombre: 'Duda', tipo: 'rostro', estado: 'vendida', fotos: 5 },
  { id: 'sueno', nombre: 'Sueño', tipo: 'rostro', estado: 'vendida', fotos: 3 },

  // ── Macetas ───────────────────────────────────────────
  { id: 'maceta-del-mar', nombre: 'Maceta del mar', tipo: 'maceta', estado: 'vendida', fotos: 8 },
  { id: 'oleaje', nombre: 'Oleaje', tipo: 'maceta', estado: 'disponible', fotos: 6 },
  { id: 'esmeralda', nombre: 'Esmeralda', tipo: 'maceta', estado: 'disponible', fotos: 4 },
  { id: 'cala-verde', nombre: 'Cala verde', tipo: 'maceta', estado: 'disponible', fotos: 3 },
  { id: 'tierra', nombre: 'Tierra', tipo: 'maceta', estado: 'disponible', fotos: 3 },
  { id: 'metalicos', nombre: 'Metálicos', tipo: 'maceta', estado: 'vendida', fotos: 4 },
  { id: 'azar', nombre: 'Azar', tipo: 'maceta', estado: 'vendida', fotos: 2 },
  { id: 'hielo', nombre: 'Hielo', tipo: 'maceta', estado: 'vendida', fotos: 2 },
  { id: 'corrientes', nombre: 'Corrientes', tipo: 'maceta', estado: 'vendida', fotos: 2 },

  // ── Esculturas ────────────────────────────────────────
  { id: 'arcos', nombre: 'Arcos', tipo: 'escultura', estado: null, fotos: 5 },
  { id: 'molotov', nombre: 'Molotov', tipo: 'escultura', estado: null, fotos: 3 },

  // ── Utilitarios ───────────────────────────────────────
  { id: 'tetera', nombre: 'Tetera', tipo: 'utilitario', estado: null, fotos: 4 },
].map((o) => ({ ...POR_COMPLETAR, ...o }));
