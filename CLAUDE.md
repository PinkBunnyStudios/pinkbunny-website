# CLAUDE.md

Sitio oficial de PinkBunnyStudios: **SPA estática** con React 19, TypeScript y Vite. Sin SSR y sin backend en este repo. Datos remotos con **TanStack Query** + axios, rutas con **react-router**, estilos con **Tailwind 4** y componentes de `@pinkbunny/design-system`. Sitio bilingüe (en/es), tema oscuro y claro, adaptable a móvil.

La arquitectura sigue la de `react-router-ssr-template`, adaptada a SPA: sin Express, BFF, loaders, sesiones, MSAL ni antd.

## Comandos

```bash
npm run dev          # Vite en el puerto 5173
npm run typecheck    # tsc --noEmit
npm run lint         # eslint . (STRICT_LINT=true para el modo estricto)
npm run format       # prettier --write .  (format:check solo comprueba)
npm test             # vitest (CI: npx vitest --run)
npm run build        # typecheck + lint + vite build → dist/
```

Antes de dar algo por terminado: `npm run build`, `npx vitest --run` y `npm run format:check`.

## Mapa de carpetas

```
src/
  main.tsx, App.tsx    Estilos y providers (I18n, Theme, Query, Router)
  routes/              AppRoutes (registro) y MainLayout (menú, fondo, ajustes)
  features/<feature>/  api/ hooks/ pages/ components/ interfaces/ data/
  shared/              api/ components/ hooks/ http/ i18n/ routes/ utils/
  interfaces/          Tipos globales (IBaseApi<T>)
  styles/              index.css (único CSS: entrada y tokens de Tailwind)
  test/                setup, utilidades y tests de la app
```

## Reglas de oro

1. **No romper el despliegue.** `.github/workflows/ci-cd.yml` depende de `npm ci`, `npx vitest --run`, `npm run build`, la salida en `dist/` y `wrangler.jsonc`. Un merge a `main` publica en producción. La comprobación de humo solo mira HTTP 200: no detecta una pantalla en blanco, así que revisa la vista previa del PR.
2. **Dependencias:** versiones exactas. `.npmrc` bloquea scripts de instalación y paquetes con menos de 14 días; no lo relajes sin un motivo concreto.
3. **Variables de entorno:** todo `VITE_*` llega al navegador. Nunca secretos.
4. Formato Prettier: sin `;`, comillas simples. Imports con `~/` (alias de `src/`); dentro de una feature, relativos.
5. Toda cadena visible va en `shared/i18n/siteTranslations.ts`, en los dos idiomas.

Detalle en `.claude/rules/`.
