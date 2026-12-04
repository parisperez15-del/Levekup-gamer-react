import { Navigate, useLocation } from 'react-router-dom'
import { Alert } from 'react-bootstrap'
import { useSesion } from '../context/SesionContext'

const ROLES_PANEL = ['Administrador', 'Vendedor']

export default function RutaProtegida({ children, soloAdmin = false, roles }) {
  const { usuario, tieneRol } = useSesion()
  const location = useLocation()

  if (!usuario) return <Navigate to="/login" replace state={{ desde: location.pathname }} />

  if (soloAdmin) {
    if (!tieneRol('Administrador')) {
      return <Alert variant="warning">Tu rol ({usuario.tipoUsuario}) no tiene acceso a esta sección.</Alert>
    }
    return children
  }

  const permitidos = roles || ROLES_PANEL
  if (!tieneRol(...permitidos)) {
    return <Navigate to={roles ? '/' : '/login'} replace />
  }
  return children
}
