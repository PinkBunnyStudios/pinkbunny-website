import axios from 'axios'

/** Único módulo que lee la URL base del API. */
const rawBaseURL: string = import.meta.env.VITE_API_URL || '/api'
export const baseURL = rawBaseURL.endsWith('/')
  ? rawBaseURL.slice(0, -1)
  : rawBaseURL

export const SERVICE = axios.create({ baseURL })
