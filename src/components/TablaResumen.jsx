/**
 * TablaResumen.jsx — Tabla de solo lectura con los ítems de una compra.
 * Se REUTILIZA en Checkout, Compra exitosa/fallida y Boleta (admin).
 * PROPS: items = [{ codigo, nombre, precio, cantidad, subtotal }]
 * <Table responsive> agrega scroll horizontal en pantallas chicas.
 */
import { Table } from 'react-bootstrap'
import { formatoCLP } from '../utils/formato'

export default function TablaResumen({ items }) {
  return (
    <Table responsive size="sm" variant="dark" className="mb-3">
      <thead>
        <tr><th>Nombre</th><th>Precio</th><th>Cantidad</th><th>Subtotal</th></tr>
      </thead>
      <tbody>
        {items.map((i) => (
          <tr key={i.codigo}>
            <td>{i.nombre}</td>
            <td>{formatoCLP(i.precio)}</td>
            <td>{i.cantidad}</td>
            <td>{formatoCLP(i.subtotal)}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  )
}
