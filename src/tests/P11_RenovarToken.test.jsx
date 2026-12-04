import { render, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, it, expect } from 'vitest'
import { SesionProvider, CLAVE_SESION } from '../context/SesionContext'
import { simularApi, sesionDePrueba } from './api'

const usuario = { nombre: 'Ana', correo: 'cliente@gmail.com', tipoUsuario: 'Cliente' }

function montar() {
  render(
    <MemoryRouter>
      <SesionProvider><p>app</p></SesionProvider>
    </MemoryRouter>,
  )
}

describe('P11 · Renovación del token JWT', () => {
  it('si quedan menos de 10 minutos pide un token nuevo y lo guarda', async () => {
    localStorage.setItem(CLAVE_SESION, sesionDePrueba(usuario, { token: 'viejo', expiraEn: Date.now() + 5 * 60_000 }))
    const nuevoVence = Date.now() + 8 * 3600_000
    const fetchFalso = simularApi((metodo, ruta) => {
      if (metodo === 'POST' && ruta === '/auth/renovar') return { body: { token: 'nuevo', tipo: 'Bearer', expiraEn: nuevoVence, usuario } }
      if (ruta === '/auth/me') return { body: usuario }
    })
    montar()
    await waitFor(() => expect(JSON.parse(localStorage.getItem(CLAVE_SESION)).token).toBe('nuevo'))
    const llamada = fetchFalso.mock.calls.find(([url]) => String(url).endsWith('/auth/renovar'))
    expect(llamada[1].headers.Authorization).toBe('Bearer viejo')
  })

  it('con el token lejos de expirar no llama a renovar', async () => {
    localStorage.setItem(CLAVE_SESION, sesionDePrueba(usuario, { token: 'vigente', expiraEn: Date.now() + 4 * 3600_000 }))
    const fetchFalso = simularApi((metodo, ruta) => (ruta === '/auth/me' ? { body: usuario } : { status: 404 }))
    montar()
    await waitFor(() => expect(fetchFalso).toHaveBeenCalled())
    expect(fetchFalso.mock.calls.some(([url]) => String(url).endsWith('/auth/renovar'))).toBe(false)
    expect(JSON.parse(localStorage.getItem(CLAVE_SESION)).token).toBe('vigente')
  })
})
