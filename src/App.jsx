import { Routes, Route } from 'react-router-dom'
import { CarritoProvider } from './context/CarritoContext'
import { SesionProvider } from './context/SesionContext'
import { DatosProvider } from './context/DatosContext'
import TiendaLayout from './components/TiendaLayout'
import AdminLayout from './components/AdminLayout'
import RutaProtegida from './components/RutaProtegida'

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
import MisCompras from './views/tienda/MisCompras'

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
      <DatosProvider>
      <CarritoProvider>
        <Routes>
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
            <Route
              path="/mis-compras"
              element={<RutaProtegida roles={['Cliente', 'Vendedor', 'Administrador']}><MisCompras /></RutaProtegida>}
            />
            <Route path="*" element={<NoEncontrado />} />
          </Route>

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
            <Route path="productos/nuevo" element={<RutaProtegida soloAdmin><ProductoForm /></RutaProtegida>} />
            <Route path="productos/editar/:codigo" element={<RutaProtegida soloAdmin><ProductoForm /></RutaProtegida>} />
            <Route path="productos/criticos" element={<ProductosCriticos />} />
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
      </DatosProvider>
    </SesionProvider>
  )
}
