// Idiomas de la web. Inglés en la raíz, español bajo /es.
// Los textos de ejemplo dentro de los componentes y el código copiable siguen en inglés.
export type Lang = 'en' | 'es';

export function getLang(url: URL): Lang {
  return /^\/es(\/|$)/.test(url.pathname) ? 'es' : 'en';
}

/** Quita el prefijo /es de una ruta. */
export function stripLang(path: string): string {
  return path.replace(/^\/es(?=\/|$)/, '') || '/';
}

/** Pone el prefijo del idioma a un enlace interno («/components» → «/es/components»). */
export function localize(lang: Lang, href: string): string {
  if (lang === 'en' || !href.startsWith('/')) return href;
  return href === '/' ? '/es/' : '/es' + href;
}

/** La misma página en el otro idioma. */
export function switchTo(url: URL, lang: Lang): string {
  return localize(lang, stripLang(url.pathname));
}

const en = {
  'meta.description': 'Copy-paste components for React, Vue and HTML. Three styles, any color.',
  'lang.other': 'Español',
  'lang.label': 'Language',

  // Cabecera y menú
  'search.button': 'Search components…',
  'search.short': 'Search',
  'nav.components': 'Components',
  'nav.sidebar': 'Components (sidebar)',
  'nav.breadcrumb': 'Breadcrumb',
  'side.filterLabel': 'Filter components',
  'side.filter': 'Filter…',
  'side.start': 'Getting started',
  'side.empty': 'No components found.',
  'doc.introduction': 'Introduction',
  'doc.installation': 'Installation',
  'doc.theming': 'Theming',
  'cat.basics': 'Basics',
  'cat.forms': 'Forms',
  'cat.navigation': 'Navigation',
  'cat.feedback': 'Feedback',

  // Barra de apariencia
  'dock.label': 'Appearance',
  'dock.style': 'Style',
  'dock.color': 'Color',
  'color.indigo': 'Indigo',
  'color.ocean': 'Ocean',
  'color.teal': 'Teal',
  'color.emerald': 'Emerald',
  'color.amber': 'Amber',
  'color.rose': 'Rose',
  'color.grape': 'Grape',
  'color.graphite': 'Graphite',
  'color.custom': 'Custom color',
  'color.saved': 'Saved colors',
  'color.save': 'Save this color',
  'dark.toggle': 'Toggle dark mode',

  // Diálogos y avisos
  'search.label': 'Search components',
  'copied': 'Copied',
  'detail.close': 'Close',
  'detail.framework': 'Framework',
  'detail.copy': 'Copy code',

  // Portada
  'home.title': 'UILibrary · Copy. Paste. Ship.',
  'home.h1': 'Copy. Paste. Ship.',
  'home.lead': 'Accessible components for React, Vue and plain HTML. Pick a style and a color, then copy code that already matches.',
  'home.browse': 'Browse components',
  'home.quick': 'Quick access',
  'home.quickLead': 'Jump straight to a group or a component.',
  'home.browseGroup': 'Browse {group} →',
  'home.all': 'All components',
  'home.blurb.basics': 'Buttons, badges, inputs and cards.',
  'home.blurb.forms': 'Selects, checkboxes, switches and full forms.',
  'home.blurb.navigation': 'Navbars, tabs and breadcrumbs.',
  'home.blurb.feedback': 'Alerts, modals, toasts and tooltips.',
  'home.f1.title': 'Any framework',
  'home.f1.text': 'Copy as React, Vue or HTML. Same markup, same classes.',
  'home.f2.title': 'Three styles',
  'home.f2.text': 'Minimal, Glass and Soft. Switch and the whole library follows.',
  'home.f3.title': 'Your colors',
  'home.f3.text': 'Pick any color, save your favourites. The code uses it.',

  // Catálogo
  'cat.title': 'Components · UILibrary',
  'cat.lead': 'Every component, live. Search, filter and open any of them for its code.',
  'cat.search': 'Search by name or use…',
  'cat.category': 'Category',
  'cat.all': 'All',
  'cat.type': 'Type',
  'cat.any': 'Any',
  'cat.static': 'Static',
  'cat.interactive': 'Interactive',
  'cat.sort': 'Sort',
  'cat.sortCategory': 'Category',
  'cat.sortAz': 'A–Z',
  'cat.sortVariants': 'Most variants',
  'cat.variant': 'variant',
  'cat.variants': 'variants',
  'cat.none': 'No components match.',
  'cat.clear': 'Clear filters',
  'cat.count': '{shown} of {total} components',
  'home.badge': '{n} components · 3 styles · React, Vue & HTML',

  // Página de componente
  'comp.copyAs': 'Copy as',
  'comp.groups': 'Groups',
  'comp.all': 'All',
  'comp.copyCode': 'Copy {name} code',

  // Avisos del navegador
  'toast.copied': 'Copied {what}',
  'toast.colorSaved': 'Color saved',
  'color.savedN': 'Saved color {n}',
  'color.savedHint': 'Saved color — Shift+click to remove',

  // Docs
  'docs.crumb': 'Docs',
  'docs.copy': 'Copy',
  'docs.copied': 'Copied ✓',
  'search.none': 'No results',

  // 404
  'nf.title': 'Page not found · UILibrary',
  'nf.h1': 'Page not found',
  'nf.text': 'The page you are looking for does not exist or has moved.',
  'nf.search': 'Search components',
} as const;

