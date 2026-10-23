import { Container, Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'

/** Ruta comodín (*): cualquier URL que no exista cae aquí. */
export default function NoEncontrado() {
  return (
    <Container className="text-center py-5">
      <h1>404 · Game Over</h1>
      <p>La página que buscas no existe.</p>
      <Button as={Link} to="/">Volver al inicio</Button>
    </Container>
  )
}
