# UILibrary · Especificación

> Nombre provisional. Se cambia solo en `src/config/site.ts`.

## Qué es

Una web pública (con dominio propio) con componentes de interfaz listos para **copiar y pegar** en proyectos React y Vue con Tailwind. Cada componente se ve en vivo, se cambia de estilo y de color en la propia página y se copia con un botón. El código copiado ya lleva los colores elegidos.

## Decisiones aprobadas (27-11-2026)

| Tema | Decisión |
|---|---|
| Frameworks | **React y Vue** como principales. **HTML** solo cuando el componente no necesita JS o lo resuelve el HTML nativo |
| Estilos del código | Tailwind CSS v4 (clases en el marcado) |
| Web | Astro, estática, con islas React y Vue para las vistas previas |
| Idiomas de la web | Inglés (por defecto, `/`) y español (`/es/`). El código de los componentes, en inglés |
| Estilos visuales | Minimal, Glass, Soft (suave/redondeado) |
| Colores | 8 paletas listas + selector de color libre que genera la escala 50-950 en OKLCH. Modo claro y oscuro |
| Publicación | Cloudflare Pages (salida estática) |
| CLI (`npx … add`) | Más adelante; la estructura del registro queda preparada |
| Licencia | MIT, repositorio público (subir a GitHub solo cuando lo diga el usuario) |

## Criterios por componente (decisión técnica)

Regla: lo nativo del navegador primero; JS solo para lo que el HTML no resuelve; **sin dependencias** en el código copiado (solo React/Vue y Tailwind).

| Componente | Base | ¿Pestaña HTML? |
|---|---|---|
| Button, Badge, Card, Input, Textarea, Breadcrumb, Alert | Marcado + Tailwind | Sí |
| Checkbox, Switch | `<input type="checkbox">` (Switch con `role="switch"`) | Sí |
| Select | `<select>` nativo estilizado (accesible y cómodo en móvil) | Sí |
| Tooltip | CSS (`hover` / `focus-within`) + `aria-describedby` | Sí |
| Modal | `<dialog>` nativo con `showModal()` (foco y Esc incluidos) | No (necesita una línea de JS; se muestra en React/Vue) |
| Tabs | Estado propio, flechas del teclado, roles ARIA `tablist` | No |
| Navbar | Estado propio para el menú móvil | No |
| Toast | Estado propio (React: proveedor + hook; Vue: composable) | No |
| Formulario completo (login, registro, contacto) | Composición de los anteriores | No |

## Cómo funcionan estilos y colores

- **Color**: los componentes usan `primary-*` (p. ej. `bg-primary-600`). El tema se define con `@theme` de Tailwind v4 en variables CSS. Al copiar, se ofrece también el bloque `@theme` con la paleta elegida.
- **Estilo visual**: cada estilo es un archivo de código propio, con sus clases explícitas (nada oculto que el usuario tenga que adivinar). Glass usa `backdrop-blur` y fondos translúcidos; Soft, radios grandes y sombras suaves; Minimal, bordes finos.
- **Modo oscuro**: variante `dark:` por clase en `<html>`.

## Estructura del repositorio

```
registry/                 Fuente única de los componentes
  button/
    meta.ts               Nombre, descripción en/es, frameworks disponibles
    minimal/Button.tsx  minimal/Button.vue  minimal/button.html
    glass/…  soft/…
src/                      La web (Astro)
  config/site.ts          Nombre, dominio, enlaces
  i18n/                   Textos en/es
  theme/                  Paletas y generador OKLCH
  components/             Piezas de la web (vista previa, pestañas, copiar, selector de color)
  pages/                  Rutas en y es
docs/                     SPEC, PLAN, decisiones
.equipo/                  Estado del trabajo y encargos
```

El código mostrado en la web se importa del propio archivo (`?raw`): lo que se ve es lo que se ejecuta en la vista previa.

## Calidad exigida

- Accesibilidad WCAG 2.2 AA: teclado, foco visible, contraste (también con el color libre: se avisa si no llega a AA).
- Responsive: 320, 390, 1280 y más de 1900 px; claro y oscuro.
- Lighthouse 100 en la web; sin JS en páginas que no lo necesiten.
- Pruebas: Vitest (generador de paletas, registro) y Playwright + axe (páginas y componentes).

## Diseño de la web (aprobado el 27-11-2026)

Boceto de referencia: `docs/direcciones/d-galeria.html` (portada) y `docs/direcciones/d-button.html` (página de componente).

- Temática **Paper**: crema cálido con color terracota; claro por defecto y oscuro opcional (carbón cálido). Sin fondos decorativos.
- Cabecera con buscador (⌘K). Menú lateral izquierdo con los componentes agrupados por categoría (desde 1024 px); por debajo, fila de enlaces deslizable bajo la cabecera.
- Portada: cuadrícula uniforme de tarjetas vivas, ordenadas por categoría.
- Página de componente: variantes en tarjetas pequeñas agrupadas (p. ej. Button: Variants · Sizes · States · Layout), chips para filtrar por grupo, panel de detalle con código y selector «Copy as» (React, Vue, HTML) que se recuerda.
- Barra flotante: estilo (Minimal, Glass, Soft), color y modo oscuro; cambia todo a la vez.
- Detalle: ventana sobre la página; solo la tarjeta pulsada se transforma en ella. Fondo oscurecido sin desenfoque, aparición en unos 150 ms.

## Añadir componentes (decidido el 27-11-2026)

Solo el dueño añade componentes. Sin formulario público ni cuentas: un comando `pnpm new:component` crea `registry/<slug>.json` y `registry/<slug>.html` con plantilla, y una guía en `docs/` explica el formato. La web sigue siendo estática.
