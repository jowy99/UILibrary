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


  // Docs (rediseño)
  'docs.onThisPage': 'On this page',
  'docs.prev': 'Previous',
  'docs.next': 'Next',
  'intro.sub': 'What UILibrary is and how to use it.',
  'intro.what.h': 'What it is',
  'intro.what.p': 'UILibrary is a collection of components you copy into your own project. There is nothing to install from npm: the code is yours to change.',
  'intro.styles.h': 'Three styles',
  'intro.styles.p': 'Every component comes in Minimal, Glass and Soft, and works with any color. Switch them in the bar at the bottom; the previews and the code follow.',
  'intro.fw.h': 'Any framework',
  'intro.fw.p': 'Copy as React, Vue or plain HTML. All versions use the same Tailwind CSS classes.',
  'inst.sub': 'Set up Tailwind CSS once, then copy any component.',
  'inst.s1.h': 'Install Tailwind CSS v4',
  'inst.s1.p': 'Add Tailwind and its Vite plugin.',
  'inst.s1.vite': 'Then add the plugin to vite.config.ts:',
  'inst.s2.h': 'Add your theme',
  'inst.s2.before': 'Paste this into your main CSS file. Get the full theme, with your color, on the',
  'inst.s2.after': 'page.',
  'inst.s3.h': 'Copy a component',
  'inst.s3.p': 'Open any component, choose React, Vue or HTML in “Copy as” and press Copy.',
  'theme.sub': 'Your color as a Tailwind theme. Pick it here or in the bar at the bottom.',
  'theme.pick.h': 'Pick your color',
  'theme.pick.p': 'Move the slider or use the colors in the bar. The palette, the examples and the code update together.',
  'theme.hue': 'Hue',
  'theme.preview': 'Your components with this color',
  'theme.code.h': 'Copy the theme',
  'theme.code.p': 'Paste this into your main CSS file, after @import "tailwindcss". Components use primary-50 … primary-950.',
  'theme.dark': 'Dark mode uses the class strategy: add the dark class to <html>.',
  'sample.save': 'Save',
  'sample.new': 'New',
  'foot.docs': 'Docs',
  'foot.project': 'Project',
  'detail.mobile': 'Mobile',
  'theme.radius': 'Corners',
  'radius.sharp': 'Sharp',
  'radius.normal': 'Normal',
  'radius.round': 'Round',
  'keys.title': 'Keyboard shortcuts',
  'keys.search': 'Search',
  'keys.prevnext': 'Previous / next component',
  'keys.copy': 'Copy the focused variant',
  'keys.dark': 'Light / dark',
  'keys.help': 'Show this help',
  'fav.title': 'Favorites',
  'fav.lead': 'Variants you starred. They are saved in this browser.',
  'fav.empty': 'No favorites yet. Star a variant to keep it here.',
  'comp.fav': 'Add {name} to favorites',
  'comp.copyLink': 'Copy link to {name}',
  'comp.linkWord': 'link',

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

  'docs.onThisPage': 'En esta página',
  'docs.prev': 'Anterior',
  'docs.next': 'Siguiente',
  'intro.sub': 'Qué es UILibrary y cómo usarla.',
  'intro.what.h': 'Qué es',
  'intro.what.p': 'UILibrary es una colección de componentes que copias en tu propio proyecto. No hay nada que instalar desde npm: el código es tuyo para cambiarlo.',
  'intro.styles.h': 'Tres estilos',
  'intro.styles.p': 'Cada componente viene en Minimal, Glass y Soft, y funciona con cualquier color. Cámbialos en la barra de abajo; las vistas previas y el código te siguen.',
  'intro.fw.h': 'Cualquier framework',
  'intro.fw.p': 'Copia en React, Vue o HTML. Todas las versiones usan las mismas clases de Tailwind CSS.',
  'inst.sub': 'Configura Tailwind CSS una vez y copia cualquier componente.',
  'inst.s1.h': 'Instala Tailwind CSS v4',
  'inst.s1.p': 'Añade Tailwind y su plugin de Vite.',
  'inst.s1.vite': 'Después, añade el plugin a vite.config.ts:',
  'inst.s2.h': 'Añade tu tema',
  'inst.s2.before': 'Pega esto en tu archivo CSS principal. Consigue el tema completo, con tu color, en la página',
  'inst.s2.after': '.',
  'inst.s3.h': 'Copia un componente',
  'inst.s3.p': 'Abre cualquier componente, elige React, Vue o HTML en «Copiar como» y pulsa Copiar.',
  'theme.sub': 'Tu color como tema de Tailwind. Elígelo aquí o en la barra de abajo.',
  'theme.pick.h': 'Elige tu color',
  'theme.pick.p': 'Mueve el control o usa los colores de la barra. La paleta, los ejemplos y el código cambian a la vez.',
  'theme.hue': 'Tono',
  'theme.preview': 'Tus componentes con este color',
  'theme.code.h': 'Copia el tema',
  'theme.code.p': 'Pega esto en tu archivo CSS principal, después de @import "tailwindcss". Los componentes usan primary-50 … primary-950.',
  'theme.dark': 'El modo oscuro usa la estrategia de clase: añade la clase dark a <html>.',
  'sample.save': 'Guardar',
  'sample.new': 'Nuevo',
  'foot.docs': 'Docs',
  'foot.project': 'Proyecto',
  'detail.mobile': 'Móvil',
  'theme.radius': 'Esquinas',
  'radius.sharp': 'Rectas',
  'radius.normal': 'Normales',
  'radius.round': 'Redondas',
  'keys.title': 'Atajos de teclado',
  'keys.search': 'Buscar',
  'keys.prevnext': 'Componente anterior / siguiente',
  'keys.copy': 'Copiar la variante enfocada',
  'keys.dark': 'Claro / oscuro',
  'keys.help': 'Ver esta ayuda',
  'fav.title': 'Favoritos',
  'fav.lead': 'Las variantes que has marcado. Se guardan en este navegador.',
  'fav.empty': 'Aún no hay favoritos. Marca una variante con la estrella para tenerla aquí.',
  'comp.fav': 'Añadir {name} a favoritos',
  'comp.copyLink': 'Copiar enlace a {name}',
  'comp.linkWord': 'enlace',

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
