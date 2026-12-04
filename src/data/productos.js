import { api } from '../api/cliente'
import { notificar } from './almacen'
import { obtenerCategorias } from './categorias'

export const IMAGEN_POR_CATEGORIA = {
  'Juegos de Mesa': '/img/juegos-de-mesa.svg',
  Accesorios: '/img/accesorios.svg',
  Consolas: '/img/consolas.svg',
  'Computadores Gamers': '/img/computadores-gamers.svg',
  'Sillas Gamers': '/img/sillas-gamers.svg',
  Mouse: '/img/mouse.svg',
  Mousepad: '/img/mousepad.svg',
  'Poleras Personalizadas': '/img/poleras-personalizadas.svg',
  'Polerones Gamers Personalizados': '/img/polerones-gamers-personalizados.svg',
  'Servicio Técnico': '/img/servicio-tecnico.svg',
}

let productos = []

export async function cargarProductos() {
  establecerProductos(await api.get('/productos'))
  return productos
}

export function establecerProductos(lista) {
  productos = Array.isArray(lista) ? lista : []
  notificar()
}

export function obtenerProductos() {
  return productos
}

export function obtenerProductoPorCodigo(codigo) {
  return productos.find((p) => p.codigo === codigo)
}

export function obtenerProductosPorCategoria(categoria) {
  return productos.filter((p) => p.categoria === categoria)
}

export function obtenerProductosEnOferta() {
  return productos.filter((p) => p.precioOferta && p.precioOferta < p.precio)
}

export function obtenerProductosCriticos() {
  return productos.filter((p) => p.stockCritico > 0 && p.stock <= p.stockCritico)
}

export function buscarProductos(texto) {
  const t = (texto || '').trim().toLowerCase()
  if (!t) return productos
  return productos.filter(
    (p) => p.nombre.toLowerCase().includes(t) || p.codigo.toLowerCase().includes(t) || p.categoria.toLowerCase().includes(t),
  )
}

export async function crearProducto(producto) {
  const nuevo = await api.post('/productos', aPeticion(producto))
  establecerProductos([...productos, nuevo])
  return nuevo
}

export async function actualizarProducto(codigo, cambios) {
  const actual = obtenerProductoPorCodigo(codigo) || {}
  const actualizado = await api.put(`/productos/${encodeURIComponent(codigo)}`, aPeticion({ ...actual, ...cambios, codigo }))
  establecerProductos(productos.map((p) => (p.codigo === codigo ? actualizado : p)))
  return actualizado
}

export async function eliminarProducto(codigo) {
  await api.delete(`/productos/${encodeURIComponent(codigo)}`)
  establecerProductos(productos.filter((p) => p.codigo !== codigo))
  return true
}

export function precioFinal(producto) {
  return producto.precioOferta && producto.precioOferta < producto.precio ? producto.precioOferta : producto.precio
}

export function imagenProducto(producto) {
  return producto.imagen || IMAGEN_POR_CATEGORIA[producto.categoria] || '/img/accesorios.svg'
}

export function aPeticion(p) {
  const numeroOpcional = (v) => (v === '' || v === null || v === undefined ? null : Number(v))
  return {
    codigo: String(p.codigo || '').trim().toUpperCase(),
    nombre: p.nombre,
    descripcion: p.descripcion || null,
    precio: Number(p.precio),
    precioOferta: numeroOpcional(p.precioOferta),
    stock: Number(p.stock),
    stockCritico: numeroOpcional(p.stockCritico) ?? 0,
    categoria: p.categoria,
    imagen: p.imagen || null,
  }
}

export { obtenerCategorias }
