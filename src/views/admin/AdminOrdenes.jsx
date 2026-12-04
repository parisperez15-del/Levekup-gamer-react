import { useState } from 'react'
import { Table, Badge, Button, Form, Alert } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { obtenerOrdenes, cargarOrdenes } from '../../data/ordenes'
import { useAlmacen } from '../../data/almacen'
import { formatoCLP } from '../../utils/formato'

export default function AdminOrdenes() {
  const [filtro, setFiltro] = useState('')
  const [error, setError] = useState('')
  useAlmacen()
  const ordenes = obtenerOrdenes().filter((o) => !filtro || o.estado === filtro)

  const actualizar = () => cargarOrdenes().then(() => setError('')).catch((e) => setError(e.message))

  return (
    <>
      <h1 className="fs-3">Órdenes / Boletas</h1>
      {error && <Alert variant="danger">{error}</Alert>}
      <div className="d-flex gap-2 mb-3">
      <Form.Select style={{ maxWidth: 260 }} aria-label="Filtrar por estado" value={filtro} onChange={(e) => setFiltro(e.target.value)}>
        <option value="">Todos los estados</option>
        <option>Pagada</option>
        <option>Rechazada</option>
      </Form.Select>
      <Button variant="outline-light" size="sm" onClick={actualizar}>Actualizar</Button>
      </div>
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
