# Rediseño verde sobre Astro

1. Conservar Markdown, esquemas y slugs bilingües. Registrar la referencia en [redesign-baseline.md](redesign-baseline.md).
2. Sustituir la secuencia de arranque por un estado de carga del retrato y eliminar las dependencias de efectos y React.
3. Centralizar los tokens y la preferencia de tema en el layout, con reglas en [DESIGN.md](../DESIGN.md).
4. Publicar el directorio y los detalles de proyectos, la trayectoria y el contacto en ambos idiomas.
5. Verificar los prerenderizados, la navegación, el rendimiento y el formulario. Validar la vista previa de Cloudflare antes de promover la versión. Registrar la versión previa para un posible `wrangler rollback`.

## Decisiones durante la implementación

- Se mantuvieron `ClientRouter`, el adaptador Cloudflare y la configuración previa de Vercel.
- La maqueta nombra la fuente «Pirate One». La familia publicada y autoalojada es **Pirata One**.
- Se oscureció el acento claro de `#0A7A54` a `#0A7752` por contraste sobre `#E1EEE6`.
- El menú móvil usa `<details>` para conservar los enlaces con JavaScript desactivado.
- La vista rápida de proyectos conserva una entrada propia en el historial. El enlace al detalle completo abre el prerenderizado.
- Corrección: no existe la rama `feat/redesign-green`. Los commits `dbce2b6`, `654ad38`, `2e4f19b` y `00120b6` están en `master`. La siguiente iteración se trabaja en `feat/design-structure-effects`.

Registrar cualquier cambio posterior con evidencia, fase, archivos afectados y prueba de aceptación. Para cambios de rutas públicas, esquema, contenido publicado, proveedor o alcance, revisar la decisión antes de ejecutar la parte afectada.

## Estado de publicación

El build de Cloudflare y la vista previa local de Wrangler pasaron. La publicación remota quedó pendiente porque Wrangler no dispone de autenticación de Cloudflare en esta sesión. Se verificó la configuración `noindex` de Vercel en el repositorio.

## Corrección de estructura visual

Se sustituyó el inicio apilado por una vista independiente. La barra lateral reproduce los SVG y el orden Inicio, Proyectos, Trayectoria, CV y Contacto del ZIP. Proyectos y Trayectoria usan paginación dentro de la vista. Se mantienen enlaces directos y desplazamiento de seguridad dentro del panel si el contenido supera el espacio disponible.

## Iteración: estructura del ZIP de diseño y efectos de zip.zip

Rama `feat/design-structure-effects`, desde `master`.

- **Contenido.** El commit `dbce2b6` renombró el proyecto ForgeX como «4Checks», aunque su `liveUrl` y su captura dicen ForgeX. Se restauró **ForgeX** en `projects/enterprise-fitness-app.md` y `experiences/tilinka.md` (EN y ES). Hay que revisar el resto de títulos, roles y periodos que cambió ese commit.
- **Inicio** (`Main`, `MovilA`): visor de tres imágenes (retrato y dos capturas locales de proyectos), ficha «Perfil» con año e idiomas tomados del CV, y orden móvil de `MovilA`.
- **Proyectos** (`Proyectos`, `ProyectoVentana`): carpetas con stack y pie «Año · Rol», filtros traducidos, sin paginación. La ventana tiene anterior y siguiente, metadatos, galería, Problema, Resultado, Mi aporte y Reto y solución. El esquema añade campos opcionales: `role`, `year`, `team`, `gallery`, `problem`, `result`, `contributions` y `challenge`. **Pendiente:** rellenar esos datos en los `.md` EN/ES; no se inventaron métricas.
- **Trayectoria:** por decisión del usuario, línea de tiempo horizontal con desplazamiento nativo, sin botones, y hueco de foto por hito. Experiencias, formación y liderazgo admiten `image` e `imageAlt` opcionales. **Pendiente:** añadir las fotos.
- **Efectos de zip.zip:** utilidades globales en `Layout.astro`, documentadas en `DESIGN.md`. Se añadió un aviso al descargar el CV.
- **Foco tras cerrar la vista rápida:** `ClientRouter` vuelve a renderizar el directorio al retroceder en el historial y se perdía el foco (el error ya existía). Se corrigió con `restoreFocus`.
- Se eliminó `ViewPager.astro`, que quedó sin uso.

