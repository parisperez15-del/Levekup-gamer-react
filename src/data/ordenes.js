/**
 * ordenes.js — Órdenes/boletas generadas en el Checkout.
 * Clave localStorage: 'levelup_ordenes'.
 * Cada orden guarda los datos del cliente, la dirección, los ítems
 * (con el precio al momento de comprar), el total y el estado
 * ('Pagada' o 'Rechazada').
 */
import { leer, guardar } from '../utils/storage'

const CLAVE = 'levelup_ordenes'

export function obtenerOrdenes() {
  return leer(CLAVE, [])
}

export function obtenerOrden(numero) {
  return obtenerOrdenes().find((o) => o.numero === String(numero))
}

/** Órdenes de un cliente (historial de compras en admin). */
export function obtenerOrdenesPorCorreo(correo) {
  return obtenerOrdenes().filter((o) => o.cliente.correo.toLowerCase() === (correo || '').toLowerCase())
}

/** Crea la orden con un número correlativo tipo 20261020-0001. */
export function crearOrden({ cliente, direccion, items, total, estado }) {
  const ordenes = obtenerOrdenes()
  const hoy = new Date()
  const fecha = hoy.toISOString().slice(0, 10).replaceAll('-', '')
  const numero = `${fecha}-${String(ordenes.length + 1).padStart(4, '0')}`
  const orden = { numero, fecha: hoy.toISOString(), cliente, direccion, items, total, estado }
  guardar(CLAVE, [...ordenes, orden])
  return orden
}

/** Suma del total de las órdenes pagadas (dashboard / reportes). */
export function totalVentas() {
  return obtenerOrdenes().filter((o) => o.estado === 'Pagada').reduce((acc, o) => acc + o.total, 0)
}
