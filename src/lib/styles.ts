/**
 * Recetas de estilo. Cada componente del registro usa fichas `ui:nombre` en su
 * atributo class; al generar el código se sustituyen por las clases de Tailwind
 * del estilo elegido. Así el código copiado lleva clases explícitas.
 *
 * Reglas para que no choquen clases al combinarse:
 * - La ficha base (p. ej. `btn`) no lleva tamaño; el tamaño va en `btn-sm|md|lg|icon`.
 * - El color va en la ficha de variante (`btn-primary`, `btn-outline`…).
 * - Nunca repetir la misma propiedad en dos fichas que se usen juntas.
 */
export const STYLES = ['minimal', 'glass', 'soft', 'elevated', 'clay', 'outline', 'aurora'] as const;
export type Style = (typeof STYLES)[number];
export type Recipe = Record<string, string>;

const focus = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500';

export const recipes: Record<Style, Recipe> = {
  minimal: {
    // Button
    btn: `inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border font-medium transition active:scale-[.97] disabled:pointer-events-none disabled:opacity-50 ${focus}`,
    'btn-primary': 'border-transparent bg-primary-600 text-white hover:bg-primary-700',
    'btn-outline': 'border-stone-300 bg-transparent text-stone-900 hover:bg-stone-100 dark:border-stone-700 dark:text-stone-100 dark:hover:bg-stone-800',
    'btn-ghost': 'border-transparent bg-transparent text-primary-600 hover:bg-primary-500/10 dark:text-primary-400',
    'btn-danger': 'border-transparent bg-red-600 text-white hover:bg-red-700',
    'btn-group': 'inline-flex [&>*]:rounded-none! [&>*:first-child]:rounded-l-lg! [&>*:last-child]:rounded-r-lg! [&>*+*]:-ml-px',
    // Badge
    badge: 'inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border font-medium',
    'badge-neutral': 'border-stone-300 text-stone-700 dark:border-stone-700 dark:text-stone-300',
    'badge-primary': 'border-transparent bg-primary-500/15 text-primary-700 dark:text-primary-300',
    'badge-success': 'border-transparent bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
    'badge-warning': 'border-transparent bg-amber-500/20 text-amber-800 dark:text-amber-300',
    'badge-danger': 'border-transparent bg-red-500/15 text-red-700 dark:text-red-300',
    // Field (input, select, textarea)
    field: 'block w-full rounded-lg border bg-white px-3 py-2 text-sm text-stone-900 placeholder:text-stone-400 transition focus:outline-none focus:ring-4 disabled:cursor-not-allowed disabled:opacity-50 read-only:bg-stone-50 dark:bg-stone-900 dark:text-stone-100 dark:read-only:bg-stone-800',
    'field-default': 'border-stone-300 focus:border-primary-500 focus:ring-primary-500/20 dark:border-stone-700',
    'field-invalid': 'border-red-500 focus:border-red-500 focus:ring-red-500/20',
    // Card
    card: 'w-full overflow-hidden rounded-xl border border-stone-200 bg-white text-stone-900 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-100',
    // Checkbox
    check: 'grid size-4 shrink-0 cursor-pointer appearance-none place-content-center rounded border border-stone-300 bg-white transition before:size-2.5 before:scale-0 before:bg-white before:transition before:[clip-path:polygon(14%_44%,0_65%,50%_100%,100%_16%,80%_0,43%_62%)] checked:border-primary-600 checked:bg-primary-600 checked:before:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 disabled:cursor-not-allowed disabled:opacity-50 dark:border-stone-600 dark:bg-stone-900',
    // Switch: <input type="checkbox" role="switch">
    switch: 'relative h-6 w-10 shrink-0 cursor-pointer appearance-none rounded-full bg-stone-300 transition-colors before:absolute before:left-0.5 before:top-0.5 before:size-5 before:rounded-full before:bg-white before:shadow before:transition-transform checked:bg-primary-600 checked:before:translate-x-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-stone-700',
    // Alert
    alert: 'flex w-full gap-3 rounded-lg border p-4 text-sm',
    'alert-info': 'border-primary-200 bg-primary-50 text-primary-900 dark:border-primary-900 dark:bg-primary-950/40 dark:text-primary-100',
    'alert-success': 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-100',
    'alert-warning': 'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-100',
    'alert-danger': 'border-red-200 bg-red-50 text-red-900 dark:border-red-900 dark:bg-red-950/40 dark:text-red-100',
    // Breadcrumb
    'crumb-bar': 'inline-flex max-w-full',
    // Tabs
    'tabs-list': 'flex gap-1 border-b border-stone-200 dark:border-stone-800',
    tab: '-mb-px border-b-2 border-transparent px-3 py-2 text-sm font-medium text-stone-500 transition hover:text-stone-900 aria-selected:border-primary-600 aria-selected:text-stone-900 focus-visible:outline-2 focus-visible:outline-primary-500 dark:text-stone-400 dark:hover:text-stone-100 dark:aria-selected:text-stone-100',
    // Tooltip
    tip: 'pointer-events-none absolute z-10 whitespace-nowrap rounded-md bg-stone-900 px-2 py-1 text-xs text-white opacity-0 transition group-hover:opacity-100 group-focus-within:opacity-100 dark:bg-stone-100 dark:text-stone-900',
    // Modal
    modal: 'm-auto w-[min(28rem,calc(100vw-2rem))] rounded-xl border border-stone-200 bg-white p-6 text-stone-900 shadow-2xl backdrop:bg-stone-950/40 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-100',
    // Toast
    toast: 'flex w-80 max-w-full items-start gap-3 rounded-lg border border-stone-200 bg-white p-4 text-sm text-stone-900 shadow-lg dark:border-stone-800 dark:bg-stone-900 dark:text-stone-100',
    // Navbar
    navbar: 'flex w-full items-center gap-4 rounded-xl border border-stone-200 bg-white px-4 py-2.5 dark:border-stone-800 dark:bg-stone-900',
  },
  glass: {
    btn: `inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl border font-medium backdrop-blur-md transition active:scale-[.97] disabled:pointer-events-none disabled:opacity-50 ${focus}`,
    'btn-primary': 'border-white/30 bg-primary-600/85 text-white shadow-lg shadow-primary-500/40 hover:bg-primary-600',
    'btn-outline': 'border-white/70 bg-white/50 text-stone-900 shadow-sm hover:bg-white/70 dark:border-white/15 dark:bg-white/5 dark:text-stone-100 dark:hover:bg-white/10',
    'btn-ghost': 'border-transparent bg-transparent text-primary-600 hover:bg-white/40 dark:text-primary-300 dark:hover:bg-white/10',
    'btn-danger': 'border-white/30 bg-red-600/85 text-white shadow-lg shadow-red-500/40 hover:bg-red-600',
    'btn-group': 'inline-flex [&>*]:rounded-none! [&>*:first-child]:rounded-l-2xl! [&>*:last-child]:rounded-r-2xl! [&>*+*]:-ml-px',
    // Badge
    badge: 'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/60 font-medium backdrop-blur-md dark:border-white/15',
    'badge-neutral': 'bg-white/50 text-stone-800 dark:bg-white/10 dark:text-stone-200',
    'badge-primary': 'bg-primary-500/20 text-primary-800 dark:text-primary-200',
    'badge-success': 'bg-emerald-500/20 text-emerald-800 dark:text-emerald-200',
    'badge-warning': 'bg-amber-500/25 text-amber-900 dark:text-amber-200',
    'badge-danger': 'bg-red-500/20 text-red-800 dark:text-red-200',
    // Field (input, select, textarea)
    field: 'block w-full rounded-2xl border bg-white/50 px-3.5 py-2 text-sm text-stone-900 shadow-sm backdrop-blur-md placeholder:text-stone-500 transition focus:outline-none focus:ring-4 disabled:cursor-not-allowed disabled:opacity-50 read-only:bg-white/30 dark:bg-white/5 dark:read-only:bg-white/10 dark:text-stone-100 dark:placeholder:text-stone-400',
    'field-default': 'border-white/70 focus:border-primary-400 focus:ring-primary-500/20 dark:border-white/15',
    'field-invalid': 'border-red-400 focus:border-red-400 focus:ring-red-500/20',
    // Card
    card: 'w-full overflow-hidden rounded-3xl border border-white/70 bg-white/50 text-stone-900 shadow-xl shadow-black/5 backdrop-blur-xl dark:border-white/10 dark:bg-white/5 dark:text-stone-100',
    // Checkbox
    check: 'grid size-4 shrink-0 cursor-pointer appearance-none place-content-center rounded-md border border-white/70 bg-white/50 backdrop-blur transition before:size-2.5 before:scale-0 before:bg-white before:transition before:[clip-path:polygon(14%_44%,0_65%,50%_100%,100%_16%,80%_0,43%_62%)] checked:border-white/30 checked:bg-primary-600/85 checked:before:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 disabled:cursor-not-allowed disabled:opacity-50 dark:border-white/20 dark:bg-white/10',
    // Switch: <input type="checkbox" role="switch">
    switch: 'relative h-6 w-10 shrink-0 cursor-pointer appearance-none rounded-full bg-white/40 ring-1 ring-inset ring-white/70 backdrop-blur transition-colors before:absolute before:left-0.5 before:top-0.5 before:size-5 before:rounded-full before:bg-white before:shadow-md before:transition-transform checked:bg-primary-600/85 checked:before:translate-x-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-white/10 dark:ring-white/15',
    // Alert
    alert: 'flex w-full gap-3 rounded-2xl border border-white/60 p-4 text-sm shadow-lg shadow-black/5 backdrop-blur-xl dark:border-white/10',
    'alert-info': 'bg-primary-500/15 text-primary-950 dark:text-primary-50',
    'alert-success': 'bg-emerald-500/15 text-emerald-950 dark:text-emerald-50',
    'alert-warning': 'bg-amber-500/20 text-amber-950 dark:text-amber-50',
    'alert-danger': 'bg-red-500/15 text-red-950 dark:text-red-50',
    // Breadcrumb
    'crumb-bar': 'inline-flex max-w-full rounded-2xl border border-white/60 bg-white/50 px-4 py-1.5 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-white/5',
    // Tabs
    'tabs-list': 'inline-flex gap-1 rounded-full border border-white/60 bg-white/40 p-1 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-white/5',
    tab: 'rounded-full px-3.5 py-1.5 text-sm font-medium text-stone-600 transition hover:text-stone-900 aria-selected:bg-white/80 aria-selected:text-stone-900 aria-selected:shadow-sm focus-visible:outline-2 focus-visible:outline-primary-500 dark:text-stone-300 dark:hover:text-white dark:aria-selected:bg-white/15 dark:aria-selected:text-white',
    // Tooltip
    tip: 'pointer-events-none absolute z-10 whitespace-nowrap rounded-xl border border-white/60 bg-white/80 px-2.5 py-1 text-xs text-stone-900 opacity-0 shadow-lg backdrop-blur-md transition group-hover:opacity-100 group-focus-within:opacity-100 dark:border-white/10 dark:bg-stone-900/80 dark:text-stone-100',
    // Modal
    modal: 'm-auto w-[min(28rem,calc(100vw-2rem))] rounded-3xl border border-white/60 bg-white/75 p-6 text-stone-900 shadow-2xl backdrop-blur-xl backdrop:bg-stone-950/30 dark:border-white/10 dark:bg-stone-900/75 dark:text-stone-100',
    // Toast
    toast: 'flex w-80 max-w-full items-start gap-3 rounded-2xl border border-white/60 bg-white/75 p-4 text-sm text-stone-900 shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-stone-900/75 dark:text-stone-100',
    // Navbar
    navbar: 'flex w-full items-center gap-4 rounded-2xl border border-white/60 bg-white/50 px-4 py-2.5 shadow-lg shadow-black/5 backdrop-blur-xl dark:border-white/10 dark:bg-white/5',
  },
  soft: {
    btn: `inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-transparent font-medium transition active:scale-[.97] disabled:pointer-events-none disabled:opacity-50 ${focus}`,
    'btn-primary': 'bg-primary-600 text-white shadow-lg shadow-primary-600/30 hover:bg-primary-700',
    'btn-outline': 'bg-stone-100 text-stone-900 hover:bg-stone-200 dark:bg-stone-800 dark:text-stone-100 dark:hover:bg-stone-700',
    'btn-ghost': 'bg-transparent text-primary-600 hover:bg-primary-500/10 dark:text-primary-400',
    'btn-danger': 'bg-red-600 text-white shadow-lg shadow-red-600/30 hover:bg-red-700',
    'btn-group': 'inline-flex gap-0.5 [&>*]:rounded-none! [&>*:first-child]:rounded-l-full! [&>*:last-child]:rounded-r-full!',
    // Badge
    badge: 'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-transparent font-medium',
    'badge-neutral': 'bg-stone-100 text-stone-700 dark:bg-stone-800 dark:text-stone-300',
    'badge-primary': 'bg-primary-500/15 text-primary-700 dark:text-primary-300',
    'badge-success': 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
    'badge-warning': 'bg-amber-500/20 text-amber-800 dark:text-amber-300',
    'badge-danger': 'bg-red-500/15 text-red-700 dark:text-red-300',
    // Field (input, select, textarea)
    field: 'block w-full rounded-2xl border bg-stone-100 px-4 py-2.5 text-sm text-stone-900 shadow-inner placeholder:text-stone-400 transition focus:bg-white focus:outline-none focus:ring-4 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-stone-800 dark:text-stone-100 dark:focus:bg-stone-900',
    'field-default': 'border-transparent focus:ring-primary-500/20',
    'field-invalid': 'border-red-400 focus:ring-red-500/20',
    // Card
    card: 'w-full overflow-hidden rounded-3xl bg-white text-stone-900 shadow-xl shadow-stone-900/10 dark:bg-stone-900 dark:text-stone-100 dark:shadow-black/40',
    // Checkbox
    check: 'grid size-[18px] shrink-0 cursor-pointer appearance-none place-content-center rounded-md bg-stone-200 shadow-inner transition before:size-2.5 before:scale-0 before:bg-white before:transition before:[clip-path:polygon(14%_44%,0_65%,50%_100%,100%_16%,80%_0,43%_62%)] checked:bg-primary-600 checked:shadow-md checked:shadow-primary-600/30 checked:before:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-stone-700',
    // Switch: <input type="checkbox" role="switch">
    switch: 'relative h-7 w-12 shrink-0 cursor-pointer appearance-none rounded-full bg-stone-200 shadow-inner transition-colors before:absolute before:left-0.5 before:top-0.5 before:size-6 before:rounded-full before:bg-white before:shadow-md before:transition-transform checked:bg-primary-600 checked:before:translate-x-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-stone-700',
    // Alert
    alert: 'flex w-full gap-3 rounded-2xl p-4 text-sm',
    'alert-info': 'bg-primary-100 text-primary-900 dark:bg-primary-900/40 dark:text-primary-100',
    'alert-success': 'bg-emerald-100 text-emerald-900 dark:bg-emerald-900/40 dark:text-emerald-100',
    'alert-warning': 'bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-100',
    'alert-danger': 'bg-red-100 text-red-900 dark:bg-red-900/40 dark:text-red-100',
    // Breadcrumb
    'crumb-bar': 'inline-flex max-w-full rounded-2xl bg-stone-100 px-4 py-1.5 dark:bg-stone-800',
    // Tabs
    'tabs-list': 'inline-flex gap-1 rounded-2xl bg-stone-100 p-1 dark:bg-stone-800',
    tab: 'rounded-xl px-3.5 py-1.5 text-sm font-medium text-stone-500 transition hover:text-stone-900 aria-selected:bg-white aria-selected:text-stone-900 aria-selected:shadow-md focus-visible:outline-2 focus-visible:outline-primary-500 dark:text-stone-400 dark:hover:text-white dark:aria-selected:bg-stone-700 dark:aria-selected:text-white',
    // Tooltip
    tip: 'pointer-events-none absolute z-10 whitespace-nowrap rounded-full bg-stone-900 px-3 py-1 text-xs text-white opacity-0 shadow-lg transition group-hover:opacity-100 group-focus-within:opacity-100 dark:bg-white dark:text-stone-900',
    // Modal
    modal: 'm-auto w-[min(28rem,calc(100vw-2rem))] rounded-3xl bg-white p-7 text-stone-900 shadow-2xl shadow-stone-900/20 backdrop:bg-stone-950/40 dark:bg-stone-900 dark:text-stone-100',
    // Toast
    toast: 'flex w-80 max-w-full items-start gap-3 rounded-2xl bg-white p-4 text-sm text-stone-900 shadow-xl shadow-stone-900/10 dark:bg-stone-800 dark:text-stone-100',
    // Navbar
    navbar: 'flex w-full items-center gap-4 rounded-full bg-white px-5 py-2.5 shadow-xl shadow-stone-900/10 dark:bg-stone-900',
  },  elevated: {
    btn: `inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-transparent font-medium transition hover:-translate-y-px active:translate-y-0 active:scale-[.98] disabled:pointer-events-none disabled:opacity-50 ${focus}`,
    'btn-primary': 'bg-primary-600 text-white shadow-md shadow-primary-600/30 hover:bg-primary-700',
    'btn-outline': 'bg-white text-stone-900 shadow-sm ring-1 ring-stone-900/10 hover:bg-stone-50 dark:bg-stone-800 dark:text-stone-100 dark:ring-white/10 dark:hover:bg-stone-700',
    'btn-ghost': 'bg-transparent text-primary-600 hover:bg-primary-500/10 dark:text-primary-400',
    'btn-danger': 'bg-red-600 text-white shadow-md shadow-red-600/30 hover:bg-red-700',
    'btn-group': 'inline-flex [&>*]:rounded-none! [&>*:first-child]:rounded-l-xl! [&>*:last-child]:rounded-r-xl! [&>*+*]:-ml-px',
    // Badge
    badge: 'inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-transparent font-medium shadow-sm',
    'badge-neutral': 'bg-white text-stone-700 ring-1 ring-stone-900/10 dark:bg-stone-800 dark:text-stone-300 dark:ring-white/10',
    'badge-primary': 'bg-primary-50 text-primary-700 ring-1 ring-primary-600/20 dark:bg-primary-950 dark:text-primary-300',
    'badge-success': 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20 dark:bg-emerald-950 dark:text-emerald-300',
    'badge-warning': 'bg-amber-50 text-amber-800 ring-1 ring-amber-600/25 dark:bg-amber-950 dark:text-amber-300',
    'badge-danger': 'bg-red-50 text-red-700 ring-1 ring-red-600/20 dark:bg-red-950 dark:text-red-300',
    // Field (input, select, textarea)
    field: 'block w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-stone-900 shadow-sm placeholder:text-stone-400 transition focus:outline-none focus:ring-4 disabled:cursor-not-allowed disabled:opacity-50 read-only:bg-stone-50 dark:bg-stone-800 dark:text-stone-100 dark:read-only:bg-stone-900',
    'field-default': 'border-stone-200 focus:border-primary-500 focus:ring-primary-500/15 dark:border-stone-700',
    'field-invalid': 'border-red-500 focus:border-red-500 focus:ring-red-500/15',
    // Card
    card: 'w-full overflow-hidden rounded-2xl bg-white text-stone-900 shadow-[0_1px_2px_rgb(0_0_0/0.06),0_12px_32px_-8px_rgb(0_0_0/0.16)] ring-1 ring-stone-900/5 dark:bg-stone-800 dark:text-stone-100 dark:shadow-black/50 dark:ring-white/10',
    // Checkbox
    check: 'grid size-4 shrink-0 cursor-pointer appearance-none place-content-center rounded-md border border-stone-300 bg-white shadow-sm transition before:size-2.5 before:scale-0 before:bg-white before:transition before:[clip-path:polygon(14%_44%,0_65%,50%_100%,100%_16%,80%_0,43%_62%)] checked:border-primary-600 checked:bg-primary-600 checked:shadow-primary-600/30 checked:before:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 disabled:cursor-not-allowed disabled:opacity-50 dark:border-stone-600 dark:bg-stone-800',
    // Switch: <input type="checkbox" role="switch">
    switch: 'relative h-6 w-10 shrink-0 cursor-pointer appearance-none rounded-full bg-stone-200 shadow-inner transition-colors before:absolute before:left-0.5 before:top-0.5 before:size-5 before:rounded-full before:bg-white before:shadow-md before:transition-transform checked:bg-primary-600 checked:before:translate-x-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-stone-700',
    // Alert
    alert: 'flex w-full gap-3 rounded-xl border-l-4 bg-white p-4 text-sm text-stone-900 shadow-md shadow-stone-900/5 ring-1 ring-stone-900/5 dark:bg-stone-800 dark:text-stone-100 dark:ring-white/10',
    'alert-info': 'border-l-primary-500 [&_svg]:text-primary-600 dark:[&_svg]:text-primary-400',
    'alert-success': 'border-l-emerald-500 [&_svg]:text-emerald-600 dark:[&_svg]:text-emerald-400',
    'alert-warning': 'border-l-amber-500 [&_svg]:text-amber-600 dark:[&_svg]:text-amber-400',
    'alert-danger': 'border-l-red-500 [&_svg]:text-red-600 dark:[&_svg]:text-red-400',
    // Breadcrumb
    'crumb-bar': 'inline-flex max-w-full rounded-xl bg-white px-4 py-1.5 shadow-sm ring-1 ring-stone-900/5 dark:bg-stone-800 dark:ring-white/10',
    // Tabs
    'tabs-list': 'inline-flex gap-1 rounded-xl bg-stone-100 p-1 shadow-inner dark:bg-stone-900',
    tab: 'rounded-lg px-3.5 py-1.5 text-sm font-medium text-stone-500 transition hover:text-stone-900 aria-selected:bg-white aria-selected:text-stone-900 aria-selected:shadow-md focus-visible:outline-2 focus-visible:outline-primary-500 dark:text-stone-400 dark:hover:text-white dark:aria-selected:bg-stone-700 dark:aria-selected:text-white',
    // Tooltip
    tip: 'pointer-events-none absolute z-10 whitespace-nowrap rounded-lg bg-white px-2.5 py-1 text-xs text-stone-900 opacity-0 shadow-lg ring-1 ring-stone-900/10 transition group-hover:opacity-100 group-focus-within:opacity-100 dark:bg-stone-800 dark:text-stone-100 dark:ring-white/10',
    // Modal
    modal: 'm-auto w-[min(28rem,calc(100vw-2rem))] rounded-2xl bg-white p-6 text-stone-900 shadow-2xl ring-1 ring-stone-900/5 backdrop:bg-stone-950/40 dark:bg-stone-800 dark:text-stone-100 dark:ring-white/10',
    // Toast
    toast: 'flex w-80 max-w-full items-start gap-3 rounded-xl bg-white p-4 text-sm text-stone-900 shadow-xl ring-1 ring-stone-900/5 dark:bg-stone-800 dark:text-stone-100 dark:ring-white/10',
    // Navbar
    navbar: 'flex w-full items-center gap-4 rounded-2xl bg-white px-4 py-2.5 shadow-lg shadow-stone-900/5 ring-1 ring-stone-900/5 dark:bg-stone-800 dark:ring-white/10',
  },
  clay: {
    btn: `inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl border border-transparent font-semibold transition active:translate-y-px disabled:pointer-events-none disabled:opacity-50 ${focus}`,
    'btn-primary': 'bg-primary-600 text-white shadow-[inset_0_-3px_0_rgb(0_0_0/0.2),inset_0_2px_0_rgb(255_255_255/0.2)] hover:bg-primary-700',
    'btn-outline': 'bg-white text-stone-800 shadow-[inset_0_-3px_0_rgb(0_0_0/0.08)] ring-1 ring-stone-200 hover:bg-stone-50 dark:bg-stone-700 dark:text-stone-100 dark:ring-stone-600 dark:hover:bg-stone-600',
    'btn-ghost': 'bg-transparent text-primary-700 hover:bg-primary-100 dark:text-primary-300 dark:hover:bg-primary-900/40',
    'btn-danger': 'bg-red-600 text-white shadow-[inset_0_-3px_0_rgb(0_0_0/0.2),inset_0_2px_0_rgb(255_255_255/0.2)] hover:bg-red-700',
    'btn-group': 'inline-flex gap-1 [&>*]:rounded-none! [&>*:first-child]:rounded-l-2xl! [&>*:last-child]:rounded-r-2xl!',
    // Badge
    badge: 'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-transparent font-semibold shadow-[inset_0_-2px_0_rgb(0_0_0/0.06)]',
    'badge-neutral': 'bg-stone-100 text-stone-700 dark:bg-stone-700 dark:text-stone-200',
    'badge-primary': 'bg-primary-100 text-primary-800 dark:bg-primary-900/60 dark:text-primary-200',
    'badge-success': 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200',
    'badge-warning': 'bg-amber-100 text-amber-900 dark:bg-amber-900/60 dark:text-amber-200',
    'badge-danger': 'bg-red-100 text-red-800 dark:bg-red-900/60 dark:text-red-200',
    // Field (input, select, textarea)
    field: 'block w-full rounded-2xl border bg-white px-4 py-2.5 text-sm text-stone-900 shadow-[inset_0_2px_4px_rgb(0_0_0/0.06)] placeholder:text-stone-400 transition focus:outline-none focus:ring-4 disabled:cursor-not-allowed disabled:opacity-50 read-only:bg-stone-50 dark:bg-stone-800 dark:text-stone-100 dark:read-only:bg-stone-800',
    'field-default': 'border-stone-200 focus:border-primary-400 focus:ring-primary-500/20 dark:border-stone-700',
    'field-invalid': 'border-red-400 focus:border-red-400 focus:ring-red-500/20',
    // Card
    card: 'w-full overflow-hidden rounded-[1.75rem] bg-white text-stone-900 shadow-[inset_0_-4px_0_rgb(0_0_0/0.04),0_14px_30px_-10px_rgb(0_0_0/0.18)] dark:bg-stone-800 dark:text-stone-100 dark:shadow-[inset_0_-4px_0_rgb(0_0_0/0.25),0_14px_30px_-10px_rgb(0_0_0/0.6)]',
    // Checkbox
    check: 'grid size-[18px] shrink-0 cursor-pointer appearance-none place-content-center rounded-lg bg-white shadow-[inset_0_2px_3px_rgb(0_0_0/0.1)] ring-1 ring-stone-300 transition before:size-2.5 before:scale-0 before:bg-white before:transition before:[clip-path:polygon(14%_44%,0_65%,50%_100%,100%_16%,80%_0,43%_62%)] checked:bg-primary-600 checked:shadow-[inset_0_-2px_0_rgb(0_0_0/0.2)] checked:ring-primary-600 checked:before:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-stone-800 dark:ring-stone-600',
    // Switch: <input type="checkbox" role="switch">
    switch: 'relative h-7 w-12 shrink-0 cursor-pointer appearance-none rounded-full bg-stone-200 shadow-[inset_0_2px_4px_rgb(0_0_0/0.15)] transition-colors before:absolute before:left-0.5 before:top-0.5 before:size-6 before:rounded-full before:bg-white before:shadow-[0_2px_4px_rgb(0_0_0/0.25),inset_0_-2px_0_rgb(0_0_0/0.08)] before:transition-transform checked:bg-primary-600 checked:before:translate-x-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-stone-700',
    // Alert
    alert: 'flex w-full gap-3 rounded-2xl p-4 text-sm shadow-[inset_0_-3px_0_rgb(0_0_0/0.05)]',
    'alert-info': 'bg-primary-100 text-primary-900 dark:bg-primary-900/40 dark:text-primary-100',
    'alert-success': 'bg-emerald-100 text-emerald-900 dark:bg-emerald-900/40 dark:text-emerald-100',
    'alert-warning': 'bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-100',
    'alert-danger': 'bg-red-100 text-red-900 dark:bg-red-900/40 dark:text-red-100',
    // Breadcrumb
    'crumb-bar': 'inline-flex max-w-full rounded-full bg-white px-4 py-1.5 shadow-[inset_0_-2px_0_rgb(0_0_0/0.05)] ring-1 ring-stone-200 dark:bg-stone-800 dark:ring-stone-700',
    // Tabs
    'tabs-list': 'inline-flex gap-1 rounded-2xl bg-stone-100 p-1.5 shadow-[inset_0_2px_4px_rgb(0_0_0/0.06)] dark:bg-stone-900',
    tab: 'rounded-xl px-3.5 py-1.5 text-sm font-semibold text-stone-500 transition hover:text-stone-900 aria-selected:bg-white aria-selected:text-stone-900 aria-selected:shadow-[inset_0_-2px_0_rgb(0_0_0/0.06),0_4px_10px_-4px_rgb(0_0_0/0.2)] focus-visible:outline-2 focus-visible:outline-primary-500 dark:text-stone-400 dark:hover:text-white dark:aria-selected:bg-stone-700 dark:aria-selected:text-white',
    // Tooltip
    tip: 'pointer-events-none absolute z-10 whitespace-nowrap rounded-xl bg-stone-900 px-3 py-1 text-xs font-semibold text-white opacity-0 shadow-lg transition group-hover:opacity-100 group-focus-within:opacity-100 dark:bg-white dark:text-stone-900',
    // Modal
    modal: 'm-auto w-[min(28rem,calc(100vw-2rem))] rounded-[1.75rem] bg-white p-7 text-stone-900 shadow-[inset_0_-4px_0_rgb(0_0_0/0.04),0_24px_60px_-12px_rgb(0_0_0/0.3)] backdrop:bg-stone-950/40 dark:bg-stone-800 dark:text-stone-100',
    // Toast
    toast: 'flex w-80 max-w-full items-start gap-3 rounded-2xl bg-white p-4 text-sm text-stone-900 shadow-[inset_0_-3px_0_rgb(0_0_0/0.04),0_12px_28px_-8px_rgb(0_0_0/0.2)] dark:bg-stone-800 dark:text-stone-100',
    // Navbar
    navbar: 'flex w-full items-center gap-4 rounded-[1.5rem] bg-white px-5 py-2.5 shadow-[inset_0_-3px_0_rgb(0_0_0/0.04),0_10px_24px_-10px_rgb(0_0_0/0.18)] dark:bg-stone-800',
  },
  outline: {
    btn: `inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border-[1.5px] bg-transparent font-medium transition active:scale-[.97] disabled:pointer-events-none disabled:opacity-50 ${focus}`,
    'btn-primary': 'border-primary-600 text-primary-700 hover:bg-primary-600 hover:text-white dark:border-primary-400 dark:text-primary-300 dark:hover:bg-primary-400 dark:hover:text-stone-950',
    'btn-outline': 'border-stone-300 text-stone-800 hover:border-stone-900 dark:border-stone-600 dark:text-stone-200 dark:hover:border-stone-200',
    'btn-ghost': 'border-transparent text-primary-700 underline-offset-4 hover:underline dark:text-primary-300',
    'btn-danger': 'border-red-600 text-red-700 hover:bg-red-600 hover:text-white dark:border-red-400 dark:text-red-300 dark:hover:bg-red-400 dark:hover:text-stone-950',
    'btn-group': 'inline-flex [&>*]:rounded-none! [&>*:first-child]:rounded-l-full! [&>*:last-child]:rounded-r-full! [&>*+*]:-ml-[1.5px]',
    // Badge
    badge: 'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border bg-transparent font-medium',
    'badge-neutral': 'border-stone-400 text-stone-700 dark:border-stone-500 dark:text-stone-300',
    'badge-primary': 'border-primary-500 text-primary-700 dark:border-primary-400 dark:text-primary-300',
    'badge-success': 'border-emerald-500 text-emerald-700 dark:border-emerald-400 dark:text-emerald-300',
    'badge-warning': 'border-amber-500 text-amber-800 dark:border-amber-400 dark:text-amber-300',
    'badge-danger': 'border-red-500 text-red-700 dark:border-red-400 dark:text-red-300',
    // Field (input, select, textarea)
    field: 'block w-full rounded-lg border-[1.5px] bg-transparent px-3 py-2 text-sm text-stone-900 placeholder:text-stone-500 transition focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 dark:text-stone-100 dark:placeholder:text-stone-400',
    'field-default': 'border-stone-300 focus:border-primary-600 dark:border-stone-600 dark:focus:border-primary-400',
    'field-invalid': 'border-red-500 focus:border-red-600',
    // Card
    card: 'w-full overflow-hidden rounded-lg border-[1.5px] border-stone-300 bg-transparent text-stone-900 dark:border-stone-700 dark:text-stone-100',
    // Checkbox
    check: 'grid size-4 shrink-0 cursor-pointer appearance-none place-content-center rounded border-[1.5px] border-stone-500 bg-transparent transition before:size-2.5 before:scale-0 before:bg-white before:transition before:[clip-path:polygon(14%_44%,0_65%,50%_100%,100%_16%,80%_0,43%_62%)] checked:border-primary-600 checked:bg-primary-600 checked:before:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 disabled:cursor-not-allowed disabled:opacity-50 dark:border-stone-400',
    // Switch: <input type="checkbox" role="switch">
    switch: 'relative h-6 w-10 shrink-0 cursor-pointer appearance-none rounded-full border-[1.5px] border-stone-500 bg-transparent transition-colors before:absolute before:left-[3px] before:top-[3px] before:size-[15px] before:rounded-full before:bg-stone-500 before:transition before:duration-200 checked:border-primary-600 checked:before:translate-x-4 checked:before:bg-primary-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 disabled:cursor-not-allowed disabled:opacity-50 dark:border-stone-400 dark:before:bg-stone-400 dark:checked:border-primary-400 dark:checked:before:bg-primary-400',
    // Alert
    alert: 'flex w-full gap-3 rounded-lg border-[1.5px] bg-transparent p-4 text-sm text-stone-900 dark:text-stone-100',
    'alert-info': 'border-primary-500 [&_svg]:text-primary-600 dark:border-primary-400 dark:[&_svg]:text-primary-400',
    'alert-success': 'border-emerald-500 [&_svg]:text-emerald-600 dark:border-emerald-400 dark:[&_svg]:text-emerald-400',
    'alert-warning': 'border-amber-500 [&_svg]:text-amber-600 dark:border-amber-400 dark:[&_svg]:text-amber-400',
    'alert-danger': 'border-red-500 [&_svg]:text-red-600 dark:border-red-400 dark:[&_svg]:text-red-400',
    // Breadcrumb
    'crumb-bar': 'inline-flex max-w-full rounded-full border-[1.5px] border-stone-300 px-4 py-1.5 dark:border-stone-700',
    // Tabs
    'tabs-list': 'inline-flex gap-1',
    tab: 'rounded-full border-[1.5px] border-transparent px-3.5 py-1.5 text-sm font-medium text-stone-500 transition hover:text-stone-900 aria-selected:border-primary-600 aria-selected:text-primary-700 focus-visible:outline-2 focus-visible:outline-primary-500 dark:text-stone-400 dark:hover:text-white dark:aria-selected:border-primary-400 dark:aria-selected:text-primary-300',
    // Tooltip
    tip: 'pointer-events-none absolute z-10 whitespace-nowrap rounded-full border-[1.5px] border-stone-900 bg-white px-2.5 py-0.5 text-xs text-stone-900 opacity-0 transition group-hover:opacity-100 group-focus-within:opacity-100 dark:border-stone-100 dark:bg-stone-950 dark:text-stone-100',
    // Modal
    modal: 'm-auto w-[min(28rem,calc(100vw-2rem))] rounded-lg border-[1.5px] border-stone-900 bg-white p-6 text-stone-900 backdrop:bg-stone-950/30 dark:border-stone-200 dark:bg-stone-950 dark:text-stone-100',
    // Toast
    toast: 'flex w-80 max-w-full items-start gap-3 rounded-lg border-[1.5px] border-stone-900 bg-white p-4 text-sm text-stone-900 dark:border-stone-200 dark:bg-stone-950 dark:text-stone-100',
    // Navbar
    navbar: 'flex w-full items-center gap-4 rounded-full border-[1.5px] border-stone-300 px-5 py-2.5 dark:border-stone-700',
  },
  aurora: {
    btn: `inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-transparent font-medium transition hover:brightness-110 active:scale-[.97] disabled:pointer-events-none disabled:opacity-50 ${focus}`,
    'btn-primary': 'bg-gradient-to-br from-primary-600 to-fuchsia-700 text-white shadow-lg shadow-fuchsia-500/25',
    'btn-outline': 'text-stone-900 [background:linear-gradient(#fff,#fff)_padding-box,linear-gradient(135deg,var(--color-primary-400),#e879f9)_border-box] dark:text-stone-100 dark:[background:linear-gradient(#1c1917,#1c1917)_padding-box,linear-gradient(135deg,var(--color-primary-500),#c026d3)_border-box]',
    'btn-ghost': 'bg-transparent text-primary-600 hover:bg-primary-500/10 dark:text-primary-300',
    'btn-danger': 'bg-gradient-to-br from-red-600 to-rose-700 text-white shadow-lg shadow-red-500/25',
    'btn-group': 'inline-flex [&>*]:rounded-none! [&>*:first-child]:rounded-l-xl! [&>*:last-child]:rounded-r-xl! [&>*+*]:-ml-px',
    // Badge
    badge: 'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-transparent font-medium',
    'badge-neutral': 'bg-stone-100 text-stone-700 dark:bg-stone-800 dark:text-stone-300',
    'badge-primary': 'bg-gradient-to-r from-primary-100 to-fuchsia-100 text-primary-800 dark:from-primary-950 dark:to-fuchsia-950 dark:text-primary-200',
    'badge-success': 'bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-800 dark:from-emerald-950 dark:to-teal-950 dark:text-emerald-200',
    'badge-warning': 'bg-gradient-to-r from-amber-100 to-orange-100 text-amber-900 dark:from-amber-950 dark:to-orange-950 dark:text-amber-200',
    'badge-danger': 'bg-gradient-to-r from-red-100 to-rose-100 text-red-800 dark:from-red-950 dark:to-rose-950 dark:text-red-200',
    // Field (input, select, textarea)
    field: 'block w-full rounded-xl border bg-white px-3.5 py-2 text-sm text-stone-900 placeholder:text-stone-400 transition focus:outline-none focus:ring-4 disabled:cursor-not-allowed disabled:opacity-50 read-only:bg-stone-50 dark:bg-stone-900 dark:text-stone-100 dark:read-only:bg-stone-900',
    'field-default': 'border-primary-200 focus:border-fuchsia-400 focus:ring-fuchsia-500/15 dark:border-primary-900 dark:focus:border-fuchsia-500',
    'field-invalid': 'border-red-400 focus:border-red-500 focus:ring-red-500/20',
    // Card
    card: 'w-full overflow-hidden rounded-2xl border border-transparent text-stone-900 shadow-lg shadow-primary-500/10 [background:linear-gradient(#fff,#fff)_padding-box,linear-gradient(135deg,var(--color-primary-300),#f0abfc)_border-box] dark:text-stone-100 dark:[background:linear-gradient(#1c1917,#1c1917)_padding-box,linear-gradient(135deg,var(--color-primary-700),#a21caf)_border-box]',
    // Checkbox
    check: 'grid size-4 shrink-0 cursor-pointer appearance-none place-content-center rounded-md border border-primary-300 bg-white transition before:size-2.5 before:scale-0 before:bg-white before:transition before:[clip-path:polygon(14%_44%,0_65%,50%_100%,100%_16%,80%_0,43%_62%)] checked:border-transparent checked:bg-gradient-to-br checked:from-primary-600 checked:to-fuchsia-700 checked:before:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 disabled:cursor-not-allowed disabled:opacity-50 dark:border-primary-800 dark:bg-stone-900',
    // Switch: <input type="checkbox" role="switch">
    switch: 'relative h-6 w-10 shrink-0 cursor-pointer appearance-none rounded-full bg-stone-300 transition-colors before:absolute before:left-0.5 before:top-0.5 before:size-5 before:rounded-full before:bg-white before:shadow before:transition-transform checked:bg-gradient-to-r checked:from-primary-600 checked:to-fuchsia-700 checked:before:translate-x-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-stone-700',
    // Alert
    alert: 'flex w-full gap-3 rounded-xl border p-4 text-sm',
    'alert-info': 'border-primary-200 bg-gradient-to-br from-primary-50 to-fuchsia-50 text-primary-950 dark:border-primary-900 dark:from-primary-950/60 dark:to-fuchsia-950/40 dark:text-primary-50',
    'alert-success': 'border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50 text-emerald-950 dark:border-emerald-900 dark:from-emerald-950/60 dark:to-teal-950/40 dark:text-emerald-50',
    'alert-warning': 'border-amber-200 bg-gradient-to-br from-amber-50 to-orange-50 text-amber-950 dark:border-amber-900 dark:from-amber-950/60 dark:to-orange-950/40 dark:text-amber-50',
    'alert-danger': 'border-red-200 bg-gradient-to-br from-red-50 to-rose-50 text-red-950 dark:border-red-900 dark:from-red-950/60 dark:to-rose-950/40 dark:text-red-50',
    // Breadcrumb
    'crumb-bar': 'inline-flex max-w-full rounded-full bg-gradient-to-r from-primary-50 to-fuchsia-50 px-4 py-1.5 dark:from-primary-950/60 dark:to-fuchsia-950/40',
    // Tabs
    'tabs-list': 'inline-flex gap-1 rounded-xl bg-stone-100 p-1 dark:bg-stone-800',
    tab: 'rounded-lg px-3.5 py-1.5 text-sm font-medium text-stone-500 transition hover:text-stone-900 aria-selected:bg-gradient-to-br aria-selected:from-primary-600 aria-selected:to-fuchsia-700 aria-selected:text-white aria-selected:shadow-md focus-visible:outline-2 focus-visible:outline-primary-500 dark:text-stone-400 dark:hover:text-white',
    // Tooltip
    tip: 'pointer-events-none absolute z-10 whitespace-nowrap rounded-lg bg-gradient-to-br from-primary-600 to-fuchsia-700 px-2.5 py-1 text-xs text-white opacity-0 shadow-lg transition group-hover:opacity-100 group-focus-within:opacity-100',
    // Modal
    modal: 'm-auto w-[min(28rem,calc(100vw-2rem))] rounded-2xl border border-transparent p-6 text-stone-900 shadow-2xl [background:linear-gradient(#fff,#fff)_padding-box,linear-gradient(135deg,var(--color-primary-300),#f0abfc)_border-box] backdrop:bg-stone-950/40 dark:text-stone-100 dark:[background:linear-gradient(#1c1917,#1c1917)_padding-box,linear-gradient(135deg,var(--color-primary-700),#a21caf)_border-box]',
    // Toast
    toast: 'flex w-80 max-w-full items-start gap-3 rounded-xl border border-transparent p-4 text-sm text-stone-900 shadow-xl [background:linear-gradient(#fff,#fff)_padding-box,linear-gradient(135deg,var(--color-primary-300),#f0abfc)_border-box] dark:text-stone-100 dark:[background:linear-gradient(#1c1917,#1c1917)_padding-box,linear-gradient(135deg,var(--color-primary-700),#a21caf)_border-box]',
    // Navbar
    navbar: 'flex w-full items-center gap-4 rounded-2xl border border-transparent px-4 py-2.5 shadow-lg shadow-primary-500/10 [background:linear-gradient(#fff,#fff)_padding-box,linear-gradient(135deg,var(--color-primary-300),#f0abfc)_border-box] dark:[background:linear-gradient(#1c1917,#1c1917)_padding-box,linear-gradient(135deg,var(--color-primary-700),#a21caf)_border-box]',
  },
};

