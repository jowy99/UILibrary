// Textos en español de los registros. Lo que falte aquí se muestra en inglés.
// Los nombres de componente y de variante no se traducen.
import type { Component } from '../lib/registry';
import type { Lang } from './ui';

type Es = { description: string; groups: Record<string, [title: string, description: string]> };

export const registryEs: Record<string, Es> = {
  alert: { description: 'Mensajes en línea que explican qué ha pasado y qué hacer después.', groups: {
    tones: ['Tonos', 'Un tono para cada tipo de mensaje.'],
    actions: ['Con acciones', 'Permiten actuar sobre el mensaje o cerrarlo.'] } },
  badge: { description: 'Etiquetas pequeñas para estados, cifras y categorías.', groups: {
    variants: ['Variantes', 'Un color para cada significado.'],
    dot: ['Con punto', 'Un punto hace visible el estado en directo de un vistazo.'],
    sizes: ['Tamaños', 'Pequeño en tablas densas, mediano en el resto.'] } },
  breadcrumb: { description: 'Muestra dónde está una página y enlaza a los niveles superiores.', groups: {
    separators: ['Separadores', 'Barra o flecha.'],
    extras: ['Extras', 'Icono de inicio y rutas plegadas.'] } },
  button: { description: 'Lanza una acción. Pulsa cualquier variante para ver su código.', groups: {
    variants: ['Variantes', 'Elige según la importancia de la acción.'],
    sizes: ['Tamaños', 'Elige según el contexto, no la importancia.'],
    states: ['Estados', 'Respuesta mientras una acción se ejecuta o no está disponible.'],
    layout: ['Disposición', 'Iconos, grupos y ancho.'] } },
  card: { description: 'Contenedores que agrupan contenido y acciones relacionados.', groups: {
    content: ['Contenido', 'Productos, personas y mensajes.'],
    data: ['Datos', 'Cifras y planes de un vistazo.'] } },
  checkbox: { description: 'Casillas nativas con aspecto propio. Funcionan con teclado y lector de pantalla.', groups: {
    basic: ['Básico', 'Marcada, sin marcar y desactivada.'],
    rich: ['Con detalles', 'Descripciones y grupos de opciones.'] } },
  input: { description: 'Campos de texto de una línea con etiqueta, ayuda y validación.', groups: {
    basic: ['Básico', 'Acompaña siempre el campo con una etiqueta visible.'],
    states: ['Estados', 'Desactivado, no válido y de solo lectura.'],
    addons: ['Con complementos', 'Iconos y acciones junto al campo.'] } },
  'login-form': { description: 'Formularios completos hechos con los demás componentes. Copia el bloque entero.', groups: {
    auth: ['Acceso', 'Iniciar sesión y crear una cuenta.'],
    contact: ['Contacto', 'Escribir y suscribirse.'] } },
  modal: { description: 'Ventanas <dialog> nativas: el foco, Escape y el fondo vienen de serie.', groups: {
    basic: ['Básico', 'Confirmar, informar o pedir datos.'] } },
  navbar: { description: 'Navegación superior con marca, enlaces y acciones. En pantallas pequeñas se pliega en un menú.', groups: {
    desktop: ['Escritorio', 'Enlaces en fila.'],
    responsive: ['Adaptable', 'Un botón de menú para pantallas pequeñas.'] } },
  select: { description: 'Desplegables nativos con el mismo estilo. Accesibles y cómodos en el móvil.', groups: {
    basic: ['Básico', 'Una etiqueta, las opciones y una ayuda opcional.'],
    states: ['Estados', 'Desactivado y no válido.'] } },
  switch: { description: 'Ajustes de sí/no que se aplican al momento. Una casilla nativa con role="switch".', groups: {
    basic: ['Básico', 'Activado, desactivado y deshabilitado.'],
    settings: ['Ajustes', 'Etiquetas y descripciones para pantallas de preferencias.'] } },
  tabs: { description: 'Cambia de vista sin salir de la página. Las flechas del teclado pasan de una pestaña a otra.', groups: {
    basic: ['Básico', 'Pestañas de texto con sus paneles.'],
    icons: ['Con iconos', 'Un icono delante de cada etiqueta.'],
    fill: ['A todo el ancho', 'Las pestañas se reparten el ancho del contenedor.'] } },
  textarea: { description: 'Texto de varias líneas para mensajes, comentarios y descripciones.', groups: {
    basic: ['Básico', 'Etiqueta, texto de ejemplo y contador opcional.'],
    states: ['Estados', 'Desactivado y no válido.'] } },
  toast: { description: 'Mensajes breves que no bloquean y desaparecen solos.', groups: {
    static: ['Mensajes', 'Éxito, error y con acción.'],
    live: ['En vivo', 'Salen al pulsar un botón y los anuncia el lector de pantalla.'] } },
  tooltip: { description: 'Ayudas cortas al pasar el ratón o enfocar con el teclado. Solo CSS, sin JavaScript.', groups: {
    position: ['Posición', 'Encima, debajo o a la derecha del elemento.'],
    usage: ['Uso', 'Botones de icono y atajos de teclado.'] } },
};

/** Descripción y grupos de un componente en el idioma pedido. */
export function localized(c: Component, lang: Lang): Pick<Component, 'description' | 'groups'> {
  const t = lang === 'es' ? registryEs[c.slug] : undefined;
  if (!t) return { description: c.description, groups: c.groups };
  return {
    description: t.description,
    groups: c.groups.map((g) => {
      const [title, description] = t.groups[g.id] ?? [g.title, g.description];
      return { ...g, title, description };
    }),
  };
}
