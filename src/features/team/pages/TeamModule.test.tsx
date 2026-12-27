import { fireEvent, render, screen } from '@testing-library/react'
import { describe, it, expect, beforeEach } from 'vitest'
import App from '~/App'

describe('Team & TeamProfile', () => {
  beforeEach(() => {
    window.history.pushState({}, '', '/team')
  })

  it('renders all 3 members with their exact roles', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', { name: 'The Team' }),
    ).toBeInTheDocument()
    expect(screen.getByText('Alan Escudero')).toBeInTheDocument()
    expect(screen.getByText('Technical Lead')).toBeInTheDocument()
    expect(screen.getByText('Hector Balan')).toBeInTheDocument()
    expect(screen.getByText('Full Stack & Mobile Engineer')).toBeInTheDocument()
    expect(screen.getByText('Sebastian Pineda')).toBeInTheDocument()
    expect(screen.getByText('UX/UI Designer')).toBeInTheDocument()
  })

  it('opens TeamProfile with all sections when clicking a member', () => {
    render(<App />)

    fireEvent.click(screen.getByRole('button', { name: /Alan Escudero/i }))

    expect(
      screen.getByRole('region', { name: 'Member overview' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Featured Projects' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('region', { name: 'Year of Contributions' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('region', { name: 'Language Split' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'About' })).toBeInTheDocument()
    expect(screen.getByText('PinkBunnyStudios')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Experience' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Contact' })).toBeInTheDocument()
  })

  it('opens and closes ProjectModal, and returns to the Team grid via Back to The Team', () => {
    render(<App />)

    fireEvent.click(screen.getByRole('button', { name: /Hector Balan/i }))

    const viewProjectButtons = screen.getAllByRole('button', {
      name: /View Project/i,
    })
    fireEvent.click(viewProjectButtons[0])

    expect(screen.getByRole('dialog')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Close modal' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /Back to The Team/i }))
    expect(
      screen.getByRole('heading', { name: 'The Team' }),
    ).toBeInTheDocument()
  })

  it('integrates The Team navigation and active state in App', () => {
    render(<App />)

    const teamNavButton = screen.getByRole('button', { name: /the team/i })
    fireEvent.click(teamNavButton)

    expect(teamNavButton).toHaveAttribute('aria-current', 'page')
    expect(
      screen.getByRole('heading', { name: 'The Team' }),
    ).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /Sebastian Pineda/i }))
    expect(
      screen.getByRole('region', { name: 'Member overview' }),
    ).toBeInTheDocument()

    // Header and Footer are hidden on TeamProfile
    expect(
      screen.queryByRole('button', { name: 'The Team' }),
    ).not.toBeInTheDocument()
    expect(screen.queryByRole('contentinfo')).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /Back to The Team/i }))
    expect(
      screen.getByRole('heading', { name: 'The Team' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: /the team/i }),
    ).toBeInTheDocument()
  })

  it('supports Escape modal close and telemetry hover interactions', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: /Alan Escudero/i }))

    // ProjectModal Escape key dismissal
    fireEvent.click(screen.getAllByRole('button', { name: /View Project/i })[0])
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    // ContributionHeatmap focus/hover tooltip
    const heatmapCells = screen.getAllByRole('button', {
      name: /contributions on/i,
    })
    expect(heatmapCells).toHaveLength(364)
    fireEvent.focus(heatmapCells[0])
    expect(screen.getByRole('status')).toHaveTextContent(/events on/i)

    // LanguageDonut legend click readout
    const donutRegion = screen.getByRole('region', { name: 'Language Split' })
    const legendButtons = donutRegion.querySelectorAll('ul button')
    expect(legendButtons.length).toBeGreaterThan(1)
    fireEvent.click(legendButtons[1])
    expect(donutRegion).toHaveTextContent('28%')
  })

  it('renders Alan Escudero verified photo, GitHub, CV Icon+Text link, swapped siders, and carousel controls', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: /Alan Escudero/i }))

    const avatar = screen.getByRole('img', { name: 'Alan Escudero portrait' })
    expect(avatar).toHaveAttribute('src', '/images/team/AlanEscudero.jpg')
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
      'href',
      'https://github.com/Genzan',
    )
    const cvLink = screen.getByRole('link', { name: 'Download CV' })
    expect(cvLink).toHaveAttribute('href', '/cv/CV_ALAN.pdf')
    expect(screen.getByRole('link', { name: 'Email' })).toHaveAttribute(
      'href',
      'mailto:alan.escudero.caporal@gmail.com',
    )

    // Left Sider: Full-height Experience
    const leftSider = screen.getByRole('complementary', { name: 'Experience' })
    expect(leftSider).toHaveTextContent('Experience')
    expect(leftSider).toHaveTextContent('Inter.mx')
    expect(screen.queryByText(/55-3334-7733/)).not.toBeInTheDocument()

    // Right Column: About + Contact + Credentials & Languages
    expect(screen.getByText('PinkBunnyStudios')).toBeInTheDocument()
    expect(
      screen.getByRole('region', { name: 'Credentials & Languages' }),
    ).toHaveTextContent('ITESM Campus Veracruz')
    expect(
      screen.getByRole('region', { name: 'Credentials & Languages' }),
    ).toHaveTextContent('SEP Cédula Profesional #7162565')
    expect(
      screen.getByRole('region', { name: 'Credentials & Languages' }),
    ).toHaveTextContent('Consensys Academy')

    // Featured Projects Carousel controls
    expect(screen.getByText('Slide 1 / 2')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Next projects' }))
    expect(screen.getByText('Slide 2 / 2')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Previous projects' }))
    expect(screen.getByText('Slide 1 / 2')).toBeInTheDocument()
  })

  it('shows Hector Balan CV data and redirects the old misspelled URL', () => {
    window.history.pushState({}, '', '/team/hector-balam')
    render(<App />)

    expect(window.location.pathname).toBe('/team/hector-balan')
    expect(screen.getByText('Software Consultancy')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Download CV' })).toHaveAttribute(
      'href',
      '/cv/CV_HECTOR.pdf',
    )
    expect(screen.queryByText(/999 788/)).not.toBeInTheDocument()
    expect(
      screen.getByRole('region', { name: 'Language Split' }),
    ).toHaveTextContent('49%')
    expect(
      screen.getByRole('region', { name: 'Year of Contributions' }),
    ).toBeInTheDocument()
  })

  it('starts in English and translates the profiles to Spanish', () => {
    window.history.pushState({}, '', '/team/hector-balan')
    render(<App />)
    expect(screen.getByText(/I build web, mobile and AI-powered/)).toBeVisible()

    fireEvent.click(screen.getByRole('button', { name: 'Open settings' }))
    fireEvent.click(screen.getByRole('button', { name: 'es' }))

    expect(screen.getByText(/Construyo productos web, móviles/)).toBeVisible()
    expect(screen.getByText('Ingeniería Mecatrónica')).toBeVisible()
    expect(screen.getByRole('link', { name: 'Correo' })).toBeVisible()
    fireEvent.click(screen.getByRole('button', { name: 'en' }))
  })

  it('opens the workshop page from the profile and comes back', () => {
    window.history.pushState({}, '', '/team/hector-balan')
    render(<App />)

    fireEvent.click(screen.getByRole('button', { name: 'Enter the workshop' }))
    expect(window.location.pathname).toBe('/team/hector-balan/maker')
    expect(screen.getByText('Stepper motors')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Back to profile' }))
    expect(window.location.pathname).toBe('/team/hector-balan')
  })

  it('has no workshop for members without one', () => {
    window.history.pushState({}, '', '/team/alan-escudero/maker')
    render(<App />)
    expect(window.location.pathname).toBe('/team')
  })
})
