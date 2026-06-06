# Aurea Joyas - Tienda de joyería y accesorios

Sitio web estático, responsive y listo para producción para una tienda de joyería y accesorios premium.

## Estructura

```text
/
├── index.html
├── admin.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── data/
│   ├── products.json
│   └── site-config.json
├── assets/
│   ├── images/
│   └── icons/
│       └── favicon.svg
└── README.md
```

## Características principales

- Diseño premium con paleta negro, blanco, dorado y plateado.
- HTML5 semántico con SEO básico, Open Graph, Schema.org para negocio local y productos.
- CSS mobile first con variables, Flexbox, Grid, sombras, hover effects y modo oscuro/claro.
- JavaScript puro para catálogo, filtros, buscador, carrusel, lightbox, lazy loading avanzado, scroll suave y menú móvil.
- Carrusel de productos destacados con controles accesibles.
- Galería con lightbox y carga diferida de imágenes.
- Google Maps integrado bajo demanda para no bloquear Lighthouse.
- Formulario de contacto preparado para EmailJS sin backend.
- Integración preparada para Google Analytics y Facebook Pixel con carga en idle.
- Botones de WhatsApp e Instagram.
- Panel administrador estático basado en JSON (`admin.html`) para editar y descargar el catálogo.

## Configuración de datos

- Productos: edita `data/products.json` o usa `admin.html` para validar, formatear y descargar el JSON actualizado.
- Datos generales: edita `data/site-config.json` para WhatsApp, correo, redes, mapa, EmailJS y analítica.

### EmailJS

1. Crea una cuenta y plantilla en EmailJS.
2. Reemplaza en `data/site-config.json`:
   - `publicKey`
   - `serviceId`
   - `templateId`
3. El script de EmailJS se carga solo cuando el usuario envía el formulario.

### Google Analytics y Facebook Pixel

1. Reemplaza `googleAnalyticsId` por tu ID real, por ejemplo `G-ABC1234567`.
2. Reemplaza `facebookPixelId` por tu pixel real.
3. Mientras los valores sean placeholders, no se cargan scripts externos para mantener alto rendimiento.

## Optimización Lighthouse

- Imágenes con `width`, `height`, `decoding="async"`, `loading="lazy"` y carga por IntersectionObserver.
- Scripts externos de EmailJS, Google Analytics y Facebook Pixel se cargan bajo demanda o en `requestIdleCallback`.
- Google Maps no se inserta hasta que el usuario pulsa “Cargar mapa”.
- CSS y JS sin frameworks pesados; AOS se implementa con atributos `data-aos` y un inicializador ligero compatible (`window.AOS`).
- Recursos críticos mínimos en el `head` y uso de `defer` para JavaScript.

## Publicación

Sube todos los archivos a Netlify, Vercel, GitHub Pages, Hostinger, cPanel o cualquier hosting estático. Para que `fetch()` cargue los JSON correctamente, abre el sitio desde un servidor HTTP/HTTPS, no directamente como archivo `file://`.
