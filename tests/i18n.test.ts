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
