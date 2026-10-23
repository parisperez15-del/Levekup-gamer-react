/**
 * categorias.js — CRUD de categorías (vista admin Categoría → Nueva / Editar).
 * Persistido en localStorage con la clave 'levelup_categorias'.
 */
import { leer, guardar } from '../utils/storage'

const CLAVE = 'levelup_categorias'

export const CATEGORIAS_INICIALES = [
  'Juegos de Mesa', 'Accesorios', 'Consolas', 'Computadores Gamers', 'Sillas Gamers',
  'Mouse', 'Mousepad', 'Poleras Personalizadas', 'Polerones Gamers Personalizados', 'Servicio Técnico',
]

export function obtenerCategorias() {
  const cats = leer(CLAVE, null)
  if (cats) return cats
  guardar(CLAVE, CATEGORIAS_INICIALES)
  return [...CATEGORIAS_INICIALES]
}

export function crearCategoria(nombre) {
  const limpio = (nombre || '').trim()
  if (!limpio) throw new Error('El nombre es obligatorio')
  const cats = obtenerCategorias()
  if (cats.some((c) => c.toLowerCase() === limpio.toLowerCase())) throw new Error('La categoría ya existe')
  guardar(CLAVE, [...cats, limpio])
  return limpio
}

export function actualizarCategoria(anterior, nuevo) {
  const cats = obtenerCategorias().map((c) => (c === anterior ? nuevo.trim() : c))
  guardar(CLAVE, cats)
}

export function eliminarCategoria(nombre) {
  guardar(CLAVE, obtenerCategorias().filter((c) => c !== nombre))
}
