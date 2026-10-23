/**
 * storage.js
 * Pequeña capa sobre localStorage. TODA la persistencia del proyecto pasa por
 * aquí, así si mañana se cambia localStorage por un backend (API REST),
 * solo se modifica este archivo y los archivos de /data.
 * Se usa try/catch porque localStorage puede fallar (modo incógnito, file://).
 */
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
    /* localStorage no disponible: se ignora */
  }
}

export function borrar(clave) {
  try {
    localStorage.removeItem(clave)
  } catch {
    /* nada */
  }
}
