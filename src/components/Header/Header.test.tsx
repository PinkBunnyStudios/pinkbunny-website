import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import Header from './Header'

describe('Header', () => {
  it('marks the active navigation item with aria-current="page"', () => {
    render(
      <Header
        menuItems={['Home', 'Portfolio', 'The Team', 'Contact Us']}
        activePage="portfolio"
        onNavigate={vi.fn()}
      />,
    )

    expect(screen.getByRole('button', { name: 'Portfolio' })).toHaveAttribute(
      'aria-current',
      'page',
    )
    expect(screen.getByRole('button', { name: 'Home' })).not.toHaveAttribute(
      'aria-current',
    )
  })

  it('calls onNavigate with the matched item when clicked', () => {
    const onNavigate = vi.fn()
    render(
      <Header
        menuItems={['Home', 'Portfolio', 'The Team', 'Contact Us']}
        activePage="home"
        onNavigate={onNavigate}
      />,
    )

    fireEvent.click(screen.getByRole('button', { name: 'The Team' }))
    expect(onNavigate).toHaveBeenCalledWith('The Team')
  })
})
