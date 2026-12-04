import { useSyncExternalStore } from 'react'

let version = 0
const oyentes = new Set()

export function notificar() {
  version += 1
  oyentes.forEach((fn) => fn())
}

function suscribir(fn) {
  oyentes.add(fn)
  return () => oyentes.delete(fn)
}

export function useAlmacen() {
  return useSyncExternalStore(suscribir, () => version)
}
