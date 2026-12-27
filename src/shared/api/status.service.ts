import { SERVICE } from '~/shared/http/axios'

export const STATUS_ENDPOINTS = {
  root: '/',
}

/**
 * Mensaje de texto plano de la raíz del API. Sin backend detrás de /api, el
 * hosting estático responde el index.html de la SPA: eso no es un mensaje.
 */
export const getApiMessage = async (): Promise<string | null> => {
  const { data, headers } = await SERVICE.get<string>(STATUS_ENDPOINTS.root, {
    responseType: 'text',
  })
  const text = String(data).trim()
  const isHtml =
    String(headers['content-type'] ?? '').includes('text/html') ||
    /^<!doctype|^<html/i.test(text)

  return isHtml || !text ? null : text
}
