/**
 * PRUEBA 01 · INTEGRANTE 1 · Tipo: PROPIEDADES (props) + EVENTOS
 * Componente: ProductCard
 * Verifica que la tarjeta muestre los datos que recibe por props y que, al
 * presionar el botón, ejecute la función onAgregar recibida (mock con vi.fn()).
 */
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, it, expect, vi } from 'vitest'
import ProductCard from '../components/ProductCard'

const producto = { codigo: 'TS001', nombre: 'Teclado Test', categoria: 'Accesorios', precio: 39990, stock: 5, stockCritico: 1 }

function dibujar(props) {
  return render(<MemoryRouter><ProductCard {...props} /></MemoryRouter>)
}

describe('P01 · ProductCard (props y eventos)', () => {
  it('muestra el nombre, la categoría y el precio recibidos por props', () => {
    dibujar({ producto, onAgregar: () => {} })
    expect(screen.getByText('Teclado Test')).toBeInTheDocument()
    expect(screen.getByText('Accesorios')).toBeInTheDocument()
    expect(screen.getByText('$39.990')).toBeInTheDocument()
  })

  it('llama a onAgregar con el producto al hacer clic en "Añadir al carrito"', async () => {
    const user = userEvent.setup()
    const onAgregar = vi.fn() // MOCK: función falsa que registra cómo fue llamada
    dibujar({ producto, onAgregar })

    await user.click(screen.getByRole('button', { name: /añadir al carrito/i }))

    expect(onAgregar).toHaveBeenCalledTimes(1)
    expect(onAgregar).toHaveBeenCalledWith(producto)
  })

  it('muestra precio tachado y badge OFERTA cuando tiene precioOferta', () => {
    dibujar({ producto: { ...producto, precioOferta: 29990 }, onAgregar: () => {} })
    expect(screen.getByText('OFERTA')).toBeInTheDocument()
    expect(screen.getByText('$39.990').tagName).toBe('DEL') // precio original tachado
    expect(screen.getByText('$29.990')).toBeInTheDocument()
  })
})
