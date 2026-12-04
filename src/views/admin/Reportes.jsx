import { useEffect, useState } from 'react'
import { Table, Row, Col, Spinner, Alert } from 'react-bootstrap'
import { api } from '../../api/cliente'
import TarjetaEstadistica from '../../components/TarjetaEstadistica'
import { formatoCLP } from '../../utils/formato'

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
  const [r, setR] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/reportes/resumen').then(setR).catch((e) => setError(e.message))
  }, [])

  if (error) return <Alert variant="danger">{error}</Alert>
  if (!r) return <Spinner animation="border" />

  return (
    <>
      <h1 className="fs-3">Reportes</h1>
      <Row xs={1} md={3} className="g-3 mb-4">
        <Col><TarjetaEstadistica titulo="Ventas totales" valor={formatoCLP(r.ventasTotales)} detalle={`${r.ordenesPagadas} órdenes pagadas`} color="success" icono="💰" /></Col>
        <Col><TarjetaEstadistica titulo="Pagos rechazados" valor={r.ordenesRechazadas} color="danger" icono="⛔" /></Col>
        <Col><TarjetaEstadistica titulo="Inventario valorizado" valor={formatoCLP(r.inventarioValorizado)} detalle={`${r.unidadesInventario} u. · ${r.productosCriticos} críticos`} color="primary" icono="📦" /></Col>
      </Row>
      <h2 className="fs-5">Productos más vendidos</h2>
      <Table responsive variant="dark" size="sm">
        <thead><tr><th>Producto</th><th>Unidades</th><th>Monto</th></tr></thead>
        <tbody>
          {r.masVendidos.length === 0 && <tr><td colSpan={3}>Sin ventas registradas.</td></tr>}
          {r.masVendidos.map((x) => <tr key={x.nombre}><td>{x.nombre}</td><td>{x.unidades}</td><td>{formatoCLP(x.monto)}</td></tr>)}
        </tbody>
      </Table>
    </>
  )
}
