---
paths:
  - 'src/features/**/*.{ts,tsx}'
  - 'src/routes/**/*.tsx'
---

# Estructura de una feature

`src/features/<feature>/` (kebab-case). Solo crea las subcarpetas que uses.

| Qué | Nombre | Export |
| --- | --- | --- |
| Página | `pages/<Feature>Module.tsx` | default |
| Componente | `components/PascalCase.tsx` | default |
| Hook | `hooks/useXxx.ts` | default + `interface IUseXxx` |
| Service | `api/<dominio>.service.ts` | nombrados (`getX`, `<DOMINIO>_ENDPOINTS`) |
| Queries | `api/<dominio>.queries.ts` | nombrados (`useFetchX`) |
| Mutations | `api/<dominio>.mutations.ts` | nombrados (`usePostX`) |
| Interfaces | `interfaces/<dominio>.interface.ts` | nombrados, `I` para respuestas del API |

- La página solo pinta lo que devuelve su hook. Sin axios ni `useQuery`.
- Una feature no importa archivos internos de otra; lo compartido sube a `shared/`.

## Ruta nueva

1. Path en `src/shared/routes/routesMap.ts`.
2. `<Route>` en `src/routes/AppRoutes.tsx`.
3. Si va en el menú: `shared/components/Header`, `getActivePage` en `MainLayout` y títulos en `siteTranslations`.
