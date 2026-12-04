import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import Login from '../views/tienda/Login'
import { renderConApp } from './utils'
import { simularApi } from './api'
import { CLAVE_SESION } from '../api/cliente'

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

    simularApi(() => ({ status: 401, body: { mensaje: 'Correo o contraseña incorrectos' } }))
    await user.clear(screen.getByLabelText(/correo/i))
    await user.type(screen.getByLabelText(/correo/i), 'admin@duoc.cl')
    await user.click(screen.getByRole('button', { name: /ingresar/i }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Correo o contraseña incorrectos')
    expect(localStorage.getItem(CLAVE_SESION)).toBeNull()
  })

  it('login correcto guarda el JWT y el usuario (sin contraseña) en localStorage', async () => {
    const user = userEvent.setup()
    const usuario = { run: '123456785', nombre: 'Administradora', correo: 'admin@duoc.cl', tipoUsuario: 'Administrador' }
    const fetchFalso = simularApi((m, ruta, cuerpo) => {
      if (m === 'POST' && ruta === '/auth/login' && cuerpo.contrasena === 'admin123') {
        return { body: { token: 'h.p.f', tipo: 'Bearer', expiraEn: Date.now() + 8 * 3600_000, usuario } }
      }
      if (ruta === '/auth/me') return { body: usuario }
      return { status: 401, body: { mensaje: 'Correo o contraseña incorrectos' } }
    })
    renderConApp(<Login />)
    await user.type(screen.getByLabelText(/correo/i), 'admin@duoc.cl')
    await user.type(screen.getByLabelText(/contraseña/i), 'admin123')
    await user.click(screen.getByRole('button', { name: /ingresar/i }))
    await screen.findByLabelText(/correo/i)
    await vi.waitFor(() => expect(localStorage.getItem(CLAVE_SESION)).not.toBeNull())
    const guardada = JSON.parse(localStorage.getItem(CLAVE_SESION))
    expect(guardada.token).toBe('h.p.f')
    expect(guardada.usuario.tipoUsuario).toBe('Administrador')
    expect(JSON.stringify(guardada)).not.toContain('admin123')
    expect(fetchFalso.mock.calls[0][0]).toMatch(/\/auth\/login$/)
  })
})
