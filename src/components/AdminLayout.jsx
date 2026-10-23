/**
 * AdminLayout.jsx — Plantilla del panel administrador.
 * Menú lateral (sidebar) + contenido. Responsivo:
 *  - En PC (lg+): sidebar fijo a la izquierda (Col lg={2}).
 *  - En celular: el sidebar pasa ARRIBA a ancho completo (Col xs={12}).
 * Las opciones marcadas soloAdmin se ocultan si el usuario es Vendedor.
 */
import { Container, Row, Col, Nav, Button } from 'react-bootstrap'
import { NavLink, Outlet, Link, useNavigate } from 'react-router-dom'
import { useSesion } from '../context/SesionContext'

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
          <Outlet />
        </Col>
      </Row>
    </Container>
  )
}
