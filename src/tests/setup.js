import '@testing-library/jest-dom/vitest'
import { afterEach, beforeEach, vi } from 'vitest'
import { cleanup } from '@testing-library/react'
import { establecerProductos } from '../data/productos'
import { establecerCategorias } from '../data/categorias'
import { establecerUsuarios } from '../data/usuarios'
import { establecerOrdenes } from '../data/ordenes'
import { PRODUCTOS_PRUEBA, CATEGORIAS_PRUEBA } from './datosPrueba'
import { simularApi } from './api'

beforeEach(() => {
  localStorage.clear()
  establecerProductos(structuredClone(PRODUCTOS_PRUEBA))
  establecerCategorias(structuredClone(CATEGORIAS_PRUEBA))
  establecerUsuarios([])
  establecerOrdenes([])
  simularApi(() => ({ status: 503, body: { mensaje: 'API no simulada en esta prueba' } }))
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
