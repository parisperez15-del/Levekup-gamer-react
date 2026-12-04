import { useEffect, useState } from 'react'
import { Container, Row, Col, Nav, Button, Spinner, Alert } from 'react-bootstrap'
import { NavLink, Outlet, Link, useNavigate } from 'react-router-dom'
import { useSesion } from '../context/SesionContext'
import { cargarOrdenes } from '../data/ordenes'
import { cargarUsuarios } from '../data/usuarios'

const MENU = [
  { to: '/admin', texto: '📊 Dashboard', end: true },
  { to: '/admin/ordenes', texto: '🧾 Órdenes' },
  { to: '/admin/productos', texto: '📦 Productos' },
  { to: '/admin/categorias', texto: '🏷️ Categorías', soloAdmin: true },
  { to: '/admin/usuarios', texto: '👥 Usuarios', soloAdmin: true },
  { to: '/admin/reportes', texto: '📈 Reportes', soloAdmin: true },
  { to: '/admin/perfil', texto: '👤 Perfil' },
]

export default function AdminLayout() {
  const { usuario, esAdmin, cerrarSesion } = useSesion()
  const navigate = useNavigate()
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const pedidos = [cargarOrdenes()]
    if (esAdmin) pedidos.push(cargarUsuarios())
    Promise.all(pedidos)
      .catch((e) => setError(e.message))
      .finally(() => setCargando(false))
  }, [esAdmin])

  function salir() {
    cerrarSesion()
    navigate('/login')
  }

  return (
    <Container fluid>
      <Row>
        <Col xs={12} lg={2} className="admin-sidebar py-3">
          <h6 className="marca mb-3">Level-Up Admin</h6>
          <p className="small texto-tenue">{usuario?.nombre} · {usuario?.tipoUsuario}</p>
          <Nav className="flex-column">
            {MENU.filter((m) => !m.soloAdmin || esAdmin).map((m) => (
              <Nav.Link key={m.to} as={NavLink} to={m.to} end={m.end}>{m.texto}</Nav.Link>
            ))}
          </Nav>
          <hr />
          <div className="d-grid gap-2">
            <Button as={Link} to="/" variant="dark" size="sm">🏪 Tienda</Button>
            <Button variant="danger" size="sm" onClick={salir}>Cerrar sesión</Button>
          </div>
        </Col>
        <Col xs={12} lg={10} className="py-4 px-lg-4">
          {error && <Alert variant="danger">{error}</Alert>}
          {cargando ? <Spinner animation="border" role="status" /> : <Outlet />}
        </Col>
      </Row>
    </Container>
  )
}
