/** TarjetaEstadistica.jsx — Tarjeta de color del Dashboard. Props: titulo, valor, detalle, color (bg Bootstrap), icono. */
import { Card } from 'react-bootstrap'

export default function TarjetaEstadistica({ titulo, valor, detalle, color = 'primary', icono }) {
  return (
    <Card bg={color} text="white" className="h-100 border-0">
      <Card.Body>
        <div className="d-flex align-items-center gap-3">
          <span className="fs-1">{icono}</span>
          <div>
            <div className="small">{titulo}</div>
            <div className="fs-3 fw-bold">{valor}</div>
          </div>
        </div>
        {detalle && <div className="small mt-2">{detalle}</div>}
      </Card.Body>
    </Card>
  )
}
