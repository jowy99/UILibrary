# Añadir un componente nuevo

## Crear el componente

Ejecuta:

```
pnpm new:component "Nombre del componente" --category basics|forms|navigation|feedback
```

Esto genera dos archivos en `registry/`: `<slug>.json` y `<slug>.html`.

## Los dos archivos

### `registry/<slug>.json`

```json
{
  "name": "Nombre",
  "category": "basics",
  "order": 1,
  "icon": "<rect x=\"4\" y=\"4\" width=\"12\" height=\"12\" rx=\"2\"/>",
  "description": "Una frase sobre para qué sirve.",
  "groups": [
    { "id": "basic", "title": "Basic", "description": "La apariencia por defecto." }
  ]
}
```

Campos:

- `name` — nombre legible del componente.
- `category` — una de `basics`, `forms`, `navigation`, `feedback`.
- `order` — número que define el orden dentro de la categoría.
- `icon` — fragmento SVG `<rect>` para el icono en el catálogo.
- `description` — descripción corta de una línea.
- `groups` — lista de grupos de variantes, cada uno con `id`, `title` y `description`.

Opcional: añade `cover` para indicar una imagen de portada del componente.

### `registry/<slug>.html`

Cada variante se define con un bloque `<variant>`:

```html
<variant id="default" name="Default" group="basic">
  <div class="ui:card ui:card-body max-w-64">
    <p class="ui:card-title">Componente</p>
    <p class="ui:card-text">Contenido de ejemplo.</p>
  </div>
</variant>
```

Atributos de `<variant>`:

- `id` — identificador único de la variante.
- `name` — nombre legible de la variante.
- `group` — coincide con el `id` de un grupo en el JSON.

Marcas opcionales tras el nombre del grupo: `wide` (dos columnas en móvil), `tall` (dos filas), `xtall` (tres filas, para formularios) y `full` (dos columnas siempre).

Añade también su texto en español en src/i18n/registry-es.ts (descripción y título y descripción de cada grupo). Si falta, pnpm test falla y dice qué componente o grupo es.

## Estilos

Las fichas `ui:…` (como `ui:card`, `ui:btn`) se definen en `src/lib/styles.ts`. Si un componente necesita fichas nuevas, se añaden a los tres estilos disponibles. Los tamaños comunes se encuentran en `sizes`.

## Componentes con comportamiento

Los componentes interactivos usan bloques dentro de la variante:

- `<preview>` — lo que se muestra en la página; lleva `data-demo` para la interacción.
- `<react>` — código React de la demo.
- `<vue>` — código Vue de la demo.
- `<html>` — código HTML de la demo.

Si falta algún bloque, se genera a partir de la vista previa. Usa `registry/tabs.html` como referencia.

## Comprobar

1. Ejecuta `pnpm build` para verificar que no hay errores.
2. Abre la página del componente en el navegador.
3. Comprueba los tres estilos (claro, oscuro y el tercero) para asegurar que se ve correctamente.
