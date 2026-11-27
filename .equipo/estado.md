# Estado

- Nivel 3. Especificación en `docs/SPEC.md`, plan en `docs/PLAN.md`.
- F0: direcciones A, B y C rechazadas por el usuario («parece w3schools»). Pide moderno, fácil de ver todo y con animaciones.
- Elegido por el usuario: planteamiento «galería viva». Referencias: shadcn, Aceternity/Magic UI, Linear/Vercel, uiverse.
- Boceto D en `docs/direcciones/d-galeria.html`: esqueleto de Claude, 14 tarjetas de claude-local (encargo F0-D). Aprobada por el usuario con cambio: cuadrícula uniforme ordenada por categoría (hecho).
- Cambios pedidos: menú = fila con enlace a cada componente (sin filtros), sin fondo de rejilla/brillo, claro por defecto con oscuro opcional, nueva temática. Propuestas Paper / Slate / Sage en el boceto, pendiente de elección.
- Nuevo: página por componente (`docs/direcciones/d-button.html`), modelo para las demás. 2 variantes de Claude + 7 de claude-local (F0-E). Pendiente: elegir temática (Paper/Slate/Sage) y aprobar la página.
- Aprobado: temática Paper y página de componente en cuadrícula por grupos. Siguiente: F1 (construir la web con Astro).
- Corregido: tarjeta seguía seleccionada tras cerrar el detalle. Añadida opción de menú a la izquierda (selector temporal Top/Left), pendiente de elección.
- Aprobado: menú a la izquierda y ventana de detalle con transformación de la tarjeta. Optimizado: fondo de la ventana más rápido y sin desenfoque, foco de luz limitado a un cálculo por fotograma.
- Menú lateral mejorado (iconos, contador, activo, Getting started, plegar y filtrar) en las dos páginas, implementado por claude-local (F0-F, F0-G, F0-G2) y revisado.
