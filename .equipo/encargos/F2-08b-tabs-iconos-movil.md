# F2-08b · Tabs «With icons» no cabe a 320 px

Toca SOLO `registry/tabs.html`, y solo dentro de `<variant id="icons" …> … </variant>`. Respuesta en español de España. No tienes consola: no ejecutes nada.

Está mal: a 320 px la pestaña «Settings» queda cortada fuera de la tarjeta. Causa: tres pestañas con icono miden más que el hueco y la lista no puede desplazarse. Arreglo, en las 4 partes de esa variante (`<preview>`, `<react>`, `<vue>`, `<html>`):

1. La lista: `ui:tabs-list` → `ui:tabs-list max-w-full overflow-x-auto` (en React dentro de `className`).
2. Cada pestaña: `ui:tab inline-flex items-center gap-2` → `ui:tab inline-flex shrink-0 items-center gap-2 whitespace-nowrap`.

Nada más.

## No hagas
Otros archivos, otras variantes, commits, subagentes, ejecutar órdenes.
