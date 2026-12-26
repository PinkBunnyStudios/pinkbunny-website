---
paths:
  - 'src/**/*.{ts,tsx}'
---

# Estado

Redux **no está instalado**: hoy no hay estado global. Tema e idioma los manejan los providers del design system.

| Estado | Dónde |
| --- | --- |
| Datos del servidor | TanStack Query |
| Estado de un componente o pantalla | `useState` en el hook de la feature |
| UI compartida entre pantallas | Redux Toolkit, cuando aparezca el primer caso |

Para agregarlo: `@reduxjs/toolkit` y `react-redux` con versión exacta, `src/store/index.ts` (`makeStore`, `useAppSelector`, `useAppDispatch`) y un slice por dominio en `src/store/reducers/`. Nunca datos del servidor ni secretos.
