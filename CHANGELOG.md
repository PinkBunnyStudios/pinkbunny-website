# Changelog

All notable changes to `pinkbunny-website` will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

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
