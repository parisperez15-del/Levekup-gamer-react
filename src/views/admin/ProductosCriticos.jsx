import { useEffect, useState } from 'react'
import { Table, Alert, Spinner } from 'react-bootstrap'
import { api } from '../../api/cliente'

export default function ProductosCriticos() {
  const [criticos, setCriticos] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/productos/criticos').then(setCriticos).catch((e) => setError(e.message))
  }, [])

  if (error) return <Alert variant="danger">{error}</Alert>
  if (!criticos) return <Spinner animation="border" />

  return (
    <>
      <h1 className="fs-3">Productos críticos</h1>
      {criticos.length === 0 ? (
        <Alert variant="success">No hay productos en stock crítico.</Alert>
      ) : (
        <Table responsive variant="dark" size="sm">
          <thead><tr><th>Código</th><th>Nombre</th><th>Stock</th><th>Stock crítico</th></tr></thead>
          <tbody>
            {criticos.map((p) => (
              <tr key={p.codigo} className="table-danger"><td>{p.codigo}</td><td>{p.nombre}</td><td>{p.stock}</td><td>{p.stockCritico}</td></tr>
            ))}
          </tbody>
        </Table>
      )}
    </>
  )
}
