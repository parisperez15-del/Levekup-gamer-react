import { api } from '../api/cliente'
import { notificar } from './almacen'

let categorias = []

export async function cargarCategorias() {
  establecerCategorias(await api.get('/categorias'))
  return categorias
}

export function establecerCategorias(lista) {
  categorias = (Array.isArray(lista) ? lista : []).map((c, i) =>
    typeof c === 'string' ? { id: i + 1, nombre: c, cantidadProductos: 0 } : c,
  )
  notificar()
}

export function obtenerCategorias() {
  return categorias.map((c) => c.nombre)
}

export function obtenerCategoriasDetalle() {
  return categorias
}

function idDe(nombre) {
  const c = categorias.find((x) => x.nombre === nombre)
  if (!c) throw new Error('Categoría no encontrada')
  return c.id
}

export async function crearCategoria(nombre) {
  const limpio = (nombre || '').trim()
  if (!limpio) throw new Error('El nombre es obligatorio')
  const nueva = await api.post('/categorias', { nombre: limpio })
  establecerCategorias([...categorias, nueva])
  return nueva
}

export async function actualizarCategoria(anterior, nuevo) {
  const actualizada = await api.put(`/categorias/${idDe(anterior)}`, { nombre: nuevo.trim() })
  establecerCategorias(categorias.map((c) => (c.id === actualizada.id ? actualizada : c)))
  return actualizada
}

export async function eliminarCategoria(nombre) {
  const id = idDe(nombre)
  await api.delete(`/categorias/${id}`)
  establecerCategorias(categorias.filter((c) => c.id !== id))
}
