import { leer } from '../utils/storage'

export const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:8080/api/v1').replace(/\/$/, '')
export const CLAVE_SESION = 'levelup_sesion'
export const EVENTO_SESION_EXPIRADA = 'levelup:sesion-expirada'

export class ErrorApi extends Error {
  constructor(mensaje, status, campos) {
    super(mensaje)
    this.status = status
    this.campos = campos
  }
}

export function obtenerToken() {
  return leer(CLAVE_SESION, null)?.token || null
}

export async function peticion(metodo, ruta, cuerpo) {
  const token = obtenerToken()
  const headers = { Accept: 'application/json' }
  if (cuerpo !== undefined) headers['Content-Type'] = 'application/json'
  if (token) headers.Authorization = `Bearer ${token}`

  let respuesta
  try {
    respuesta = await fetch(`${API_URL}${ruta}`, {
      method: metodo,
      headers,
      body: cuerpo !== undefined ? JSON.stringify(cuerpo) : undefined,
    })
  } catch {
    throw new ErrorApi('No se pudo conectar con el servidor. ¿Está corriendo el backend en ' + API_URL + '?', 0)
  }

  const texto = respuesta.status === 204 ? '' : await respuesta.text()
  const datos = texto ? JSON.parse(texto) : null

  if (!respuesta.ok) {
    if (respuesta.status === 401 && token) window.dispatchEvent(new Event(EVENTO_SESION_EXPIRADA))
    const mensaje = datos?.mensaje || `Error ${respuesta.status}`
    throw new ErrorApi(mensaje, respuesta.status, datos?.campos)
  }
  return datos
}

export const api = {
  get: (ruta) => peticion('GET', ruta),
  post: (ruta, cuerpo) => peticion('POST', ruta, cuerpo ?? {}),
  put: (ruta, cuerpo) => peticion('PUT', ruta, cuerpo ?? {}),
  delete: (ruta) => peticion('DELETE', ruta),
}
