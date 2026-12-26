import { fireEvent, render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import App from '~/App'
import HomeModule from '~/features/home/pages/HomeModule'

describe('Home Component', () => {
  it('renders the title', () => {
    render(<HomeModule />)
    expect(
      screen.getAllByRole('img', { name: /PinkBunnyStudios/i }).length,
    ).toBeGreaterThanOrEqual(1)
  })

  it('renders the tagline', () => {
    render(<HomeModule />)
    expect(
      screen.getByText(/Innovation with a touch of Pink/i),
    ).toBeInTheDocument()
  })

  it('renders reusable ErrorPage404 on unknown pathname', () => {
    window.history.pushState({}, '', '/non-existent-sector')
    render(<App />)
    expect(screen.getByText('404')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: /Page Not Found/i }),
    ).toBeInTheDocument()
    window.history.pushState({}, '', '/')
  })

  it('renders Contact Us EmptyState with CTA when navigating to contact', () => {
    window.history.pushState({}, '', '/')
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: /CONTACT US/i }))
    expect(window.location.pathname).toBe('/contact')
    expect(
      screen.getByRole('region', { name: 'Contact Us' }),
    ).toBeInTheDocument()
    expect(screen.getByText('Contact PinkBunnyStudios')).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Email Our Team' }),
    ).toBeInTheDocument()
    window.history.pushState({}, '', '/')
  })

  it('renders Portfolio directly when loading /portfolio', () => {
    window.history.pushState({}, '', '/portfolio')
    render(<App />)
    expect(
      screen.getByRole('heading', { name: /Projects Portfolio/i }),
    ).toBeInTheDocument()
    window.history.pushState({}, '', '/')
  })

  it('renders The Team directly when loading /team', () => {
    window.history.pushState({}, '', '/team')
    render(<App />)
    expect(
      screen.getByRole('heading', { name: /The Team/i }),
    ).toBeInTheDocument()
    window.history.pushState({}, '', '/')
  })

  it('switches language and theme via Configuration in App', () => {
    window.history.pushState({}, '', '/')
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'Open settings' }))
    fireEvent.click(screen.getByRole('button', { name: 'es' }))
    expect(
      screen.getByRole('button', { name: 'El Equipo' }),
    ).toBeInTheDocument()
    fireEvent.click(screen.getByRole('switch'))
    expect(document.documentElement).toHaveAttribute('data-theme', 'light')
    // Reset to dark/en for isolation
    fireEvent.click(screen.getByRole('switch'))
    fireEvent.click(screen.getByRole('button', { name: 'en' }))
  })
})
