import { Outlet } from 'react-router-dom'
import AppNavbar from './AppNavbar'
import Footer from './Footer'

export default function TiendaLayout() {
  return (
    <>
      <header>
        <AppNavbar />
      </header>
      <main className="py-4">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
