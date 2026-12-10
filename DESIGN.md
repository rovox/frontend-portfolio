# Sistema de diseño del portafolio

La dirección verde editorial toma como referencia las seis pantallas de `Portafolio · diseño completo-project.zip`. El inicio da prioridad al nombre y al retrato. El héroe (v3) carga el diseño hacia la derecha: el retrato ocupa 2×2 de una cuadrícula 3×3 sin subdividirse (FULL·STACK vertical encima) y los otros cinco bloques son figuras isométricas en bucle (Software + IA, UX nativa de IA, SDLC entrada-proceso-salida, Transformers y CRISP-DM). Las figuras nuevas son SVG con animaciones CSS en `public/figures/`, cargados de forma diferida por `IsoLoop.astro`; sus partes «lit» usan los degradados `--irid-1…4`. `Iridescent.astro` dibuja un objeto líquido-metálico (cinta → esfera → erizo) con un shader WebGL propio, con recambio CSS sin WebGL. Arriba y abajo de la columna de texto vuelven los contornos escalonados «puerta» (`hero-contour-*.svg`) y el Perfil es una tarjeta horizontal con líneas verticales entre hechos. El directorio usa carpetas con vista rápida, la trayectoria es una línea de tiempo horizontal y contacto presenta el formulario en una sola columna. Los efectos de superficie (vidrio, chrome, bisel, morph y carpeta isométrica) proceden de `zip.zip`, recoloreados con la paleta verde.

## Color y tipografía

| Token CSS | Claro | Oscuro |
|---|---|---|
| `--bg` | `#F3F7F4` | `#0E0F0F` |
| `--surface` | `#FFFFFF` | `#171918` |
| `--surface-high` | `#E1EEE6` | `#222524` |
| `--text` | `#13231A` | `#E8ECEA` |
| `--muted` | `#3F5A4B` | `#A9B1AD` |
| `--accent` | `#0A7752` | `#8DBBA4` |
| `--on-accent` | `#FFFFFF` | `#0E0F0F` |
| `--outline` | `#617D6B` | `#7C8580` |
| `--success` | `#0A6545` | `#A8D9BB` |
| `--error` | `#9D2B25` | `#FFB4AB` |

Los tokens se definen en `src/layouts/Layout.astro`. El acento claro baja ligeramente de luminosidad respecto a la maqueta para mejorar el contraste sobre superficies verdes. El tema oscuro es un gris casi negro neutro: superficies sólidas, sin degradados verdes; el verde `#8DBBA4` queda solo como acento. En oscuro, `--chrome` y `--bevel` son planchas sólidas (`#1C1F1E`, `#202322`). Contrastes AA medidos: texto 14,8:1 y secundario 8,1:1 sobre `--surface`; acento 8,9:1 sobre `--bg`. La propiedad `color-scheme` selecciona los tokens y adapta los controles nativos. El selector solo presenta Claro (sol) y Oscuro (luna). La primera visita toma la preferencia del navegador y las selecciones explícitas se guardan en `localStorage.theme`. El cambio se revela en un círculo desde el botón pulsado. Con movimiento reducido se aplica de inmediato.

DM Sans Variable se usa para lectura, navegación y controles. Pirata One se reserva para títulos editoriales. Las dos fuentes se sirven con Fontsource desde el mismo origen.

## Componentes

- Mantener una escala de espaciado basada en 4 px y radios de 6, 10, 16 y 24 px. Usar márgenes fluidos y una sola columna cuando las tarjetas o el retrato pierdan espacio.
- Usar `--surface` y un borde para separar las tarjetas del fondo. El foco usa un contorno visible en color de acento. Los estados de formulario añaden texto de confirmación o error.
- Mantener controles HTML nativos y un recorrido de teclado completo. La barra lateral permanece visible en escritorio y móvil, con el orden e iconos SVG del ZIP. Ninguna vista usa botones de paginación: el directorio crece en la página y la trayectoria se desplaza en horizontal. Los detalles extensos se abren en diálogos y el proyecto conserva su enlace directo.
- Inicio: visor de tres imágenes con selectores, ficha «Perfil» con año y cuatro datos. En móvil el orden es imágenes, rol, nombre, frase, ficha y acciones (`MovilA`).
- Directorio: carpeta con pestaña inclinada, cubo, nombre, stack, una línea, pie «Año · Rol» y «Ver proyecto». Filtros con las categorías traducidas.
- Ventana de proyecto (compacta, sin botón «Abrir proyecto»): categoría, título y una línea; anterior, siguiente y cerrar; fila Rol · Año · Stack · Equipo con enlaces; arriba, captura y miniaturas junto a Contexto, Problema y Resultado; abajo, Mi aporte, Reto y solución, Proceso y Aprendizajes. En producción cada bloque aparece solo si el Markdown tiene el dato. En `astro dev` los vacíos se ven con borde discontinuo y el texto «Por completar · campo».
- Trayectoria: carril horizontal con `scroll-snap`, ordenado de hoy hacia el inicio. Cada hito alterna tarjeta y hueco de foto a ambos lados de la línea orgánica. La foto sale de `image` e `imageAlt` del Markdown; sin foto se muestra el año sobre un degradado. La rueda vertical desplaza el carril hasta sus extremos.
- El splash comparte los tokens del tema y solo aparece cuando el retrato del inicio sigue pendiente al superar el umbral. El botón Saltar, Escape y el límite de espera cierran el diálogo. Respetar `prefers-reduced-motion` en el arranque y en las transiciones.

## Efectos (de zip.zip)

| Utilidad | Uso | Tokens |
|---|---|---|
| `.chrome` | CTA primario, filtro activo, hito actual, bloque Resultado | `--chrome`, `--on-chrome`, `--chrome-edge` |
| `.bevel` | CTA secundario, chips, idioma, logros | `--bevel`, `--bevel-edge` |
| `.ctype` | Títulos `h1` de Proyectos, Trayectoria, Contacto y detalle | sombra de texto por tema |
| `.glass` / `.glass-card` | Ficha Perfil, ventanas, tarjetas de trayectoria y bloques | `--glass-bg`, `--glass-border`, `--glass-inset`, `--elev-1`, `--elev-2` |
| `.morph-a…d`, `.morph-0…3` | Radios orgánicos; los `a…d` cambian con hover y foco | — |
| `.liquid-frame` | Capturas y fotos | sombra por tema |
| Carpeta isométrica | Directorio: sombra dura de 6 a 8 px y desplazamiento de 2 px | `--iso-shadow`, `--iso-shadow-active` |
| `.toast` | Aviso de descarga del CV (`role="status"`, 2,6 s) | — |

El texto blanco sobre `.chrome` alcanza 6,1:1 en su tono más claro (`#3E6B55`). El chip de rol usa `#075A3E` sobre el bisel claro (6,2:1). Con `prefers-reduced-motion: reduce` las transiciones duran 0,01 ms y no hay desplazamientos de elevación. Por debajo de 720 px el desenfoque del vidrio baja de 22 a 10 px.

## Contacto

Composición de `Contacto.dc.html`: título y correo, tarjeta de vidrio con la invitación en Pirata One, campos redondeados, botón `chrome` y redes como chips `bevel`. Detrás, tres piedras de forma orgánica flotan (`bob`), cambian de forma (`morph`) y se desplazan (`drift`) con duraciones desfasadas. Bajo cada una, tres ondas elípticas se abren y se desvanecen sobre la línea de suelo. Piedras y ondas son oscuras en claro y claras en oscuro; la opacidad de cada tema va en el canal alfa porque `light-dark()` solo acepta colores. Con movimiento reducido todo queda quieto y sin ondas.
