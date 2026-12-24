/*
 * Contenido de "Cuerpos de Paz".
 * Editar aquí: nombres, descripciones, disponibilidad y fotos.
 * Todo lo que está entre [corchetes] es texto de ejemplo por completar.
 *
 * Fotos: cada obra tiene su carpeta img/obra/<id>/ con 01.webp, 02.webp, …
 * (WebP, ~1600 px de lado mayor). `fotos` es cuántas hay; la 01 es la portada.
 *   cwebp -q 78 -resize 0 1600 foto.jpg -o img/obra/<id>/03.webp
 *
 * tags:   lista con uno o más de 'rostro' | 'maceta' | 'escultura' | 'hogar'
 *         (ej.: los rostros son también macetas → ['rostro', 'maceta']).
 *         Por ahora solo se muestran como texto; el único filtro es "Disponible".
 * estado: 'disponible' | 'reservada' | 'vendida' | null (sin etiqueta)
 */

window.CONTACTO = {
  whatsapp: '56983256340',
  correo: 'ptobarmiranda@gmail.com',
  instagram: 'cuerpos_de_paz',
};

window.TAGS = {
  rostro: { nombre: 'Rostro', plural: 'Rostros' },
  maceta: { nombre: 'Maceta', plural: 'Macetas' },
  escultura: { nombre: 'Escultura', plural: 'Esculturas' },
  hogar: { nombre: 'Hogar', plural: 'Hogar' },
};

// Datos por completar en cada obra que aún no tiene ficha (se muestran en su ficha).
const POR_COMPLETAR = {
  descripcion: '[Texto breve sobre la obra: de dónde nace, qué la inspira.]',
  tecnica: '[Gres esmaltado]',
  altura: '[__ cm]',
  anio: '[20XX]',
};

// Ficha de cada obra: descripcion, tecnica, diametro (opcional), altura, anio.
const PIEZA_UNICA = 'Pieza única creada con barro, mano y fuego que reivindica lo orgánico como fuente e inspiración.';
const MACETA = 'Maceta en cerámica gres';
const ESCULTURA = 'Escultura en cerámica gres';

