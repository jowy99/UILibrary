# UILibrary · Plan

16 componentes × 3 estilos × 2-3 frameworks ≈ 120 piezas. Se hace por fases; cada fase termina probada y vista.

## Reparto

- **Claude**: arquitectura, diseño, el primer componente de cada patrón, revisión de todo lo entregado, comprobación visual.
- **claude-local**: bloques ya dictados: portar un componente aprobado a otro framework o estilo, textos en español, páginas repetidas. Siempre con encargo cerrado y revisado después.

## Fases

| Fase | Contenido | Cierre |
|---|---|---|
| F0 · Dirección visual | 3 direcciones para la web (boceto) | **Aprobación del usuario** |
| F1 · Base | Astro + Tailwind v4 + React + Vue + i18n; paletas y generador OKLCH; selector de color y modo oscuro; plantilla de página de componente (vista previa, pestañas de framework y estilo, copiar) | Pruebas en verde, visto a 4 anchos |
| F2 · Primer componente | Button completo (3 estilos × React/Vue/HTML) | **Se enseña al usuario antes de repetir el patrón** |
| F3 · Básicos | Badge, Input, Card | Probado y visto |
| F4 · Formularios | Select, Checkbox, Switch, Textarea, formularios completos | Probado y visto |
| F5 · Navegación | Navbar, Tabs, Breadcrumb | Probado y visto |
| F6 · Feedback | Alert, Modal, Toast, Tooltip | Probado y visto |
| F7 · Publicación | Inicio, SEO, sitemap, OG, Lighthouse, configuración de Cloudflare Pages | **Desplegar solo con permiso** |

## Pendiente de decidir por el usuario

- Nombre definitivo y dominio.
- Titular del copyright para el archivo LICENSE (MIT).
