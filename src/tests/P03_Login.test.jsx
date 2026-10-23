/**
 * PRUEBA 03 · INTEGRANTE 1 · Tipo: ESTADO + RENDERIZADO CONDICIONAL
 * Componente: Login (formulario)
 * Tareas del Anexo: "Verifica que el estado de un formulario cambia cuando el
 * usuario introduce texto" y "un mensaje de error solo se muestra cuando hay error".
 */
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect } from 'vitest'
import Login from '../views/tienda/Login'
import { renderConApp } from './utils'

describe('P03 · Login (estado y errores)', () => {
  it('actualiza el valor de los inputs a medida que el usuario escribe', async () => {
    const user = userEvent.setup()
    renderConApp(<Login />)
    const correo = screen.getByLabelText(/correo/i)
    await user.type(correo, 'benja@duoc.cl')
    expect(correo).toHaveValue('benja@duoc.cl')
  })

  it('NO muestra errores al inicio y SÍ los muestra al enviar vacío', async () => {
    const user = userEvent.setup()
    renderConApp(<Login />)
    expect(screen.queryByText('El correo es obligatorio')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /ingresar/i }))

    expect(screen.getByText('El correo es obligatorio')).toBeInTheDocument()
    expect(screen.getByText('La contraseña es obligatoria')).toBeInTheDocument()
  })

  it('rechaza dominios no permitidos y credenciales incorrectas', async () => {
    const user = userEvent.setup()
    renderConApp(<Login />)
    await user.type(screen.getByLabelText(/correo/i), 'alguien@hotmail.com')
    await user.type(screen.getByLabelText(/contraseña/i), '1234')
    await user.click(screen.getByRole('button', { name: /ingresar/i }))
    expect(screen.getByText(/solo correos/i)).toBeInTheDocument()

    await user.clear(screen.getByLabelText(/correo/i))
    await user.type(screen.getByLabelText(/correo/i), 'admin@duoc.cl')
    await user.click(screen.getByRole('button', { name: /ingresar/i }))
    expect(screen.getByRole('alert')).toHaveTextContent('Correo o contraseña incorrectos')
  })
})
