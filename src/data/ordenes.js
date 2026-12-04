import { api } from '../api/cliente'
import { leer, guardar } from '../utils/storage'
import { notificar } from './almacen'

const CLAVE_ULTIMA = 'levelup_ultima_orden'
let ordenes = []

export async function cargarOrdenes() {
  establecerOrdenes(await api.get('/ordenes'))
  return ordenes
}

export async function cargarMisOrdenes() {
  return api.get('/ordenes/mias')
}

export function establecerOrdenes(lista) {
  ordenes = Array.isArray(lista) ? lista : []
  notificar()
}

export function obtenerOrdenes() {
  return ordenes
}

export function obtenerOrden(numero) {
  const n = String(numero)
  const ultima = leer(CLAVE_ULTIMA, null)
  return ordenes.find((o) => o.numero === n) || (ultima?.numero === n ? ultima : undefined)
}

export async function buscarOrden(numero) {
  return api.get(`/ordenes/${encodeURIComponent(numero)}`)
}

export function obtenerOrdenesPorCorreo(correo) {
  return ordenes.filter((o) => o.cliente.correo.toLowerCase() === (correo || '').toLowerCase())
}

export async function crearOrden({ cliente, direccion, items, simularRechazo = false }) {
  const orden = await api.post('/ordenes', {
    cliente,
    direccion,
    items: items.map((i) => ({ codigo: i.codigo, cantidad: i.cantidad })),
    simularRechazo,
  })
  guardar(CLAVE_ULTIMA, orden)
  establecerOrdenes([orden, ...ordenes])
  return orden
}

export function totalVentas() {
  return ordenes.filter((o) => o.estado === 'Pagada').reduce((acc, o) => acc + o.total, 0)
}
