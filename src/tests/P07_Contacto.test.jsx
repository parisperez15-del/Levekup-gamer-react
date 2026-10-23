/**
 * PRUEBA 07 · INTEGRANTE 2 · Tipo: EVENTOS + ESTADO
 * Componente: Contacto (formulario)
 * Simula que el usuario llena el formulario y lo envía; comprueba que el
 * estado cambia (mensaje de éxito, campos limpios, contador de caracteres).
 */
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect } from 'vitest'
import Contacto from '../views/tienda/Contacto'
import { renderConApp } from './utils'

describe('P07 · Contacto (eventos de formulario)', () => {
  it('actualiza el contador de caracteres del comentario', async () => {
    const user = userEvent.setup()
    renderConApp(<Contacto />)
    await user.type(screen.getByLabelText(/comentario/i), 'Hola')
    expect(screen.getByText('4/500')).toBeInTheDocument()
  })

  it('muestra errores si se envía vacío', async () => {
    const user = userEvent.setup()
    renderConApp(<Contacto />)
    await user.click(screen.getByRole('button', { name: /enviar/i }))
    expect(screen.getByText(/nombre obligatorio/i)).toBeInTheDocument()
    expect(screen.getByText(/comentario obligatorio/i)).toBeInTheDocument()
  })

  it('con datos válidos muestra éxito y limpia los campos', async () => {
    const user = userEvent.setup()
    renderConApp(<Contacto />)
    await user.type(screen.getByLabelText(/nombre completo/i), 'Benjamín Meza')
    await user.type(screen.getByLabelText(/^correo/i), 'benja@gmail.com')
    await user.type(screen.getByLabelText(/comentario/i), '¿Tienen stock de PS5?')
    await user.click(screen.getByRole('button', { name: /enviar/i }))

    expect(screen.getByText(/mensaje enviado/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/nombre completo/i)).toHaveValue('')
  })
})
