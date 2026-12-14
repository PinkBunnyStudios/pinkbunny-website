import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import AnimatedGridBackground from './AnimatedGridBackground'

describe('AnimatedGridBackground', () => {
  it('renders an aria-hidden decorative background container with SVG grid pattern', () => {
    render(<AnimatedGridBackground />)

    const bg = screen.getByTestId('animated-grid-bg')
    expect(bg).toBeInTheDocument()
    expect(bg).toHaveAttribute('aria-hidden', 'true')

    const pattern = bg.querySelector('pattern')
    expect(pattern).not.toBeNull()
    expect(pattern).toHaveAttribute('width', '160')
    expect(pattern).toHaveAttribute('height', '160')
  })

  it('applies custom className when provided', () => {
    render(<AnimatedGridBackground className="custom-bg-layer" />)

    const bg = screen.getByTestId('animated-grid-bg')
    expect(bg).toHaveClass('animated-grid-bg', 'custom-bg-layer')
  })
})
