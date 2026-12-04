import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import { describe, it, expect } from 'vitest'
import ProductoForm, { validarProducto } from '../views/admin/ProductoForm'
import { obtenerProductoPorCodigo } from '../data/productos'
import { simularApi } from './api'

function montar(ruta = '/admin/productos/nuevo') {
  render(
    <MemoryRouter initialEntries={[ruta]}>
      <Routes>
        <Route path="/admin/productos" element={<p>Listado de productos</p>} />
        <Route path="/admin/productos/nuevo" element={<ProductoForm />} />
        <Route path="/admin/productos/editar/:codigo" element={<ProductoForm />} />
      </Routes>
    </MemoryRouter>,
  )
}

describe('P12 · ProductoForm (panel administrador)', () => {
  it('validarProducto exige código, nombre, precio, stock y categoría, y oferta menor al precio', () => {
    const e = validarProducto({ codigo: 'A', nombre: '', precio: '', precioOferta: '', stock: '-1', stockCritico: '', categoria: '' })
    expect(Object.keys(e).sort()).toEqual(['categoria', 'codigo', 'nombre', 'precio', 'stock'])
    expect(validarProducto({ codigo: 'JM9', nombre: 'X', precio: '1000', precioOferta: '1500', stock: '1', categoria: 'Mouse' }).precioOferta)
      .toBe('Debe ser menor al precio')
  })

  it('al enviar vacío muestra los errores y no llama a la API', async () => {
    const fetchFalso = simularApi(() => ({ status: 201, body: {} }))
    montar()
    await userEvent.click(screen.getByRole('button', { name: /crear producto/i }))
    expect(screen.getByText('Código obligatorio (mín 3 caracteres)')).toBeInTheDocument()
    expect(screen.getByText('Seleccione una categoría')).toBeInTheDocument()
    expect(fetchFalso).not.toHaveBeenCalled()
  })

  it('con datos válidos hace POST /productos y vuelve al listado', async () => {
    const user = userEvent.setup()
    const fetchFalso = simularApi((m, ruta, cuerpo) => (m === 'POST' && ruta === '/productos'
      ? { status: 201, body: { ...cuerpo, precioFinal: cuerpo.precio, critico: false } } : { status: 404 }))
    montar()
    await user.type(screen.getByLabelText(/código/i), 'jm900')
    await user.type(screen.getByLabelText(/^nombre/i), 'Monopoly Gamer')
    await user.type(screen.getByLabelText(/^precio\s*\*?$/i), '19990')
    await user.type(screen.getByLabelText(/^stock\s*\*?$/i), '10')
    await user.selectOptions(screen.getByLabelText(/categoría/i), 'Juegos de Mesa')
    await user.click(screen.getByRole('button', { name: /crear producto/i }))
    expect(await screen.findByText('Listado de productos')).toBeInTheDocument()
    const [, opciones] = fetchFalso.mock.calls[0]
    expect(opciones.method).toBe('POST')
    expect(JSON.parse(opciones.body)).toMatchObject({ codigo: 'JM900', precio: 19990, stock: 10, categoria: 'Juegos de Mesa' })
    expect(obtenerProductoPorCodigo('JM900')).toBeTruthy()
  })

  it('en edición carga el producto, bloquea el código y muestra el error del servidor', async () => {
    simularApi(() => ({ status: 403, body: { mensaje: 'Tu rol no tiene permiso para esta acción' } }))
    montar('/admin/productos/editar/JM002')
    expect(screen.getByLabelText(/código/i)).toBeDisabled()
    expect(screen.getByLabelText(/^nombre/i)).toHaveValue('Carcassonne')
    await userEvent.click(screen.getByRole('button', { name: /guardar cambios/i }))
    expect(await screen.findByText('Tu rol no tiene permiso para esta acción')).toBeInTheDocument()
  })
})
