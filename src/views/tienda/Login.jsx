import { useState } from 'react'
import { Container, Card, Form, Button, Alert, Spinner } from 'react-bootstrap'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import CampoFormulario from '../../components/CampoFormulario'
import { useSesion } from '../../context/SesionContext'
import { validarRequerido, validarCorreoPermitido, validarContrasena, validarLargo } from '../../utils/validaciones'

export function validarLogin({ correo, contrasena }) {
  const errores = {}
  if (!validarRequerido(correo)) errores.correo = 'El correo es obligatorio'
  else if (!validarLargo(correo, 0, 100)) errores.correo = 'Máximo 100 caracteres'
  else if (!validarCorreoPermitido(correo)) errores.correo = 'Solo correos @duoc.cl, @profesor.duoc.cl o @gmail.com'
  if (!validarRequerido(contrasena)) errores.contrasena = 'La contraseña es obligatoria'
  else if (!validarContrasena(contrasena)) errores.contrasena = 'Debe tener entre 4 y 10 caracteres'
  return errores
}

export default function Login() {
  const [datos, setDatos] = useState({ correo: '', contrasena: '' })
  const [errores, setErrores] = useState({})
  const [mensaje, setMensaje] = useState('')
  const [enviando, setEnviando] = useState(false)
  const { iniciarSesion, aviso } = useSesion()
  const navigate = useNavigate()
  const location = useLocation()

  function manejarCambio(e) {
    const { name, value } = e.target
    setDatos({ ...datos, [name]: value })
  }

  async function manejarEnvio(e) {
    e.preventDefault()
    const nuevosErrores = validarLogin(datos)
    setErrores(nuevosErrores)
    if (Object.keys(nuevosErrores).length > 0) return

    setEnviando(true)
    setMensaje('')
    try {
      const usuario = await iniciarSesion(datos.correo.trim(), datos.contrasena)
      const destino = location.state?.desde
      navigate(destino || (usuario.tipoUsuario === 'Cliente' ? '/' : '/admin'), { replace: true })
    } catch (err) {
      setMensaje(err.message)
    } finally {
      setEnviando(false)
    }
  }

  return (
    <Container style={{ maxWidth: 480 }}>
      <Card className="tarjeta-form">
        <Card.Body>
          <h1 className="fs-3">Iniciar sesión</h1>
          {aviso && !mensaje && <Alert variant="warning">{aviso}</Alert>}
          {mensaje && <Alert variant="danger">{mensaje}</Alert>}
          <Form noValidate onSubmit={manejarEnvio}>
            <CampoFormulario id="correo" etiqueta="Correo" type="email" requerido valor={datos.correo} onChange={manejarCambio} error={errores.correo} />
            <CampoFormulario id="contrasena" etiqueta="Contraseña" type="password" requerido valor={datos.contrasena} onChange={manejarCambio} error={errores.contrasena} />
            <Button type="submit" variant="primary" className="w-100" disabled={enviando}>
              {enviando ? <><Spinner size="sm" animation="border" /> Ingresando…</> : 'Ingresar'}
            </Button>
          </Form>
          <p className="small mt-3 mb-0">¿No tienes cuenta? <Link to="/registro">Regístrate</Link></p>
          <p className="small texto-tenue mt-2 mb-0">Demo: admin@duoc.cl / admin123 · vendedor@gmail.com / vend123 · cliente@gmail.com / cli123</p>
        </Card.Body>
      </Card>
    </Container>
  )
}
