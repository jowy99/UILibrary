/**
 * Interacción de las vistas previas en la web (no se copia: el código copiable
 * de cada componente lleva la suya). Funciona por delegación, así sirve igual
 * en las tarjetas y en la ventana de detalle, que clona el HTML.
 *
 *   data-demo="tabs"   role=tablist con role=tab + role=tabpanel hermanos (por orden)
 *   data-demo="dialog" un botón [data-open] abre el <dialog> del mismo bloque; [data-close] lo cierra
 *   data-demo="toast"  un botón [data-open] muestra el [data-toast] del bloque unos segundos
 *   data-demo="menu"   un botón [aria-expanded] muestra u oculta el [data-menu] del bloque
 */
function tabsSelect(root: Element, index: number, focus = false) {
  const tabs = [...root.querySelectorAll<HTMLElement>('[role="tab"]')];
  const panels = [...root.querySelectorAll<HTMLElement>('[role="tabpanel"]')];
  tabs.forEach((t, i) => { t.setAttribute('aria-selected', String(i === index)); t.tabIndex = i === index ? 0 : -1; });
  panels.forEach((p, i) => { p.hidden = i !== index; });
  if (focus) tabs[index]?.focus();
}

document.addEventListener('click', (e) => {
  const t = e.target as Element;
  const demo = t.closest<HTMLElement>('[data-demo]');
  if (!demo) return;
  const kind = demo.dataset.demo;
  if (kind === 'tabs') {
    const tab = t.closest('[role="tab"]');
    if (tab) tabsSelect(demo, [...demo.querySelectorAll('[role="tab"]')].indexOf(tab));
  } else if (kind === 'dialog') {
    const dialog = demo.querySelector('dialog');
    if (t.closest('[data-open]')) dialog?.showModal();
    else if (t.closest('[data-close]') || t === dialog) dialog?.close();
  } else if (kind === 'toast') {
    if (!t.closest('[data-open]')) return;
    const toast = demo.querySelector<HTMLElement>('[data-toast]');
    if (!toast) return;
    toast.hidden = false;
    clearTimeout(Number(toast.dataset.timer));
    toast.dataset.timer = String(window.setTimeout(() => { toast.hidden = true; }, 3000));
  } else if (kind === 'menu') {
    const btn = t.closest<HTMLElement>('[aria-expanded]');
    const menu = demo.querySelector<HTMLElement>('[data-menu]');
    if (!btn || !menu) return;
    const open = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', String(open));
    menu.hidden = !open;
  }
});

document.addEventListener('keydown', (e) => {
  const tab = (e.target as Element).closest?.('[data-demo="tabs"] [role="tab"]');
  if (!tab) return;
  const root = tab.closest('[data-demo="tabs"]')!;
  const tabs = [...root.querySelectorAll('[role="tab"]')];
  const i = tabs.indexOf(tab);
  const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
  if (next === undefined) return;
  e.preventDefault();
  tabsSelect(root, (next + tabs.length) % tabs.length, true);
});
