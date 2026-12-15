import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import HorizontalNav from './HorizontalNav'

const ITEMS = [
  { id: 'home', label: 'HOME', href: '/' },
  { id: 'portfolio', label: 'PORTFOLIO', href: '/portfolio' },
  { id: 'team', label: 'THE TEAM', href: '/team' },
  { id: 'contact', label: 'CONTACT US', href: '/contact' },
]

describe('HorizontalNav', () => {
  it('marks the active item with aria-current="page"', () => {
    render(<HorizontalNav items={ITEMS} activeId="portfolio" onSelect={vi.fn()} />)

    expect(screen.getByRole('link', { name: 'PORTFOLIO' })).toHaveAttribute(
      'aria-current',
      'page',
    )
    expect(screen.getByRole('link', { name: 'HOME' })).not.toHaveAttribute(
      'aria-current',
    )
  })

  it('calls onSelect when a navigation link is clicked', () => {
    const onSelect = vi.fn()
    render(<HorizontalNav items={ITEMS} activeId="home" onSelect={onSelect} />)

    fireEvent.click(screen.getByRole('link', { name: 'THE TEAM' }))
    expect(onSelect).toHaveBeenCalledWith('team')
  })
})
