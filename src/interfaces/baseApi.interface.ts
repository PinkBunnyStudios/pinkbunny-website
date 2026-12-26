/** Envoltorio de respuesta de pinkbunny-api. */
export interface IBaseApi<T> {
  code: number
  success: boolean
  data: T | null
  message: string
}
