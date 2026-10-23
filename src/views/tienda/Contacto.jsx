/**
 * Contacto.jsx — Formulario de contacto.
 * Estados: form {nombre, correo, comentario}, errores, enviado (bool).
 * Reglas: nombre obligatorio máx 100; correo con dominio permitido (máx 100);
 * comentario obligatorio máx 500. Muestra contador de caracteres en vivo.
 */
import { useState } from 'react'
import { Container, Card, Form, Button, Alert } from 'react-bootstrap'
import CampoFormulario from '../../components/CampoFormulario'
import { validarRequerido, validarLargo, validarCorreoPermitido } from '../../utils/validaciones'

export default function Contacto() {
  const [form, setForm] = useState({ nombre: '', correo: '', comentario: '' })
  const [errores, setErrores] = useState({})
  const [enviado, setEnviado] = useState(false)

  const manejarCambio = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  function manejarEnvio(e) {
    e.preventDefault()
    const errs = {}
    if (!validarRequerido(form.nombre) || !validarLargo(form.nombre, 1, 100)) errs.nombre = 'Nombre obligatorio (máx 100)'
    if (!validarCorreoPermitido(form.correo) || !validarLargo(form.correo, 0, 100)) errs.correo = 'Correo inválido o dominio no permitido'
    if (!validarRequerido(form.comentario) || !validarLargo(form.comentario, 1, 500)) errs.comentario = 'Comentario obligatorio (máx 500)'
    setErrores(errs)
    if (Object.keys(errs).length) return
    setEnviado(true)
    setForm({ nombre: '', correo: '', comentario: '' })
  }

  return (
    <Container style={{ maxWidth: 640 }}>
      <Card className="tarjeta-form">
        <Card.Body>
          <h1 className="fs-3">Contacto</h1>
          {enviado && <Alert variant="success" onClose={() => setEnviado(false)} dismissible>¡Mensaje enviado! Te responderemos pronto.</Alert>}
          <Form noValidate onSubmit={manejarEnvio}>
            <CampoFormulario id="nombre" etiqueta="Nombre completo" requerido valor={form.nombre} onChange={manejarCambio} error={errores.nombre} />
            <CampoFormulario id="correo" etiqueta="Correo" type="email" requerido valor={form.correo} onChange={manejarCambio} error={errores.correo} />
            <CampoFormulario id="comentario" etiqueta="Comentario" as="textarea" rows={4} requerido valor={form.comentario} onChange={manejarCambio} error={errores.comentario} />
            <p className="small texto-tenue text-end">{form.comentario.length}/500</p>
            <Button type="submit" variant="primary">Enviar mensaje</Button>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  )
}
