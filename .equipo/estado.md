# Estado

- Nivel 3. Especificación en `docs/SPEC.md`, plan en `docs/PLAN.md`. Bocetos aprobados en `docs/direcciones/`.
- F1 (web real en Astro) con los 16 componentes: registro en `registry/`, recetas de estilo en `src/lib/styles.ts`, código React/Vue/HTML generado (o propio en Tabs, Modal, Toast y Navbar móvil).
- Reparto: Claude diseña recetas y encargos y revisa; claude-local implementa (encargos F1-01…F1-15b en `.equipo/encargos/`).
- Comprobado: 16 páginas sin desbordes ni solapes en 3 estilos × claro/oscuro × 320–1920 px; 255/255 fragmentos React compilan; 5 pruebas del generador.
- Pendiente: revisión de accesibilidad (axe) y Lighthouse, Tabs solo tiene 1 variante, despliegue (con permiso).
- 29-11-2026: F2-04 (docs Getting started) y F2-05 (pnpm new:component) repasados (F2-06, F2-06b) y commiteados. Comprobado: guion de pruebas del comando + astro check + build; visto a 320 y 1280 px en claro. F2-07: Copy pegado a su código y primary-950 sin partir; visto en claro y oscuro a 320 y 1920 px, y el bloque @theme sigue al color.
- 29-11-2026: versión en español bajo /es (ES-1…ES-4; textos en src/i18n/), Tabs con 3 variantes, Navbar «With avatar», Modal «Success», 404 en dos idiomas (/es/404/ necesita regla del alojamiento). Visto a 320/1280, claro y oscuro. Pendiente: TypeScript 6 para que vuelva astro check, axe + Lighthouse, URL de GitHub.
- 30-11-2026: 16 componentes nuevos (12 + 4 bloques), estilos Elevated/Clay/Outline/Aurora (7 en total), Cobalto por defecto, menú en árbol, mejoras 12/14/15. Subido a GitHub (jowy99/UILibrary). Pendiente: personalizador (aparcado), revisar los 4 estilos nuevos componente a componente.
