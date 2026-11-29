# ES-1 · Base, cabecera y menú lateral en dos idiomas

Toca SOLO: `src/layouts/Base.astro`, `src/components/Header.astro`, `src/components/Sidebar.astro`
Lee como mucho: esos tres y `src/i18n/ui.ts` (no lo cambies).
Tu respuesta final, en español de España. No tienes consola: no ejecutes nada.

## Ya decidido
- El idioma sale de la URL: inglés en la raíz, español bajo `/es`. Cada componente lo calcula solo, sin props nuevas:
  ```ts
  import { getLang, localize, switchTo, useT } from '../i18n/ui';
  const lang = getLang(Astro.url);
  const t = useT(lang);
  ```
- Todo texto visible o `aria-label` que hoy está en inglés pasa por `t('clave')` con la clave de `ui.ts`. No inventes claves.
- Todo enlace interno (`href="/..."`) pasa por `localize(lang, '...')`.
- La prop `active` sigue llegando sin prefijo (`'/docs/introduction'`, `'button'`): compárala tal cual, como ahora.

## 1 · `src/layouts/Base.astro`
- Añade el import y `lang`/`t` de arriba en el frontmatter.
- `description = 'Copy-paste …'` pasa a `description = t('meta.description')`.
- `<html lang="en" …>` → `<html lang={lang} …>` (resto igual).
- Justo después de `<meta name="description" … />` añade:
  ```astro
  <link rel="alternate" hreflang="en" href={new URL(switchTo(Astro.url, 'en'), Astro.site)} />
  <link rel="alternate" hreflang="es" href={new URL(switchTo(Astro.url, 'es'), Astro.site)} />
  <link rel="alternate" hreflang="x-default" href={new URL(switchTo(Astro.url, 'en'), Astro.site)} />
  ```

## 2 · `src/components/Header.astro`
- Logo: `href="/"` → `href={localize(lang, '/')}`.
- `Search components…` → `{t('search.button')}`; `Search` (sr-only) → `{t('search.short')}`.
- Sustituye la línea `<span class="hidden text-sm text-[var(--muted)] sm:inline">EN · ES</span>` por exactamente:
  ```astro
  <nav class="flex items-center gap-1.5 text-sm" aria-label={t('lang.label')}>
    <span class={lang === 'en' ? 'font-medium text-[var(--fg)]' : ''}>{lang === 'en' ? 'EN' : <a href={switchTo(Astro.url, 'en')} hreflang="en" lang="en" class="text-[var(--muted)] hover:text-[var(--fg)]">EN</a>}</span>
    <span class="text-[var(--muted)]" aria-hidden="true">·</span>
    <span class={lang === 'es' ? 'font-medium text-[var(--fg)]' : ''}>{lang === 'es' ? 'ES' : <a href={switchTo(Astro.url, 'es')} hreflang="es" lang="es" class="text-[var(--muted)] hover:text-[var(--fg)]">ES</a>}</span>
  </nav>
  ```
- `<nav aria-label="Components" class="toc">` → `aria-label={t('nav.components')}`.
- Enlaces de la barra `toc`: `href={localize(lang, `/components/${c.slug}`)}`.

## 3 · `src/components/Sidebar.astro`
- Array `start`: cambia `name: 'Introduction'` por `key: 'doc.introduction'`, `'Installation'` → `key: 'doc.installation'`, `'Theming'` → `key: 'doc.theming'` (el resto de cada objeto igual). Declara el array con `as const` para que `t(l.key)` tipe.
- En el `.map` de `start`: `href={localize(lang, l.href)}`, `aria-current` igual que ahora (compara `active === l.href`), texto `{t(l.key)}`.
- `aria-label="Components (sidebar)"` → `{t('nav.sidebar')}`; `Filter components` → `{t('side.filterLabel')}`; `placeholder="Filter…"` → `{t('side.filter')}`; `Getting started` → `{t('side.start')}`; `No components found.` → `{t('side.empty')}`.
- Título de cada grupo de categoría: `{g.title}` → `{t(`cat.${g.id}` as const)}` (si TypeScript protesta, usa `{t(('cat.' + g.id) as 'cat.basics')}`).
- Enlace de cada componente: `href={localize(lang, `/components/${c.slug}`)}`.

## No hagas
Otros archivos, cambiar `ui.ts`, commits, subagentes, mejoras no pedidas, ejecutar órdenes.

## Se comprobará
`pnpm -s check && pnpm -s build`, y en el HTML de `dist/index.html`: `lang="en"`, el enlace `ES` a `/es/` y los tres `hreflang` (lo hace quien encarga).

## Si algo no encaja
Para y escribe qué has encontrado (archivo y línea). No improvises.
