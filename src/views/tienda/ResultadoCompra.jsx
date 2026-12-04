import { useEffect, useState } from 'react'
import { Container, Card, Button, Alert, Row, Col, Spinner } from 'react-bootstrap'
import { Link, useParams } from 'react-router-dom'
import { obtenerOrden, buscarOrden } from '../../data/ordenes'
import { useSesion } from '../../context/SesionContext'
import TablaResumen from '../../components/TablaResumen'
import { formatoCLP } from '../../utils/formato'

export default function ResultadoCompra() {
  const { numero } = useParams()
  const { usuario } = useSesion()
  const [orden, setOrden] = useState(() => obtenerOrden(numero))
  const [buscando, setBuscando] = useState(!orden && Boolean(usuario))

  useEffect(() => {
    if (orden || !usuario) return
    buscarOrden(numero).then(setOrden).catch(() => {}).finally(() => setBuscando(false))
  }, [numero, orden, usuario])

  if (buscando) return <Container className="text-center py-5"><Spinner animation="border" /></Container>
  if (!orden) return <Container><Alert variant="danger">Orden no encontrada.</Alert></Container>

  const exito = orden.estado === 'Pagada'
  const d = orden.direccion

  return (
    <Container style={{ maxWidth: 820 }}>
      <Card className="tarjeta-form">
        <Card.Body>
          <small className="texto-tenue float-end">Código orden: {orden.numero}</small>
          {exito ? (
            <h1 className="fs-3 text-success">✔ Se ha realizado la compra nro #{orden.numero}</h1>
          ) : (
            <>
              <h1 className="fs-3 text-danger">✖ No se pudo realizar el pago nro #{orden.numero}</h1>
              <p>{orden.motivo || 'Revisa el stock o tu medio de pago e inténtalo nuevamente.'} Tu carrito se mantiene.</p>
              <Button as={Link} to="/checkout" variant="success" className="mb-3">VOLVER A REALIZAR EL PAGO</Button>
            </>
          )}
          <Row className="small mb-3">
            <Col md={4}><strong>Cliente:</strong> {orden.cliente.nombre} {orden.cliente.apellidos}</Col>
            <Col md={4}><strong>Correo:</strong> {orden.cliente.correo}</Col>
            <Col md={4}><strong>Dirección:</strong> {d.calle} {d.departamento}, {d.comuna}, {d.region}</Col>
          </Row>
          <TablaResumen items={orden.items} />
          <Card body className="text-center fs-5 bg-dark text-light">Total {exito ? 'pagado' : 'a pagar'}: {formatoCLP(orden.total)}</Card>
          {exito && (
            <div className="text-center mt-3 d-flex justify-content-center gap-2 no-imprimir">
              <Button variant="danger" size="sm" onClick={() => window.print()}>Imprimir boleta en PDF</Button>
              <Button variant="success" size="sm" onClick={() => alert('Boleta enviada a ' + orden.cliente.correo + ' (simulado)')}>Enviar boleta por email</Button>
            </div>
          )}
        </Card.Body>
      </Card>
    </Container>
  )
}
