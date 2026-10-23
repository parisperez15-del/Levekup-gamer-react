/**
 * PRUEBA 05 · INTEGRANTE 1 · Tipo: LÓGICA (funciones puras)
 * Módulo: utils/validaciones.js
 * Son la base de todos los formularios: si estas fallan, fallan todos.
 */
import { describe, it, expect } from 'vitest'
import { validarRun, validarCorreoPermitido, validarContrasena, validarEntero } from '../utils/validaciones'

describe('P05 · Validaciones', () => {
  it('validarRun acepta RUN con dígito verificador correcto y rechaza incorrectos', () => {
    expect(validarRun('123456785')).toBe(true)
    expect(validarRun('19011029K')).toBe(true)
    expect(validarRun('123456789')).toBe(false) // DV incorrecto
    expect(validarRun('12')).toBe(false)        // muy corto
    expect(validarRun('')).toBe(false)
  })

  it('validarCorreoPermitido solo acepta duoc.cl, profesor.duoc.cl y gmail.com', () => {
    expect(validarCorreoPermitido('alumno@duoc.cl')).toBe(true)
    expect(validarCorreoPermitido('profe@profesor.duoc.cl')).toBe(true)
    expect(validarCorreoPermitido('x@gmail.com')).toBe(true)
    expect(validarCorreoPermitido('x@hotmail.com')).toBe(false)
    expect(validarCorreoPermitido('sin-arroba')).toBe(false)
  })

  it('validarContrasena (4-10) y validarEntero (rango)', () => {
    expect(validarContrasena('123')).toBe(false)
    expect(validarContrasena('1234')).toBe(true)
    expect(validarContrasena('12345678901')).toBe(false)
    expect(validarEntero('5', 0)).toBe(true)
    expect(validarEntero('5.5', 0)).toBe(false)
    expect(validarEntero('-1', 0)).toBe(false)
  })
})
