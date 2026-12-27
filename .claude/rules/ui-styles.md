---
paths:
  - 'src/**/*.{tsx,css}'
---

# UI y estilos: solo Tailwind

- **No se crean archivos `.css`.** El único es `src/styles/index.css`: entrada de Tailwind 4, tokens (`@theme`), variantes y valores por defecto de etiquetas (`@layer base` con `@apply`). No hay `tailwind.config.js`.
- Todo estilo de pantalla o componente va en clases dentro del JSX. Clases repetidas: una constante (`features/team/components/profile.styles.ts`).
- Controles: `@pinkbunny/design-system`. Iconos: `lucide-react`.
- El design system trae su CSS compilado y **fuera de capa**, así que le gana a las utilidades: para sobrescribir sus componentes usa `!` al final (`[&>h3]:text-text-primary!`).
- Tema claro: variante `light:`.
- Comprueba cada cambio en oscuro y claro, en inglés y español, a 390 px y en escritorio.
