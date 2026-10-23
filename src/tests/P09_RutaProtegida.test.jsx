/**
 * PRUEBA 09 · INTEGRANTE 2 · Tipo: RENDERIZADO CONDICIONAL (roles)
 * Componente: RutaProtegida
 * Se monta un mini-router con /login y /admin para ver a dónde termina el usuario.
 */
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import { describe, it, expect } from 'vitest'
import RutaProtegida from '../components/RutaProtegida'
import { SesionProvider, CLAVE_SESION } from '../context/SesionContext'

function montar({ soloAdmin = false } = {}) {
  render(
    <MemoryRouter initialEntries={['/admin']}>
      <SesionProvider>
        <Routes>
          <Route path="/login" element={<p>Pantalla de login</p>} />
          <Route path="/admin" element={<RutaProtegida soloAdmin={soloAdmin}><p>Contenido secreto</p></RutaProtegida>} />
        </Routes>
      </SesionProvider>
    </MemoryRouter>,
  )
}
const sesion = (tipoUsuario) => localStorage.setItem(CLAVE_SESION, JSON.stringify({ nombre: 'X', tipoUsuario }))

describe('P09 · RutaProtegida', () => {
  it('sin sesión redirige al login', () => {
    montar()
    expect(screen.getByText('Pantalla de login')).toBeInTheDocument()
    expect(screen.queryByText('Contenido secreto')).not.toBeInTheDocument()
  })

  it('un Cliente tampoco puede entrar al panel', () => {
    sesion('Cliente')
    montar()
    expect(screen.getByText('Pantalla de login')).toBeInTheDocument()
  })

  it('Administrador entra; Vendedor ve aviso en secciones soloAdmin', () => {
    sesion('Administrador')
    montar({ soloAdmin: true })
    expect(screen.getByText('Contenido secreto')).toBeInTheDocument()
  })

  it('Vendedor recibe aviso de "no tiene acceso" en secciones soloAdmin', () => {
    sesion('Vendedor')
    montar({ soloAdmin: true })
    expect(screen.getByText(/no tiene acceso/i)).toBeInTheDocument()
  })
})
