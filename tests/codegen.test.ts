import { describe, expect, it } from 'vitest';
import { toReact, toVue } from '../src/lib/codegen';

describe('toReact', () => {
  it('convierte atributos y cierra etiquetas vacías', () => {
    const out = toReact('<label class="a" for="x"><input class="b" value="hi" readonly></label>', 'Demo');
    expect(out).toContain('className="a"');
    expect(out).toContain('htmlFor="x"');
    expect(out).toContain('defaultValue="hi"');
    expect(out).toMatch(/<input [^>]*\/>/);
  });
  it('usa defaultChecked y onSubmit', () => {
    const out = toReact('<form onsubmit="return false"><input type="checkbox" checked></form>', 'Demo');
    expect(out).toContain('defaultChecked');
    expect(out).toContain('onSubmit={(e) => e.preventDefault()}');
  });
  it('pasa el texto del textarea a defaultValue', () => {
    expect(toReact('<textarea class="a" rows="4">Hola</textarea>', 'Demo')).toContain('<textarea className="a" rows="4" defaultValue="Hola" />');
  });
  it('envuelve en fragmento si hay varias raíces', () => {
    expect(toReact('<span>a</span>\n<span>b</span>', 'Demo')).toContain('<>');
  });
});

describe('toVue', () => {
  it('traduce el envío del formulario', () => {
    expect(toVue('<form onsubmit="return false"></form>')).toContain('@submit.prevent');
  });
});
