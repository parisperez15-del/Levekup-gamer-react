/**
 * PRUEBA 04 · INTEGRANTE 1 · Tipo: ESTADO (lógica) + PERSISTENCIA
 * Módulo: CarritoContext (hook useCarrito)
 * renderHook permite probar un hook sin dibujar una pantalla completa.
 * act() asegura que React procese el cambio de estado antes del expect.
 */
import { renderHook, act } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { CarritoProvider, useCarrito, CLAVE_CARRITO } from '../context/CarritoContext'

const wrapper = ({ children }) => <CarritoProvider>{children}</CarritoProvider>

describe('P04 · Carrito (estado global)', () => {
  it('agrega productos y suma la cantidad si el producto ya estaba', () => {
    const { result } = renderHook(() => useCarrito(), { wrapper })
    act(() => result.current.agregar('JM001', 1))
    act(() => result.current.agregar('JM001', 2))
    expect(result.current.items).toEqual([{ codigo: 'JM001', cantidad: 3 }])
    expect(result.current.totalUnidades).toBe(3)
  })

  it('calcula el total usando el precio de oferta y lo guarda en localStorage', () => {
    const { result } = renderHook(() => useCarrito(), { wrapper })
    act(() => result.current.agregar('JM001', 2)) // Catan: oferta $24.990
    act(() => result.current.agregar('JM002', 1)) // Carcassonne: $24.990
    expect(result.current.totalPrecio).toBe(24990 * 2 + 24990)
    expect(JSON.parse(localStorage.getItem(CLAVE_CARRITO))).toHaveLength(2)
  })

  it('cambiarCantidad a 0 elimina la línea y vaciar deja el carrito vacío', () => {
    const { result } = renderHook(() => useCarrito(), { wrapper })
    act(() => { result.current.agregar('JM001'); result.current.agregar('MS001') })
    act(() => result.current.cambiarCantidad('JM001', 0))
    expect(result.current.items.map((i) => i.codigo)).toEqual(['MS001'])
    act(() => result.current.vaciar())
    expect(result.current.items).toEqual([])
  })
})
