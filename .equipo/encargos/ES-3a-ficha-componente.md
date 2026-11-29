# ES-3a · Ficha de componente y avisos en dos idiomas

Toca SOLO: `src/pages/components/[slug].astro`, `src/pages/es/components/[slug].astro` (nuevo), `src/scripts/site.ts`
Lee como mucho: esos archivos, `src/i18n/ui.ts` y `src/i18n/registry-es.ts` (no cambies estos dos).
Respuesta final en español de España. No tienes consola: no ejecutes nada.

## Ya decidido
En el frontmatter de cada `.astro` que toques:
```ts
import { getLang, localize, useT } from '../i18n/ui';   // ajusta '../' según la carpeta
const lang = getLang(Astro.url);
const t = useT(lang);
```
Sustituye SOLO los textos de esta lista por su clave. En atributos, `attr={t('clave')}`.

## 1 · `src/pages/components/[slug].astro`
- Importa además `import { localized } from '../../i18n/registry-es';`
- Tras `const { c } = Astro.props;` añade `const loc = localized(c, lang);`
- `const category = CATEGORIES.find(…)!.title;` → `const category = t(('cat.' + c.category) as 'cat.basics');`
- `const groups = c.groups.map(…)` → usa `loc.groups` en lugar de `c.groups`.
- `<Base … description={c.description} …>` y el `<p>` bajo el `<h1>`: `c.description` → `loc.description`.
- Migas: `aria-label="Breadcrumb"` → `nav.breadcrumb`; `<a href="/" …>Components</a>` → `href={localize(lang, '/components')}` y texto `nav.components`.
- `Copy as` → `comp.copyAs`; `aria-label="Groups"` → `comp.groups`; botón `All` → `comp.all`.
- `` aria-label={`Copy ${v.name} code`} `` → `aria-label={t('comp.copyCode', { name: v.name })}`.

## 2 · `src/pages/es/components/[slug].astro` (nuevo, exactamente)
```astro
---
import Page from '../../components/[slug].astro';
import { components } from '../../../lib/registry';
export function getStaticPaths() {
  return components.map((c) => ({ params: { slug: c.slug }, props: { c } }));
}
---
<Page {...Astro.props} />
```

## 3 · `src/scripts/site.ts`
- Arriba: `import { useT } from '../i18n/ui';` y `const t = useT(document.documentElement.lang === 'es' ? 'es' : 'en');`
- `` `Saved color ${i + 1}` `` → `t('color.savedN', { n: i + 1 })`
- `'Saved color — Shift+click to remove'` → `t('color.savedHint')`
- `notify('Color saved')` → `notify(t('toast.colorSaved'))`
- `` notify(`Copied ${label}`) `` → `notify(t('toast.copied', { what: label }))`
- Si hay más textos visibles en inglés en ese archivo, NO los toques: apúntalos (línea) en tu respuesta.

## No hagas
Otros archivos, commits, subagentes, mejoras no pedidas, ejecutar órdenes.

## Se comprobará
`pnpm -s build`; `dist/es/components/button/index.html` contiene `Copiar como` y `Lanza una acción` (lo hace quien encarga).

## Si algo no encaja
Para y escribe qué has encontrado (archivo y línea). No improvises.
