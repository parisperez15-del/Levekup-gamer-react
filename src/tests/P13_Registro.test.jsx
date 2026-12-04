import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import Registro, { validarUsuario } from '../views/tienda/Registro'
import { CLAVE_SESION } from '../context/SesionContext'
import { renderConApp } from './utils'
import { simularApi } from './api'

describe('P13 · Registro de usuario', () => {
  it('validarUsuario: RUN con dígito verificador incorrecto y contraseñas distintas', () => {
    const e = validarUsuario({ run: '190110290', nombre: 'Ana', apellidos: 'Soto', correo: 'ana@gmail.com',
      contrasena: 'abcd', confirmar: 'abce', region: 'R', comuna: 'C', direccion: 'Calle 1' })
    expect(e.run).toMatch(/RUN inválido/)
    expect(e.confirmar).toBe('Las contraseñas no coinciden')
    expect(Object.keys(e)).toHaveLength(2)
  })

  it('en edición la contraseña vacía es válida (se mantiene la actual)', () => {
    const e = validarUsuario({ run: '19011029K', nombre: 'A', apellidos: 'B', correo: 'a@duoc.cl', contrasena: '',
      region: 'R', comuna: 'C', direccion: 'D' }, { edicion: true })
    expect(e).toEqual({})
  })

  it('al enviar vacío muestra un error por campo y no llama a la API', async () => {
    const fetchFalso = simularApi(() => ({ status: 201, body: {} }))
    renderConApp(<Registro />)
    await userEvent.click(screen.getByRole('button', { name: /registrarme/i }))
    expect(screen.getByText(/RUN inválido/)).toBeInTheDocument()
    expect(screen.getByText('Seleccione una región')).toBeInTheDocument()
    expect(screen.getByText('Dirección obligatoria (máx 300)')).toBeInTheDocument()
    expect(fetchFalso).not.toHaveBeenCalled()
  })

  it('con datos válidos registra como Cliente y deja la sesión iniciada', async () => {
    const user = userEvent.setup()
    const fetchFalso = simularApi((m, ruta, cuerpo) => (m === 'POST' && ruta === '/auth/registro'
      ? { status: 201, body: { token: 't.n.r', tipo: 'Bearer', expiraEn: Date.now() + 8 * 3600_000,
          usuario: { ...cuerpo, contrasena: undefined, tipoUsuario: 'Cliente' } } }
      : ruta === '/auth/me' ? { body: { nombre: 'Ana', tipoUsuario: 'Cliente' } } : { status: 404 }))
    renderConApp(<Registro />, { ruta: '/registro' })
    await user.type(screen.getByLabelText(/^RUN/), '19011029k')
    await user.type(screen.getByLabelText(/^correo/i), 'ana@gmail.com')
    await user.type(screen.getByLabelText(/^nombre/i), 'Ana')
    await user.type(screen.getByLabelText(/^apellidos/i), 'Soto')
    await user.type(screen.getByLabelText(/^contraseña/i), 'abcd')
    await user.type(screen.getByLabelText(/^confirmar/i), 'abcd')
    const region = screen.getByLabelText(/región/i)
    await user.selectOptions(region, region.querySelectorAll('option')[1].value)
    const comuna = screen.getByLabelText(/comuna/i)
    await user.selectOptions(comuna, comuna.querySelectorAll('option')[1].value)
    await user.type(screen.getByLabelText(/^dirección/i), 'Av. Pajaritos 1234')
    await user.click(screen.getByRole('button', { name: /registrarme/i }))
    await vi.waitFor(() => expect(localStorage.getItem(CLAVE_SESION)).not.toBeNull())
    const enviado = JSON.parse(fetchFalso.mock.calls.find(([u]) => String(u).endsWith('/auth/registro'))[1].body)
    expect(enviado).toMatchObject({ run: '19011029K', tipoUsuario: 'Cliente' })
    expect(enviado).not.toHaveProperty('confirmar')
  })
})
