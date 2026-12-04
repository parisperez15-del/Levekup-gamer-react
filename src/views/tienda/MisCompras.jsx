import { useEffect, useState } from 'react'
import { Container, Table, Alert, Spinner, Badge, Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { cargarMisOrdenes } from '../../data/ordenes'
import { useSesion } from '../../context/SesionContext'
import { formatoCLP } from '../../utils/formato'

export default function MisCompras() {
  const { usuario } = useSesion()
  const [ordenes, setOrdenes] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    cargarMisOrdenes().then(setOrdenes).catch((e) => setError(e.message))
  }, [])

  return (
    <Container>
      <h1 className="fs-3">Mis compras</h1>
      <p className="texto-tenue">{usuario.nombre} {usuario.apellidos} · {usuario.correo}</p>
      {error && <Alert variant="danger">{error}</Alert>}
      {!ordenes && !error && <Spinner animation="border" />}
      {ordenes && ordenes.length === 0 && (
        <Alert variant="secondary">Aún no tienes compras. <Link to="/productos">Ir a la tienda</Link></Alert>
      )}
      {ordenes && ordenes.length > 0 && (
        <Table responsive striped variant="dark" size="sm">
          <thead><tr><th>N° orden</th><th>Fecha</th><th>Estado</th><th>Total</th><th></th></tr></thead>
          <tbody>
            {ordenes.map((o) => (
              <tr key={o.numero}>
                <td>{o.numero}</td>
                <td>{new Date(o.fecha).toLocaleString('es-CL')}</td>
                <td><Badge bg={o.estado === 'Pagada' ? 'success' : 'danger'}>{o.estado}</Badge></td>
                <td>{formatoCLP(o.total)}</td>
                <td><Button as={Link} to={`/compra/${o.numero}`} size="sm" variant="outline-info">Ver</Button></td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </Container>
  )
}
