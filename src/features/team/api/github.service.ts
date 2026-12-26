import type { IBaseApi } from '~/interfaces/baseApi.interface'
import { SERVICE } from '~/shared/http/axios'
import type { IGitHubContributions } from '../interfaces/github.interface'

export const GITHUB_ENDPOINTS = {
  contributions: '/v0/github/contributions',
}

export const getContributions = async (
  username: string,
): Promise<IGitHubContributions> => {
  const { data } = await SERVICE.get<IBaseApi<IGitHubContributions>>(
    `${GITHUB_ENDPOINTS.contributions}/${encodeURIComponent(username)}`,
  )

  // Sin backend, el hosting estático responde HTML con 200: también es error.
  if (!data?.success || !Array.isArray(data.data?.days)) {
    throw new Error('Invalid contributions payload')
  }

  return data.data
}
