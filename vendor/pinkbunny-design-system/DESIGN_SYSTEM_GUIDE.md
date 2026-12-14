# Pinkbunny Studios Design System (`@pinkbunny/design-system` v0.1.0) — Rules & Integration Guide

## 1. Installation & Usage

Install from the exported package tarball:

```bash
npm install ./vendor/pinkbunny-design-system/pinkbunny-design-system-0.1.0.tgz
```

Import components and compiled styles in your React 19 + TypeScript entry:

```tsx
import { Button, Card, Carousel, Checkbox, Loader, ProgressBar } from "@pinkbunny/design-system";
import "@pinkbunny/design-system/styles.css";
```

## 2. Core Design & Engineering Rules

1. **Single Source of Truth:** Never hardcode hex colors, spacing, or font sizes. Use CSS custom properties (`--color-primary`, `--color-secondary`, `--color-surface`, `--color-border`, `--color-bg`, `--color-text-primary`, `--color-text-secondary`).
2. **Brand Palette (`Rosa Mexicano`):**
   - Primary: `#E4007C` (dark) / `#C2185B` (light text & interactive borders)
   - Secondary: `#00E4C8` (dark) / `#006978` (light)
   - Accents: Violet `#7C00E4`, Cobalt `#007CE4`
   - Surfaces (Dark): BG `#0A0A0F`, Surface `#16161F`, Elevated `#1E1E2A`, Border `#2A2A38`
3. **Typography:**
   - Display / `<h1>` Titles: `BWrath` (`--font-title`, `text-2xl` / `1.75rem`)
   - Body UI: `Inter` (`--font-sans`)
   - Tokens / Code / Badges: `JetBrains Mono` (`--font-mono`)
4. **WCAG 2.1 AA Accessibility:**
   - Normal text contrast `>= 4.5:1`; UI borders and large text `>= 3.0:1`.
   - Visible focus rings (`--focus-ring` / `--color-secondary`) and full keyboard support (`Enter`, `Space`, `Tab`).
   - Honor `@media (prefers-reduced-motion: reduce)` on all animated elements.
5. **UI State Completeness & Anti-Truncation:**
   - Every data-driven view must handle `Loading`, `Error`, and `Empty` states.
   - Keep component and test modules modular (`<= 150` lines per file).

## 3. Exported Component Catalog (v0.1.0)

- **Basic Elements & Forms:** `Button` (pink text/border + bottom-to-top gradient + `:active` press), `Checkbox` (SVG stroke-erase + checkmark draw), `Radio`, `Switch`, `Input`, `Select` (pink chevron), `Badge`.
- **Containers:** `Card` (`default`, `elevated`, `interactive`, click-to-flip `flip`, `gradient-border`), `Banner`, `Carousel` (`hero` 4-tile faded backdrop & `projects` grid), `ProjectsCarousel`, `Timeline`, `Alert` (neon glow), `Tooltip`, `Modal`, `ErrorPage404` (spotlight mask).
- **Navigation & Transitions:** `AnimatedNav`, `Tabs`, `Loader` (3D diamond), `ProgressBar` (`single` & batch `multi` pixel variants), `Skeleton`, `EmptyState`, `StateView`.
- **Data & Interactive:** `Table` (pink column headers), `CodeBlock`, `ContributionHeatmap`, `DonutChart`.
- **Images & Graphics:** `Avatar` (`1:1` `circle`, `rounded`, `square`), `Image`.
