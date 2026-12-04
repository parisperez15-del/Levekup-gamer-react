import { api } from '../api/cliente'
import { notificar } from './almacen'

let usuarios = []

export async function cargarUsuarios() {
  establecerUsuarios(await api.get('/usuarios'))
  return usuarios
}

export function establecerUsuarios(lista) {
  usuarios = Array.isArray(lista) ? lista : []
  notificar()
}

export function obtenerUsuarios() {
  return usuarios
}

export function buscarUsuarioPorRun(run) {
  return usuarios.find((u) => u.run === run)
}

export async function obtenerHistorial(run) {
  return api.get(`/usuarios/${encodeURIComponent(run)}/ordenes`)
}

function aPeticion(u) {
  return {
    run: String(u.run || '').toUpperCase(),
    nombre: u.nombre,
    apellidos: u.apellidos,
    correo: u.correo,
    contrasena: u.contrasena || null,
    tipoUsuario: u.tipoUsuario || 'Cliente',
    region: u.region,
    comuna: u.comuna,
    direccion: u.direccion,
  }
}

export async function crearUsuario(usuario) {
  const nuevo = await api.post('/usuarios', aPeticion(usuario))
  establecerUsuarios([...usuarios, nuevo])
  return nuevo
}

export async function actualizarUsuario(run, cambios) {
  const actual = buscarUsuarioPorRun(run) || {}
  const actualizado = await api.put(`/usuarios/${encodeURIComponent(run)}`, aPeticion({ ...actual, ...cambios, run }))
  establecerUsuarios(usuarios.map((u) => (u.run === run ? actualizado : u)))
  return actualizado
}

export async function eliminarUsuario(run) {
  await api.delete(`/usuarios/${encodeURIComponent(run)}`)
  establecerUsuarios(usuarios.filter((u) => u.run !== run))
}