Verificación: `pnpm check` (0 errores) y `pnpm build` (39 páginas, 38 URLs en el sitemap). Un campo `team` mal tipado hace fallar el build y señala `hs-erp.md`. En Chromium pasaron estas pruebas: visor, ficha, aviso del CV, ventana (pushState, anterior, siguiente, Escape y foco), filtros, carril horizontal (desbordamiento, rueda, sin paginación) y vista rápida de hitos. El modo oscuro se revisó a 390 y 1440 px.

### Ventana de proyecto completa y compacta

- Campos nuevos en el esquema: `context`, `process` (`when`, `step`) y `learnings`. Se quitó el botón «Abrir proyecto» de la ventana.
- Rol, año, equipo, contexto, problema, resultado, aporte y reto se rellenaron en 11 proyectos (EN/ES), usando solo lo que ya dicen las experiencias y descripciones. Equipo = 1 solo en H&S, porque la experiencia dice «único desarrollador». Resultados: «3 sucursales» (H&S) y «3 semanas» (SilloRoll).
- **Pendiente:** Proceso y Aprendizajes de todos los proyectos; la galería; Equipo, Problema y Resultado en la mayoría. Los tres proyectos de ML no tienen experiencia asociada. En `pnpm dev` los campos vacíos aparecen marcados como «Por completar · campo»; en producción se ocultan.
- El servidor de desarrollo de Vite puede quedarse con una versión vieja del CSS de un componente que solo se renderiza dentro de un `<template>`. Si la ventana se ve sin estilos en `pnpm dev`, reinicia el servidor; el build no tiene ese problema.

### Ajustes finales (diciembre de 2026)

- **Modo oscuro:** gris casi negro neutro (`#0E0F0F`, superficies `#171918` / `#222524`), sólido y sin degradados verdes; el verde queda como acento.
- **Ventana de proyecto:** se quitaron Equipo, Proceso, Aprendizajes y los marcadores «Por completar» (también del esquema y de `ui.ts`). Solo se muestran Rol · Año · Stack y las secciones con datos; las imágenes son opcionales.
- **Perfil:** muestra el correo como enlace `mailto:`.
- **Contacto:** composición de la maqueta con piedras fluidas y ondas (ver `DESIGN.md`).
- **Trabajos del diplomado** (hechos tomados de los informes y presentaciones finales, sin nombres de terceros): `fraud-detection-mlp-cnn` (Deep Learning) y `berka-mlops` (MLOps, el caso Berka y el módulo MLOps son el mismo trabajo). El H3 de Trufi es `urban-mobility-capstone`, actualizado con las cifras finales de la defensa. El repositorio del H3 es privado y no se enlaza. Los notebooks de DVC/MLflow y de MNIST/flores eran ejercicios de clase y no se publican.
- **Pendiente:** confirmar tu rol en Berka/MLOps (las fuentes se contradicen) y corregir «4Checks» por ForgeX en el CV en PDF.

Verificación: `pnpm check` (0 errores), `pnpm build` (43 páginas, 42 URLs en el sitemap). Pruebas en Chromium: correo en el Perfil, ventana de Berka (sin etiquetas eliminadas, siguiente, cierre con foco), proyecto de fraude listado, ondas animadas, fondo oscuro neutro con ondas claras, movimiento reducido estático y contacto sin desbordamiento a 390 px.

## Selección de proyectos y sincronización del CV

- H&S abre la selección por la responsabilidad integral del desarrollo y la operación en tres sucursales. Trufi aporta una investigación con datos reales y un caso de mantenimiento y desarrollo web de código abierto.
- CNMO Capture muestra diseño de un flujo operativo local. ARK Studio y ForgeX muestran trabajo especializado en 3D y Flutter. ohSansi y Dulce Aroma aportan colaboración de ingeniería y diseño con investigación de usuarios.
- Los ejercicios de aprendizaje automático se agrupan en la formación. Las fichas anteriores conservan sus URL.
- La trayectoria pasa a listas de experiencia y formación. Los PDF del sitio se regeneran desde el CV base mediante `scripts/sync-cv.sh`.
