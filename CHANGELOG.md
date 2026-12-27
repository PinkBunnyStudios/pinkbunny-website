# Changelog

All notable changes to `pinkbunny-website` will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.5.0] - 2026-12-26

### Changed
- Feature-based architecture, react-router, TanStack Query and axios.
- Vite 8, TypeScript 6, Vitest 4, ESLint and Prettier; exact versions.

### Fixed
- Overlapping cards on the team profile.
- Global styles overriding Tailwind utilities.
- Mobile navigation layout.

## [0.4.0] - 2026-12-24

### Added

- Full `en`/`es` i18n coverage (`src/i18n/siteTranslations.ts`) wired through `@pinkbunny/design-system` `I18nProvider` and `Configuration`.
- Enriched `Experience` timeline in `src/data/team.ts` and `TeamExperienceCard.tsx` from `CV_ALAN.pdf` with verified company websites, logos (with initials fallback), role summaries, and client tags (`BBVA Bancomer Seguros` on `Singular México`, `BBVA Bancomer Extranet` on `Everis México (NTT DATA)`).

### Changed

- Upgraded `@pinkbunny/design-system` to `0.3.7` (`vendor/pinkbunny-design-system.tgz`).
- Refactored `Header.tsx` to use `@pinkbunny/design-system` `Navbar`'s native `header`, `footer`, and `onToggleCollapse` props with `bg-bg-alt` surface.
- Refactored `TeamProfile` into a zero-scrollbar desktop 3-row CSS Grid (`xl:grid-rows-[auto_1fr_auto]`) aligning `Hero` === `About`, `Featured Projects` === `Contact`, `Year of Contributions` === `Language Split` === `Credentials & Languages`, and full-height `Experience` (`row-span-3`, items distributed via `justify-content: space-between`).
- Scaled `TeamProfile` hero `Avatar` (`clamp(132px, 16svh, 176px)`) and `Language Split` `DonutChart` wheel (`clamp(220px, 24svh, 260px)`).
- Placed `Configuration` (`EN`/`ES` + `Dark`/`Light`) at bottom-right (`placement="top-end"`), moved `Banner` to `Home` hero (`lightSrc="/images/BANNERPink_Bunny.svg"`), enabled `border="animated"` on `Home` cards, updated `Portfolio` to `Carousel` (`variant="hero"`), and updated `README.md` to Rosa Mexicano / `JetBrains Mono` / `v0.3.7`.
- Replaced legacy `#ff69b4` values in `CodeAboutCard.css` and `Home.css` with canonical Rosa Mexicano (`#e4007c` / `var(--color-primary)`).

### Fixed

- Scoped `[data-theme="light"] .animated-grid-bg__svg rect` and `circle` selectors to `pattern rect` / `pattern circle` in `AnimatedGridBackground.css` so the full-viewport SVG pattern is not masked solid white in light mode.
- Added `--color-violet: #7c00e4` and `--color-cobalt: #007ce4` to `[data-theme="light"]` in `corporate_style.css` so animated gradient card borders remain visible in light mode.
- Set `[data-theme="light"] #services h2` to `#ffffff` for crisp contrast on the Rosa Mexicano light-mode grid.

### Removed

- Removed `Skills & Contributions` section (`GitLabGraph`) from `Home`.

## [0.3.1] - 2026-12-21

### Changed

- Upgraded `@pinkbunny/design-system` to `0.3.0` (`vendor/pinkbunny-design-system.tgz`) with `lucide-react@^0.475.0`.
- Wrapped root application in `I18nProvider` (`defaultLocale="en"`) and `ThemeProvider` (`defaultTheme="dark"`), importing `@pinkbunny/design-system/styles.css` in `src/main.tsx`.
- Migrated all UI elements (`Header`, `Footer`, `Home`, `GitLabGraph`, `Portfolio`, `Team`, `TeamProfile`, and `components/Team/*`) to `@pinkbunny/design-system` `v0.3.0` components (`Navbar`, `Banner`, `BasicCard`, `Card`, `Image`, `Badge`, `Button`, `ProfileCard`, `Avatar`, `Timeline`, `ProjectsCarousel`, `ContributionHeatmap`, `DonutChart`, `Modal`, `EmptyState`, `ErrorPage404`).

### Fixed

- Registered semantic `--color-*` and `--shadow-glow-*` tokens in `@theme inline` inside `src/styles/tailwind.css` so Tailwind v4 generates `.bg-surface`, `.text-primary`, `.border-primary`, `.border-border`, and `.shadow-glow-pink`.
- Aligned `ProfileCard` and `BasicCard` borders to default `border-border` (`#2a2a38`) frames.

### Removed

- Legacy custom components `HorizontalNav`, `ImageCard`, `TextCard`, and `ProjectCard`.

## [0.3.0] - 2026-12-16

### Added

- CI/CD workflow configuration under `.github/` and Cloudflare Pages/Workers deployment config (`wrangler.jsonc`).

### Fixed

- Neutralized Tailwind v4 `pb-404` `padding-bottom` collision in `corporate_style.css` so `ErrorPage404` renders centered at full viewport height.

## [0.2.0] - 2026-12-14

### Added

- Animated grid background (`AnimatedGridBackground`) with seamless upward loop and violet-magenta horizon glow.
- Client-side SPA URL routing (`/`, `/portfolio`, `/team`, `/team/<slug>`, `/contact`, and `404` fallback) with `pushState` and `popstate` support.
- Design-system `HorizontalNav` header bar (`AnimatedNavHorizontal` layout with sliding radial glow and active bottom indicator).

### Changed

- Aligned typography to Design System tokens (`Inter` body, `JetBrains Mono` display/mono), removing `BWrath`.
- Corrected package version from `1.0.0` (which should have been `0.1.0`) to `0.2.0`.

## [0.1.0] - 2026-12-13

### Added

- Initial corporate website release with Home, Portfolio, and The Team views.
