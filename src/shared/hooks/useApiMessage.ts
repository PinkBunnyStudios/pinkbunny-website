import { useMemo } from 'react'
import { useFetchApiMessage } from '~/shared/api/status.queries'

export interface IUseApiMessage {
  apiMessage: string | null
  hasError: boolean
}

const useApiMessage = (): IUseApiMessage => {
  const { data, isError } = useFetchApiMessage()

  return useMemo(
    () => ({ apiMessage: data ?? null, hasError: isError }),
    [data, isError],
  )
}

export default useApiMessage
