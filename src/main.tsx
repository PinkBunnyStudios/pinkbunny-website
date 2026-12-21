import React from 'react'
import ReactDOM from 'react-dom/client'
import { I18nProvider, ThemeProvider } from '@pinkbunny/design-system'
import '@pinkbunny/design-system/styles.css'
import App from './App'
import './styles/tailwind.css'
import './styles/corporate_style.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <I18nProvider defaultLocale="en">
      <ThemeProvider defaultTheme="dark">
        <App />
      </ThemeProvider>
    </I18nProvider>
  </React.StrictMode>,
)
