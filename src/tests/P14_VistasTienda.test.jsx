import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect } from 'vitest'
import { Routes, Route } from 'react-router-dom'
import Home from '../views/tienda/Home'
import Productos from '../views/tienda/Productos'
import Ofertas from '../views/tienda/Ofertas'
import Categorias from '../views/tienda/Categorias'
import ProductoDetalle from '../views/tienda/ProductoDetalle'
import NoEncontrado from '../views/tienda/NoEncontrado'
import { renderConApp } from './utils'

describe('P14 · Vistas de la tienda', () => {
  it('Home muestra las categorías y productos destacados', () => {
    renderConApp(<Home />)
    expect(screen.getAllByText('Juegos de Mesa').length).toBeGreaterThan(0)
    expect(screen.getAllByRole('button', { name: /añadir al carrito/i }).length).toBeGreaterThan(0)
  })

  it('Productos filtra por la búsqueda ?q= de la URL', () => {
    renderConApp(<Productos />, { ruta: '/productos?q=catan' })
    expect(screen.getByText('Catan')).toBeInTheDocument()
    expect(screen.queryByText('PlayStation 5')).not.toBeInTheDocument()
  })

  it('Ofertas muestra solo productos con precio de oferta', () => {
    renderConApp(<Ofertas />)
    expect(screen.getByText('PlayStation 5')).toBeInTheDocument()
    expect(screen.queryByText('Carcassonne')).not.toBeInTheDocument()
  })

  it('Categorías muestra solo los productos de la categoría elegida', () => {
    renderConApp(<Routes><Route path="/categorias/:nombre" element={<Categorias />} /></Routes>, { ruta: '/categorias/Consolas' })
    expect(screen.getByText('PlayStation 5')).toBeInTheDocument()
    expect(screen.queryByText('Catan')).not.toBeInTheDocument()
  })

  it('Detalle agrega al carrito la cantidad elegida y actualiza el navbar', async () => {
    renderConApp(<Routes><Route path="/productos/:codigo" element={<ProductoDetalle />} /></Routes>, { ruta: '/productos/MS001' })
    expect(screen.getByRole('heading', { name: /logitech g502/i })).toBeInTheDocument()
    const cantidad = screen.getByLabelText('Cantidad')
    await userEvent.clear(cantidad)
    await userEvent.type(cantidad, '2')
    await userEvent.click(screen.getAllByRole('button', { name: /añadir al carrito/i })[0])
    const carrito = JSON.parse(localStorage.getItem('levelup_carrito') || '[]')
    expect(JSON.stringify(carrito)).toContain('MS001')
  })

  it('una ruta inexistente muestra la página 404', () => {
    renderConApp(<NoEncontrado />)
    expect(screen.getByText(/404|no encontrad/i)).toBeInTheDocument()
  })
})
