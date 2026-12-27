import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// El orden importa: primero el design system, después los estilos del sitio.
import '@pinkbunny/design-system/styles.css'
import '~/styles/index.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
