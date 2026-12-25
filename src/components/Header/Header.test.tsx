import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { I18nProvider, ThemeProvider } from '@pinkbunny/design-system'
import Header from './Header'

describe('Header', () => {
  it('marks the active navigation item with aria-current="page"', () => {
    render(
      <I18nProvider defaultLocale="en">
        <ThemeProvider defaultTheme="dark">
          <Header activePage="portfolio" onNavigate={vi.fn()} />
        </ThemeProvider>
      </I18nProvider>,
    )

    expect(screen.getByRole('button', { name: 'Portfolio' })).toHaveAttribute(
      'aria-current',
      'page',
    )
    expect(screen.getByRole('button', { name: 'Home' })).not.toHaveAttribute(
      'aria-current',
    )
  })

  it('calls onNavigate and toggles footer visibility on minimize', () => {
    const onNavigate = vi.fn()
    render(
      <I18nProvider defaultLocale="en">
        <ThemeProvider defaultTheme="dark">
          <Header activePage="home" onNavigate={onNavigate} />
        </ThemeProvider>
      </I18nProvider>,
    )

    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
    expect(screen.getAllByRole('img', { name: 'Pink Bunny Studios' })).toHaveLength(2)

    fireEvent.click(screen.getByRole('button', { name: 'Collapse sidebar' }))
    expect(screen.queryByRole('contentinfo')).not.toBeInTheDocument()
    expect(screen.queryByRole('img', { name: 'Pink Bunny Studios' })).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Expand sidebar' }))
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
    expect(screen.getAllByRole('img', { name: 'Pink Bunny Studios' })).toHaveLength(2)

    fireEvent.click(screen.getByRole('button', { name: 'The Team' }))
    expect(onNavigate).toHaveBeenCalledWith('team')
  })
})
