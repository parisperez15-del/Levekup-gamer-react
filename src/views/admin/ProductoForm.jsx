/**
 * ProductoForm.jsx — "Nuevo producto" y "Editar producto" (CREATE + UPDATE).
 * El MISMO componente sirve para ambos: si la URL trae :codigo es edición
 * (carga el producto en el estado inicial y bloquea el código), si no es nuevo.
 * Reglas (Anexo 1): código min 3; nombre máx 100; descripción máx 500;
 * precio >= 0; stock entero >= 0; stock crítico entero >= 0; categoría obligatoria.
 */
import { useState } from 'react'
import { Form, Button, Row, Col, Alert, Card } from 'react-bootstrap'
import { useNavigate, useParams } from 'react-router-dom'
import CampoFormulario from '../../components/CampoFormulario'
import { obtenerProductoPorCodigo, crearProducto, actualizarProducto } from '../../data/productos'
import { obtenerCategorias } from '../../data/categorias'
import { validarRequerido, validarLargo, validarNumero, validarEntero } from '../../utils/validaciones'

export function validarProducto(f) {
  const e = {}
  if (!validarRequerido(f.codigo) || !validarLargo(f.codigo, 3)) e.codigo = 'Código obligatorio (mín 3 caracteres)'
  if (!validarRequerido(f.nombre) || !validarLargo(f.nombre, 1, 100)) e.nombre = 'Nombre obligatorio (máx 100)'
  if (!validarLargo(f.descripcion, 0, 500)) e.descripcion = 'Máximo 500 caracteres'
  if (!validarNumero(f.precio, 0)) e.precio = 'Precio obligatorio, mínimo 0'
  if (f.precioOferta !== '' && f.precioOferta !== undefined && !validarNumero(f.precioOferta, 0, Number(f.precio) - 1)) e.precioOferta = 'Debe ser menor al precio'
  if (!validarEntero(f.stock, 0)) e.stock = 'Stock obligatorio, entero mínimo 0'
  if (f.stockCritico !== '' && f.stockCritico !== undefined && !validarEntero(f.stockCritico, 0)) e.stockCritico = 'Entero mínimo 0'
  if (!f.categoria) e.categoria = 'Seleccione una categoría'
  return e
}

export default function ProductoForm() {
  const { codigo } = useParams()
  const esEdicion = Boolean(codigo)
  const navigate = useNavigate()
  const [form, setForm] = useState(() => {
    const p = esEdicion ? obtenerProductoPorCodigo(codigo) : null
    return p
      ? { ...p, precioOferta: p.precioOferta ?? '', descripcion: p.descripcion ?? '' }
      : { codigo: '', nombre: '', descripcion: '', precio: '', precioOferta: '', stock: '', stockCritico: '', categoria: '', imagen: '' }
  })
  const [errores, setErrores] = useState({})
  const [mensaje, setMensaje] = useState('')

  const manejarCambio = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  function guardarFormulario(e) {
    e.preventDefault()
    const errs = validarProducto(form)
    setErrores(errs)
    if (Object.keys(errs).length) return
    try {
      if (esEdicion) actualizarProducto(codigo, form)
      else crearProducto({ ...form, codigo: form.codigo.toUpperCase() })
      navigate('/admin/productos')
    } catch (err) {
      setMensaje(err.message)
    }
  }

  return (
    <Card className="tarjeta-form" style={{ maxWidth: 820 }}>
      <Card.Body>
        <h1 className="fs-3">{esEdicion ? `Editar producto ${codigo}` : 'Nuevo producto'}</h1>
        {mensaje && <Alert variant="danger">{mensaje}</Alert>}
        <Form noValidate onSubmit={guardarFormulario}>
          <Row>
            <Col md={4}><CampoFormulario id="codigo" etiqueta="Código" requerido valor={form.codigo} onChange={manejarCambio} error={errores.codigo} disabled={esEdicion} /></Col>
            <Col md={8}><CampoFormulario id="nombre" etiqueta="Nombre" requerido valor={form.nombre} onChange={manejarCambio} error={errores.nombre} /></Col>
          </Row>
          <CampoFormulario id="descripcion" etiqueta="Descripción" as="textarea" rows={3} valor={form.descripcion} onChange={manejarCambio} error={errores.descripcion} />
          <Row>
            <Col md={6}><CampoFormulario id="precio" etiqueta="Precio" type="number" requerido valor={form.precio} onChange={manejarCambio} error={errores.precio} /></Col>
            <Col md={6}><CampoFormulario id="precioOferta" etiqueta="Precio oferta (opcional)" type="number" valor={form.precioOferta} onChange={manejarCambio} error={errores.precioOferta} /></Col>
            <Col md={6}><CampoFormulario id="stock" etiqueta="Stock" type="number" requerido valor={form.stock} onChange={manejarCambio} error={errores.stock} /></Col>
            <Col md={6}><CampoFormulario id="stockCritico" etiqueta="Stock crítico" type="number" valor={form.stockCritico} onChange={manejarCambio} error={errores.stockCritico} /></Col>
          </Row>
          <CampoFormulario id="categoria" etiqueta="Categoría" as="select" requerido valor={form.categoria} onChange={manejarCambio} error={errores.categoria}>
            <option value="">Seleccione…</option>
            {obtenerCategorias().map((c) => <option key={c} value={c}>{c}</option>)}
          </CampoFormulario>
          <CampoFormulario id="imagen" etiqueta="URL imagen (opcional)" valor={form.imagen || ''} onChange={manejarCambio} />
          <div className="d-flex gap-2">
            <Button type="submit">{esEdicion ? 'Guardar cambios' : 'Crear producto'}</Button>
            <Button variant="secondary" onClick={() => navigate('/admin/productos')}>Cancelar</Button>
          </div>
        </Form>
      </Card.Body>
    </Card>
  )
}
