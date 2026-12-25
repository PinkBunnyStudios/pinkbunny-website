# pinkbunny-website

![PinkBunnyStudios Logo](pinkbunny-studios-logo.png)

---

## 📝 Overview

Welcome to the **PinkBunnyStudios Oficial Website** repository! This project hosts the official website for PinkBunnyStudios, serving as the central hub for all our projects, news, and community engagement.

### 🌟 Features

- **Showcase Projects**: Highlight our latest and most popular games and software
- **News & Updates**: Keep our community informed with the latest announcements
- **Team Information**: Learn more about the talented individuals behind the scenes
- **Interactive Elements**: Engage users with polls, comments, and community features
- **Responsive Design**: Beautiful experience across desktop, tablet, and mobile devices
- **Multilingual Support**: Ready for future language expansion

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed:

- **Node.js** (v22.x recommended)
- **npm** (package manager)

### Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd pinkbunny-website
   ```

2. Install dependencies:

   ```bash
   npm install
   # or
   yarn install
   ```

3. Start development server:

   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. Open your browser and navigate to: `http://localhost:3000`

---

## 📂 Project Structure

```bash
pinkbunny-website/
├── src/
│   ├── pages/          # All website pages (Home, Projects, News, etc.)
│   ├── components/     # Reusable UI components
│   ├── assets/         # Images, fonts, and static files
│   │   ├── images/     # Project screenshots, team photos
│   │   └── fonts/      # Custom fonts
│   ├── styles/         # Global styles and themes
│   ├── layouts/        # Page layouts (header, footer, navigation)
│   ├── services/       # API integrations and data fetching
│   ├── utils/          # Utility functions and helpers
│   └── store/          # State management (if applicable)
├── public/             # Static assets served directly
├── scripts/            # Build scripts and automation
├── documentation/      # Project documentation
│   ├── development/    # Development guidelines
│   ├── api/            # API documentation
│   └── user-guide.md   # User guide
├── .github/            # GitHub configuration and workflows
├── .vscode/            # VS Code settings
├── .eslintrc.js        # ESLint configuration
├── .prettierrc.js      # Prettier configuration
├── tailwind.config.js  # Tailwind CSS configuration
├── tsconfig.json       # TypeScript configuration
├── package.json        # Project dependencies and scripts
└── README.md           # This file
```

---

## 🛠️ Development Guidelines

### Branch Naming Convention

Use descriptive branch names following this format:

```bash
feature/feature-name
fix/bug-description
docs/documentation-update
design/ui-enhancement
```

### Git Commit Messages

Follow the Conventional Commits specification:

```bash
feat: Add new user authentication system
fix: Resolve critical security vulnerability
docs: Update project documentation
design: Implement dark mode theme
```

### Pull Requests

When submitting a pull request:

1. Ensure code follows linting rules (`npm run lint`)
2. Run all tests (`npm test`)
3. Verify responsive design on multiple devices
4. Check accessibility standards (WCAG 2.1)
5. Provide a clear description of changes

---

## 🎨 Design System

### Color Palette (`@pinkbunny/design-system` v0.3.7)

```css
:root {
  /* Canonical Rosa Mexicano Tokens */
  --color-primary: #e4007c;
  --color-primary-hover: #ff2a9d;
  --color-primary-deep: #b0005e;
  --color-secondary: #00e4c8;
  --color-cobalt: #007ce4;
  --color-violet: #7c00e4;

  /* Dark Surface Defaults */
  --color-bg: #000000;
  --color-bg-alt: #050409;
  --color-surface: #16161f;
  --color-elevated: #1e1e2a;
  --color-border: #2a2a38;
  --color-text-primary: #ffffff;
  --color-text-secondary: #e2e4ec;
}
```

### Typography

- **Primary / Body / Titles:** `JetBrains Mono` (`var(--font-mono)` / `var(--font-title)`), bundled via `@pinkbunny/design-system` v0.3.7.
- **Secondary UI Sans:** `Inter` (`var(--font-sans)`).

### Spacing System

```css
/* Spacing scale based on 4px increments */
:root {
  --spacing-xs: 0.25rem;  /* 4px */
  --spacing-sm: 0.5rem;   /* 8px */
  --spacing-md: 1rem;     /* 16px */
  --spacing-lg: 1.5rem;   /* 24px */
  --spacing-xl: 2rem;     /* 32px */
  --spacing-2xl: 3rem;    /* 48px */
  --spacing-3xl: 4rem;    /* 64px */
}
```

---

## 🌐 Multilingual Support

The website is designed with internationalization (i18n) in mind. All user-facing text should be managed through the i18n system.

### Current Languages

- **en** - English (default, full coverage)
- **es** - Spanish (full coverage via `src/i18n/siteTranslations.ts` and `@pinkbunny/design-system` `I18nProvider` / `Configuration`)

### Adding a New Language

1. Create a new language file in `src/locales/`:

   ```bash
   cp src/locales/en.json src/locales/fr.json
   ```

2. Translate all keys in the new file

3. Register the new language in `src/i18n.js`:

   ```javascript
   const messages = {
     en: require('./locales/en.json'),
     es: require('./locales/es.json'),
     fr: require('./locales/fr.json'), // Add new language here
   };
   ```

4. Update the language switcher component to include the

## ✍️ Authors

Research and Development by the Pinkbunny Studios team:

<table align="center">
  <tr>
    <td align="center" valign="top">
      <a href="https://github.com/Genzan">
        <img
          src="https://avatars.githubusercontent.com/u/58860247?v=4"
          width="100px; "
          alt="Alan Escudero"
        />
        <br />
        <sub><b>Alan Enrique Escudero Caporal</b></sub>
      </a>
      <br />
      <sub>Tech Lead</sub>
    </td>
  </tr>
</table>

---

## 🕑 Changelog

All notable changes are tracked in [CHANGELOG.md](CHANGELOG.md).

<p align="center">
  <small>Copyright © 2026 — All rights reserved. Pinkbunny Studios.</small>
</p>

<p align="center"><img src="/images/BANNERPink_Bunny.jpg" alt="Pink Bunny Studios Banner"></p>
