import { useMemo } from 'react'
import { useFetchContributions } from '../api/github.queries'
import type { ContributionCell } from '../interfaces/team.interface'

export interface IUseGitHubContributions {
  days: ContributionCell[]
  totalContributions: number | null
  isLoading: boolean
  hasError: boolean
}

/** Datos en vivo de GitHub; si el API no responde, usa los datos semilla. */
const useGitHubContributions = (
  username: string | undefined,
  fallback: ContributionCell[],
): IUseGitHubContributions => {
  const { data, isFetching, isError } = useFetchContributions(username)

  const days = useMemo(
    () =>
      data?.days.map(({ date, count, level }) => ({ date, count, level })) ??
      fallback,
    [data, fallback],
  )

  return useMemo(
    () => ({
      days,
      totalContributions: data?.total_contributions ?? null,
      isLoading: isFetching,
      hasError: isError,
    }),
    [days, data, isFetching, isError],
  )
}

export default useGitHubContributions
