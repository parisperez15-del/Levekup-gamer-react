/** Nosotros.jsx — Página informativa (estática). */
import { Container, Row, Col, Card } from 'react-bootstrap'

const VALORES = [
  { t: 'Misión', d: 'Proporcionar productos de alta calidad para gamers en todo Chile, con una experiencia de compra personalizada.' },
  { t: 'Visión', d: 'Ser la tienda online líder en productos gamer en Chile, reconocida por su innovación y su comunidad.' },
  { t: 'Comunidad', d: 'Programa de puntos LevelUp, eventos y blogs para que cada compra sea un paso más en tu progreso.' },
]

export default function Nosotros() {
  return (
    <Container>
      <h1>Nosotros</h1>
      <p>Level-Up Gamer es una tienda online chilena dedicada a satisfacer las necesidades de los entusiastas de los videojuegos, con despacho a todo el país.</p>
      <Row xs={1} md={3} className="g-3">
        {VALORES.map((v) => (
          <Col key={v.t}>
            <Card className="h-100 tarjeta-info"><Card.Body><h2 className="fs-5">{v.t}</h2><p className="mb-0">{v.d}</p></Card.Body></Card>
          </Col>
        ))}
      </Row>
    </Container>
  )
}
