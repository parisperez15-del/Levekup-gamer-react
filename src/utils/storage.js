export function leer(clave, valorPorDefecto) {
  try {
    const dato = localStorage.getItem(clave)
    return dato ? JSON.parse(dato) : valorPorDefecto
  } catch {
    return valorPorDefecto
  }
}

export function guardar(clave, valor) {
  try {
    localStorage.setItem(clave, JSON.stringify(valor))
  } catch {
  }
}

export function borrar(clave) {
  try {
    localStorage.removeItem(clave)
  } catch {
  }
}
