import { fireEvent, render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { MemoryRouter } from 'react-router'
import App from '~/App'
import HomeModule from '~/features/home/pages/HomeModule'

describe('Home Component', () => {
  it('renders the title', () => {
    render(<HomeModule />, { wrapper: MemoryRouter })
    expect(
      screen.getAllByRole('img', { name: /PinkBunnyStudios/i }).length,
    ).toBeGreaterThanOrEqual(1)
  })

  it('says what the studio does and links to contact', () => {
    render(<HomeModule />, { wrapper: MemoryRouter })
    expect(
      screen.getByRole('heading', { level: 1, name: /built to be used/i }),
    ).toBeInTheDocument()
    for (const link of screen.getAllByRole('link', {
      name: 'Tell us about your project',
    })) {
      expect(link).toHaveAttribute('href', '/contact')
    }
    expect(screen.getByText('Mission')).toBeInTheDocument()
    expect(screen.getByText('Vision')).toBeInTheDocument()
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

  it('renders the contact form when navigating to contact', () => {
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

  it('opens a case study from the portfolio and links to contact', () => {
    window.history.pushState({}, '', '/portfolio')
    render(<App />)
    fireEvent.click(screen.getByRole('link', { name: /Condor/ }))
    expect(window.location.pathname).toBe('/portfolio/condor')
    expect(document.title).toBe('PinkBunnyStudios | Condor')
    expect(
      screen.getByRole('link', { name: 'I want something like this' }),
    ).toHaveAttribute('href', '/contact')
    window.history.pushState({}, '', '/')
  })

  it('sends unknown case studies back to the portfolio', () => {
    window.history.pushState({}, '', '/portfolio/nope')
    render(<App />)
    expect(window.location.pathname).toBe('/portfolio')
    window.history.pushState({}, '', '/')
  })
})
