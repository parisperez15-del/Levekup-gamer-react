/**
 * usuarios.js — "BASE DE DATOS" SIMULADA DE USUARIOS + CRUD
 * Clave localStorage: 'levelup_usuarios'.
 *
 * Cuentas de prueba (para la presentación):
 *   admin@duoc.cl       / admin123  -> Administrador (acceso total al panel)
 *   vendedor@gmail.com  / vend123   -> Vendedor (solo productos y órdenes)
 *   Cualquiera que se registre       -> Cliente (solo tienda)
 */
import { leer, guardar } from '../utils/storage'

const CLAVE = 'levelup_usuarios'

export const USUARIOS_INICIALES = [
  { run: '123456785', nombre: 'Administradora', apellidos: 'Level-Up', correo: 'admin@duoc.cl', contrasena: 'admin123', tipoUsuario: 'Administrador', region: 'Región Metropolitana de Santiago', comuna: 'Maipú', direccion: 'Av. Principal 123' },
  { run: '987654325', nombre: 'Vendedor', apellidos: 'Demo', correo: 'vendedor@gmail.com', contrasena: 'vend123', tipoUsuario: 'Vendedor', region: 'Región de Ñuble', comuna: 'Chillán', direccion: 'Calle Comercio 456' },
]

/* READ */
export function obtenerUsuarios() {
  const u = leer(CLAVE, null)
  if (u) return u
  guardar(CLAVE, USUARIOS_INICIALES)
  return [...USUARIOS_INICIALES]
}

export function buscarUsuarioPorCorreo(correo) {
  return obtenerUsuarios().find((u) => u.correo.toLowerCase() === (correo || '').toLowerCase())
}

export function buscarUsuarioPorRun(run) {
  return obtenerUsuarios().find((u) => u.run === run)
}

/** Valida correo + contraseña. Devuelve el usuario (sin contraseña) o null. */
export function autenticar(correo, contrasena) {
  const u = buscarUsuarioPorCorreo(correo)
  if (!u || u.contrasena !== contrasena) return null
  const { contrasena: _omitida, ...sinClave } = u
  return sinClave
}

/* CREATE */
export function crearUsuario(usuario) {
  if (buscarUsuarioPorCorreo(usuario.correo)) throw new Error('El correo ya está registrado')
  if (buscarUsuarioPorRun(usuario.run)) throw new Error('El RUN ya está registrado')
  const nuevo = { tipoUsuario: 'Cliente', ...usuario }
  guardar(CLAVE, [...obtenerUsuarios(), nuevo])
  return nuevo
}

/* UPDATE */
export function actualizarUsuario(run, cambios) {
  const usuarios = obtenerUsuarios()
  const i = usuarios.findIndex((u) => u.run === run)
  if (i === -1) throw new Error('Usuario no encontrado')
  // Si la contraseña viene vacía en el formulario de edición, se conserva la anterior.
  const datos = { ...cambios }
  if (!datos.contrasena) delete datos.contrasena
  usuarios[i] = { ...usuarios[i], ...datos, run }
  guardar(CLAVE, usuarios)
  return usuarios[i]
}

/* DELETE */
export function eliminarUsuario(run) {
  guardar(CLAVE, obtenerUsuarios().filter((u) => u.run !== run))
}
