/**
 * AdminProductos.jsx — "Mostrar productos" (READ + DELETE).
 * Estado 'productos' = copia de la lista; tras eliminar se recarga desde
 * el archivo de datos para que la tabla se actualice al instante.
 * El Vendedor puede ver, pero NO crear/editar/eliminar (renderizado condicional).
 */
import { useState } from 'react'
import { Table, Button, Form, Badge } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { obtenerProductos, eliminarProducto } from '../../data/productos'
import { useSesion } from '../../context/SesionContext'
import { formatoCLP } from '../../utils/formato'

export default function AdminProductos() {
  const { esAdmin } = useSesion()
  const [productos, setProductos] = useState(obtenerProductos)
  const [filtro, setFiltro] = useState('')

  function eliminar(codigo) {
    if (!window.confirm(`¿Eliminar el producto ${codigo}?`)) return
    eliminarProducto(codigo)
    setProductos(obtenerProductos()) // refresca la tabla
  }

  const visibles = productos.filter((p) => p.nombre.toLowerCase().includes(filtro.toLowerCase()) || p.codigo.toLowerCase().includes(filtro.toLowerCase()))

  return (
    <>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        <h1 className="fs-3 mb-0">Productos</h1>
        <div className="d-flex gap-2">
          <Button as={Link} to="/admin/productos/criticos" variant="warning" size="sm">Productos críticos</Button>
          {esAdmin && <Button as={Link} to="/admin/productos/nuevo" size="sm">+ Nuevo producto</Button>}
        </div>
      </div>
      <Form.Control className="mb-3" placeholder="Filtrar por nombre o código" value={filtro} onChange={(e) => setFiltro(e.target.value)} />
      <Table responsive striped hover variant="dark" size="sm">
        <thead><tr><th>Código</th><th>Nombre</th><th>Categoría</th><th>Precio</th><th>Stock</th>{esAdmin && <th>Acciones</th>}</tr></thead>
        <tbody>
          {visibles.map((p) => (
            <tr key={p.codigo}>
              <td>{p.codigo}</td>
              <td>{p.nombre}</td>
              <td>{p.categoria}</td>
              <td>{formatoCLP(p.precio)}</td>
              <td>{p.stock} {p.stockCritico > 0 && p.stock <= p.stockCritico && <Badge bg="danger">crítico</Badge>}</td>
              {esAdmin && (
                <td className="text-nowrap">
                  <Button as={Link} to={`/admin/productos/editar/${p.codigo}`} size="sm" variant="outline-info" className="me-1">Editar</Button>
                  <Button size="sm" variant="outline-danger" onClick={() => eliminar(p.codigo)}>Eliminar</Button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </Table>
    </>
  )
}
