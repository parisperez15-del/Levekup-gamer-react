/**
 * Login.jsx — FORMULARIO DE INICIO DE SESIÓN
 * ------------------------------------------------------------------
 * Patrón "componente controlado": el valor de cada input vive en el
 * ESTADO de React (useState) y se actualiza en cada tecla (onChange).
 *
 * Variables de estado:
 *  - datos   = { correo, contrasena }  -> lo que el usuario escribe
 *  - errores = { correo, contrasena }  -> mensajes de validación por campo
 *  - mensaje = texto de error general (credenciales incorrectas)
 *
 * Reglas: correo obligatorio, máx 100, dominio duoc.cl/profesor.duoc.cl/gmail.com;
 * contraseña obligatoria de 4 a 10 caracteres.
 * Al entrar: Administrador/Vendedor -> /admin ; Cliente -> /
 */
import { useState } from 'react'
import { Container, Card, Form, Button, Alert } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom'
import CampoFormulario from '../../components/CampoFormulario'
import { useSesion } from '../../context/SesionContext'
import { validarRequerido, validarCorreoPermitido, validarContrasena, validarLargo } from '../../utils/validaciones'

/** Función pura: recibe los datos y devuelve un objeto de errores (vacío = todo OK). */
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
  const { iniciarSesion } = useSesion()
  const navigate = useNavigate()

  // Un solo manejador para todos los inputs: usa el atributo name del input.
  function manejarCambio(e) {
    const { name, value } = e.target
    setDatos({ ...datos, [name]: value })
  }

  function manejarEnvio(e) {
    e.preventDefault()
    const nuevosErrores = validarLogin(datos)
    setErrores(nuevosErrores)
    if (Object.keys(nuevosErrores).length > 0) return

    const usuario = iniciarSesion(datos.correo, datos.contrasena)
    if (!usuario) {
      setMensaje('Correo o contraseña incorrectos')
      return
    }
    navigate(usuario.tipoUsuario === 'Cliente' ? '/' : '/admin')
  }

  return (
    <Container style={{ maxWidth: 480 }}>
      <Card className="tarjeta-form">
        <Card.Body>
          <h1 className="fs-3">Iniciar sesión</h1>
          {/* Renderizado condicional: la alerta SOLO aparece si hay mensaje */}
          {mensaje && <Alert variant="danger">{mensaje}</Alert>}
          <Form noValidate onSubmit={manejarEnvio}>
            <CampoFormulario id="correo" etiqueta="Correo" type="email" requerido valor={datos.correo} onChange={manejarCambio} error={errores.correo} />
            <CampoFormulario id="contrasena" etiqueta="Contraseña" type="password" requerido valor={datos.contrasena} onChange={manejarCambio} error={errores.contrasena} />
            <Button type="submit" variant="primary" className="w-100">Ingresar</Button>
          </Form>
          <p className="small mt-3 mb-0">¿No tienes cuenta? <Link to="/registro">Regístrate</Link></p>
          <p className="small texto-tenue mt-2 mb-0">Demo: admin@duoc.cl / admin123 · vendedor@gmail.com / vend123</p>
        </Card.Body>
      </Card>
    </Container>
  )
}
