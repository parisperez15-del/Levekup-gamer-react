/** Blogs.jsx — Listado de blogs; cada tarjeta lleva a /blogs/:id */
import { Container, Row, Col, Card, Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { BLOGS } from '../../data/blogs'

export default function Blogs() {
  return (
    <Container>
      <h1>Blog</h1>
      <Row xs={1} md={2} className="g-4">
        {BLOGS.map((b) => (
          <Col key={b.id}>
            <Card className="h-100 tarjeta-info">
              <div className="blog-emoji">{b.emoji}</div>
              <Card.Body>
                <h2 className="fs-5">{b.titulo}</h2>
                <p>{b.resumen}</p>
                <Button as={Link} to={`/blogs/${b.id}`} variant="outline-info" size="sm">Leer más</Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  )
}
