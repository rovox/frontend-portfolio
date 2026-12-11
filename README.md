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

`pnpm preview` ejecuta el build y arranca Wrangler en local. Cloudflare Workers conserva el build con adaptador. Vercel y Cloudflare Pages usan un build estático en `dist`. La validación y la estrategia de reversión se detallan en [docs/redesign-plan.md](docs/redesign-plan.md).

## Publicación

- Vercel publica producción en https://devrovox.vercel.app desde `master`. Habilita las variables del sistema para obtener `VERCEL_PROJECT_PRODUCTION_URL`.
- Cloudflare Pages usa `pnpm build` y publica `dist`. Pages define `CF_PAGES=1`. Configura `PUBLIC_SITE_URL` con la URL de producción en ambos entornos.
- Comprueba `/robots.txt`, `/sitemap.xml`, `/llms.txt` y `/llms-full.txt` en producción. En Pages verifica las directivas `noindex`.
