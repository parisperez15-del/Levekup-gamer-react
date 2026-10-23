/** HistorialCompras.jsx — Órdenes de un usuario (se cruzan por correo). */
import { Table, Alert, Button } from 'react-bootstrap'
import { Link, useParams } from 'react-router-dom'
import { buscarUsuarioPorRun } from '../../data/usuarios'
import { obtenerOrdenesPorCorreo } from '../../data/ordenes'
import { formatoCLP } from '../../utils/formato'

export default function HistorialCompras() {
  const { run } = useParams()
  const usuario = buscarUsuarioPorRun(run)
  if (!usuario) return <Alert variant="danger">Usuario no encontrado.</Alert>
  const ordenes = obtenerOrdenesPorCorreo(usuario.correo)

  return (
    <>
      <h1 className="fs-3">Historial de compras · {usuario.nombre} {usuario.apellidos}</h1>
      {ordenes.length === 0 ? (
        <Alert variant="secondary">Este usuario aún no tiene compras.</Alert>
      ) : (
        <Table responsive variant="dark" size="sm">
          <thead><tr><th>N° orden</th><th>Fecha</th><th>Estado</th><th>Total</th><th></th></tr></thead>
          <tbody>
            {ordenes.map((o) => (
              <tr key={o.numero}>
                <td>{o.numero}</td><td>{new Date(o.fecha).toLocaleDateString('es-CL')}</td><td>{o.estado}</td><td>{formatoCLP(o.total)}</td>
                <td><Button as={Link} to={`/admin/ordenes/${o.numero}`} size="sm" variant="outline-info">Ver boleta</Button></td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </>
  )
}
