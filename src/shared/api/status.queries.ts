import { useQuery } from '@tanstack/react-query'
import type { AxiosError } from 'axios'
import { getApiMessage } from './status.service'

const cacheKeys = {
  getApiMessage: 'status-get-api-message',
}

export const useFetchApiMessage = () => {
  return useQuery<string | null, AxiosError>({
    queryKey: [cacheKeys.getApiMessage],
    queryFn: getApiMessage,
    retry: false,
    refetchOnWindowFocus: false,
  })
}
