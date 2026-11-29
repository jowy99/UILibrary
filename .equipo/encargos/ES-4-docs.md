# ES-4 · Docs en español

Toca SOLO: `src/pages/docs/[page].astro`, `src/pages/es/docs/[page].astro` (nuevo)
Lee como mucho: `src/pages/docs/[page].astro` y `src/i18n/ui.ts` (no lo cambies).
Respuesta final en español de España. No tienes consola: no ejecutes nada.

## 1 · `src/pages/docs/[page].astro`
1. En el frontmatter: `import { getLang, localize, useT } from '../../i18n/ui';`, `const lang = getLang(Astro.url);`, `const t = useT(lang);`
2. Copia el objeto `pages` entero como `const pagesEs = { … }` justo debajo, con el mismo tipo y las mismas claves, y cambia en la copia SOLO estos textos (el HTML, clases e ids, idénticos):
   - introduction · title `Introducción` · subtitle `Qué es UILibrary y cómo usarla.` · párrafos:
     - `UILibrary es una colección de componentes que copias en tu propio proyecto. No hay nada que instalar desde npm: el código es tuyo para cambiarlo.`
     - `Cada componente viene en tres estilos (Minimal, Glass y Soft) y funciona con cualquier color. Elígelos en la barra de abajo; las vistas previas y el código te siguen.`
     - `Copia en React, Vue o HTML. Todas las versiones usan las mismas clases de Tailwind CSS.`
     - enlace: `href="/es/docs/installation"`, texto `Siguiente: Instalación →`
   - installation · title `Instalación` · subtitle `Configura Tailwind CSS una vez y copia cualquier componente.` · `1. Instala Tailwind CSS v4` · `2. Añade el tema` · párrafo `Pega el tema de color en tu archivo CSS principal. Consigue el tuyo, con tu color, en la página <a href="/es/docs/theming" …mismas clases…>Temas</a>.` · `3. Copia un componente` · párrafo `Abre cualquier componente, elige React, Vue o HTML en «Copiar como» y pulsa Copiar.` · botón `Copy` → `Copiar`
   - theming · title `Temas` · subtitle `Tu color como tema de Tailwind. Se actualiza al cambiar el color en la barra.` · párrafo `Pega esto en tu archivo CSS principal, después de @import "tailwindcss". Los componentes usan <code class="whitespace-nowrap">primary-50</code> … <code class="whitespace-nowrap">primary-950</code>.` · botón `Copy` → `Copiar` · nota `El modo oscuro usa la estrategia de clase: añade la clase dark a <code>&lt;html&gt;</code>.`
3. `const p = pages[page];` → `const p = (lang === 'es' ? pagesEs : pages)[page];`
4. Migas: `<a href="/" …>Docs</a>` → `href={localize(lang, '/')}` y texto `{t('docs.crumb')}`.
5. En el `<script>` del final, la etiqueta `'snippet'` → `document.documentElement.lang === 'es' ? 'fragmento' : 'snippet'`.

## 2 · `src/pages/es/docs/[page].astro` (nuevo, exactamente)
```astro
---
import Page from '../../docs/[page].astro';
export function getStaticPaths() {
  return ['introduction', 'installation', 'theming'].map((page) => ({ params: { page } }));
}
---
<Page />
```

## No hagas
Otros archivos, commits, subagentes, mejoras no pedidas, ejecutar órdenes.

## Se comprobará
`pnpm -s build`; `dist/es/docs/theming/index.html` contiene `data-theme-snippet` y `Temas`; `dist/docs/theming/index.html` sigue en inglés (lo hace quien encarga).

## Si algo no encaja
Para y escribe qué has encontrado (archivo y línea). No improvises.
