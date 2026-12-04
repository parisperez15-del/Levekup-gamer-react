import { useState } from 'react'
import { Form, Button, ListGroup, Alert, InputGroup, Badge } from 'react-bootstrap'
import { obtenerCategoriasDetalle, crearCategoria, actualizarCategoria, eliminarCategoria } from '../../data/categorias'

export default function AdminCategorias() {
  const [lista, setLista] = useState(obtenerCategoriasDetalle)
  const [nueva, setNueva] = useState('')
  const [editando, setEditando] = useState(null)
  const [textoEdicion, setTextoEdicion] = useState('')
  const [error, setError] = useState('')

  const refrescar = () => setLista(obtenerCategoriasDetalle())

  async function ejecutar(operacion) {
    try {
      await operacion()
      setError('')
      refrescar()
      return true
    } catch (err) {
      setError(err.message)
      return false
    }
  }

  async function agregar(e) {
    e.preventDefault()
    if (await ejecutar(() => crearCategoria(nueva))) setNueva('')
  }

  async function guardarEdicion(nombre) {
    if (!textoEdicion.trim()) return
    if (await ejecutar(() => actualizarCategoria(nombre, textoEdicion))) setEditando(null)
  }

  function eliminar(nombre) {
    if (!window.confirm(`¿Eliminar la categoría ${nombre}?`)) return
    ejecutar(() => eliminarCategoria(nombre))
  }

  return (
    <>
      <h1 className="fs-3">Categorías</h1>
      {error && <Alert variant="danger">{error}</Alert>}
      <Form onSubmit={agregar} className="mb-3" style={{ maxWidth: 500 }}>
        <InputGroup>
          <Form.Control placeholder="Nueva categoría" aria-label="Nueva categoría" value={nueva} onChange={(e) => setNueva(e.target.value)} />
          <Button type="submit">Agregar</Button>
        </InputGroup>
      </Form>
      <ListGroup style={{ maxWidth: 600 }}>
        {lista.map(({ id, nombre: c, cantidadProductos }) => (
          <ListGroup.Item key={id} variant="dark" className="d-flex justify-content-between align-items-center gap-2">
            {editando === c ? (
              <Form.Control size="sm" aria-label="Nuevo nombre" value={textoEdicion} onChange={(e) => setTextoEdicion(e.target.value)} />
            ) : (
              <span>{c} <Badge bg="secondary" pill>{cantidadProductos}</Badge></span>
            )}
            <div className="text-nowrap">
              {editando === c ? (
                <Button size="sm" variant="success" onClick={() => guardarEdicion(c)}>Guardar</Button>
              ) : (
                <Button size="sm" variant="outline-primary" onClick={() => { setEditando(c); setTextoEdicion(c) }}>Editar</Button>
              )}{' '}
              <Button size="sm" variant="outline-danger" onClick={() => eliminar(c)}>Eliminar</Button>
            </div>
          </ListGroup.Item>
        ))}
      </ListGroup>
    </>
  )
}
