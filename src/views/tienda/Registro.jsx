import { useState } from 'react'
import { Container, Card, Form, Button, Row, Col, Alert, Spinner } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'
import CampoFormulario from '../../components/CampoFormulario'
import SelectorRegionComuna from '../../components/SelectorRegionComuna'
import { useSesion } from '../../context/SesionContext'
import { validarRequerido, validarRun, validarLargo, validarCorreoPermitido, validarContrasena } from '../../utils/validaciones'

const VACIO = { run: '', nombre: '', apellidos: '', correo: '', contrasena: '', confirmar: '', region: '', comuna: '', direccion: '' }

export function validarUsuario(f, { edicion = false } = {}) {
  const e = {}
  if (!validarRun(f.run)) e.run = 'RUN inválido (sin puntos ni guion, ej: 19011029K)'
  if (!validarRequerido(f.nombre) || !validarLargo(f.nombre, 1, 50)) e.nombre = 'Nombre obligatorio (máx 50)'
  if (!validarRequerido(f.apellidos) || !validarLargo(f.apellidos, 1, 100)) e.apellidos = 'Apellidos obligatorios (máx 100)'
  if (!validarCorreoPermitido(f.correo)) e.correo = 'Correo inválido o dominio no permitido'
  if (!(edicion && !f.contrasena)) {
    if (!validarContrasena(f.contrasena)) e.contrasena = 'Entre 4 y 10 caracteres'
    else if (f.confirmar !== undefined && f.contrasena !== f.confirmar) e.confirmar = 'Las contraseñas no coinciden'
  }
  if (!f.region) e.region = 'Seleccione una región'
  if (!f.comuna) e.comuna = 'Seleccione una comuna'
  if (!validarRequerido(f.direccion) || !validarLargo(f.direccion, 1, 300)) e.direccion = 'Dirección obligatoria (máx 300)'
  return e
}

export default function Registro() {
  const [form, setForm] = useState(VACIO)
  const [errores, setErrores] = useState({})
  const [mensaje, setMensaje] = useState('')
  const [enviando, setEnviando] = useState(false)
  const { registrar } = useSesion()
  const navigate = useNavigate()

  const cambiar = (campo, valor) => setForm((f) => ({ ...f, [campo]: valor }))
  const manejarCambio = (e) => cambiar(e.target.name, e.target.value)

  async function manejarEnvio(e) {
    e.preventDefault()
    const errs = validarUsuario(form)
    setErrores(errs)
    if (Object.keys(errs).length) return
    setEnviando(true)
    try {
      const { confirmar: _c, ...usuario } = form
      await registrar({ ...usuario, run: form.run.toUpperCase(), tipoUsuario: 'Cliente' })
      navigate('/')
    } catch (err) {
      setMensaje(err.message)
    } finally {
      setEnviando(false)
    }
  }

  return (
    <Container style={{ maxWidth: 760 }}>
      <Card className="tarjeta-form">
        <Card.Body>
          <h1 className="fs-3">Crear cuenta</h1>
          {mensaje && <Alert variant="danger">{mensaje}</Alert>}
          <Form noValidate onSubmit={manejarEnvio}>
            <Row>
              <Col md={6}><CampoFormulario id="run" etiqueta="RUN" requerido placeholder="19011029K" valor={form.run} onChange={manejarCambio} error={errores.run} /></Col>
              <Col md={6}><CampoFormulario id="correo" etiqueta="Correo" type="email" requerido valor={form.correo} onChange={manejarCambio} error={errores.correo} /></Col>
              <Col md={6}><CampoFormulario id="nombre" etiqueta="Nombre" requerido valor={form.nombre} onChange={manejarCambio} error={errores.nombre} /></Col>
              <Col md={6}><CampoFormulario id="apellidos" etiqueta="Apellidos" requerido valor={form.apellidos} onChange={manejarCambio} error={errores.apellidos} /></Col>
              <Col md={6}><CampoFormulario id="contrasena" etiqueta="Contraseña" type="password" requerido valor={form.contrasena} onChange={manejarCambio} error={errores.contrasena} /></Col>
              <Col md={6}><CampoFormulario id="confirmar" etiqueta="Confirmar contraseña" type="password" requerido valor={form.confirmar} onChange={manejarCambio} error={errores.confirmar} /></Col>
            </Row>
            <SelectorRegionComuna region={form.region} comuna={form.comuna} onCambiar={cambiar} errores={errores} />
            <CampoFormulario id="direccion" etiqueta="Dirección" requerido valor={form.direccion} onChange={manejarCambio} error={errores.direccion} />
            <Button type="submit" variant="primary" className="w-100" disabled={enviando}>
              {enviando ? <><Spinner size="sm" animation="border" /> Creando cuenta…</> : 'Registrarme'}
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  )
}
