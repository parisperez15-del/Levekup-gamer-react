/**
 * setup.js — Se ejecuta ANTES de cada archivo de prueba (ver vite.config.js).
 * - Agrega los "matchers" de jest-dom: toBeInTheDocument(), toHaveValue(), etc.
 * - Limpia localStorage antes de cada test para que las pruebas no se
 *   contaminen entre sí (cada test parte de cero = pruebas independientes).
 */
import '@testing-library/jest-dom/vitest'
import { afterEach, beforeEach } from 'vitest'
import { cleanup } from '@testing-library/react'

beforeEach(() => {
  localStorage.clear()
})

afterEach(() => {
  cleanup() // desmonta los componentes renderizados en el test anterior
})
