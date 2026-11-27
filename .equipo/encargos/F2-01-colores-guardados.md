# F2-01 · Guardar colores propios en la barra flotante

Toca SOLO: `src/components/Dock.astro`, `src/scripts/site.ts`, `src/styles/site.css`
Lee como mucho: esos 3 archivos (de `site.css` solo las líneas que contienen `swatch`).
Tu respuesta final, en español de España. Textos visibles en inglés, exactamente como aquí.

## Ya decidido (no lo cambies)

Comportamiento: la persona elige un color (de la paleta o con el selector libre) y pulsa el botón «guardar». El color se añade a «sus colores», que aparecen como círculos extra en la barra, se guardan en `localStorage` con la clave `ui:saved` (JSON: lista de `{ "h": "277", "c": "1" }`, máximo 6, sin duplicados; si ya hay 6, se quita el más antiguo) y siguen ahí al volver. Pulsar uno lo aplica. Mayúsculas + clic sobre uno lo borra.

### 1 · `src/components/Dock.astro`
Dentro del `<div class="flex items-center gap-2" role="group" aria-label="Color">`, justo DESPUÉS del `<label class="swatch swatch-custom" …>…</label>`, añade:
```html
    <span class="saved-colors flex items-center gap-2" id="saved-colors" aria-label="Saved colors"></span>
    <button class="icon-btn" id="save-color" aria-label="Save this color" title="Save this color">
      <svg class="size-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M5 3h10v14l-5-3.5L5 17z"/></svg>
    </button>
```

### 2 · `src/scripts/site.ts`
Justo DESPUÉS de la línea `markSwatch();` que está suelta (la que va tras el bloque de `custom-color`), añade tal cual:
```ts
/* Colores guardados por la persona */
type Saved = { h: string; c: string };
const savedBox = document.getElementById('saved-colors');
const readSaved = (): Saved[] => { try { return JSON.parse(localStorage.getItem('ui:saved') || '[]'); } catch { return []; } };
function renderSaved() {
  if (!savedBox) return;
  const h = root.style.getPropertyValue('--h').trim() || '277', c = root.style.getPropertyValue('--c').trim() || '1';
  savedBox.innerHTML = '';
  readSaved().forEach((s, i) => {
    const b = document.createElement('button');
    b.className = 'swatch swatch-saved';
    b.style.setProperty('--sh', s.h); b.style.setProperty('--sc', s.c);
    b.setAttribute('aria-label', `Saved color ${i + 1}`);
    b.title = 'Saved color — Shift+click to remove';
    b.setAttribute('aria-pressed', String(s.h === h && s.c === c));
    b.addEventListener('click', (e) => {
      if (e.shiftKey) { localStorage.setItem('ui:saved', JSON.stringify(readSaved().filter((_, j) => j !== i))); renderSaved(); return; }
      setColor(s.h, s.c); renderSaved();
    });
    savedBox.append(b);
  });
}
document.getElementById('save-color')?.addEventListener('click', () => {
  const h = root.style.getPropertyValue('--h').trim() || '277', c = root.style.getPropertyValue('--c').trim() || '1';
  const list = readSaved().filter((s) => !(s.h === h && s.c === c));
  list.push({ h, c });
  localStorage.setItem('ui:saved', JSON.stringify(list.slice(-6)));
  renderSaved();
  copy('', 'color saved');
});
renderSaved();
```
Y dentro de la función `setColor` (después de `markSwatch();`, antes de cerrar la llave) añade la línea `  renderSaved?.();`. (Como `renderSaved` se declara más abajo con `function`, existe ya cuando se llama.)

### 3 · `src/styles/site.css`
Justo después de la línea que empieza por `.swatch[aria-pressed="true"]`, añade:
```css
.saved-colors:empty { display:none; }
.swatch-saved { outline: 1.5px dashed color-mix(in oklch, var(--fg) 35%, transparent); outline-offset: 2px; }
.swatch-saved[aria-pressed="true"] { outline: none; }
```

## No hagas
Otros cambios, otros archivos, commits, subagentes, mejoras no pedidas, ejecutar órdenes o crear guiones.

## Se comprobará
`pnpm build` sin errores y en el navegador: elegir un color, guardar, recargar y que siga; Mayúsculas+clic lo borra (lo hace quien encarga).

## Si algo no encaja
Para y escribe qué has encontrado (línea). No improvises.
