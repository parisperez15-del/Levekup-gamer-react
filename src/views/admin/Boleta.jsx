import { useEffect, useState } from 'react'
import { Card, Alert, Button, Badge, Spinner } from 'react-bootstrap'
import { useNavigate, useParams } from 'react-router-dom'
import { obtenerOrden, buscarOrden } from '../../data/ordenes'
import TablaResumen from '../../components/TablaResumen'
import { formatoCLP } from '../../utils/formato'

export default function Boleta() {
  const { numero } = useParams()
  const navigate = useNavigate()
  const [orden, setOrden] = useState(() => obtenerOrden(numero))
  const [buscando, setBuscando] = useState(!orden)

  useEffect(() => {
    if (orden) return
    buscarOrden(numero).then(setOrden).catch(() => {}).finally(() => setBuscando(false))
  }, [numero, orden])

  if (buscando) return <Spinner animation="border" />
  if (!orden) return <Alert variant="danger">Orden no encontrada.</Alert>
  const d = orden.direccion
  return (
    <Card className="tarjeta-form" style={{ maxWidth: 820 }}>
      <Card.Body>
        <h1 className="fs-4">Boleta #{orden.numero} <Badge bg={orden.estado === 'Pagada' ? 'success' : 'danger'}>{orden.estado}</Badge></h1>
        <p className="small mb-1">Fecha: {new Date(orden.fecha).toLocaleString('es-CL')}</p>
        <p className="small mb-1">Cliente: {orden.cliente.nombre} {orden.cliente.apellidos} · {orden.cliente.correo}</p>
        <p className="small">Despacho: {d.calle} {d.departamento}, {d.comuna}, {d.region}. {d.indicaciones}</p>
        <TablaResumen items={orden.items} />
        <p className="fs-5 text-end">Total: {formatoCLP(orden.total)}</p>
        <div className="d-flex gap-2 no-imprimir">
          <Button variant="secondary" onClick={() => navigate(-1)}>Volver</Button>
          <Button variant="danger" onClick={() => window.print()}>Imprimir</Button>
        </div>
      </Card.Body>
    </Card>
  )
}
