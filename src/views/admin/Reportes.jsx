/** Reportes.jsx — Ventas por categoría e inventario valorizado (cálculos con reduce). */
import { Table, Row, Col } from 'react-bootstrap'
import { obtenerOrdenes, totalVentas } from '../../data/ordenes'
import { obtenerProductos } from '../../data/productos'
import TarjetaEstadistica from '../../components/TarjetaEstadistica'
import { formatoCLP } from '../../utils/formato'

/** Agrupa las unidades y montos vendidos por producto (solo órdenes pagadas). */
export function ventasPorProducto(ordenes) {
  const mapa = {}
  ordenes.filter((o) => o.estado === 'Pagada').forEach((o) =>
    o.items.forEach((i) => {
      mapa[i.nombre] = mapa[i.nombre] || { nombre: i.nombre, unidades: 0, monto: 0 }
      mapa[i.nombre].unidades += i.cantidad
      mapa[i.nombre].monto += i.subtotal
    }),
  )
  return Object.values(mapa).sort((a, b) => b.monto - a.monto)
}

export default function Reportes() {
  const ordenes = obtenerOrdenes()
  const productos = obtenerProductos()
  const valorInventario = productos.reduce((acc, p) => acc + p.precio * p.stock, 0)
  const ranking = ventasPorProducto(ordenes)
  const rechazadas = ordenes.filter((o) => o.estado === 'Rechazada').length

  return (
    <>
      <h1 className="fs-3">Reportes</h1>
      <Row xs={1} md={3} className="g-3 mb-4">
        <Col><TarjetaEstadistica titulo="Ventas totales" valor={formatoCLP(totalVentas())} color="success" icono="💰" /></Col>
        <Col><TarjetaEstadistica titulo="Pagos rechazados" valor={rechazadas} color="danger" icono="⛔" /></Col>
        <Col><TarjetaEstadistica titulo="Inventario valorizado" valor={formatoCLP(valorInventario)} color="primary" icono="📦" /></Col>
      </Row>
      <h2 className="fs-5">Productos más vendidos</h2>
      <Table responsive variant="dark" size="sm">
        <thead><tr><th>Producto</th><th>Unidades</th><th>Monto</th></tr></thead>
        <tbody>
          {ranking.length === 0 && <tr><td colSpan={3}>Sin ventas registradas.</td></tr>}
          {ranking.map((r) => <tr key={r.nombre}><td>{r.nombre}</td><td>{r.unidades}</td><td>{formatoCLP(r.monto)}</td></tr>)}
        </tbody>
      </Table>
    </>
  )
}
