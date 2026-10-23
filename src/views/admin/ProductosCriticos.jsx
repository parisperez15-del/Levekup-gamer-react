/** ProductosCriticos.jsx — Listado de productos con stock <= stock crítico. */
import { Table, Alert } from 'react-bootstrap'
import { obtenerProductosCriticos } from '../../data/productos'

export default function ProductosCriticos() {
  const criticos = obtenerProductosCriticos()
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
