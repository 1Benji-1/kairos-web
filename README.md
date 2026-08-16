# KAIROS by Daniela Vaca

Sitio web de demostración para la wedding planner Daniela Vaca (marca KAIROS). Migrado desde el mockup estático (`index.html`, `paquete-detalle.html`, `faq.html`) a un proyecto React organizado, sin backend.

## Stack

- React + Vite
- React Router (rutas por página, sin recargar)
- Tailwind CSS (tokens de diseño replicados del mockup: colores, tipografía, espaciado)
- Google Fonts (Plus Jakarta Sans, Playfair Display) + Material Symbols

## Estructura

```
src/
  components/
    layout/     -> Navbar, Footer, WhatsappButton, ScrollToHash
    home/       -> Hero, PackagesSection, PackageCard, AboutDaniela, ContactForm
    paquete/    -> Gallery, SpecsAndServices, CustomizeExperience, CtaBanner
    faq/        -> FaqTabs, FaqAccordionItem
  data/
    packages.js -> contenido de los 3 paquetes (editar aquí precios, textos, imágenes)
    faq.js      -> preguntas frecuentes por categoría
  pages/
    Home.jsx
    PaqueteDetalle.jsx  -> ruta dinámica /paquetes/:slug
    Faq.jsx
    NotFound.jsx
    dashboard/
      Dashboard.jsx      -> placeholder, ruta /dashboard reservada a futuro
  App.jsx        -> rutas
  main.jsx       -> entry point
```

## Paquetes y rutas dinámicas

Los 3 paquetes de `index.html` ahora apuntan a `/paquetes/elegancia-total`, `/paquetes/bodas-intimas-boutique` y `/paquetes/experiencia-culinaria`, todos usando la misma plantilla (`PaqueteDetalle.jsx`) con datos distintos desde `src/data/packages.js`. Para agregar o editar un paquete, solo se toca ese archivo.

## Dashboard (a futuro)

Se dejó reservada la ruta `/dashboard` y la carpeta `src/pages/dashboard/` con un placeholder, sin lógica ni backend todavía. Cuando se implemente la administración real (login, edición de paquetes, mensajes de contacto), esa es la carpeta donde crecerá.

## Desarrollo

```bash
npm install
npm run dev
```

## Build y deploy (Vercel)

```bash
npm run build
```

Conecta el repo en Vercel (framework preset: Vite) o usa `vercel` CLI. `vercel.json` ya incluye el rewrite necesario para que las rutas de React Router (`/paquetes/:slug`, `/faq`, etc.) no den 404 al recargar la página.