/** Tamaños: iguales en los tres estilos. */
const sizes: Recipe = {
  'tab-panel': 'pt-4 text-sm text-stone-600 dark:text-stone-300',
  'btn-sm': 'h-8 px-3 text-xs',
  'btn-md': 'h-10 px-4 text-sm',
  'btn-lg': 'h-12 px-6 text-base',
  'btn-icon': 'size-10 p-0',
  'badge-sm': 'px-2 py-0.5 text-[11px]',
  'badge-md': 'px-2.5 py-0.5 text-xs',
  label: 'mb-1.5 block text-sm font-medium text-stone-900 dark:text-stone-100',
  hint: 'mt-1.5 block text-xs text-stone-500 dark:text-stone-400',
  'hint-error': 'mt-1.5 block text-xs text-red-600 dark:text-red-400',
  'card-body': 'p-5',
  'card-title': 'text-base font-semibold',
  'card-text': 'mt-1 text-sm text-stone-500 dark:text-stone-400',
  'check-label': 'flex cursor-pointer items-center gap-2.5 text-sm text-stone-900 dark:text-stone-100',
  muted: 'text-sm text-stone-500 dark:text-stone-400',
  'alert-icon': 'mt-px size-5 shrink-0',
  'alert-title': 'font-medium',
  'alert-text': 'mt-0.5 opacity-80',
  crumb: 'flex flex-wrap items-center gap-1.5 text-sm text-stone-500 dark:text-stone-400',
  'crumb-link': 'transition hover:text-stone-900 dark:hover:text-stone-100',
  'crumb-current': 'font-medium text-stone-900 dark:text-stone-100',
  'tip-top': 'bottom-full left-1/2 mb-2 -translate-x-1/2',
  'tip-bottom': 'top-full left-1/2 mt-2 -translate-x-1/2',
  'tip-right': 'left-full top-1/2 ml-2 -translate-y-1/2',
  'modal-title': 'text-lg font-semibold',
  'modal-text': 'mt-2 text-sm text-stone-500 dark:text-stone-400',
  'modal-actions': 'mt-6 flex justify-end gap-2',
  'nav-link': 'text-sm text-stone-500 transition hover:text-stone-900 aria-[current=page]:font-medium aria-[current=page]:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100 dark:aria-[current=page]:text-stone-100',
  'nav-brand': 'flex items-center gap-2 text-sm font-semibold text-stone-900 dark:text-stone-100',
};
for (const s of STYLES) Object.assign(recipes[s], sizes);

const TOKEN = /\bui:([a-z0-9-]+)/g;

/** Sustituye las fichas `ui:…` por las clases del estilo. Lanza error si falta alguna. */
export function resolveTokens(html: string, style: Style): string {
  return html.replace(/(class|className)="([^"]*)"/g, (_, attr: string, cls: string) => {
    const out = cls.replace(TOKEN, (_m, name: string) => {
      const value = recipes[style][name];
      if (value === undefined) throw new Error(`Falta la ficha "ui:${name}" en el estilo ${style}`);
      return value;
    });
    return `${attr}="${out.replace(/\s+/g, ' ').trim()}"`;
  });
}
