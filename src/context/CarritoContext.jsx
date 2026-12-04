import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { leer, guardar } from '../utils/storage'
import { obtenerProductoPorCodigo, precioFinal } from '../data/productos'
import { useAlmacen } from '../data/almacen'

export const CLAVE_CARRITO = 'levelup_carrito'

const CarritoContext = createContext(null)

export function CarritoProvider({ children }) {
  const [items, setItems] = useState(() => leer(CLAVE_CARRITO, []))
  const versionDatos = useAlmacen()

  useEffect(() => {
    guardar(CLAVE_CARRITO, items)
  }, [items])

  function agregar(codigo, cantidad = 1) {
    setItems((prev) => {
      const existe = prev.find((i) => i.codigo === codigo)
      if (existe) {
        return prev.map((i) => (i.codigo === codigo ? { ...i, cantidad: i.cantidad + cantidad } : i))
      }
      return [...prev, { codigo, cantidad }]
    })
  }

  function cambiarCantidad(codigo, cantidad) {
    setItems((prev) =>
      cantidad <= 0
        ? prev.filter((i) => i.codigo !== codigo)
        : prev.map((i) => (i.codigo === codigo ? { ...i, cantidad } : i)),
    )
  }

  function eliminar(codigo) {
    setItems((prev) => prev.filter((i) => i.codigo !== codigo))
  }

  function vaciar() {
    setItems([])
  }

  const detalle = useMemo(
    () =>
      items
        .map((i) => {
          const producto = obtenerProductoPorCodigo(i.codigo)
          if (!producto) return null
          const precio = precioFinal(producto)
          return { ...i, producto, precio, subtotal: precio * i.cantidad }
        })
        .filter(Boolean),
    [items, versionDatos],
  )

  const totalUnidades = items.reduce((acc, i) => acc + i.cantidad, 0)
  const totalPrecio = detalle.reduce((acc, d) => acc + d.subtotal, 0)

  const valor = { items, detalle, totalUnidades, totalPrecio, agregar, cambiarCantidad, eliminar, vaciar }
  return <CarritoContext.Provider value={valor}>{children}</CarritoContext.Provider>
}

export function useCarrito() {
  const ctx = useContext(CarritoContext)
  if (!ctx) throw new Error('useCarrito debe usarse dentro de <CarritoProvider>')
  return ctx
}
