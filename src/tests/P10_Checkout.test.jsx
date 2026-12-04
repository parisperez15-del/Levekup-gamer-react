import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import { describe, it, expect, beforeEach } from 'vitest'
import Checkout from '../views/tienda/Checkout'
import { CarritoProvider, CLAVE_CARRITO } from '../context/CarritoContext'
import { SesionProvider, CLAVE_SESION } from '../context/SesionContext'
import { obtenerOrdenes } from '../data/ordenes'
import { simularApi, sesionDePrueba } from './api'
import { PRODUCTOS_PRUEBA } from './datosPrueba'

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
    localStorage.setItem(CLAVE_SESION, sesionDePrueba(cliente))
  })

  it('autocompleta los datos del usuario logueado', () => {
    montar()
    expect(screen.getByLabelText(/^nombre/i)).toHaveValue('Benjamín')
    expect(screen.getByLabelText(/^correo/i)).toHaveValue('benja@gmail.com')
    expect(screen.getByLabelText(/^comuna/i)).toHaveValue('Maipú')
  })

  function backend() {
    const peticiones = []
    const fetchFalso = simularApi((metodo, ruta, cuerpo) => {
      peticiones.push({ metodo, ruta, cuerpo })
      if (metodo === 'POST' && ruta === '/ordenes') {
        const estado = cuerpo.simularRechazo ? 'Rechazada' : 'Pagada'
        return {
          status: 201,
          body: { numero: '20261126-0001', fecha: new Date().toISOString(), estado, total: 99980, cliente: cuerpo.cliente, direccion: cuerpo.direccion, items: [] },
        }
      }
      if (ruta === '/auth/me') return { body: cliente }
      if (ruta === '/productos') return { body: PRODUCTOS_PRUEBA }
      return { status: 404 }
    })
    return { peticiones, fetchFalso }
  }

  it('pago exitoso: envía solo códigos/cantidades con el JWT y vacía el carrito', async () => {
    const user = userEvent.setup()
    const { peticiones, fetchFalso } = backend()
    montar()
    await user.click(screen.getByRole('button', { name: /pagar ahora/i }))

    expect(await screen.findByText('Pantalla resultado')).toBeInTheDocument()
    const post = peticiones.find((p) => p.metodo === 'POST')
    expect(post.cuerpo.items).toEqual([{ codigo: 'MS001', cantidad: 2 }])
    const llamadaPost = fetchFalso.mock.calls.find(([, o]) => o.method === 'POST')
    expect(llamadaPost[1].headers.Authorization).toBe('Bearer token.de.prueba')
    expect(obtenerOrdenes()[0].estado).toBe('Pagada')
    expect(JSON.parse(localStorage.getItem(CLAVE_CARRITO))).toEqual([])
  })

  it('pago rechazado: orden Rechazada y el carrito se conserva', async () => {
    const user = userEvent.setup()
    backend()
    montar()
    await user.click(screen.getByLabelText(/simular pago rechazado/i))
    await user.click(screen.getByRole('button', { name: /pagar ahora/i }))
    expect(await screen.findByText('Pantalla resultado')).toBeInTheDocument()
    expect(obtenerOrdenes()[0].estado).toBe('Rechazada')
    expect(JSON.parse(localStorage.getItem(CLAVE_CARRITO))).toHaveLength(1)
  })

  it('si el servidor falla muestra el error y no navega', async () => {
    const user = userEvent.setup()
    simularApi(() => ({ status: 400, body: { mensaje: 'El producto MS001 ya no existe' } }))
    montar()
    await user.click(screen.getByRole('button', { name: /pagar ahora/i }))
    expect(await screen.findByText('El producto MS001 ya no existe')).toBeInTheDocument()
    expect(screen.queryByText('Pantalla resultado')).not.toBeInTheDocument()
  })
})
