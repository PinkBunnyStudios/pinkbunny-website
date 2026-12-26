---
paths:
  - 'src/**/*.{tsx,css}'
---

# UI y estilos

- Controles: `@pinkbunny/design-system`. Iconos: `lucide-react`.
- Estilo por defecto: clases Tailwind 4 (tokens en `src/styles/theme.css`, sin `tailwind.config.js`).
- El CSS por componente que ya existe (Team, fondo animado) se mantiene; no crees más si bastan las utilidades.
- **Todo estilo global va dentro de `@layer base` o `@layer components`.** Un selector global fuera de capa le gana a las utilidades de Tailwind.
- El design system ya trae su CSS compilado; `main.tsx` lo importa antes que `styles/index.css`.
- Comprueba cada cambio en oscuro y claro, en inglés y español, a 390 px y en escritorio.
