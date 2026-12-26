import { I18nProvider, ThemeProvider } from '@pinkbunny/design-system'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render } from '@testing-library/react'
import type { ReactElement } from 'react'

export const renderWithProviders = (ui: ReactElement) =>
  render(
    <I18nProvider defaultLocale="en">
      <ThemeProvider defaultTheme="dark">
        <QueryClientProvider client={new QueryClient()}>
          {ui}
        </QueryClientProvider>
      </ThemeProvider>
    </I18nProvider>,
  )
