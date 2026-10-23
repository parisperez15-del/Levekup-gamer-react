/**
 * Dashboard.jsx — Inicio del panel (Figura 9).
 * Tarjetas con métricas calculadas desde los archivos de datos + accesos rápidos.
 */
import { Row, Col, Card } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import TarjetaEstadistica from '../../components/TarjetaEstadistica'
import { obtenerOrdenes, totalVentas } from '../../data/ordenes'
import { obtenerProductos, obtenerProductosCriticos } from '../../data/productos'
import { obtenerUsuarios } from '../../data/usuarios'
import { useSesion } from '../../context/SesionContext'
import { formatoCLP } from '../../utils/formato'

const ACCESOS = [
  { to: '/admin/ordenes', icono: '🧾', t: 'Órdenes', d: 'Gestión y seguimiento de las compras.' },
  { to: '/admin/productos', icono: '📦', t: 'Productos', d: 'Inventario y detalle de productos.' },
  { to: '/admin/categorias', icono: '🏷️', t: 'Categorías', d: 'Organizar productos por categoría.', soloAdmin: true },
  { to: '/admin/usuarios', icono: '👥', t: 'Usuarios', d: 'Cuentas de usuario y roles.', soloAdmin: true },
  { to: '/admin/reportes', icono: '📈', t: 'Reportes', d: 'Informes de ventas e inventario.', soloAdmin: true },
  { to: '/admin/perfil', icono: '👤', t: 'Perfil', d: 'Tu información personal.' },
  { to: '/', icono: '🏪', t: 'Tienda', d: 'Ver la tienda en tiempo real.' },
]

export default function Dashboard() {
  const { esAdmin } = useSesion()
  const productos = obtenerProductos()
  const inventario = productos.reduce((acc, p) => acc + p.stock, 0)

  return (
    <>
      <h1 className="fs-3">Dashboard</h1>
      <p className="texto-tenue">Resumen de las actividades</p>
      <Row xs={1} md={3} className="g-3 mb-4">
        <Col><TarjetaEstadistica titulo="Compras" valor={obtenerOrdenes().length} detalle={`Ventas: ${formatoCLP(totalVentas())}`} color="primary" icono="🛒" /></Col>
        <Col><TarjetaEstadistica titulo="Productos" valor={productos.length} detalle={`Inventario: ${inventario} u. · Críticos: ${obtenerProductosCriticos().length}`} color="success" icono="📦" /></Col>
        <Col><TarjetaEstadistica titulo="Usuarios" valor={obtenerUsuarios().length} color="warning" icono="👥" /></Col>
      </Row>
      <Row xs={1} sm={2} lg={4} className="g-3">
        {ACCESOS.filter((a) => !a.soloAdmin || esAdmin).map((a) => (
          <Col key={a.t}>
            <Card as={Link} to={a.to} className="h-100 text-center text-decoration-none tarjeta-info">
              <Card.Body><div className="fs-2">{a.icono}</div><strong>{a.t}</strong><p className="small mb-0">{a.d}</p></Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </>
  )
}
