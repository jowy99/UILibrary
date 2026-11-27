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
export const STYLES = ['minimal', 'glass', 'soft'] as const;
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
  },
  glass: {
    btn: `inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl border font-medium backdrop-blur-md transition active:scale-[.97] disabled:pointer-events-none disabled:opacity-50 ${focus}`,
    'btn-primary': 'border-white/30 bg-primary-600/85 text-white shadow-lg shadow-primary-500/40 hover:bg-primary-600',
    'btn-outline': 'border-white/70 bg-white/50 text-stone-900 shadow-sm hover:bg-white/70 dark:border-white/15 dark:bg-white/5 dark:text-stone-100 dark:hover:bg-white/10',
    'btn-ghost': 'border-transparent bg-transparent text-primary-600 hover:bg-white/40 dark:text-primary-300 dark:hover:bg-white/10',
    'btn-danger': 'border-white/30 bg-red-600/85 text-white shadow-lg shadow-red-500/40 hover:bg-red-600',
    'btn-group': 'inline-flex [&>*]:rounded-none! [&>*:first-child]:rounded-l-2xl! [&>*:last-child]:rounded-r-2xl! [&>*+*]:-ml-px',
  },
  soft: {
    btn: `inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-transparent font-medium transition active:scale-[.97] disabled:pointer-events-none disabled:opacity-50 ${focus}`,
    'btn-primary': 'bg-primary-600 text-white shadow-lg shadow-primary-600/30 hover:bg-primary-700',
    'btn-outline': 'bg-stone-100 text-stone-900 hover:bg-stone-200 dark:bg-stone-800 dark:text-stone-100 dark:hover:bg-stone-700',
    'btn-ghost': 'bg-transparent text-primary-600 hover:bg-primary-500/10 dark:text-primary-400',
    'btn-danger': 'bg-red-600 text-white shadow-lg shadow-red-600/30 hover:bg-red-700',
    'btn-group': 'inline-flex gap-0.5 [&>*]:rounded-none! [&>*:first-child]:rounded-l-full! [&>*:last-child]:rounded-r-full!',
  },
};

/** Tamaños: iguales en los tres estilos. */
const sizes: Recipe = {
  'btn-sm': 'h-8 px-3 text-xs',
  'btn-md': 'h-10 px-4 text-sm',
  'btn-lg': 'h-12 px-6 text-base',
  'btn-icon': 'size-10 p-0',
};
for (const s of STYLES) Object.assign(recipes[s], sizes);

const TOKEN = /\bui:([a-z0-9-]+)/g;

/** Sustituye las fichas `ui:…` por las clases del estilo. Lanza error si falta alguna. */
export function resolveTokens(html: string, style: Style): string {
  return html.replace(/class="([^"]*)"/g, (_, cls: string) => {
    const out = cls.replace(TOKEN, (_m, name: string) => {
      const value = recipes[style][name];
      if (value === undefined) throw new Error(`Falta la ficha "ui:${name}" en el estilo ${style}`);
      return value;
    });
    return `class="${out.replace(/\s+/g, ' ').trim()}"`;
  });
}
