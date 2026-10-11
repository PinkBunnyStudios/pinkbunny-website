import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Home from './Home'

describe('Home Component', () => {
  it('renders the title', () => {
    render(<Home />)
    expect(screen.getByRole('heading', { name: /PinkBunnyStudios/i })).toBeInTheDocument()
  })

  it('renders the tagline', () => {
    render(<Home />)
    expect(screen.getByText(/Innovation with a touch of Pink/i)).toBeInTheDocument()
  })
})
