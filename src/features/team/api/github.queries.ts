import { useQuery } from '@tanstack/react-query'
import type { AxiosError } from 'axios'
import { getContributions } from './github.service'
import type { IGitHubContributions } from '../interfaces/github.interface'

const cacheKeys = {
  getContributions: 'github-get-contributions',
}

export const useFetchContributions = (username: string | undefined) => {
  return useQuery<IGitHubContributions, AxiosError>({
    queryKey: [cacheKeys.getContributions, username],
    queryFn: () => getContributions(username!),
    enabled: Boolean(username),
    retry: false,
    refetchOnWindowFocus: false,
    staleTime: 5 * 60 * 1000,
  })
}
