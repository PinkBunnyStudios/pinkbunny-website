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

- **Node.js** (v14.x or higher)
- **npm** or **yarn** (package manager)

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

### Color Palette

```css
:root {
  /* Primary Colors */
  --color-primary: #ff006e;
  --color-primary-dark: #e60063;
  --color-primary-light: #ff4da6;

  /* Secondary Colors */
  --color-secondary: #2a9d8f;
  --color-secondary-dark: #227f75;
  --color-secondary-light: #38b8a6;

  /* Accent Colors */
  --color-accent-purple: #a855f7;
  --color-accent-orange: #f59e0b;
  --color-accent-teal: #14b8a6;

  /* Neutral Colors */
  --color-text-primary: #1a1a2e;
  --color-text-secondary: #4a5568;
  --color-text-muted: #718096;
  --color-border: #e2e8f0;
  --color-background: #f8fafc;
  --color-white: #ffffff;
}
```

### Typography

```css
/* Fonts (from Google Fonts) */
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap');

body {
  font-family: 'Inter', sans-serif;
  font-size: 16px;
  line-height: 1.6;
  color: var(--color-text-primary);
}

h1, h2, h3, h4, h5, h6 {
  font-family: 'Poppins', sans-serif;
  font-weight: 600;
}

/* Headings */
h1 { font-size: 3rem; line-height: 1.1; }
h2 { font-size: 2.5rem; line-height: 1.2; }
h3 { font-size: 2rem; line-height: 1.3; }
h4 { font-size: 1.5rem; line-height: 1.4; }
h5 { font-size: 1.25rem; line-height: 1.4; }
h6 { font-size: 1.125rem; line-height: 1.4; }

/* Buttons */
.btn {
  font-family: 'Poppins', sans-serif;
  font-weight: 600;
}
```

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

- **en** - English (default)
- **es** - Spanish (partial)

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
