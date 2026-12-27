export interface IGitHubContributionDay {
  date: string
  count: number
  level: 0 | 1 | 2 | 3 | 4
  weekday: number
}

export interface IGitHubContributions {
  username: string
  total_contributions: number
  days: IGitHubContributionDay[]
  stale: boolean
  cached: boolean
}
