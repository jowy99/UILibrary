# F2-05 · Comando para crear componentes y guía

Toca SOLO: `scripts/new-component.mjs` (nuevo), `docs/ADD-COMPONENT.md` (nuevo), `package.json`
Lee como mucho: `registry/badge.json`, `registry/badge.html` (primeras 10 líneas), `src/lib/registry.ts` (líneas 1-20) y `package.json`.
Tu respuesta final, en español de España.

## 1 · `package.json`
En `scripts`, añade `"new:component": "node scripts/new-component.mjs"`.

## 2 · `scripts/new-component.mjs`
Uso: `pnpm new:component "Avatar group" --category basics`.
- Lee el nombre (primer argumento) y `--category` (obligatorio; uno de `basics`, `forms`, `navigation`, `feedback`). Si falta algo o la categoría no vale, escribe en inglés `Usage: pnpm new:component "Name" --category basics|forms|navigation|feedback` y sale con código 1.
- `slug` = nombre en minúsculas, espacios y signos → `-`, sin guiones repetidos ni al principio/final.
- Si ya existe `registry/<slug>.json` o `.html`: escribe `registry/<slug> already exists` y sale con 1.
- `order` = (mayor `order` de los `registry/*.json` con esa categoría) + 1, o 1 si no hay.
- Crea `registry/<slug>.json`:
  ```json
  {
    "name": "NOMBRE",
    "category": "CATEGORÍA",
    "order": N,
    "icon": "<rect x=\"4\" y=\"4\" width=\"12\" height=\"12\" rx=\"2\"/>",
    "description": "One sentence about what NOMBRE is for.",
    "groups": [
      { "id": "basic", "title": "Basic", "description": "The default look." }
    ]
  }
  ```
  (con `JSON.stringify(obj, null, 2)` y salto de línea final)
- Crea `registry/<slug>.html`:
  ```html
  <variant id="default" name="Default" group="basic">
  <div class="ui:card ui:card-body max-w-64">
    <p class="ui:card-title">NOMBRE</p>
    <p class="ui:card-text">Replace this with your component.</p>
  </div>
  </variant>
  ```
- Escribe: `Created registry/<slug>.json and registry/<slug>.html` y `Run pnpm dev and open /components/<slug>`.
- Solo módulos de Node (`node:fs`, `node:path`, `node:process`); sin dependencias.

## 3 · `docs/ADD-COMPONENT.md` (en español)
Secciones con `##`: «Crear el componente» (el comando), «Los dos archivos» (qué va en el JSON: name, category, order, icon, description, groups, y opcional `cover`; y el formato de `<variant id name group>` con las marcas `wide`, `tall`, `xtall`, `full`), «Estilos» (las fichas `ui:…` salen de `src/lib/styles.ts`; si un componente necesita fichas nuevas, se añaden a los tres estilos; tamaños comunes en `sizes`), «Componentes con comportamiento» (bloques `<preview>`, `<react>`, `<vue>`, `<html>`; `data-demo` solo en `<preview>`; ver `registry/tabs.html` como modelo), «Comprobar» (`pnpm build`, abrir la página, mirar los 3 estilos en claro y oscuro).

## No hagas
Otros archivos, commits, subagentes, mejoras no pedidas, ejecutar órdenes.

## Se comprobará
`pnpm new:component "Test thing" --category basics` crea los dos archivos, `pnpm build` funciona, y después se borran (lo hace quien encarga).
