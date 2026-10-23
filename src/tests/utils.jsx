/**
 * utils.jsx — Ayuda para las pruebas.
 * Muchos componentes usan useCarrito(), useSesion() o links de react-router,
 * así que necesitan estar dentro de sus Providers y de un Router.
 * renderConApp() los envuelve automáticamente.
 * MemoryRouter = router "en memoria" (no necesita la barra de direcciones real).
 */
import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { CarritoProvider } from '../context/CarritoContext'
import { SesionProvider } from '../context/SesionContext'

export function renderConApp(ui, { ruta = '/' } = {}) {
  return render(
    <MemoryRouter initialEntries={[ruta]}>
      <SesionProvider>
        <CarritoProvider>{ui}</CarritoProvider>
      </SesionProvider>
    </MemoryRouter>,
  )
}
