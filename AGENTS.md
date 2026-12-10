# Portfolio Frontend

Portafolio bilingüe en Astro 6 y TypeScript, con HTML prerenderizado y scripts locales. El proyecto se despliega en Cloudflare Workers con `@astrojs/cloudflare`. Vercel genera una vista previa estática con cabecera `noindex`.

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

El build de Cloudflare genera páginas prerenderizadas en `dist/client`. El build estático con `VERCEL=1` genera el sitio en `dist`.

## Diseño e interacciones

- Leer `DESIGN.md` antes de cambiar la interfaz. Mantener los tokens semánticos en `src/layouts/Layout.astro`. Las fuentes autoalojadas son DM Sans Variable y Pirata One.
- Inicializar Claro u Oscuro antes del primer pintado. `ThemeToggle.astro` muestra sol y luna, persiste la opción en `localStorage.theme` y aplica una transición circular respetando movimiento reducido.
- El splash (`LoadingScreen.astro`, en todas las páginas) se abre en la carga inicial (mínimo 1 s, máximo 3 s) y en cada navegación de `ClientRouter` (mínimo 550 ms). Se cierra al terminar, con Saltar o con Escape, y no se muestra con movimiento reducido ni `saveData`. Mientras está abierto, `html[data-splash]` vale `pending` y al cerrar `done`: el héroe usa ese atributo para su animación de entrada (`.reveal`). En el héroe solo aparece el retrato, partido en 3×3 por líneas del color de fondo; la figura CRISP-DM (`design/CrispDm.astro`, SVG isométrico generado con el skill `anatomy` y animado con `defineModule`) flota sobre un costado sin tarjeta y se pausa fuera de pantalla o con movimiento reducido. El Perfil es una etiqueta de producto (regla gruesa, filas con guías punteadas, sin cajas) con el stack PERN · Flutter · Python/ML.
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
