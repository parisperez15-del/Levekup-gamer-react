/**
 * PRUEBA 10 · INTEGRANTE 2 · Tipo: INTEGRACIÓN DE FLUJO (estado + eventos + datos)
 * Componente: Checkout
 * 1) Con sesión iniciada, el formulario se AUTOCOMPLETA.
 * 2) Al pagar con datos válidos se crea la orden "Pagada", se descuenta stock,
 *    se vacía el carrito y se navega a la vista de resultado.
 * 3) Con "Simular pago rechazado" la orden queda "Rechazada" y el carrito se mantiene.
 */
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import { describe, it, expect, beforeEach } from 'vitest'
import Checkout from '../views/tienda/Checkout'
import { CarritoProvider, CLAVE_CARRITO } from '../context/CarritoContext'
import { SesionProvider, CLAVE_SESION } from '../context/SesionContext'
import { obtenerOrdenes } from '../data/ordenes'
import { obtenerProductoPorCodigo } from '../data/productos'

const cliente = { nombre: 'Benjamín', apellidos: 'Meza', correo: 'benja@gmail.com', direccion: 'Av. Pajaritos 123', region: 'Región Metropolitana de Santiago', comuna: 'Maipú', tipoUsuario: 'Cliente' }

function montar() {
  render(
    <MemoryRouter initialEntries={['/checkout']}>
      <SesionProvider>
        <CarritoProvider>
          <Routes>
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/compra/:numero" element={<p>Pantalla resultado</p>} />
          </Routes>
        </CarritoProvider>
      </SesionProvider>
    </MemoryRouter>,
  )
}

describe('P10 · Checkout', () => {
  beforeEach(() => {
    localStorage.setItem(CLAVE_CARRITO, JSON.stringify([{ codigo: 'MS001', cantidad: 2 }]))
    localStorage.setItem(CLAVE_SESION, JSON.stringify(cliente))
  })

  it('autocompleta los datos del usuario logueado', () => {
    montar()
    expect(screen.getByLabelText(/^nombre/i)).toHaveValue('Benjamín')
    expect(screen.getByLabelText(/^correo/i)).toHaveValue('benja@gmail.com')
    expect(screen.getByLabelText(/^comuna/i)).toHaveValue('Maipú')
  })

  it('pago exitoso: crea orden Pagada, descuenta stock y vacía el carrito', async () => {
    const user = userEvent.setup()
    const stockAntes = obtenerProductoPorCodigo('MS001').stock
    montar()
    await user.click(screen.getByRole('button', { name: /pagar ahora/i }))

    expect(screen.getByText('Pantalla resultado')).toBeInTheDocument()
    const [orden] = obtenerOrdenes()
    expect(orden.estado).toBe('Pagada')
    expect(orden.total).toBe(49990 * 2)
    expect(obtenerProductoPorCodigo('MS001').stock).toBe(stockAntes - 2)
    expect(JSON.parse(localStorage.getItem(CLAVE_CARRITO))).toEqual([])
  })

  it('pago rechazado: orden Rechazada y el carrito se conserva', async () => {
    const user = userEvent.setup()
    montar()
    await user.click(screen.getByLabelText(/simular pago rechazado/i))
    await user.click(screen.getByRole('button', { name: /pagar ahora/i }))
    expect(obtenerOrdenes()[0].estado).toBe('Rechazada')
    expect(JSON.parse(localStorage.getItem(CLAVE_CARRITO))).toHaveLength(1)
  })
})
