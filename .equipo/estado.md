# Estado

- Nivel 3. Especificación en `docs/SPEC.md`, plan en `docs/PLAN.md`. Bocetos aprobados en `docs/direcciones/`.
- F1 (web real en Astro) con los 16 componentes: registro en `registry/`, recetas de estilo en `src/lib/styles.ts`, código React/Vue/HTML generado (o propio en Tabs, Modal, Toast y Navbar móvil).
- Reparto: Claude diseña recetas y encargos y revisa; claude-local implementa (encargos F1-01…F1-15b en `.equipo/encargos/`).
- Comprobado: 16 páginas sin desbordes ni solapes en 3 estilos × claro/oscuro × 320–1920 px; 255/255 fragmentos React compilan; 5 pruebas del generador.
- Pendiente: páginas Getting started (Introduction, Installation, Theming con el bloque @theme), versión en español, revisión de accesibilidad (axe) y Lighthouse, Tabs solo tiene 1 variante, despliegue (con permiso).
