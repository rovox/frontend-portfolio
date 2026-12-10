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
- La rama `feat/redesign-green` incluye el árbol local de trabajo. Los cambios de contenido previos se preservaron en el commit `dbce2b6` de `feat/seo-perf-motion`.

Registrar cualquier cambio posterior con evidencia, fase, archivos afectados y prueba de aceptación. Para cambios de rutas públicas, esquema, contenido publicado, proveedor o alcance, revisar la decisión antes de ejecutar la parte afectada.

## Estado de publicación

El build de Cloudflare y la vista previa local de Wrangler pasaron. La publicación remota quedó pendiente porque Wrangler no dispone de autenticación de Cloudflare en esta sesión. Se verificó la configuración `noindex` de Vercel en el repositorio.

## Corrección de estructura visual

Se sustituyó el inicio apilado por una vista independiente. La barra lateral reproduce los SVG y el orden Inicio, Proyectos, Trayectoria, CV y Contacto del ZIP. Proyectos y Trayectoria usan paginación dentro de la vista. Se mantienen enlaces directos y desplazamiento de seguridad dentro del panel si el contenido supera el espacio disponible.
