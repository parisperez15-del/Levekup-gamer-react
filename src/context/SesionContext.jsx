/**
 * SesionContext.jsx — ESTADO GLOBAL DE LA SESIÓN (usuario logueado)
 * Igual idea que el carrito: el navbar, el checkout (autocompleta datos)
 * y las rutas protegidas del admin necesitan saber quién está logueado.
 * Roles: 'Administrador' | 'Vendedor' | 'Cliente'.
 */
import { createContext, useContext, useState } from 'react'
import { leer, guardar, borrar } from '../utils/storage'
import { autenticar } from '../data/usuarios'

export const CLAVE_SESION = 'levelup_sesion'
const SesionContext = createContext(null)

export function SesionProvider({ children }) {
  const [usuario, setUsuario] = useState(() => leer(CLAVE_SESION, null))

  /** Intenta iniciar sesión. Devuelve el usuario o null si las credenciales no calzan. */
  function iniciarSesion(correo, contrasena) {
    const u = autenticar(correo, contrasena)
    if (u) {
      setUsuario(u)
      guardar(CLAVE_SESION, u)
    }
    return u
  }

  /** Inicia sesión directamente con un usuario (se usa justo después de registrarse). */
  function establecerUsuario(u) {
    const { contrasena: _x, ...sinClave } = u
    setUsuario(sinClave)
    guardar(CLAVE_SESION, sinClave)
  }

  function cerrarSesion() {
    setUsuario(null)
    borrar(CLAVE_SESION)
  }

  const esAdmin = usuario?.tipoUsuario === 'Administrador'
  const puedeEntrarAdmin = esAdmin || usuario?.tipoUsuario === 'Vendedor'

  return (
    <SesionContext.Provider value={{ usuario, esAdmin, puedeEntrarAdmin, iniciarSesion, establecerUsuario, cerrarSesion }}>
      {children}
    </SesionContext.Provider>
  )
}

export function useSesion() {
  const ctx = useContext(SesionContext)
  if (!ctx) throw new Error('useSesion debe usarse dentro de <SesionProvider>')
  return ctx
}
