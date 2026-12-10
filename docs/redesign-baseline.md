# Referencia del rediseño

El build de referencia usa Astro 6 con los cambios locales de contenido y el modo estático de Vercel. El perfil móvil usa una ventana de 390 × 844, contexto en frío y límites de red y CPU fijos.

- Rutas previas: `/`, `/about/`, `/es/`, `/es/about/` y stubs del blog.
- Anclas de inicio: `#home`, `#work`, `#experience`, `#skills`, `#education`, `#leadership`, `#contact`.
- Archivos públicos: ambos CV, Open Graph, robots, sitemap, llms y llms-full.
- El splash anterior se cerraba por temporización y mostraba «Data Science Student». El nuevo usa el estado del retrato del héroe.

## Medición comparativa

Medianas de tres cargas en frío en Chromium con 100 ms de latencia, 200 kB/s de bajada, 93,75 kB/s de subida y CPU ralentizada 4×. El tamaño corresponde a los cuerpos de las respuestas de archivos `.js` servidos en local. La latencia de interacción se midió con un clic de prueba en el título.

| Métrica | Astro anterior | Rediseño |
|---|---:|---:|
| JavaScript inicial | 320,1 KiB | 20,9 KiB |
| LCP | 1.264 ms | 1.048 ms |
| CLS | 0,0085 | 0 |
| Latencia de interacción en laboratorio | 72 ms | 16 ms |

Chromium verificó ambos temas a 390 y 1440 px, el menú sin JavaScript, el historial y el foco de la vista rápida, el formulario con respuestas simuladas y las salidas del splash. El artefacto incluyó 38 URLs bilingües del sitemap. Wrangler local confirmó el 404 personalizado, la redirección a barra final y la caché de recursos versionados.

### Estructura del ZIP de diseño + efectos de zip.zip

Mismo perfil: mediana de tres cargas en frío de `/es/` a 390 × 844, 100 ms de latencia, 200 kB/s y CPU 4×. Se midió con `encodedBodySize` de los `.js` y PerformanceObserver.

| Métrica | Rediseño | Esta iteración |
|---|---:|---:|
| JavaScript inicial | 20,9 KiB | 19,3 KiB |
| LCP | 1.048 ms | 844 ms |
| CLS | 0 | 0 |
