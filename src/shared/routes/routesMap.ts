export const mapRoutes = {
  home: '/',
  portfolio: '/portfolio',
  portfolioCase: '/portfolio/:slug',
  team: '/team',
  teamProfile: '/team/:slug',
  teamMaker: '/team/:slug/maker',
  contact: '/contact',
} as const

export type NavPageKey = 'home' | 'portfolio' | 'team' | 'contact'

export const teamProfilePath = (slug: string) =>
  `${mapRoutes.team}/${encodeURIComponent(slug)}`

export const teamMakerPath = (slug: string) => `${teamProfilePath(slug)}/maker`

export const portfolioCasePath = (slug: string) =>
  `${mapRoutes.portfolio}/${slug}`
