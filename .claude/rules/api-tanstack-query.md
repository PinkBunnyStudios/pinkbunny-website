---
paths:
  - 'src/features/*/api/**'
  - 'src/features/*/hooks/**'
  - 'src/shared/api/**'
  - 'src/shared/http/**'
---

# Consumo de endpoints

```
api/<dominio>.service.ts   axios puro: llama al API y devuelve los datos
api/<dominio>.queries.ts   useQuery: cacheKeys + queryFn, sin lógica de UI
hooks/useXxx.ts            estado, derivados, errores
pages/<Feature>Module.tsx  solo pinta
```

- Solo se usa `SERVICE` de `~/shared/http/axios`, el único módulo que lee `VITE_API_URL` (por defecto `/api`).
- En cada `useQuery`: `retry: false` y `refetchOnWindowFocus: false`.
- Query keys: `[cacheKeys.x, ...parámetros]`.
- El hosting estático responde HTML con 200 a `/api/*` si no hay backend: valida la forma de la respuesta en el service.
- Deriva los datos con `useMemo`; no los copies a estado local con un `useEffect`.
- Ejemplo real: `features/team` (`github.service.ts` → `github.queries.ts` → `useGitHubContributions.ts`).
