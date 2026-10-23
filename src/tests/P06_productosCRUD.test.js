/**
 * PRUEBA 06 · INTEGRANTE 2 · Tipo: LÓGICA (CRUD del archivo de datos)
 * Módulo: data/productos.js
 * Verifica Crear, Leer, Actualizar y Eliminar sobre la "base de datos"
 * simulada y que los cambios quedan persistidos en localStorage.
 */
import { describe, it, expect } from 'vitest'
import {
  obtenerProductos, obtenerProductoPorCodigo, crearProducto, actualizarProducto,
  eliminarProducto, obtenerProductosEnOferta, obtenerProductosCriticos, PRODUCTOS_INICIALES,
} from '../data/productos'

const nuevo = { codigo: 'NV001', nombre: 'Nuevo', categoria: 'Mouse', precio: '1000', stock: '5', stockCritico: '1' }

describe('P06 · CRUD de productos', () => {
  it('READ: la primera lectura carga la semilla en localStorage', () => {
    expect(obtenerProductos()).toHaveLength(PRODUCTOS_INICIALES.length)
    expect(localStorage.getItem('levelup_productos')).not.toBeNull()
  })

  it('CREATE convierte números y no permite códigos duplicados', () => {
    const creado = crearProducto(nuevo)
    expect(creado.precio).toBe(1000) // venía como string desde el formulario
    expect(obtenerProductoPorCodigo('NV001')).toBeDefined()
    expect(() => crearProducto(nuevo)).toThrow('Ya existe')
  })

  it('UPDATE y DELETE modifican la lista persistida', () => {
    actualizarProducto('JM002', { precio: 1 })
    expect(obtenerProductoPorCodigo('JM002').precio).toBe(1)
    expect(eliminarProducto('JM002')).toBe(true)
    expect(obtenerProductoPorCodigo('JM002')).toBeUndefined()
    expect(() => actualizarProducto('NOEXISTE', {})).toThrow()
  })

  it('filtra ofertas y productos críticos', () => {
    expect(obtenerProductosEnOferta().every((p) => p.precioOferta < p.precio)).toBe(true)
    expect(obtenerProductosCriticos().map((p) => p.codigo)).toEqual(expect.arrayContaining(['JM003', 'CO001']))
  })
})
