# Portafolio de Jose Roberto Vargas Orellana

Portafolio bilingüe en Astro 6, TypeScript y CSS. Incluye inicio, perfil, directorio de proyectos, trayectoria, contacto y CV en inglés y español.

## Desarrollo

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm check
pnpm build
```

Las páginas en `src/pages/` y `src/pages/es/` consumen Content Collections desde `src/content/`. El tema global y las pautas de interfaz se documentan en [DESIGN.md](DESIGN.md). El formulario usa Formspree con el endpoint de `src/config.ts`.

## Despliegue

`pnpm preview` ejecuta el build y arranca Wrangler en local. Cloudflare Workers sirve la versión con adaptador. Vercel genera una vista previa estática con `noindex`. La validación y la estrategia de reversión se detallan en [docs/redesign-plan.md](docs/redesign-plan.md).

## Currículum en español e inglés

El sitio sirve los PDF de `public/`. Edita el CV base en el repositorio
`curriculum-vitae` y ejecuta `./scripts/sync-cv.sh` para compilar ambas versiones
con LaTeX y actualizar las descargas. El script busca el CV en
`./curriculum-vitae` o `../curriculum-vitae`. También acepta la ruta al repositorio
como primer argumento.
