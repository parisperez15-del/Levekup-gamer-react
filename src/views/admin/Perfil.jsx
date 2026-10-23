/** Perfil.jsx — Datos del usuario logueado (lectura desde el Context de sesión). */
import { Card, ListGroup } from 'react-bootstrap'
import { useSesion } from '../../context/SesionContext'

export default function Perfil() {
  const { usuario } = useSesion()
  return (
    <Card className="tarjeta-form" style={{ maxWidth: 600 }}>
      <Card.Body>
        <h1 className="fs-3">Mi perfil</h1>
        <ListGroup variant="flush">
          <ListGroup.Item variant="dark">Nombre: {usuario.nombre} {usuario.apellidos}</ListGroup.Item>
          <ListGroup.Item variant="dark">RUN: {usuario.run}</ListGroup.Item>
          <ListGroup.Item variant="dark">Correo: {usuario.correo}</ListGroup.Item>
          <ListGroup.Item variant="dark">Rol: {usuario.tipoUsuario}</ListGroup.Item>
          <ListGroup.Item variant="dark">Dirección: {usuario.direccion}, {usuario.comuna}, {usuario.region}</ListGroup.Item>
        </ListGroup>
      </Card.Body>
    </Card>
  )
}
