/**
 * ProductCard.jsx — Tarjeta de UN producto (componente reutilizable).
 * PROPS:
 *  - producto  (objeto): datos a mostrar.
 *  - onAgregar (función): callback que el PADRE entrega; la tarjeta solo
 *    "avisa" que se presionó Añadir, no sabe cómo funciona el carrito.
 *    (Principio de Responsabilidad Única del Anexo 1.)
 * Renderizado condicional: si tiene oferta muestra precio tachado + badge;
 * si no hay stock, el botón queda deshabilitado.
 */
import { Card, Button, Badge } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { formatoCLP } from '../utils/formato'
import { imagenProducto, precioFinal } from '../data/productos'

export default function ProductCard({ producto, onAgregar }) {
  const enOferta = precioFinal(producto) < producto.precio
  const sinStock = producto.stock <= 0

  return (
    <Card className="h-100 tarjeta-producto">
      <Link to={`/productos/${producto.codigo}`}>
        <Card.Img variant="top" src={imagenProducto(producto)} alt={producto.nombre} />
      </Link>
      <Card.Body className="d-flex flex-column">
        <small className="texto-tenue">{producto.categoria}</small>
        <Card.Title as="h3" className="fs-6">{producto.nombre}</Card.Title>
        <div className="mt-auto">
          {enOferta && <Badge bg="danger" className="mb-1">OFERTA</Badge>}
          <div>
            {enOferta && <del className="texto-tenue me-2">{formatoCLP(producto.precio)}</del>}
            <span className="precio">{formatoCLP(precioFinal(producto))}</span>
          </div>
          <small className="texto-tenue d-block mb-2">Stock: {producto.stock}</small>
          <Button
            variant="success"
            size="sm"
            className="w-100"
            disabled={sinStock}
            onClick={() => onAgregar(producto)}
          >
            {sinStock ? 'Sin stock' : 'Añadir al carrito'}
          </Button>
        </div>
      </Card.Body>
    </Card>
  )
}
