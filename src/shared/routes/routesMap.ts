export const mapRoutes = {
  home: '/',
  portfolio: '/portfolio',
  team: '/team',
  teamProfile: '/team/:slug',
  contact: '/contact',
} as const

export type NavPageKey = 'home' | 'portfolio' | 'team' | 'contact'

export const teamProfilePath = (slug: string) =>
  `${mapRoutes.team}/${encodeURIComponent(slug)}`
