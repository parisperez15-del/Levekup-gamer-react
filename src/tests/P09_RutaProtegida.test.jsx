import { render, screen } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import { describe, it, expect } from 'vitest'
import RutaProtegida from '../components/RutaProtegida'
import { SesionProvider, CLAVE_SESION } from '../context/SesionContext'
import { sesionDePrueba } from './api'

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
const sesion = (tipoUsuario, opciones) => localStorage.setItem(CLAVE_SESION, sesionDePrueba({ nombre: 'X', tipoUsuario }, opciones))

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

  it('un token EXPIRADO se descarta al recargar: se trata como sin sesión', () => {
    sesion('Administrador', { expiraEn: Date.now() - 1000 })
    montar()
    expect(screen.getByText('Pantalla de login')).toBeInTheDocument()
    expect(localStorage.getItem(CLAVE_SESION)).toBeNull()
  })

  it('Vendedor recibe aviso de "no tiene acceso" en secciones soloAdmin', () => {
    sesion('Vendedor')
    montar({ soloAdmin: true })
    expect(screen.getByText(/no tiene acceso/i)).toBeInTheDocument()
  })
})
