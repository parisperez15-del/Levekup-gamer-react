/**
 * TiendaLayout.jsx — Plantilla común de la tienda.
 * <Outlet /> es el "hueco" donde react-router dibuja la vista de la ruta
 * actual. Así el navbar y el footer se escriben UNA sola vez (en HTML
 * puro había que copiarlos en cada página).
 */
import { Outlet } from 'react-router-dom'
import AppNavbar from './AppNavbar'
import Footer from './Footer'

export default function TiendaLayout() {
  return (
    <>
      <AppNavbar />
      <main className="py-4">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
