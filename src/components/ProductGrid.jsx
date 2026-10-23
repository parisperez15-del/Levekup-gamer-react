/**
 * ProductGrid.jsx — Grilla RESPONSIVA de productos.
 * Columnas según tamaño de pantalla (sistema de 12 columnas de Bootstrap):
 *   xs=1 -> 1 por fila en celular
 *   sm=2 -> 2 por fila en celular grande
 *   md=3 -> 3 por fila en tablet
 *   lg=4 -> 4 por fila en PC
 * Props: productos (array), mensajeVacio (texto si no hay resultados).
 * Agregar al carrito se resuelve aquí con useCarrito() para que todas las
 * vistas que muestran grillas (Home, Productos, Ofertas, Categorías) lo
 * hagan igual. Muestra un aviso (Toast) al agregar: estado local 'aviso'.
 */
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
