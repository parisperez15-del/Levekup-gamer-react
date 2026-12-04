import { Container, Carousel, Row, Col, Card, Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import ProductGrid from '../../components/ProductGrid'
import { obtenerProductos, IMAGEN_POR_CATEGORIA } from '../../data/productos'
import { obtenerCategorias } from '../../data/categorias'

const SLIDES = [
  { titulo: 'Sube de nivel tu setup gamer', texto: 'Consolas, computadores, sillas y accesorios con despacho a todo Chile.', emoji: '🕹️', link: '/productos' },
  { titulo: 'Ofertas de la semana', texto: 'Descuentos en consolas, sillas y accesorios seleccionados.', emoji: '🔥', link: '/ofertas' },
  { titulo: 'Únete a la comunidad', texto: 'Crea tu cuenta y compra más rápido: tus datos se completan solos.', emoji: '🏆', link: '/registro' },
]

export default function Home() {
  const destacados = obtenerProductos().slice(0, 8)
  const categorias = obtenerCategorias().slice(0, 4)

  return (
    <Container>
      <Carousel className="mb-5 hero-carousel" interval={5000}>
        {SLIDES.map((s) => (
          <Carousel.Item key={s.titulo}>
            <div className="hero-slide">
              <div className="hero-emoji">{s.emoji}</div>
              <h1>{s.titulo}</h1>
              <p>{s.texto}</p>
              <Button as={Link} to={s.link} variant="success">Ver más</Button>
            </div>
          </Carousel.Item>
        ))}
      </Carousel>

      <section aria-labelledby="titulo-categorias">
        <h2 id="titulo-categorias" className="mb-3">Categorías</h2>
        <Row xs={2} md={4} className="g-3 mb-5">
          {categorias.map((c) => (
            <Col key={c}>
              <Card as={Link} to={`/categorias/${encodeURIComponent(c)}`} className="tarjeta-categoria h-100 text-decoration-none">
                <Card.Img src={IMAGEN_POR_CATEGORIA[c] || '/img/accesorios.svg'} alt={c} />
                <Card.Body className="text-center p-2"><strong>{c}</strong></Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </section>

      <section aria-labelledby="titulo-destacados">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 id="titulo-destacados" className="mb-0">Destacados</h2>
          <Link to="/productos">Ver todo →</Link>
        </div>
        <ProductGrid productos={destacados} />
      </section>
    </Container>
  )
}
