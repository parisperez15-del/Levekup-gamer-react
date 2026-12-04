import { vi } from 'vitest'
import { API_URL } from '../api/cliente'

export function simularApi(manejador) {
  const fetchFalso = vi.fn(async (url, opciones = {}) => {
    const ruta = String(url).replace(API_URL, '')
    const cuerpo = opciones.body ? JSON.parse(opciones.body) : undefined
    const { status = 200, body = null } = (await manejador(opciones.method || 'GET', ruta, cuerpo, opciones.headers || {})) || {}
    return {
      ok: status >= 200 && status < 300,
      status,
      text: async () => (body === null || body === undefined ? '' : JSON.stringify(body)),
    }
  })
  vi.stubGlobal('fetch', fetchFalso)
  return fetchFalso
}

export function sesionDePrueba(usuario, { token = 'token.de.prueba', expiraEn = Date.now() + 3600_000 } = {}) {
  return JSON.stringify({ token, expiraEn, usuario })
}
