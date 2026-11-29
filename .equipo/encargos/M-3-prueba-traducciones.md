# M-3 · Prueba que falla si falta una traducción

Toca SOLO: `src/i18n/registry-es.ts`, `tests/i18n.test.ts` (nuevo), `docs/ADD-COMPONENT.md`
Lee como mucho: esos archivos y `tests/codegen.test.ts` (líneas 1-5). Respuesta en español de España. No tienes consola: no ejecutes nada.

## 1 · `src/i18n/registry-es.ts`
Cambia `const es: Record<string, Es> = {` por `export const registryEs: Record<string, Es> = {` y, en la función `localized`, `es[c.slug]` por `registryEs[c.slug]`. Nada más.

## 2 · `tests/i18n.test.ts` (nuevo, exactamente)
```ts
import { describe, expect, it } from 'vitest';
import { components } from '../src/lib/registry';
import { registryEs } from '../src/i18n/registry-es';

describe('registry-es', () => {
  it.each(components.map((c) => [c.slug, c] as const))('%s tiene descripción y grupos en español', (slug, c) => {
    const es = registryEs[slug];
    expect(es, `Falta ${slug} en src/i18n/registry-es.ts`).toBeDefined();
    const missing = c.groups.map((g) => g.id).filter((id) => !es.groups[id]);
    expect(missing, `${slug}: faltan los grupos ${missing.join(', ')}`).toEqual([]);
  });

  it('no sobra ningún componente', () => {
    const slugs = new Set(components.map((c) => c.slug));
    expect(Object.keys(registryEs).filter((s) => !slugs.has(s))).toEqual([]);
  });
});
```

## 3 · `docs/ADD-COMPONENT.md`
Al final de la sección «Los dos archivos», añade este párrafo:
`Añade también su texto en español en src/i18n/registry-es.ts (descripción y título y descripción de cada grupo). Si falta, pnpm test falla y dice qué componente o grupo es.`

## No hagas
Otros archivos, commits, subagentes, ejecutar órdenes.
