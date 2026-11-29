/**
 * Lee el registro de componentes.
 * Cada componente tiene dos archivos en /registry:
 *   <slug>.json  → { name, category, description, icon, groups: [{ id, title, description }] }
 *   <slug>.html  → variantes:
 *     <variant id="primary" name="Primary" group="variants">
 *       <button class="ui:btn ui:btn-md ui:btn-primary">Get started</button>
 *     </variant>
 *   Componentes con comportamiento: dentro de la variante pueden ir bloques
 *   <preview>…</preview> (lo que se ve; usa data-demo para la interacción en la web),
 *   <react>…</react>, <vue>…</vue> y <html>…</html> (código que se copia).
 *   Si falta alguno, se genera a partir de la vista previa. Las fichas ui: valen en todos.
 *   Marcas opcionales tras group: `wide` (dos columnas en móvil), `tall` (dos filas) `xtall` (tres filas, para formularios) y `full` (dos columnas siempre).
 */
import { STYLES, resolveTokens, type Style } from './styles';
import { dedent, toPascal, toReact, toVue } from './codegen';

export const CATEGORIES = [
  { id: 'basics', title: 'Basics' },
  { id: 'forms', title: 'Forms' },
  { id: 'navigation', title: 'Navigation' },
  { id: 'feedback', title: 'Feedback' },
  { id: 'data', title: 'Data display' },
  { id: 'marketing', title: 'Marketing' },
  { id: 'blocks', title: 'Blocks' },
] as const;
export type CategoryId = (typeof CATEGORIES)[number]['id'];

export interface Group { id: string; title: string; description: string }
export interface Code { html: string; react: string; vue: string }
export interface Variant {
  id: string; name: string; group: string; wide: boolean; tall: boolean; xtall: boolean; full: boolean;
  preview: Record<Style, string>;
  code: Record<Style, Code>;
}
export interface Component {
  slug: string; name: string; category: CategoryId; description: string; icon: string;
  order: number; groups: Group[]; variants: Variant[];
  /** Tiene comportamiento propio (bloques <react>/<vue>/<html>) */
  interactive: boolean;
  /** Variante que se muestra como portada en el catálogo (por defecto, la primera) */
  cover?: string;
  /** Fecha en que se añadió (AAAA-MM-DD). Marca el componente como «nuevo» 30 días. */
  added?: string;
}

const metas = import.meta.glob<{ default: Omit<Component, 'slug' | 'variants'> }>('/registry/*.json', { eager: true });
const sources = import.meta.glob<string>('/registry/*.html', { eager: true, query: '?raw', import: 'default' });

const VARIANT = /<variant id="([^"]+)" name="([^"]+)" group="([^"]+)"((?: (?:wide|xtall|tall|full))*)>\n([\s\S]*?)\n<\/variant>/g;

function parse(slug: string, meta: Omit<Component, 'slug' | 'variants'>, src: string): Component {
  const variants: Variant[] = [];
  for (const m of src.matchAll(VARIANT)) {
    const [, id, name, group, flags, body] = m;
    if (!meta.groups.some((g) => g.id === group)) throw new Error(`${slug}/${id}: el grupo "${group}" no existe en ${slug}.json`);
    const block = (tag: string) => body.match(new RegExp(`<${tag}>\\n([\\s\\S]*?)\\n</${tag}>`))?.[1];
    const raw = dedent(block('preview') ?? body);
    const own = { react: block('react'), vue: block('vue'), html: block('html') };
    const preview = {} as Record<Style, string>;
    const code = {} as Record<Style, Code>;
    for (const s of STYLES) {
      const html = resolveTokens(raw, s);
      preview[s] = html;
      code[s] = {
        html: own.html ? resolveTokens(dedent(own.html), s) : html,
        react: own.react ? resolveTokens(dedent(own.react), s) + '\n' : toReact(html, toPascal(`${meta.name} ${name}`)),
        vue: own.vue ? resolveTokens(dedent(own.vue), s) + '\n' : toVue(html),
      };
    }
    variants.push({ id, name, group, wide: flags.includes('wide'), tall: / tall\b/.test(flags), xtall: flags.includes('xtall'), full: flags.includes('full'), preview, code });
  }
  if (!variants.length) throw new Error(`${slug}.html no tiene variantes`);
  return { slug, ...meta, variants, interactive: /<react>/.test(src) };
}

export const components: Component[] = Object.entries(metas)
  .map(([path, mod]) => {
    const slug = path.split('/').pop()!.replace('.json', '');
    const src = sources[`/registry/${slug}.html`];
    if (!src) throw new Error(`Falta registry/${slug}.html`);
    return parse(slug, mod.default, src);
  })
  .sort((a, b) => CATEGORIES.findIndex((c) => c.id === a.category) - CATEGORIES.findIndex((c) => c.id === b.category) || a.order - b.order);

export const byCategory = CATEGORIES.map((c) => ({ ...c, items: components.filter((x) => x.category === c.id) }));

/** true si el componente se añadió hace 30 días o menos. */
export const isNew = (c: Component) => !!c.added && Date.now() - new Date(c.added).getTime() <= 30 * 864e5;
