/**
 * Registro.jsx — FORMULARIO DE REGISTRO DE USUARIO (rol Cliente)
 * Estado 'form' con todos los campos; 'errores' con mensajes por campo.
 * Reglas (Anexo 1): RUN válido (módulo 11), nombre máx 50, apellidos máx 100,
 * correo con dominio permitido, contraseña 4-10 y confirmación igual,
 * región/comuna obligatorias, dirección máx 300.
 * Al registrarse queda logueado y vuelve a la tienda.
 */
import { useState } from 'react'
import { Container, Card, Form, Button, Row, Col, Alert } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'
import CampoFormulario from '../../components/CampoFormulario'
import SelectorRegionComuna from '../../components/SelectorRegionComuna'
import { crearUsuario } from '../../data/usuarios'
import { useSesion } from '../../context/SesionContext'
import { validarRequerido, validarRun, validarLargo, validarCorreoPermitido, validarContrasena } from '../../utils/validaciones'

const VACIO = { run: '', nombre: '', apellidos: '', correo: '', contrasena: '', confirmar: '', region: '', comuna: '', direccion: '' }

/** Validación del formulario de usuario. 'edicion' permite contraseña vacía (se conserva). */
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
  const { establecerUsuario } = useSesion()
  const navigate = useNavigate()

  const cambiar = (campo, valor) => setForm((f) => ({ ...f, [campo]: valor }))
  const manejarCambio = (e) => cambiar(e.target.name, e.target.value)

  function manejarEnvio(e) {
    e.preventDefault()
    const errs = validarUsuario(form)
    setErrores(errs)
    if (Object.keys(errs).length) return
    try {
      const { confirmar: _c, ...usuario } = form
      const nuevo = crearUsuario({ ...usuario, run: form.run.toUpperCase(), tipoUsuario: 'Cliente' })
      establecerUsuario(nuevo)
      navigate('/')
    } catch (err) {
      setMensaje(err.message)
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
            <Button type="submit" variant="primary" className="w-100">Registrarme</Button>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  )
}
