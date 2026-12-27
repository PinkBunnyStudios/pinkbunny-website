import { I18nProvider, ThemeProvider } from '@pinkbunny/design-system'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState } from 'react'
import { BrowserRouter } from 'react-router'
import AppRoutes from '~/routes/AppRoutes'

const App = () => {
  const [queryClient] = useState(() => new QueryClient())

  return (
    <I18nProvider defaultLocale="en">
      <ThemeProvider defaultTheme="dark">
        <QueryClientProvider client={queryClient}>
          <BrowserRouter>
            <AppRoutes />
          </BrowserRouter>
        </QueryClientProvider>
      </ThemeProvider>
    </I18nProvider>
  )
}

export default App
