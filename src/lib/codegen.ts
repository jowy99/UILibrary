/** Convierte el HTML de una variante en código React (JSX) o Vue. */

const VOID = ['input', 'img', 'br', 'hr', 'meta', 'link'];
const ATTRS: Record<string, string> = {
  class: 'className', for: 'htmlFor', tabindex: 'tabIndex', readonly: 'readOnly', maxlength: 'maxLength',
  'stroke-width': 'strokeWidth', 'stroke-linecap': 'strokeLinecap', 'stroke-linejoin': 'strokeLinejoin',
  'fill-rule': 'fillRule', 'clip-rule': 'clipRule', autocomplete: 'autoComplete',
};

export function dedent(html: string): string {
  const lines = html.replace(/^\s*\n/, '').replace(/\s+$/, '').split('\n');
  const ind = Math.min(...lines.filter((l) => l.trim()).map((l) => l.match(/^ */)![0].length));
  return lines.map((l) => l.slice(ind)).join('\n');
}

export function toPascal(name: string): string {
  return name.replace(/[^A-Za-z0-9]+/g, ' ').trim().split(' ').map((w) => w[0].toUpperCase() + w.slice(1)).join('');
}

export function toReact(html: string, fnName: string): string {
  let jsx = html.replace(/(\s)([a-z-]+)(?==)/g, (_m, sp: string, a: string) => sp + (ATTRS[a] ?? a));
  jsx = jsx.replace(new RegExp(`<(${VOID.join('|')})\\b([^>]*?)\\s*/?>`, 'g'), '<$1$2 />');
  jsx = jsx.replace(/<textarea([^>]*)>([^<]+)<\/textarea>/g, (_m, at: string, text: string) => `<textarea${at} defaultValue="${text.replace(/"/g, '&quot;')}" />`);
  jsx = jsx.replace(/<textarea([^>]*)><\/textarea>/g, '<textarea$1 />');
  // Campos no controlados: React avisa si hay value/checked sin onChange
  jsx = jsx.replace(/<(input|textarea|select)\b([^>]*)>/g, (_m, tag: string, attrs: string) =>
    `<${tag}${attrs.replace(/ value=/g, ' defaultValue=').replace(/ checked(?=[ />])/g, ' defaultChecked')}>`);
  jsx = jsx.replace(/ onsubmit="return false"/g, ' onSubmit={(e) => e.preventDefault()}');
  const multi = (jsx.match(/^<[a-z]/gm) ?? []).length > 1;
  const body = multi ? `<>\n${indent(jsx, 2)}\n</>` : jsx;
  return `export function ${fnName}() {\n  return (\n${indent(body, 4)}\n  );\n}\n`;
}

export function toVue(html: string): string {
  const vue = html.replace(/ onsubmit="return false"/g, ' @submit.prevent');
  return `<template>\n${indent(vue, 2)}\n</template>\n`;
}

function indent(s: string, n: number): string {
  const pad = ' '.repeat(n);
  return s.split('\n').map((l) => (l ? pad + l : l)).join('\n');
}
