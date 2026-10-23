/** AdminUsuarios.jsx — "Mostrar usuarios" (READ + DELETE) con acceso a editar e historial. */
import { useState } from 'react'
import { Table, Button, Badge } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { obtenerUsuarios, eliminarUsuario } from '../../data/usuarios'
import { useSesion } from '../../context/SesionContext'

const COLOR_ROL = { Administrador: 'danger', Vendedor: 'info', Cliente: 'secondary' }

export default function AdminUsuarios() {
  const { usuario: actual } = useSesion()
  const [usuarios, setUsuarios] = useState(obtenerUsuarios)

  function eliminar(run) {
    if (!window.confirm('¿Eliminar este usuario?')) return
    eliminarUsuario(run)
    setUsuarios(obtenerUsuarios())
  }

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1 className="fs-3 mb-0">Usuarios</h1>
        <Button as={Link} to="/admin/usuarios/nuevo" size="sm">+ Nuevo usuario</Button>
      </div>
      <Table responsive striped hover variant="dark" size="sm">
        <thead><tr><th>RUN</th><th>Nombre</th><th>Correo</th><th>Rol</th><th>Comuna</th><th>Acciones</th></tr></thead>
        <tbody>
          {usuarios.map((u) => (
            <tr key={u.run}>
              <td>{u.run}</td>
              <td>{u.nombre} {u.apellidos}</td>
              <td>{u.correo}</td>
              <td><Badge bg={COLOR_ROL[u.tipoUsuario]}>{u.tipoUsuario}</Badge></td>
              <td>{u.comuna}</td>
              <td className="text-nowrap">
                <Button as={Link} to={`/admin/usuarios/editar/${u.run}`} size="sm" variant="outline-info" className="me-1">Editar</Button>
                <Button as={Link} to={`/admin/usuarios/${u.run}/historial`} size="sm" variant="outline-light" className="me-1">Historial</Button>
                {/* No se puede eliminar a sí mismo */}
                {u.run !== actual?.run && <Button size="sm" variant="outline-danger" onClick={() => eliminar(u.run)}>Eliminar</Button>}
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </>
  )
}
