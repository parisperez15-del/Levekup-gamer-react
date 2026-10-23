/** AdminOrdenes.jsx — Órdenes/Boletas: listado con filtro por estado (estado local 'filtro'). */
import { useState } from 'react'
import { Table, Badge, Button, Form, Alert } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { obtenerOrdenes } from '../../data/ordenes'
import { formatoCLP } from '../../utils/formato'

export default function AdminOrdenes() {
  const [filtro, setFiltro] = useState('')
  const ordenes = obtenerOrdenes().filter((o) => !filtro || o.estado === filtro).reverse()

  return (
    <>
      <h1 className="fs-3">Órdenes / Boletas</h1>
      <Form.Select className="mb-3" style={{ maxWidth: 260 }} aria-label="Filtrar por estado" value={filtro} onChange={(e) => setFiltro(e.target.value)}>
        <option value="">Todos los estados</option>
        <option>Pagada</option>
        <option>Rechazada</option>
      </Form.Select>
      {ordenes.length === 0 ? (
        <Alert variant="secondary">Aún no hay órdenes. Haz una compra en la tienda para verla aquí.</Alert>
      ) : (
        <Table responsive striped variant="dark" size="sm">
          <thead><tr><th>N°</th><th>Fecha</th><th>Cliente</th><th>Estado</th><th>Total</th><th></th></tr></thead>
          <tbody>
            {ordenes.map((o) => (
              <tr key={o.numero}>
                <td>{o.numero}</td>
                <td>{new Date(o.fecha).toLocaleString('es-CL')}</td>
                <td>{o.cliente.nombre} {o.cliente.apellidos}</td>
                <td><Badge bg={o.estado === 'Pagada' ? 'success' : 'danger'}>{o.estado}</Badge></td>
                <td>{formatoCLP(o.total)}</td>
                <td><Button as={Link} to={`/admin/ordenes/${o.numero}`} size="sm" variant="outline-info">Mostrar boleta</Button></td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </>
  )
}
