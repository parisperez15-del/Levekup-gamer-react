import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import AppNavbar from '../components/AppNavbar'
import { renderConApp } from './utils'
import { CLAVE_CARRITO } from '../context/CarritoContext'
import { CLAVE_SESION } from '../context/SesionContext'
import { sesionDePrueba } from './api'

const navegarFalso = vi.fn()
vi.mock('react-router-dom', async (importOriginal) => {
  const original = await importOriginal()
  return { ...original, useNavigate: () => navegarFalso }
})

describe('P08 · AppNavbar', () => {
  beforeEach(() => navegarFalso.mockClear())

  it('al buscar navega a /productos?q=texto', async () => {
    const user = userEvent.setup()
    renderConApp(<AppNavbar />)
    await user.type(screen.getByLabelText(/buscar productos/i), 'catan')
    await user.click(screen.getByRole('button', { name: /^buscar$/i }))
    expect(navegarFalso).toHaveBeenCalledWith('/productos?q=catan')
  })

  it('muestra el total del carrito leído desde localStorage', () => {
    localStorage.setItem(CLAVE_CARRITO, JSON.stringify([{ codigo: 'MS001', cantidad: 2 }]))
    renderConApp(<AppNavbar />)
    expect(screen.getByTestId('boton-carrito')).toHaveTextContent('$99.980')
  })

  it('sin sesión muestra "Iniciar sesión"; con admin muestra saludo y "Panel"', () => {
    const { unmount } = renderConApp(<AppNavbar />)
    expect(screen.getByRole('button', { name: /iniciar sesión/i })).toBeInTheDocument()
    unmount()
    localStorage.setItem(CLAVE_SESION, sesionDePrueba({ nombre: 'Benja', tipoUsuario: 'Administrador' }))
    renderConApp(<AppNavbar />)
    expect(screen.getByText('Hola, Benja')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /panel/i })).toBeInTheDocument()
  })

  it('un Cliente con sesión NO ve el botón Panel (renderizado por rol) pero sí "Mis compras"', () => {
    localStorage.setItem(CLAVE_SESION, sesionDePrueba({ nombre: 'Ana', tipoUsuario: 'Cliente' }))
    renderConApp(<AppNavbar />)
    expect(screen.queryByRole('button', { name: /panel/i })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: /mis compras/i })).toBeInTheDocument()
  })
})
