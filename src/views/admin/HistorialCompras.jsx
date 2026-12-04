import { useEffect, useState } from 'react'
import { Table, Alert, Button, Spinner, Badge } from 'react-bootstrap'
import { Link, useParams } from 'react-router-dom'
import { buscarUsuarioPorRun, obtenerHistorial } from '../../data/usuarios'
import { formatoCLP } from '../../utils/formato'

export default function HistorialCompras() {
  const { run } = useParams()
  const usuario = buscarUsuarioPorRun(run)
  const [ordenes, setOrdenes] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    obtenerHistorial(run).then(setOrdenes).catch((e) => setError(e.message))
  }, [run])

  if (!usuario) return <Alert variant="danger">Usuario no encontrado.</Alert>

  return (
    <>
      <h1 className="fs-3">Historial de compras · {usuario.nombre} {usuario.apellidos}</h1>
      {error && <Alert variant="danger">{error}</Alert>}
      {!ordenes && !error && <Spinner animation="border" />}
      {ordenes && ordenes.length === 0 && <Alert variant="secondary">Este usuario aún no tiene compras.</Alert>}
      {ordenes && ordenes.length > 0 && (
        <Table responsive variant="dark" size="sm">
          <thead><tr><th>N° orden</th><th>Fecha</th><th>Estado</th><th>Total</th><th></th></tr></thead>
          <tbody>
            {ordenes.map((o) => (
              <tr key={o.numero}>
                <td>{o.numero}</td>
                <td>{new Date(o.fecha).toLocaleDateString('es-CL')}</td>
                <td><Badge bg={o.estado === 'Pagada' ? 'success' : 'danger'}>{o.estado}</Badge></td>
                <td>{formatoCLP(o.total)}</td>
                <td><Button as={Link} to={`/admin/ordenes/${o.numero}`} size="sm" variant="outline-info">Ver boleta</Button></td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </>
  )
}
