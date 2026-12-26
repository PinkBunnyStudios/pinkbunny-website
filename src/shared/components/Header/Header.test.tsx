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

  it('calls onNavigate and toggles footer visibility on minimize', () => {
    const onNavigate = vi.fn()
    render(<Header activePage="home" onNavigate={onNavigate} />)

    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
    expect(
      screen.getAllByRole('img', { name: 'Pink Bunny Studios' }),
    ).toHaveLength(2)

    fireEvent.click(screen.getByRole('button', { name: 'Collapse sidebar' }))
    expect(screen.queryByRole('contentinfo')).not.toBeInTheDocument()
    expect(
      screen.queryByRole('img', { name: 'Pink Bunny Studios' }),
    ).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Expand sidebar' }))
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
    expect(
      screen.getAllByRole('img', { name: 'Pink Bunny Studios' }),
    ).toHaveLength(2)

    fireEvent.click(screen.getByRole('button', { name: 'The Team' }))
    expect(onNavigate).toHaveBeenCalledWith('team')
  })
})
