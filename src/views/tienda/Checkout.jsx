/**
 * Checkout.jsx — PASO DE PAGO (Figura 6 del Anexo)
 * ------------------------------------------------------------------
 * 1. Muestra el resumen del carrito.
 * 2. Pide datos del cliente y dirección de entrega.
 *    -> Si hay sesión iniciada, se AUTOCOMPLETAN (nota del Anexo).
 * 3. Al pagar:
 *    - Valida el formulario.
 *    - Simula la pasarela de pago: falla si algún producto supera el stock
 *      o si se marca "Simular pago rechazado" (para mostrar en la presentación).
 *    - Crea la orden (Pagada o Rechazada) y navega a /compra/:numero.
 *    - Si fue exitosa: descuenta stock y vacía el carrito.
 */
import { useState } from 'react'
import { Container, Card, Form, Button, Row, Col, Alert } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom'
import { useCarrito } from '../../context/CarritoContext'
import { useSesion } from '../../context/SesionContext'
import CampoFormulario from '../../components/CampoFormulario'
import SelectorRegionComuna from '../../components/SelectorRegionComuna'
import TablaResumen from '../../components/TablaResumen'
import { crearOrden } from '../../data/ordenes'
import { descontarStock } from '../../data/productos'
import { formatoCLP } from '../../utils/formato'
import { validarRequerido, validarCorreoPermitido, validarLargo } from '../../utils/validaciones'

export function validarCheckout(f) {
  const e = {}
  if (!validarRequerido(f.nombre)) e.nombre = 'Obligatorio'
  if (!validarRequerido(f.apellidos)) e.apellidos = 'Obligatorio'
  if (!validarCorreoPermitido(f.correo)) e.correo = 'Correo inválido o dominio no permitido'
  if (!validarRequerido(f.calle) || !validarLargo(f.calle, 1, 300)) e.calle = 'Obligatorio (máx 300)'
  if (!f.region) e.region = 'Seleccione una región'
  if (!f.comuna) e.comuna = 'Seleccione una comuna'
  return e
}

export default function Checkout() {
  const { detalle, totalPrecio, vaciar } = useCarrito()
  const { usuario } = useSesion()
  const navigate = useNavigate()

  // Estado inicial: si hay usuario logueado, se precargan sus datos.
  const [form, setForm] = useState(() => ({
    nombre: usuario?.nombre || '',
    apellidos: usuario?.apellidos || '',
    correo: usuario?.correo || '',
    calle: usuario?.direccion || '',
    departamento: '',
    region: usuario?.region || '',
    comuna: usuario?.comuna || '',
    indicaciones: '',
  }))
  const [errores, setErrores] = useState({})
  const [simularRechazo, setSimularRechazo] = useState(false)

  const cambiar = (campo, valor) => setForm((f) => ({ ...f, [campo]: valor }))
  const manejarCambio = (e) => cambiar(e.target.name, e.target.value)

  if (detalle.length === 0) {
    return <Container><Alert variant="secondary">No hay productos para pagar. <Link to="/productos">Ir a la tienda</Link></Alert></Container>
  }

  // Ítems "planos" para guardar en la orden y mostrar en tablas.
  const items = detalle.map((d) => ({ codigo: d.codigo, nombre: d.producto.nombre, precio: d.precio, cantidad: d.cantidad, subtotal: d.subtotal }))

  function pagar(e) {
    e.preventDefault()
    const errs = validarCheckout(form)
    setErrores(errs)
    if (Object.keys(errs).length) return

    const sinStock = detalle.some((d) => d.cantidad > d.producto.stock)
    const exito = !sinStock && !simularRechazo
    const { nombre, apellidos, correo, ...direccion } = form
    const orden = crearOrden({
      cliente: { nombre, apellidos, correo },
      direccion,
      items,
      total: totalPrecio,
      estado: exito ? 'Pagada' : 'Rechazada',
    })
    if (exito) {
      descontarStock(items)
      vaciar()
    }
    navigate(`/compra/${orden.numero}`)
  }

  return (
    <Container style={{ maxWidth: 820 }}>
      <Card className="tarjeta-form">
        <Card.Body>
          <div className="d-flex flex-wrap justify-content-between align-items-start gap-2">
            <div>
              <h1 className="fs-3 mb-0">Carrito de compra</h1>
              <small className="texto-tenue">Completa la siguiente información</small>
            </div>
            <span className="badge bg-primary fs-6">Total a pagar: {formatoCLP(totalPrecio)}</span>
          </div>
          <div className="mt-3"><TablaResumen items={items} /></div>

          <Form noValidate onSubmit={pagar}>
            <h2 className="fs-5">Información del cliente</h2>
            <Row>
              <Col md={6}><CampoFormulario id="nombre" etiqueta="Nombre" requerido valor={form.nombre} onChange={manejarCambio} error={errores.nombre} /></Col>
              <Col md={6}><CampoFormulario id="apellidos" etiqueta="Apellidos" requerido valor={form.apellidos} onChange={manejarCambio} error={errores.apellidos} /></Col>
              <Col md={6}><CampoFormulario id="correo" etiqueta="Correo" type="email" requerido valor={form.correo} onChange={manejarCambio} error={errores.correo} /></Col>
            </Row>
            <h2 className="fs-5">Dirección de entrega</h2>
            <Row>
              <Col md={6}><CampoFormulario id="calle" etiqueta="Calle" requerido valor={form.calle} onChange={manejarCambio} error={errores.calle} /></Col>
              <Col md={6}><CampoFormulario id="departamento" etiqueta="Departamento (opcional)" placeholder="Ej: 603" valor={form.departamento} onChange={manejarCambio} /></Col>
            </Row>
            <SelectorRegionComuna region={form.region} comuna={form.comuna} onCambiar={cambiar} errores={errores} />
            <CampoFormulario id="indicaciones" etiqueta="Indicaciones para la entrega (opcional)" as="textarea" rows={2} valor={form.indicaciones} onChange={manejarCambio} />
            <Form.Check
              type="switch"
              id="simular-rechazo"
              label="Simular pago rechazado (demo)"
              className="mb-3 texto-tenue"
              checked={simularRechazo}
              onChange={(e) => setSimularRechazo(e.target.checked)}
            />
            <div className="text-end">
              <Button type="submit" variant="success" size="lg">Pagar ahora {formatoCLP(totalPrecio)}</Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  )
}
