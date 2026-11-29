# H-2 · Portada sin menú lateral, sin lista de componentes y con un único botón; quitar el asistente

Toca SOLO: `src/layouts/Base.astro`, `src/pages/index.astro`, `src/components/Dock.astro`, `src/styles/site.css`, y BORRA `src/components/Wizard.astro`. Respuesta en español de España. No tienes consola: borra el archivo con tu herramienta de escritura si puedes; si no, dilo en tu respuesta.

## 1 · `src/layouts/Base.astro`
a) Borra la línea `import Wizard from '../components/Wizard.astro';` y la línea `<Wizard />`.
b) `interface Props { title: string; description?: string; active?: string }` → `interface Props { title: string; description?: string; active?: string; bare?: boolean }`
c) `const { title, description, active } = Astro.props;` → `const { title, description, active, bare = false } = Astro.props;`
d) `<html lang={lang} class="nav-side" …>` → `<html lang={lang} class={bare ? 'bare' : 'nav-side'} …>` (resto igual).
e) `<Sidebar active={active} />` → `{!bare && <Sidebar active={active} />}`

## 2 · `src/components/Dock.astro`
Borra la línea del botón `data-open-wizard` (la que contiene `{t('wiz.open')}`).

## 3 · `src/styles/site.css` (al FINAL)
```css
/* Portada: sin menú lateral ni barra de componentes */
html.bare .toc { display:none; }
```

## 4 · `src/pages/index.astro`
a) `<Base title={t('home.title')}>` → `<Base title={t('home.title')} bare>`
b) Sustituye las dos líneas de botones del bloque 1 (la de `home2.ctaAll` y la de `home2.ctaInstall`) por una sola:
```astro
      <a href={localize(lang, '/docs/introduction')} class="ui-btn ui-btn-lg">{t('home2.start')} <span aria-hidden="true">→</span></a>
```
c) Borra el bloque entero que empieza en `<!-- 3 · Componentes -->` y termina en su `</section>`.
d) En el bloque `<!-- 4 · Cierre -->`, sustituye las dos líneas de botones (las de `home2.ctaAll` y `home2.ctaInstall`) por:
```astro
      <a href={localize(lang, '/docs/introduction')} class="inline-flex h-11 items-center gap-2 rounded-xl bg-white px-5 text-sm font-medium text-stone-900 hover:bg-white/90">{t('home2.start')} <span aria-hidden="true">→</span></a>
```

## No hagas
Otros archivos, commits, subagentes, ejecutar órdenes.
