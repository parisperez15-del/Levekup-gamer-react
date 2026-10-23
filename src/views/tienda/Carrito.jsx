/**
 * Carrito.jsx — Vista del carrito (Figura 5 del Anexo).
 * Izquierda: lista de productos para añadir. Derecha: tabla del carrito con
 * botones − / + , Eliminar, Limpiar y "Comprar ahora" (lleva al Checkout).
 * Todo el estado viene de useCarrito(): este componente solo lo muestra
 * y llama a sus funciones.
 */
import { Container, Row, Col, Table, Button, Alert } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom'
import { useCarrito } from '../../context/CarritoContext'
import { formatoCLP } from '../../utils/formato'
import { imagenProducto } from '../../data/productos'

export default function Carrito() {
  const { detalle, totalPrecio, cambiarCantidad, eliminar, vaciar } = useCarrito()
  const navigate = useNavigate()

  return (
    <Container>
      <h1>Carrito de compras</h1>
      {detalle.length === 0 ? (
        <Alert variant="secondary">
          Tu carrito está vacío. <Link to="/productos">Ver productos</Link>
        </Alert>
      ) : (
        <Row>
          <Col xs={12}>
            <Table responsive variant="dark" className="align-middle">
              <thead>
                <tr><th>Imagen</th><th>Nombre</th><th>Precio</th><th>Cantidad</th><th>Subtotal</th><th>Acciones</th></tr>
              </thead>
              <tbody>
                {detalle.map((d) => (
                  <tr key={d.codigo}>
                    <td><img src={imagenProducto(d.producto)} alt="" width={48} /></td>
                    <td>{d.producto.nombre}</td>
                    <td>{formatoCLP(d.precio)}</td>
                    <td>
                      <div className="d-flex align-items-center gap-1">
                        <Button size="sm" variant="secondary" aria-label={`Restar ${d.producto.nombre}`} onClick={() => cambiarCantidad(d.codigo, d.cantidad - 1)}>−</Button>
                        <span className="px-2">{d.cantidad}</span>
                        <Button size="sm" variant="secondary" aria-label={`Sumar ${d.producto.nombre}`} disabled={d.cantidad >= d.producto.stock} onClick={() => cambiarCantidad(d.codigo, d.cantidad + 1)}>+</Button>
                      </div>
                    </td>
                    <td>{formatoCLP(d.subtotal)}</td>
                    <td><Button size="sm" variant="danger" onClick={() => eliminar(d.codigo)}>Eliminar</Button></td>
                  </tr>
                ))}
              </tbody>
            </Table>
            <div className="d-flex flex-wrap justify-content-end align-items-center gap-2">
              <strong className="fs-5 me-3">Total: {formatoCLP(totalPrecio)}</strong>
              <Button variant="secondary" onClick={vaciar}>Limpiar</Button>
              <Button variant="success" onClick={() => navigate('/checkout')}>Comprar ahora</Button>
            </div>
          </Col>
        </Row>
      )}
    </Container>
  )
}
