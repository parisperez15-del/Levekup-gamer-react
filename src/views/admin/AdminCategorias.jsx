/**
 * AdminCategorias.jsx — Nueva categoría / Editar categoría / Eliminar.
 * Estados: lista, nueva (input), editando (nombre en edición) y textoEdicion.
 */
import { useState } from 'react'
import { Form, Button, ListGroup, Alert, InputGroup } from 'react-bootstrap'
import { obtenerCategorias, crearCategoria, actualizarCategoria, eliminarCategoria } from '../../data/categorias'

export default function AdminCategorias() {
  const [lista, setLista] = useState(obtenerCategorias)
  const [nueva, setNueva] = useState('')
  const [editando, setEditando] = useState(null)
  const [textoEdicion, setTextoEdicion] = useState('')
  const [error, setError] = useState('')

  const refrescar = () => setLista(obtenerCategorias())

  function agregar(e) {
    e.preventDefault()
    try {
      crearCategoria(nueva)
      setNueva('')
      setError('')
      refrescar()
    } catch (err) {
      setError(err.message)
    }
  }

  function guardarEdicion(nombre) {
    if (!textoEdicion.trim()) return
    actualizarCategoria(nombre, textoEdicion)
    setEditando(null)
    refrescar()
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
        {lista.map((c) => (
          <ListGroup.Item key={c} variant="dark" className="d-flex justify-content-between align-items-center gap-2">
            {editando === c ? (
              <Form.Control size="sm" value={textoEdicion} onChange={(e) => setTextoEdicion(e.target.value)} />
            ) : (
              <span>{c}</span>
            )}
            <div className="text-nowrap">
              {editando === c ? (
                <Button size="sm" variant="success" onClick={() => guardarEdicion(c)}>Guardar</Button>
              ) : (
                <Button size="sm" variant="outline-primary" onClick={() => { setEditando(c); setTextoEdicion(c) }}>Editar</Button>
              )}{' '}
              <Button size="sm" variant="outline-danger" onClick={() => { eliminarCategoria(c); refrescar() }}>Eliminar</Button>
            </div>
          </ListGroup.Item>
        ))}
      </ListGroup>
    </>
  )
}
