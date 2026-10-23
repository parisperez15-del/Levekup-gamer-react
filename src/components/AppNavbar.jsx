/**
 * AppNavbar.jsx — Barra de navegación de la tienda.
 * - Usa <Navbar expand="lg"> de React-Bootstrap: en pantallas chicas (< 992px)
 *   el menú se colapsa en un botón "hamburguesa" (diseño responsivo).
 * - NavLink (react-router) marca automáticamente el link activo.
 * - Lee el carrito y la sesión desde los Context (no recibe props).
 * - La búsqueda guarda el texto en un ESTADO local y al enviar navega a
 *   /productos?q=texto (la vista Productos lee ese parámetro).
 */
import { useState } from 'react'
import { Navbar, Nav, Container, Form, Button, NavDropdown, Badge } from 'react-bootstrap'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useCarrito } from '../context/CarritoContext'
import { useSesion } from '../context/SesionContext'
import { obtenerCategorias } from '../data/categorias'
import { formatoCLP } from '../utils/formato'

export default function AppNavbar() {
  const [busqueda, setBusqueda] = useState('') // estado del input "Buscar"
  const navigate = useNavigate()
  const { totalPrecio, totalUnidades } = useCarrito()
  const { usuario, puedeEntrarAdmin, cerrarSesion } = useSesion()

  function buscar(e) {
    e.preventDefault() // evita que el formulario recargue la página
    navigate(`/productos?q=${encodeURIComponent(busqueda.trim())}`)
  }

  return (
    <Navbar expand="lg" variant="dark" className="navbar-levelup" sticky="top">
      <Container>
        <Navbar.Brand as={Link} to="/" className="marca">🎮 Level-Up Gamer</Navbar.Brand>
        <Navbar.Toggle aria-controls="menu-principal" />
        <Navbar.Collapse id="menu-principal">
          <Nav className="me-auto small-nav">
            <Nav.Link as={NavLink} to="/" end>Home</Nav.Link>
            <Nav.Link as={NavLink} to="/productos">Productos</Nav.Link>
            <NavDropdown title="Categorías" id="menu-categorias" menuVariant="dark">
              <NavDropdown.Item as={Link} to="/categorias">Todas</NavDropdown.Item>
              <NavDropdown.Divider />
              {obtenerCategorias().map((c) => (
                <NavDropdown.Item key={c} as={Link} to={`/categorias/${encodeURIComponent(c)}`}>{c}</NavDropdown.Item>
              ))}
            </NavDropdown>
            <Nav.Link as={NavLink} to="/ofertas">Ofertas</Nav.Link>
            <Nav.Link as={NavLink} to="/nosotros">Nosotros</Nav.Link>
            <Nav.Link as={NavLink} to="/blogs">Blog</Nav.Link>
            <Nav.Link as={NavLink} to="/contacto">Contacto</Nav.Link>
          </Nav>

          <Form className="d-flex my-2 my-lg-0 me-lg-2" onSubmit={buscar} role="search">
            <Form.Control
              type="search"
              placeholder="Buscar"
              aria-label="Buscar productos"
              style={{ minWidth: 120 }}
              size="sm"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
            <Button type="submit" variant="outline-success" size="sm" className="ms-1">Buscar</Button>
          </Form>

          <div className="d-flex flex-wrap flex-xl-nowrap gap-2 align-items-center">
            {usuario ? (
              <>
                <span className="small text-light text-nowrap d-lg-none d-xxl-inline">Hola, {usuario.nombre}</span>
                {puedeEntrarAdmin && <Button as={Link} to="/admin" size="sm" variant="outline-info">Panel</Button>}
                <Button size="sm" variant="outline-light" onClick={cerrarSesion}>Salir</Button>
              </>
            ) : (
              <>
                <Button as={Link} to="/login" size="sm" variant="outline-primary">Iniciar sesión</Button>
                <Button as={Link} to="/registro" size="sm" variant="primary">Crear cuenta</Button>
              </>
            )}
            <Button as={Link} to="/carrito" size="sm" variant="success" data-testid="boton-carrito">
              🛒 Carrito {formatoCLP(totalPrecio)} <Badge bg="dark">{totalUnidades}</Badge>
            </Button>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}
