/**
 * CarritoContext.jsx — ESTADO GLOBAL DEL CARRITO
 * ------------------------------------------------------------------
 * Problema: el carrito se usa en MUCHOS componentes (navbar muestra el total,
 * ProductCard agrega, Carrito y Checkout lo leen). Pasarlo por props de
 * padre a hijo a nieto sería un lío ("prop drilling").
 * Solución: React Context. Un "Provider" envuelve toda la app (ver App.jsx)
 * y cualquier componente puede usar el hook useCarrito().
 *
 * Estado: items = [{ codigo, cantidad }] (igual que en la Etapa 1).
 * Persistencia: cada vez que 'items' cambia, un useEffect lo guarda en
 * localStorage, y al iniciar se lee desde ahí (por eso sobrevive al F5).
 */
import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { leer, guardar } from '../utils/storage'
import { obtenerProductoPorCodigo, precioFinal } from '../data/productos'

export const CLAVE_CARRITO = 'levelup_carrito'

const CarritoContext = createContext(null)

export function CarritoProvider({ children }) {
  // useState con función: solo lee localStorage la PRIMERA vez que se monta.
  const [items, setItems] = useState(() => leer(CLAVE_CARRITO, []))

  // Efecto: sincroniza el estado con localStorage cada vez que cambia.
  useEffect(() => {
    guardar(CLAVE_CARRITO, items)
  }, [items])

  /** Agrega 'cantidad' unidades; si el producto ya está, suma. */
  function agregar(codigo, cantidad = 1) {
    setItems((prev) => {
      const existe = prev.find((i) => i.codigo === codigo)
      if (existe) {
        return prev.map((i) => (i.codigo === codigo ? { ...i, cantidad: i.cantidad + cantidad } : i))
      }
      return [...prev, { codigo, cantidad }]
    })
  }

  /** Cambia la cantidad; 0 o menos elimina la línea. */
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

  // "Detalle": une cada ítem con los datos completos del producto.
  // useMemo evita recalcularlo si 'items' no cambió.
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
    [items],
  )

  const totalUnidades = items.reduce((acc, i) => acc + i.cantidad, 0)
  const totalPrecio = detalle.reduce((acc, d) => acc + d.subtotal, 0)

  const valor = { items, detalle, totalUnidades, totalPrecio, agregar, cambiarCantidad, eliminar, vaciar }
  return <CarritoContext.Provider value={valor}>{children}</CarritoContext.Provider>
}

/** Hook para usar el carrito en cualquier componente. */
export function useCarrito() {
  const ctx = useContext(CarritoContext)
  if (!ctx) throw new Error('useCarrito debe usarse dentro de <CarritoProvider>')
  return ctx
}
