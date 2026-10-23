/** Footer.jsx — Pie de página. Componente "tonto" (sin estado ni props). */
import { Container, Row, Col } from 'react-bootstrap'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="site-footer mt-5">
      <Container>
        <Row className="gy-3">
          {/* xs=12 (celular: una columna) / md=4 (tablet/PC: tres columnas) */}
          <Col xs={12} md={4}>
            <h5>Level-Up Gamer</h5>
            <p className="small mb-0">Tienda online para la comunidad gamer chilena.</p>
          </Col>
          <Col xs={6} md={4}>
            <h6>Tienda</h6>
            <Link to="/productos">Productos</Link><br />
            <Link to="/ofertas">Ofertas</Link>
          </Col>
          <Col xs={6} md={4}>
            <h6>Empresa</h6>
            <Link to="/nosotros">Nosotros</Link><br />
            <Link to="/contacto">Contacto</Link>
          </Col>
        </Row>
        <p className="small text-center mt-4 mb-0 texto-tenue">© 2026 Level-Up Gamer · Proyecto académico DSY1104, Duoc UC.</p>
      </Container>
    </footer>
  )
}
