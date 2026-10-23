/**
 * App.jsx — COMPONENTE RAÍZ Y MAPA DE RUTAS
 * ------------------------------------------------------------------
 * Aquí se ve completo el "diagrama de flujo de navegación" del Anexo 1:
 *  - Rutas públicas de la TIENDA (con navbar + footer).
 *  - Rutas del ADMINISTRADOR bajo /admin, protegidas por <RutaProtegida>
 *    (solo Administrador o Vendedor) y con su propio layout (menú lateral).
 *
 * Los Providers envuelven todo para que el carrito y la sesión estén
 * disponibles en cualquier vista.
 */
import { Routes, Route } from 'react-router-dom'
import { CarritoProvider } from './context/CarritoContext'
import { SesionProvider } from './context/SesionContext'
import TiendaLayout from './components/TiendaLayout'
import AdminLayout from './components/AdminLayout'
import RutaProtegida from './components/RutaProtegida'

// ---- Vistas de la tienda ----
import Home from './views/tienda/Home'
import Productos from './views/tienda/Productos'
import ProductoDetalle from './views/tienda/ProductoDetalle'
import Categorias from './views/tienda/Categorias'
import Ofertas from './views/tienda/Ofertas'
import Nosotros from './views/tienda/Nosotros'
import Blogs from './views/tienda/Blogs'
import BlogDetalle from './views/tienda/BlogDetalle'
import Contacto from './views/tienda/Contacto'
import Login from './views/tienda/Login'
import Registro from './views/tienda/Registro'
import Carrito from './views/tienda/Carrito'
import Checkout from './views/tienda/Checkout'
import ResultadoCompra from './views/tienda/ResultadoCompra'
import NoEncontrado from './views/tienda/NoEncontrado'

// ---- Vistas del administrador ----
import Dashboard from './views/admin/Dashboard'
import AdminProductos from './views/admin/AdminProductos'
import ProductoForm from './views/admin/ProductoForm'
import ProductosCriticos from './views/admin/ProductosCriticos'
import AdminCategorias from './views/admin/AdminCategorias'
import AdminUsuarios from './views/admin/AdminUsuarios'
import UsuarioForm from './views/admin/UsuarioForm'
import HistorialCompras from './views/admin/HistorialCompras'
import AdminOrdenes from './views/admin/AdminOrdenes'
import Boleta from './views/admin/Boleta'
import Reportes from './views/admin/Reportes'
import Perfil from './views/admin/Perfil'

export default function App() {
  return (
    <SesionProvider>
      <CarritoProvider>
        <Routes>
          {/* ===== TIENDA (pública) ===== */}
          <Route element={<TiendaLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/productos" element={<Productos />} />
            <Route path="/productos/:codigo" element={<ProductoDetalle />} />
            <Route path="/categorias" element={<Categorias />} />
            <Route path="/categorias/:nombre" element={<Categorias />} />
            <Route path="/ofertas" element={<Ofertas />} />
            <Route path="/nosotros" element={<Nosotros />} />
            <Route path="/blogs" element={<Blogs />} />
            <Route path="/blogs/:id" element={<BlogDetalle />} />
            <Route path="/contacto" element={<Contacto />} />
            <Route path="/login" element={<Login />} />
            <Route path="/registro" element={<Registro />} />
            <Route path="/carrito" element={<Carrito />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/compra/:numero" element={<ResultadoCompra />} />
            <Route path="*" element={<NoEncontrado />} />
          </Route>

          {/* ===== ADMINISTRADOR (protegido) ===== */}
          <Route
            path="/admin"
            element={
              <RutaProtegida>
                <AdminLayout />
              </RutaProtegida>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="ordenes" element={<AdminOrdenes />} />
            <Route path="ordenes/:numero" element={<Boleta />} />
            <Route path="productos" element={<AdminProductos />} />
            <Route path="productos/nuevo" element={<ProductoForm />} />
            <Route path="productos/editar/:codigo" element={<ProductoForm />} />
            <Route path="productos/criticos" element={<ProductosCriticos />} />
            {/* Las siguientes son solo para Administrador (soloAdmin) */}
            <Route path="categorias" element={<RutaProtegida soloAdmin><AdminCategorias /></RutaProtegida>} />
            <Route path="usuarios" element={<RutaProtegida soloAdmin><AdminUsuarios /></RutaProtegida>} />
            <Route path="usuarios/nuevo" element={<RutaProtegida soloAdmin><UsuarioForm /></RutaProtegida>} />
            <Route path="usuarios/editar/:run" element={<RutaProtegida soloAdmin><UsuarioForm /></RutaProtegida>} />
            <Route path="usuarios/:run/historial" element={<RutaProtegida soloAdmin><HistorialCompras /></RutaProtegida>} />
            <Route path="reportes" element={<RutaProtegida soloAdmin><Reportes /></RutaProtegida>} />
            <Route path="perfil" element={<Perfil />} />
          </Route>
        </Routes>
      </CarritoProvider>
    </SesionProvider>
  )
}