window.OBRAS = [
  // ── Rostros (cabezas-maceta) ──────────────────────────
  { id: 'ancestro', nombre: 'Ancestro', tags: ['rostro', 'maceta'], estado: 'disponible', fotos: 5,
    descripcion: PIEZA_UNICA, tecnica: MACETA, diametro: '55 cm', altura: '12–18 cm', anio: '2026' },
  { id: 'surcos', nombre: 'Surcos', tags: ['rostro', 'maceta'], estado: 'disponible', fotos: 3,
    descripcion: PIEZA_UNICA, tecnica: MACETA, diametro: '54 cm', altura: '11–18 cm', anio: '2026' },
  { id: 'serena', nombre: 'Serena', tags: ['rostro', 'maceta'], estado: 'vendida', fotos: 3,
    descripcion: PIEZA_UNICA, tecnica: MACETA, diametro: '50 cm', altura: '10–18 cm', anio: '2026' },
  { id: 'nacar', nombre: 'Nácar', tags: ['rostro', 'maceta'], estado: 'disponible', fotos: 3,
    descripcion: PIEZA_UNICA, tecnica: MACETA, diametro: '52 cm', altura: '11–17 cm', anio: '2026' },
  { id: 'coraje', nombre: 'Coraje', tags: ['rostro', 'maceta'], estado: 'vendida', fotos: 4,
    descripcion: PIEZA_UNICA, tecnica: MACETA, diametro: '49 cm', altura: '10–18 cm', anio: '2026' },
  { id: 'pecas', nombre: 'Pecas', tags: ['rostro', 'maceta'], estado: 'vendida', fotos: 4,
    descripcion: PIEZA_UNICA, tecnica: MACETA, diametro: '50 cm', altura: '11–18 cm', anio: '2023' },
  { id: 'chopin', nombre: 'Chopin', tags: ['rostro', 'maceta'], estado: 'vendida', fotos: 7,
    descripcion: PIEZA_UNICA, tecnica: MACETA, diametro: '50 cm', altura: '10–18 cm', anio: '2023' },
  { id: 'duda', nombre: 'Duda', tags: ['rostro', 'maceta'], estado: 'vendida', fotos: 5,
    descripcion: PIEZA_UNICA, tecnica: MACETA, diametro: '55 cm', altura: '12–19 cm', anio: '2022' },
  { id: 'sueno', nombre: 'Sueño', tags: ['rostro', 'maceta'], estado: 'vendida', fotos: 3,
    descripcion: PIEZA_UNICA, tecnica: MACETA, diametro: '50 cm', altura: '10–18 cm', anio: '2022' },

  // ── Macetas ───────────────────────────────────────────
  { id: 'maceta-del-mar', nombre: 'Maceta del mar', tags: ['maceta'], estado: 'vendida', fotos: 8,
    descripcion: 'Estudio de color.', tecnica: MACETA, diametro: '60 cm', altura: '12 cm', anio: '2024' },
  { id: 'oleaje', nombre: 'Oleaje', tags: ['maceta'], estado: 'disponible', fotos: 6,
    descripcion: 'Estudio de color y volumen.', tecnica: MACETA, diametro: '60 cm', altura: '12 cm', anio: '2024' },
  { id: 'esmeralda', nombre: 'Esmeralda', tags: ['maceta'], estado: 'disponible', fotos: 4,
    descripcion: 'Estudio de forma.', tecnica: 'Florero en cerámica gres', altura: '15 cm', anio: '2024' },
  { id: 'cala-verde', nombre: 'Cala verde', tags: ['maceta'], estado: 'disponible', fotos: 3,
    descripcion: 'Estudio de color.', tecnica: MACETA, altura: '11 cm', anio: '2024' },
  { id: 'tierra', nombre: 'Tierra', tags: ['maceta'], estado: 'disponible', fotos: 3,
    descripcion: 'Estudio de color.', tecnica: MACETA, altura: '10 cm', anio: '2024' },
  { id: 'metalicos', nombre: 'Metálicos', tags: ['maceta'], estado: 'vendida', fotos: 4,
    descripcion: 'Estudio de esmaltes.', tecnica: 'Floreros en cerámica gres', altura: '18 cm', anio: '2024' },
  { id: 'azar', nombre: 'Azar', tags: ['maceta'], estado: 'vendida', fotos: 2,
    descripcion: 'Estudio de texturas.', tecnica: MACETA, altura: '20 cm', anio: '2021' },
  { id: 'hielo', nombre: 'Hielo', tags: ['maceta'], estado: 'vendida', fotos: 2,
    descripcion: 'Estudio de color y forma.', tecnica: MACETA, altura: '10 cm', anio: '2021' },
  { id: 'corrientes', nombre: 'Corrientes', tags: ['maceta'], estado: 'vendida', fotos: 2,
    descripcion: 'Estudio de volumen y texturas.', tecnica: MACETA, altura: '15 cm', anio: '2021' },

  // ── Esculturas ────────────────────────────────────────
  { id: 'arcos', nombre: 'Arcos', tags: ['escultura'], estado: null, fotos: 5,
    descripcion: 'Arcos es el resultado de una investigación sobre la forma en el contexto del Diplomado en Escultura en Cerámica. En estas tres piezas exploro el concepto de la resistencia de los cuerpos, los puntos de apoyo que se necesitan para sostener una estructura, un cuerpo humano, un puente o una civilización. Tres arcos en tensión hacia la caída.',
    tecnica: ESCULTURA, altura: '10, 25 y 50 cm', anio: '2024' },
  { id: 'molotov', nombre: 'Molotov', tags: ['escultura'], estado: null, fotos: 3,
    descripcion: 'Molotov es una serie de esculturas que aluden al símbolo de protesta social y resistencia combativa precarizada frente al poder de los grandes conglomerados políticos y económicos. En el contexto del estallido social que surgió en Chile en el año 2019 como una respuesta a la violencia sistemática y la desigualdad.',
    tecnica: ESCULTURA, altura: '35 cm', anio: '2020' },

  // ── Hogar ─────────────────────────────────────────────
  { id: 'tetera', nombre: 'Tetera', tags: ['hogar'], estado: null, fotos: 4, ...POR_COMPLETAR },
];
