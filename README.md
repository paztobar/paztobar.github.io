# Paz Tobar Portfolio

Sitio web de cartera artística de **Paz Tobar**, una artista multidisciplinaria. El sitio presenta sus obras, biografía y contacto en una experiencia web minimalista y elegante.

**Sitio en vivo:** [paztobar.github.io](https://paztobar.github.io)

---

## Descripción

Este es un sitio web estático y responsivo que funciona como galería digital de las obras de Paz Tobar. Incluye:

- **Galería de obras** organizadas por categorías (Dibujos y Pinturas, Cerámica, etc.)
- **Sección de biografía** con información sobre la artista
- **Página de contacto** para consultas
- **Diseño oscuro y sofisticado** con animaciones suaves y transiciones elegantes
- **GitHub Pages deployment** con actualización automática

---

## Estructura del Proyecto

El sitio es una portada con tres subsitios:

```
paztobar.github.io/
├── index.html              # Portada: 3 accesos (Cuerpos de Paz / Diseño escénico / Maquillaje)
├── img/portada/            # Imágenes de la portada
├── cuerpos-de-paz/         # 1. Cerámica y escultura
│   ├── index.html          #    Obra: catálogo disperso, interruptor "Disponible" y ficha de cada obra (#obra/<id>)
│   ├── encargo.html        #    Encarga tu obra (formulario → WhatsApp / correo)
│   ├── taller.html         #    Taller
│   ├── acerca.html         #    Acerca de
│   ├── contacto.html       #    Contacto
│   ├── datos.js            #    ← CONTENIDO EDITABLE: obras, tipo, disponibilidad, detalles
│   ├── obras.js / estilos.css
│   └── img/                #    Fotos (obra/<id>/01.webp, 02.webp, …)
├── diseno-escenico/        # 2. Diseño escénico — oculto: «En construcción» en la portada, sin enlaces, noindex
│   ├── index.html
│   └── hifi.css
├── maquillaje/             # 3. Maquillaje — oculto: «En construcción» en la portada, sin enlaces, noindex
│   ├── index.html          #    Presentación, pestañas Audiovisual / Editorial / Escénico, visor y contacto
│   ├── estilos.css         #    Paleta coolors.co/ff99c8-fcf6bd-d0f4de-a9def9-e4c1f9
│   ├── sitio.js            #    Pestañas (#audiovisual, #editorial, #escenico) y visor de fotos
│   └── img/                #    portada.webp y <seccion>/01.webp, 02.webp, …
├── images/                 # Imágenes del sitio de diseño escénico
└── raw_content/            # Material fuente (no se publica)
```

### Agregar una obra a Cuerpos de Paz

1. Convertir las fotos a WebP en una carpeta por obra (la 01 es la portada):
   `cwebp -q 78 -resize 0 1600 foto.jpg -o cuerpos-de-paz/img/obra/<id>/01.webp`
2. Agregar una entrada en `window.OBRAS` de `cuerpos-de-paz/datos.js` con `id`, `nombre`,
   `tags` (uno o más de `'rostro'`, `'maceta'`, `'escultura'`, `'hogar'`), `estado`
   (`'disponible'`, `'reservada'`, `'vendida'` o `null`) y `fotos` (cuántas hay).
   Ficha: `descripcion`, `tecnica`, `diametro` (opcional), `altura`, `anio`.

### Galería de una obra de Diseño escénico

Las fotos van en `images/obras/<carpeta>/<tipo>/01.webp, 02.webp, …` (tipos: `galeria`, `vestuario`,
`proceso`, `bitacora`, `festivales`; cada tipo es una pestaña, con su nombre en `gal_tabs`)
(portada en `images/obras/<carpeta>/portada/`) y se declaran en `GALERIAS` de
`diseno-escenico/index.html` con el `[ancho, alto]` de cada foto. Conversión usada
(sRGB, alta calidad; `-Z` solo si la foto es más grande, para no ampliarla): `sips -m "/System/Library/ColorSync/Profiles/sRGB Profile.icc" -Z 2400 -s format png foto.tif --out tmp.png && cwebp -q 88 -m 6 -sharp_yuv tmp.png -o 01.webp`

Nota: `images/obras/.gitignore` excluye `.jpg`/`.jpeg`; usar `.webp` para que las imágenes se publiquen.

### Fotos de Maquillaje

Van en `maquillaje/img/<seccion>/01.webp, 02.webp, …` (secciones: `audiovisual`, `editorial`, `escenico`)
y se agregan en `maquillaje/index.html` como un `<button class="foto">` dentro de la `.galeria` de su panel,
con `alt`, `width` y `height`; actualizar también el número de la pestaña. Conversión usada:
`sips -m "/System/Library/ColorSync/Profiles/sRGB Profile.icc" -s format png foto.jpg --out tmp.png`
(+ `sips -Z 2000 tmp.png` si es más grande) `&& cwebp -q 84 -m 6 -sharp_yuv -metadata none tmp.png -o 01.webp`

### Carpetas Principales

- **`images/`** - Contiene todas las imágenes del sitio incluyendo fotografías de obras maestras
- **`raw_content/`** - Almacena el contenido fuente organizado por secciones

---

## Secciones del Sitio

### 1. **Inicio (Landing Page)**
- Presentación visual con imagen de portada
- Barra de navegación fija con enlaces a secciones
- Información de estado (live indicator)
- Marquee strip animado

### 2. **Obras (Portfolio)**
- Grid interactivo con galería de obras
- Categorías incluyen:
  - Dibujos y Pinturas
  - Cerámica
  - Otras técnicas artísticas
- Sidebar navegable con lista de obras
- Lightbox/Modal para ver obras en detalle

### 3. **Biografía**
- Información sobre la trayectoria artística
- Fotografías personales
- Contexto de la obra

### 4. **Contacto**
- Formulario de contacto
- Enlaces a redes sociales
- Información de ubicación

---

## Tecnología

- **HTML5** - Estructura semántica
- **CSS3** - Estilos responsive con variables CSS personalizadas
  - Flexbox y CSS Grid
  - Animaciones y transiciones suaves
  - Backdrop filters para efectos modernos
- **Fuentes tipográficas**:
  - **Epilogue** - Tipografía principal
  - **JetBrains Mono** - Tipografía monoespaciada para detalles
- **Despliegue**: GitHub Pages

---

## Variables CSS Principales

El sitio utiliza variables CSS para un tema coherente:

```css
--bg           /* Color de fondo principal */
--bg-2         /* Fondo secundario */
--ink          /* Texto principal */
--ink-dim      /* Texto reducido */
--ink-mute     /* Texto muy reducido */
--accent       /* Color de acento */
--line         /* Color de bordes */
--line-2       /* Bordes secundarios */
```

---

## Características de Diseño

### Interfaz
- Navegación fija con blur background dinámico
- Tema oscuro (dark mode) como predeterminado
- Diseño minimalista sin distracciones

### Animaciones
- Transiciones suaves en navegación
- Marquee animado en strip de información
- Pulse animation en indicadores de estado
- Slide dots interactivos para navegar contenido

### Responsividad
- Diseño mobile-friendly
- Viewport adaptativo (base: 1280px)
- Layout grid flexible

---

## Instalación Local

### Requisitos
- Navegador web moderno
- Servidor HTTP local (opcional)

### Pasos

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/paztobar/paztobar.github.io.git
   cd paztobar.github.io
   ```

2. **Servir localmente** (opcional pero recomendado)
   ```bash
   # Con Python 3
   python -m http.server 8000
   
   # Con Python 2
   python -m SimpleHTTPServer 8000
   
   # Con Node.js
   npx http-server
   ```

3. **Abrir en navegador**
   - Local: `http://localhost:8000`
   - En vivo: `https://paztobar.github.io`

---

## Desarrollo y Mantenimiento

### Agregar Nuevas Obras

1. Guardar imágenes en carpetas correspondientes dentro de `raw_content/OBRAS/`
2. Actualizar la estructura del HTML con referencias a las nuevas obras
3. Commit y push a la rama `main`
4. GitHub Pages se actualiza automáticamente

### Modificar Contenido

- **Inicio**: Editar sección de hero en `index.html`
- **Biografía**: Actualizar contenido en `raw_content/BIOGRAFIA/`
- **Contacto**: Modificar sección de contacto en `index.html`

### Cambios de Diseño

Los estilos principales se encuentran en `hifi.css` y en el `<style>` del `index.html`.

---

## Consideraciones de Rendimiento

- Imágenes optimizadas pero de alta calidad para obras de arte
- Lazy loading recomendado para galerías grandes
- CSS Grid y Flexbox para layouts eficientes
- Animaciones GPU-aceleradas (transform, opacity)

---

## Navegador Compatible

- Chrome/Chromium 90+
- Firefox 88+
- Safari 14+
- Edge 90+

---

## Notas Técnicas

- El sitio es completamente estático (no requiere backend)
- Hospedado gratuitamente en GitHub Pages
- Actualizaciones automáticas con cada push a `main`
- No requiere build process ni dependencies externas

---

## Contacto y Créditos

- **Artista**: Paz Tobar
- **Sitio web**: [paztobar.github.io](https://paztobar.github.io)
- **Repositorio**: [github.com/paztobar/paztobar.github.io](https://github.com/paztobar/paztobar.github.io)

---

## Licencia

El contenido artístico (imágenes, obras) es propiedad intelectual de Paz Tobar.  
El código del sitio web es de uso educativo y personal.

---

*Última actualización: Abril 2026*
