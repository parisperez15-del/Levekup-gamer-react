/**
 * Categorias.jsx — Vista "Categorías" y "Categoría #1" (nueva en Etapa 2).
 * Arriba: tarjetas con todas las categorías. Abajo: productos de la
 * categoría elegida (viene en la URL /categorias/:nombre).
 */
import { Container, Row, Col, Card } from 'react-bootstrap'
import { Link, useParams } from 'react-router-dom'
import ProductGrid from '../../components/ProductGrid'
import { obtenerCategorias } from '../../data/categorias'
import { obtenerProductosPorCategoria, IMAGEN_POR_CATEGORIA } from '../../data/productos'

export default function Categorias() {
  const { nombre } = useParams()
  const categorias = obtenerCategorias()
  const seleccionada = nombre ? decodeURIComponent(nombre) : null

  return (
    <Container>
      <h1>Categorías</h1>
      <Row xs={2} sm={3} md={5} className="g-3 mb-4">
        {categorias.map((c) => (
          <Col key={c}>
            <Card
              as={Link}
              to={`/categorias/${encodeURIComponent(c)}`}
              className={`tarjeta-categoria h-100 text-decoration-none ${c === seleccionada ? 'activa' : ''}`}
            >
              <Card.Img src={IMAGEN_POR_CATEGORIA[c] || '/img/accesorios.svg'} alt={c} />
              <Card.Body className="text-center p-2 small"><strong>{c}</strong></Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
      {seleccionada ? (
        <>
          <h2>{seleccionada}</h2>
          <ProductGrid productos={obtenerProductosPorCategoria(seleccionada)} mensajeVacio="Esta categoría aún no tiene productos." />
        </>
      ) : (
        <p className="texto-tenue">Elige una categoría para ver sus productos.</p>
      )}
    </Container>
  )
}
