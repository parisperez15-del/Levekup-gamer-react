/**
 * UsuarioForm.jsx — Nuevo usuario / Editar usuario (CREATE + UPDATE).
 * Reutiliza validarUsuario() de Registro.jsx (misma regla en dos lugares
 * = una sola función). Agrega el campo Tipo de usuario (rol).
 * En edición la contraseña puede quedar vacía (se conserva la anterior).
 */
import { useState } from 'react'
import { Form, Button, Row, Col, Alert, Card } from 'react-bootstrap'
import { useNavigate, useParams } from 'react-router-dom'
import CampoFormulario from '../../components/CampoFormulario'
import SelectorRegionComuna from '../../components/SelectorRegionComuna'
import { buscarUsuarioPorRun, crearUsuario, actualizarUsuario } from '../../data/usuarios'
import { validarUsuario } from '../tienda/Registro'

export default function UsuarioForm() {
  const { run } = useParams()
  const esEdicion = Boolean(run)
  const navigate = useNavigate()
  const [form, setForm] = useState(() => {
    const u = esEdicion ? buscarUsuarioPorRun(run) : null
    return u
      ? { ...u, contrasena: '' }
      : { run: '', nombre: '', apellidos: '', correo: '', contrasena: '', tipoUsuario: 'Cliente', region: '', comuna: '', direccion: '' }
  })
  const [errores, setErrores] = useState({})
  const [mensaje, setMensaje] = useState('')

  const cambiar = (campo, valor) => setForm((f) => ({ ...f, [campo]: valor }))
  const manejarCambio = (e) => cambiar(e.target.name, e.target.value)

  function guardarFormulario(e) {
    e.preventDefault()
    const errs = validarUsuario(form, { edicion: esEdicion })
    setErrores(errs)
    if (Object.keys(errs).length) return
    try {
      if (esEdicion) actualizarUsuario(run, form)
      else crearUsuario({ ...form, run: form.run.toUpperCase() })
      navigate('/admin/usuarios')
    } catch (err) {
      setMensaje(err.message)
    }
  }

  return (
    <Card className="tarjeta-form" style={{ maxWidth: 820 }}>
      <Card.Body>
        <h1 className="fs-3">{esEdicion ? 'Editar usuario' : 'Nuevo usuario'}</h1>
        {mensaje && <Alert variant="danger">{mensaje}</Alert>}
        <Form noValidate onSubmit={guardarFormulario}>
          <Row>
            <Col md={6}><CampoFormulario id="run" etiqueta="RUN" requerido valor={form.run} onChange={manejarCambio} error={errores.run} disabled={esEdicion} /></Col>
            <Col md={6}>
              <CampoFormulario id="tipoUsuario" etiqueta="Tipo de usuario" as="select" requerido valor={form.tipoUsuario} onChange={manejarCambio}>
                <option>Administrador</option><option>Vendedor</option><option>Cliente</option>
              </CampoFormulario>
            </Col>
            <Col md={6}><CampoFormulario id="nombre" etiqueta="Nombre" requerido valor={form.nombre} onChange={manejarCambio} error={errores.nombre} /></Col>
            <Col md={6}><CampoFormulario id="apellidos" etiqueta="Apellidos" requerido valor={form.apellidos} onChange={manejarCambio} error={errores.apellidos} /></Col>
            <Col md={6}><CampoFormulario id="correo" etiqueta="Correo" requerido valor={form.correo} onChange={manejarCambio} error={errores.correo} /></Col>
            <Col md={6}><CampoFormulario id="contrasena" etiqueta={esEdicion ? 'Contraseña (vacía = no cambiar)' : 'Contraseña'} type="password" requerido={!esEdicion} valor={form.contrasena} onChange={manejarCambio} error={errores.contrasena} /></Col>
          </Row>
          <SelectorRegionComuna region={form.region} comuna={form.comuna} onCambiar={cambiar} errores={errores} />
          <CampoFormulario id="direccion" etiqueta="Dirección" requerido valor={form.direccion} onChange={manejarCambio} error={errores.direccion} />
          <div className="d-flex gap-2">
            <Button type="submit">{esEdicion ? 'Guardar cambios' : 'Crear usuario'}</Button>
            <Button variant="secondary" onClick={() => navigate('/admin/usuarios')}>Cancelar</Button>
          </div>
        </Form>
      </Card.Body>
    </Card>
  )
}
