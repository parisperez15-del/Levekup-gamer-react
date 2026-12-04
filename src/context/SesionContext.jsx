import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { leer, guardar, borrar } from '../utils/storage'
import { api, CLAVE_SESION, EVENTO_SESION_EXPIRADA } from '../api/cliente'

export { CLAVE_SESION }
const SesionContext = createContext(null)
export const MARGEN_RENOVACION_MS = 10 * 60 * 1000

export function leerSesionGuardada() {
  const s = leer(CLAVE_SESION, null)
  if (!s?.token || !s?.usuario) return null
  if (s.expiraEn && Date.now() >= s.expiraEn) {
    borrar(CLAVE_SESION)
    return null
  }
  return s
}

export function SesionProvider({ children }) {
  const [sesion, setSesion] = useState(leerSesionGuardada)
  const [aviso, setAviso] = useState('')

  const guardarSesion = useCallback((respuesta) => {
    const nueva = { token: respuesta.token, expiraEn: respuesta.expiraEn, usuario: respuesta.usuario }
    guardar(CLAVE_SESION, nueva)
    setSesion(nueva)
    setAviso('')
    return nueva.usuario
  }, [])

  const cerrarSesion = useCallback((motivo = '') => {
    borrar(CLAVE_SESION)
    setSesion(null)
    setAviso(motivo)
  }, [])

  async function iniciarSesion(correo, contrasena) {
    return guardarSesion(await api.post('/auth/login', { correo, contrasena }))
  }

  async function registrar(datos) {
    return guardarSesion(await api.post('/auth/registro', datos))
  }

  const token = sesion?.token
  useEffect(() => {
    if (!token) return
    let cancelado = false
    api.get('/auth/me')
      .then((usuario) => {
        if (cancelado) return
        setSesion((s) => {
          if (!s) return s
          const actualizada = { ...s, usuario }
          guardar(CLAVE_SESION, actualizada)
          return actualizada
        })
      })
      .catch((err) => {
        if (!cancelado && err.status === 401) cerrarSesion('Tu sesión expiró. Inicia sesión nuevamente.')
      })
    return () => { cancelado = true }
  }, [token, cerrarSesion])

  const expiraEn = sesion?.expiraEn
  useEffect(() => {
    if (!token || !expiraEn) return
    const espera = Math.max(0, expiraEn - Date.now() - MARGEN_RENOVACION_MS)
    const id = setTimeout(() => {
      api.post('/auth/renovar').then(guardarSesion).catch(() => {})
    }, Math.min(espera, 2 ** 31 - 1))
    return () => clearTimeout(id)
  }, [token, expiraEn, guardarSesion])

  useEffect(() => {
    if (!expiraEn) return
    const restante = expiraEn - Date.now()
    const id = setTimeout(() => cerrarSesion('Tu sesión expiró. Inicia sesión nuevamente.'), Math.max(0, Math.min(restante, 2 ** 31 - 1)))
    return () => clearTimeout(id)
  }, [expiraEn, cerrarSesion])

  useEffect(() => {
    const alExpirar = () => cerrarSesion('Tu sesión expiró. Inicia sesión nuevamente.')
    const alCambiarStorage = (e) => { if (e.key === CLAVE_SESION) setSesion(leerSesionGuardada()) }
    window.addEventListener(EVENTO_SESION_EXPIRADA, alExpirar)
    window.addEventListener('storage', alCambiarStorage)
    return () => {
      window.removeEventListener(EVENTO_SESION_EXPIRADA, alExpirar)
      window.removeEventListener('storage', alCambiarStorage)
    }
  }, [cerrarSesion])

  const usuario = sesion?.usuario || null
  const rol = usuario?.tipoUsuario
  const esAdmin = rol === 'Administrador'
  const puedeEntrarAdmin = esAdmin || rol === 'Vendedor'

  const tieneRol = (...roles) => Boolean(rol && roles.includes(rol))

  return (
    <SesionContext.Provider
      value={{ usuario, token: sesion?.token, esAdmin, puedeEntrarAdmin, tieneRol, aviso, iniciarSesion, registrar, cerrarSesion: () => cerrarSesion() }}
    >
      {children}
    </SesionContext.Provider>
  )
}

export function useSesion() {
  const ctx = useContext(SesionContext)
  if (!ctx) throw new Error('useSesion debe usarse dentro de <SesionProvider>')
  return ctx
}
