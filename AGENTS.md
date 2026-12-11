# Portfolio Frontend

Portafolio bilingüe en Astro 6 y TypeScript, con HTML prerenderizado y scripts locales. Vercel publica la versión de producción. Cloudflare Pages sirve las pruebas con `noindex`. Cloudflare Workers conserva su build con `@astrojs/cloudflare`.

## Comandos

```sh
pnpm dev
pnpm check
pnpm build
pnpm preview
pnpm deploy
pnpm generate-types
pnpm optimize:images   # genera .avif/.webp de public/ (sharp)
```

El build de Cloudflare genera páginas prerenderizadas en `dist/client`. El build estático con `VERCEL=1` o `CF_PAGES=1` genera el sitio en `dist`.

## Diseño e interacciones

- Leer `DESIGN.md` antes de cambiar la interfaz. Mantener los tokens semánticos en `src/layouts/Layout.astro`. Las fuentes autoalojadas son DM Sans Variable y Pirata One.
- Inicializar Claro u Oscuro antes del primer pintado. `ThemeToggle.astro` muestra sol y luna, persiste la opción en `localStorage.theme` y aplica una transición circular respetando movimiento reducido.
- No hay splash ni pantalla de carga: el héroe entra con la animación `.reveal` (escalonada con `--d`). En el héroe el retrato ocupa 2×2 de una cuadrícula 3×3 y los otros cinco bloques son bucles isométricos (`design/IsoLoop.astro` carga `public/figures/*.svg` en diferido; `design/CrispDm.astro` va en línea), cada uno con un rótulo corto de paso. `design/Iridescent.astro` es un shader WebGL decorativo con recambio CSS. El Perfil es una tarjeta horizontal con líneas verticales.
- Usar `defineModule` para scripts que deban reiniciarse con `ClientRouter` y limpiar sus listeners al cambiar de página. Mantener scroll nativo, las anclas localizadas y la preferencia de movimiento reducido.
- Mantener enlaces reales al detalle de cada proyecto. La vista rápida usa `<dialog>`, conserva el historial, navega con anterior y siguiente respetando el filtro y devuelve el foco al cierre. `ClientRouter` vuelve a renderizar el directorio al retroceder en el historial; el foco se recupera con `restoreFocus` en `ProjectsPage.astro`.
- La ventana de proyecto no enlaza a «Abrir proyecto»; la página `/projects/<slug>/` queda para enlaces directos y para navegar sin JavaScript. Los campos de la ventana (`role`, `year`, `context`, `problem`, `result`, `contributions`, `challenge`, `gallery`) son opcionales, solo contienen datos reales y la ventana solo muestra los que tienen valor; las imágenes también son opcionales. No hay marcadores de campos vacíos.
- No usar botones de paginación. La trayectoria es un carril horizontal con desplazamiento nativo; los hitos admiten `image` e `imageAlt` en el Markdown.
- Los efectos de `zip.zip` viven como utilidades globales en `Layout.astro` (`.chrome`, `.bevel`, `.ctype`, `.glass`, `.morph-*`, `.liquid-frame`, `.toast`). Ver la tabla de efectos en `DESIGN.md`.

## Datos, URLs y publicación

- `src/content.config.ts` y `src/content/` definen las colecciones. `src/i18n/content.ts` mantiene el orden y usa inglés cuando falta una traducción por slug.
- Las rutas en `src/pages/` y `src/pages/es/` comparten vistas en `src/components/pages/`. Mantener los CV, el endpoint de Formspree y las redes en `src/config.ts`.
- Preservar el contrato de `SEO.astro`, robots, sitemap y archivos llms. El blog sigue desactivado mediante sus stubs.
- Usar imágenes locales y optimizarlas en compilación. Mantener la caché inmutable de `/_astro/*` y verificar el HTML y los archivos públicos en CI.
- Registrar hallazgos y decisiones del rediseño en `docs/redesign-plan.md`.
