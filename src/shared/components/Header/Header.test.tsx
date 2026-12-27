import { fireEvent, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import Header from './Header'
import { renderWithProviders as render } from '~/test/renderWithProviders'

describe('Header', () => {
  it('marks the active navigation item with aria-current="page"', () => {
    render(<Header activePage="portfolio" onNavigate={vi.fn()} />)

    expect(screen.getByRole('button', { name: 'Portfolio' })).toHaveAttribute(
      'aria-current',
      'page',
    )
    expect(screen.getByRole('button', { name: 'Home' })).not.toHaveAttribute(
      'aria-current',
    )
  })

  it('navigates to contact from the call to action', () => {
    const onNavigate = vi.fn()
    render(<Header activePage="home" onNavigate={onNavigate} />)

    fireEvent.click(
      screen.getByRole('button', { name: 'Tell us about your project' }),
    )
    expect(onNavigate).toHaveBeenCalledWith('contact')
  })
})
