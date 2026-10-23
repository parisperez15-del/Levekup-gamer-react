/**
 * PRUEBA 02 · INTEGRANTE 1 · Tipo: RENDERIZADO CORRECTO + CONDICIONAL
 * Componente: ProductGrid
 * Tarea del Anexo: "Asegúrate de que los componentes de lista rendericen
 * todos los elementos de un conjunto de datos".
 */
import { screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import ProductGrid from '../components/ProductGrid'
import { renderConApp } from './utils'

const lista = [
  { codigo: 'A1', nombre: 'Producto Uno', categoria: 'Mouse', precio: 1000, stock: 3 },
  { codigo: 'A2', nombre: 'Producto Dos', categoria: 'Mouse', precio: 2000, stock: 3 },
  { codigo: 'A3', nombre: 'Producto Tres', categoria: 'Mouse', precio: 3000, stock: 0 },
]

describe('P02 · ProductGrid (renderizado de listas)', () => {
  it('renderiza una tarjeta por cada producto del arreglo', () => {
    renderConApp(<ProductGrid productos={lista} />)
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(3)
    expect(screen.getByText('Producto Dos')).toBeInTheDocument()
  })

  it('deshabilita el botón de un producto sin stock', () => {
    renderConApp(<ProductGrid productos={lista} />)
    expect(screen.getByRole('button', { name: /sin stock/i })).toBeDisabled()
  })

  it('muestra el mensaje vacío cuando la lista no tiene productos', () => {
    renderConApp(<ProductGrid productos={[]} mensajeVacio="Nada por aquí" />)
    expect(screen.getByText('Nada por aquí')).toBeInTheDocument()
    expect(screen.queryAllByRole('button')).toHaveLength(0)
  })
})
