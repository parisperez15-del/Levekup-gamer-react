/**
 * ProductoDetalle.jsx — Detalle de un producto.
 * useParams() lee el ":codigo" de la URL (/productos/JM001).
 * Estado 'cantidad' para el selector; no deja pasar del stock disponible.
 * Muestra también productos relacionados (misma categoría).
 */
import { useState } from 'react'
import { Container, Row, Col, Button, Form, Alert, Breadcrumb, Badge } from 'react-bootstrap'
import { Link, useParams } from 'react-router-dom'
import { obtenerProductoPorCodigo, obtenerProductosPorCategoria, imagenProducto, precioFinal } from '../../data/productos'
import { useCarrito } from '../../context/CarritoContext'
import { formatoCLP } from '../../utils/formato'
import ProductGrid from '../../components/ProductGrid'

export default function ProductoDetalle() {
  const { codigo } = useParams()
  const producto = obtenerProductoPorCodigo(codigo)
  const { agregar } = useCarrito()
  const [cantidad, setCantidad] = useState(1)
  const [agregado, setAgregado] = useState(false)

  if (!producto) {
    return <Container><Alert variant="danger">El producto “{codigo}” no existe.</Alert></Container>
  }

  const relacionados = obtenerProductosPorCategoria(producto.categoria).filter((p) => p.codigo !== codigo).slice(0, 4)
  const enOferta = precioFinal(producto) < producto.precio

  function manejarAgregar() {
    agregar(producto.codigo, cantidad)
    setAgregado(true)
  }

  return (
    <Container>
      <Breadcrumb>
        <Breadcrumb.Item linkAs={Link} linkProps={{ to: '/productos' }}>Productos</Breadcrumb.Item>
        <Breadcrumb.Item active>{producto.nombre}</Breadcrumb.Item>
      </Breadcrumb>
      <Row className="g-4 mb-5">
        <Col xs={12} md={5}>
          <img src={imagenProducto(producto)} alt={producto.nombre} className="img-fluid rounded detalle-img" />
        </Col>
        <Col xs={12} md={7}>
          <small className="texto-tenue">{producto.categoria} · {producto.codigo}</small>
          <h1 className="fs-2">{producto.nombre}</h1>
          {enOferta && <Badge bg="danger">OFERTA</Badge>}
          <p className="fs-3 precio">
            {enOferta && <del className="texto-tenue fs-5 me-2">{formatoCLP(producto.precio)}</del>}
            {formatoCLP(precioFinal(producto))}
          </p>
          <p>{producto.descripcion}</p>
          <p className="small">Stock disponible: {producto.stock}</p>
          <div className="d-flex gap-2 align-items-center">
            <Form.Control
              type="number"
              min={1}
              max={producto.stock}
              value={cantidad}
              aria-label="Cantidad"
              style={{ maxWidth: 90 }}
              onChange={(e) => setCantidad(Math.min(producto.stock, Math.max(1, Number(e.target.value))))}
            />
            <Button variant="success" disabled={producto.stock <= 0} onClick={manejarAgregar}>Añadir al carrito</Button>
          </div>
          {agregado && <Alert variant="success" className="mt-3">Producto agregado. <Link to="/carrito">Ir al carrito</Link></Alert>}
        </Col>
      </Row>
      {relacionados.length > 0 && (
        <>
          <h2 className="fs-4">Productos relacionados</h2>
          <ProductGrid productos={relacionados} />
        </>
      )}
    </Container>
  )
}
