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
```

El build de Cloudflare genera páginas prerenderizadas en `dist/client`. El build estático con `VERCEL=1` genera el sitio en `dist`.

## Diseño e interacciones

- Leer `DESIGN.md` antes de cambiar la interfaz. Mantener los tokens semánticos en `src/layouts/Layout.astro`. Las fuentes autoalojadas son DM Sans Variable y Pirata One.
- Inicializar Claro u Oscuro antes del primer pintado. `ThemeToggle.astro` muestra sol y luna, persiste la opción en `localStorage.theme` y aplica una transición circular respetando movimiento reducido.
- El splash del inicio está oculto inicialmente. Solo se abre si el retrato sigue pendiente tras 150 ms. Se cierra por disponibilidad del retrato, error, Saltar, Escape o al alcanzar 1,5 s. El contenido y sus interacciones tienen un ciclo de vida propio.
- Usar `defineModule` para scripts que deban reiniciarse con `ClientRouter` y limpiar sus listeners al cambiar de página. Mantener scroll nativo, las anclas localizadas y la preferencia de movimiento reducido.
- Mantener enlaces reales al detalle de cada proyecto. La vista rápida usa `<dialog>`, conserva el historial y devuelve el foco al cierre.

## Datos, URLs y publicación

- `src/content.config.ts` y `src/content/` definen las colecciones. `src/i18n/content.ts` mantiene el orden y usa inglés cuando falta una traducción por slug.
- Las rutas en `src/pages/` y `src/pages/es/` comparten vistas en `src/components/pages/`. Mantener los CV, el endpoint de Formspree y las redes en `src/config.ts`.
- Preservar el contrato de `SEO.astro`, robots, sitemap y archivos llms. El blog sigue desactivado mediante sus stubs.
- Usar imágenes locales y optimizarlas en compilación. Mantener la caché inmutable de `/_astro/*` y verificar el HTML y los archivos públicos en CI.
- Registrar hallazgos y decisiones del rediseño en `docs/redesign-plan.md`.
