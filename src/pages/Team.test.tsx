import { fireEvent, render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import App from '../App'
import Team from './Team'

describe('Team & TeamProfile', () => {
  it('renders all 3 members with their exact roles', () => {
    render(<Team />)

    expect(screen.getByRole('heading', { name: 'The Team' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Alan Escudero' })).toBeInTheDocument()
    expect(screen.getByText('Technical Lead')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Hector Balam' })).toBeInTheDocument()
    expect(screen.getByText('Frontend Sr')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Sebastian Pineda' })).toBeInTheDocument()
    expect(screen.getByText('UX/UI')).toBeInTheDocument()
  })

  it('opens TeamProfile with all sections when clicking a member', () => {
    render(<Team />)

    fireEvent.click(screen.getByRole('button', { name: 'View profile for Alan Escudero' }))

    expect(screen.getByRole('region', { name: 'Member overview' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Featured Projects' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: 'Year of Contributions' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: 'Language Split' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'About' })).toBeInTheDocument()
    expect(screen.getByText('PinkBunnyStudios')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Experience' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Contact' })).toBeInTheDocument()
  })

  it('opens and closes ProjectModal, and returns to the Team grid via Back to The Team', () => {
    render(<Team />)

    fireEvent.click(screen.getByRole('button', { name: 'View profile for Hector Balam' }))

    const viewProjectButtons = screen.getAllByRole('button', {
      name: /View project details for/i,
    })
    fireEvent.click(viewProjectButtons[0])

    expect(screen.getByRole('dialog')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Close modal' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /Back to The Team/i }))
    expect(screen.getByRole('heading', { name: 'The Team' })).toBeInTheDocument()
  })

  it('integrates The Team navigation and active state in App', () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(
      () => new Promise(() => {}),
    )
    try {
      render(<App />)

      const teamNavLink = screen.getByRole('link', { name: /the team/i })
      fireEvent.click(teamNavLink)

      expect(teamNavLink).toHaveClass('active')
      expect(screen.getByRole('heading', { name: 'The Team' })).toBeInTheDocument()

      fireEvent.click(screen.getByRole('button', { name: 'View profile for Sebastian Pineda' }))
      expect(screen.getByRole('region', { name: 'Member overview' })).toBeInTheDocument()

      // Header and Footer are hidden on TeamProfile
      expect(screen.queryByRole('link', { name: 'THE TEAM' })).not.toBeInTheDocument()
      expect(screen.queryByRole('contentinfo')).not.toBeInTheDocument()

      fireEvent.click(screen.getByRole('button', { name: /Back to The Team/i }))
      expect(screen.getByRole('heading', { name: 'The Team' })).toBeInTheDocument()
      expect(screen.getByRole('link', { name: /the team/i })).toBeInTheDocument()
    } finally {
      fetchSpy.mockRestore()
    }
  })

  it('supports Escape modal close and telemetry hover interactions', () => {
    render(<Team />)
    fireEvent.click(screen.getByRole('button', { name: 'View profile for Alan Escudero' }))

    // ProjectModal Escape key dismissal
    fireEvent.click(screen.getAllByRole('button', { name: /View Project/i })[0])
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    // ContributionHeatmap focus/hover tooltip
    const heatmapCells = screen.getAllByRole('button', { name: /contributions on/i })
    expect(heatmapCells.length).toBe(364)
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
    render(<Team />)
    fireEvent.click(screen.getByRole('button', { name: 'View profile for Alan Escudero' }))

    const avatar = screen.getByRole('img', { name: 'Alan Escudero portrait' })
    expect(avatar).toHaveAttribute('src', '/images/team/AlanEscudero.jpg')
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
      'href',
      'https://github.com/Genzan'
    )
    const cvLink = screen.getByRole('link', { name: 'Download CV' })
    expect(cvLink).toHaveAttribute('href', '/cv/CV_ALAN.pdf')
    expect(cvLink).toHaveClass('team-profile__contact-link')
    expect(screen.getByRole('link', { name: 'Email' })).toHaveAttribute(
      'href',
      'mailto:alan.escudero.caporal@gmail.com'
    )

    // Left Sider: Combined Credentials & Languages + Experience
    const leftSider = screen.getByRole('complementary', { name: 'Credentials and experience' })
    expect(leftSider).toHaveTextContent('Credentials & Languages')
    expect(leftSider).toHaveTextContent('ITESM Campus Veracruz')
    expect(leftSider).toHaveTextContent('SEP Cédula Profesional #7162565')
    expect(leftSider).toHaveTextContent('Consensys Academy')
    expect(leftSider).toHaveTextContent('Experience')
    expect(leftSider).toHaveTextContent('Inter.mx')
    expect(screen.queryByText(/55-3334-7733/)).not.toBeInTheDocument()

    // Right Sider: About (matching Experience/Contact style) + Contact
    const rightSider = screen.getByRole('complementary', { name: 'About and contact' })
    expect(rightSider).toHaveTextContent('About')
    expect(rightSider).toHaveTextContent('PinkBunnyStudios')
    expect(rightSider).toHaveTextContent('Contact')
    expect(rightSider).toHaveTextContent('Download CV')

    // Featured Projects Carousel controls (no 1 / 3 counter)
    expect(screen.queryByText('1 / 3')).not.toBeInTheDocument()
    const firstSlideTab = screen.getByRole('tab', { name: /Show project 1:/i })
    const secondSlideTab = screen.getByRole('tab', { name: /Show project 2:/i })
    expect(firstSlideTab).toHaveAttribute('aria-selected', 'true')
    fireEvent.click(screen.getByRole('button', { name: 'Next project' }))
    expect(secondSlideTab).toHaveAttribute('aria-selected', 'true')
    fireEvent.click(screen.getByRole('button', { name: 'Previous project' }))
    expect(firstSlideTab).toHaveAttribute('aria-selected', 'true')
  })
})
