# Sistema de diseño del portafolio

La dirección verde editorial toma como referencia las seis pantallas de `Portafolio · diseño completo-project.zip`. El inicio da prioridad al nombre y al retrato. El directorio usa tarjetas con vista rápida, trayectoria usa un eje vertical y contacto presenta el formulario en una sola columna.

## Color y tipografía

| Token CSS | Claro | Oscuro |
|---|---|---|
| `--bg` | `#F3F7F4` | `#07140D` |
| `--surface` | `#FFFFFF` | `#13231A` |
| `--surface-high` | `#E1EEE6` | `#1F3528` |
| `--text` | `#13231A` | `#E1EEE6` |
| `--muted` | `#3F5A4B` | `#B0CAB9` |
| `--accent` | `#0A7752` | `#8DBBA4` |
| `--on-accent` | `#FFFFFF` | `#07140D` |
| `--outline` | `#617D6B` | `#7E9A89` |
| `--success` | `#0A6545` | `#A8D9BB` |
| `--error` | `#9D2B25` | `#FFB4AB` |

Los tokens se definen en `src/layouts/Layout.astro`. El acento claro baja ligeramente de luminosidad respecto a la maqueta para mejorar el contraste sobre superficies verdes. El tema oscuro se deriva de la paleta del ZIP. La propiedad `color-scheme` selecciona los tokens y adapta los controles nativos. El selector solo presenta Claro (sol) y Oscuro (luna). La primera visita toma la preferencia del navegador y las selecciones explícitas se guardan en `localStorage.theme`. El cambio se revela en un círculo desde el botón pulsado. Con movimiento reducido se aplica de inmediato.

DM Sans Variable se usa para lectura, navegación y controles. Pirata One se reserva para títulos editoriales. Las dos fuentes se sirven con Fontsource desde el mismo origen.

## Componentes

- Mantener una escala de espaciado basada en 4 px y radios de 6, 10, 16 y 24 px. Usar márgenes fluidos y una sola columna cuando las tarjetas o el retrato pierdan espacio.
- Usar `--surface` y un borde para separar las tarjetas del fondo. El foco usa un contorno visible en color de acento. Los estados de formulario añaden texto de confirmación o error.
- Mantener controles HTML nativos y un recorrido de teclado completo. La barra lateral permanece visible en escritorio y móvil, con el orden e iconos SVG del ZIP. El directorio y la trayectoria se paginan dentro de su vista. Los detalles extensos se abren en diálogos y el proyecto conserva su enlace directo.
- El splash comparte los tokens del tema y solo aparece cuando el retrato del inicio sigue pendiente al superar el umbral. El botón Saltar, Escape y el límite de espera cierran el diálogo. Respetar `prefers-reduced-motion` en el arranque y en las transiciones.