export type Key = keyof typeof en;

const es: Record<Key, string> = {
  'meta.description': 'Componentes para copiar y pegar en React, Vue y HTML. Tres estilos y cualquier color.',
  'lang.other': 'English',
  'lang.label': 'Idioma',

  'search.button': 'Buscar componentes…',
  'search.short': 'Buscar',
  'nav.components': 'Componentes',
  'nav.sidebar': 'Componentes (menú lateral)',
  'nav.breadcrumb': 'Ruta de navegación',
  'side.filterLabel': 'Filtrar componentes',
  'side.filter': 'Filtrar…',
  'side.start': 'Primeros pasos',
  'side.empty': 'No hay componentes.',
  'doc.introduction': 'Introducción',
  'doc.installation': 'Instalación',
  'doc.theming': 'Temas',
  'cat.basics': 'Básicos',
  'cat.forms': 'Formularios',
  'cat.navigation': 'Navegación',
  'cat.feedback': 'Avisos',

  'dock.label': 'Apariencia',
  'dock.style': 'Estilo',
  'dock.color': 'Color',
  'color.indigo': 'Índigo',
  'color.ocean': 'Océano',
  'color.teal': 'Verde azulado',
  'color.emerald': 'Esmeralda',
  'color.amber': 'Ámbar',
  'color.rose': 'Rosa',
  'color.grape': 'Uva',
  'color.graphite': 'Grafito',
  'color.custom': 'Color propio',
  'color.saved': 'Colores guardados',
  'color.save': 'Guardar este color',
  'dark.toggle': 'Cambiar modo oscuro',

  'search.label': 'Buscar componentes',
  'copied': 'Copiado',
  'detail.close': 'Cerrar',
  'detail.framework': 'Framework',
  'detail.copy': 'Copiar código',

  'home.title': 'UILibrary · Copia. Pega. Publica.',
  'home.h1': 'Copia. Pega. Publica.',
  'home.lead': 'Componentes accesibles para React, Vue y HTML. Elige un estilo y un color, y copia código que ya encaja.',
  'home.browse': 'Ver componentes',
  'home.quick': 'Accesos rápidos',
  'home.quickLead': 'Ve directo a un grupo o a un componente.',
  'home.browseGroup': 'Ver {group} →',
  'home.all': 'Todos los componentes',
  'home.blurb.basics': 'Botones, insignias, campos y tarjetas.',
  'home.blurb.forms': 'Desplegables, casillas, interruptores y formularios completos.',
  'home.blurb.navigation': 'Barras de navegación, pestañas y rutas.',
  'home.blurb.feedback': 'Alertas, ventanas, avisos y descripciones emergentes.',
  'home.f1.title': 'Cualquier framework',
  'home.f1.text': 'Copia en React, Vue o HTML. Mismo marcado, mismas clases.',
  'home.f2.title': 'Tres estilos',
  'home.f2.text': 'Minimal, Glass y Soft. Cambia y toda la biblioteca te sigue.',
  'home.f3.title': 'Tus colores',
  'home.f3.text': 'Elige cualquier color y guarda tus favoritos. El código lo usa.',

  'cat.title': 'Componentes · UILibrary',
  'cat.lead': 'Todos los componentes, en vivo. Busca, filtra y abre cualquiera para ver su código.',
  'cat.search': 'Busca por nombre o uso…',
  'cat.category': 'Categoría',
  'cat.all': 'Todos',
  'cat.type': 'Tipo',
  'cat.any': 'Cualquiera',
  'cat.static': 'Estáticos',
  'cat.interactive': 'Interactivos',
  'cat.sort': 'Orden',
  'cat.sortCategory': 'Categoría',
  'cat.sortAz': 'A–Z',
  'cat.sortVariants': 'Más variantes',
  'cat.variant': 'variante',
  'cat.variants': 'variantes',
  'cat.none': 'Ningún componente coincide.',
  'cat.clear': 'Quitar filtros',
  'cat.count': '{shown} de {total} componentes',
  'home.badge': '{n} componentes · 3 estilos · React, Vue y HTML',

  'comp.copyAs': 'Copiar como',
  'comp.groups': 'Grupos',
  'comp.all': 'Todas',
  'comp.copyCode': 'Copiar código de {name}',

  'toast.copied': 'Copiado: {what}',
  'toast.colorSaved': 'Color guardado',
  'color.savedN': 'Color guardado {n}',
  'color.savedHint': 'Color guardado; Mayús+clic para quitarlo',

  'docs.crumb': 'Docs',
  'docs.copy': 'Copiar',
  'docs.copied': 'Copiado ✓',
  'search.none': 'Sin resultados',

  'nf.title': 'Página no encontrada · UILibrary',
  'nf.h1': 'Página no encontrada',
  'nf.text': 'La página que buscas no existe o ha cambiado de sitio.',
  'nf.search': 'Buscar componentes',
};

const dict: Record<Lang, Record<Key, string>> = { en, es };

/** t('home.browseGroup', { group: 'Forms' }) */
export function useT(lang: Lang) {
  return (key: Key, vars: Record<string, string | number> = {}) =>
    dict[lang][key].replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? `{${k}}`));
}
