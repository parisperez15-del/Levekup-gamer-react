/**
 * RutaProtegida.jsx — Control de acceso por rol (renderizado condicional).
 * Props:
 *  - children: lo que se muestra si tiene permiso.
 *  - soloAdmin (bool): si es true, el Vendedor tampoco puede entrar.
 * Si no hay sesión o es Cliente -> redirige a /login.
 */
import { Navigate } from 'react-router-dom'
import { Alert } from 'react-bootstrap'
import { useSesion } from '../context/SesionContext'

export default function RutaProtegida({ children, soloAdmin = false }) {
  const { usuario, esAdmin, puedeEntrarAdmin } = useSesion()
  if (!usuario || !puedeEntrarAdmin) return <Navigate to="/login" replace />
  if (soloAdmin && !esAdmin) {
    return <Alert variant="warning">Tu rol ({usuario.tipoUsuario}) no tiene acceso a esta sección.</Alert>
  }
  return children
}
