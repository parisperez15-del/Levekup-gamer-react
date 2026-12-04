import { useState } from 'react'
import { Row, Col, Alert, Toast, ToastContainer } from 'react-bootstrap'
import ProductCard from './ProductCard'
import { useCarrito } from '../context/CarritoContext'

export default function ProductGrid({ productos, mensajeVacio = 'No hay productos para mostrar.' }) {
  const { agregar } = useCarrito()
  const [aviso, setAviso] = useState(null)

  function manejarAgregar(producto) {
    agregar(producto.codigo, 1)
    setAviso(`"${producto.nombre}" agregado al carrito`)
  }

  if (productos.length === 0) return <Alert variant="secondary">{mensajeVacio}</Alert>

  return (
    <>
      <Row xs={1} sm={2} md={3} lg={4} className="g-3">
        {productos.map((p) => (
          <Col key={p.codigo}>
            <ProductCard producto={p} onAgregar={manejarAgregar} />
          </Col>
        ))}
      </Row>
      <ToastContainer position="bottom-end" className="p-3 position-fixed">
        <Toast bg="success" show={!!aviso} onClose={() => setAviso(null)} delay={2000} autohide>
          <Toast.Body className="text-white">{aviso}</Toast.Body>
        </Toast>
      </ToastContainer>
    </>
  )
}
