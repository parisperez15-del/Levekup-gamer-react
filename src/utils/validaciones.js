export const DOMINIOS_CORREO_PERMITIDOS = ['duoc.cl', 'profesor.duoc.cl', 'gmail.com']

export function validarRequerido(valor) {
  return valor !== null && valor !== undefined && String(valor).trim().length > 0
}

export function validarLargo(valor, min, max) {
  const largo = String(valor ?? '').trim().length
  if (min !== undefined && largo < min) return false
  if (max !== undefined && largo > max) return false
  return true
}

export function validarCorreoPermitido(correo) {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo || '')) return false
  const dominio = correo.split('@')[1].toLowerCase()
  return DOMINIOS_CORREO_PERMITIDOS.includes(dominio)
}

export function validarContrasena(valor) {
  return validarLargo(valor, 4, 10)
}

export function validarRun(run) {
  if (!run) return false
  const limpio = String(run).replace(/[^0-9kK]/g, '').toUpperCase()
  if (limpio.length < 7 || limpio.length > 9) return false
  const cuerpo = limpio.slice(0, -1)
  const dv = limpio.slice(-1)
  if (!/^\d+$/.test(cuerpo)) return false
  let suma = 0
  let multiplo = 2
  for (let i = cuerpo.length - 1; i >= 0; i--) {
    suma += multiplo * parseInt(cuerpo[i], 10)
    multiplo = multiplo < 7 ? multiplo + 1 : 2
  }
  const resto = 11 - (suma % 11)
  const dvEsperado = resto === 11 ? '0' : resto === 10 ? 'K' : String(resto)
  return dv === dvEsperado
}

export function validarEntero(valor, min, max) {
  if (valor === '' || valor === null || valor === undefined) return false
  const n = Number(valor)
  if (!Number.isInteger(n)) return false
  if (min !== undefined && n < min) return false
  if (max !== undefined && n > max) return false
  return true
}

export function validarNumero(valor, min, max) {
  if (valor === '' || valor === null || valor === undefined) return false
  const n = Number(valor)
  if (Number.isNaN(n)) return false
  if (min !== undefined && n < min) return false
  if (max !== undefined && n > max) return false
  return true
}
