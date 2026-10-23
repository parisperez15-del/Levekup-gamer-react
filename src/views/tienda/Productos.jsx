/**
 * Productos.jsx — Catálogo con FILTROS (interactividad mejorada).
 * Estados:
 *  - categoria: filtro por <select>
 *  - orden: ordenar por precio/nombre
 * El texto de búsqueda viene de la URL (?q=...) que envía el navbar.
 * La lista filtrada se calcula en cada render a partir del estado
 * (no se guarda en otro estado: así nunca queda desincronizada).
 */
import { useState } from 'react'
import { Container, Row, Col, Form } from 'react-bootstrap'
import { useSearchParams } from 'react-router-dom'
import ProductGrid from '../../components/ProductGrid'
import { buscarProductos, precioFinal } from '../../data/productos'
import { obtenerCategorias } from '../../data/categorias'

export default function Productos() {
  const [params] = useSearchParams()
  const q = params.get('q') || ''
  const [categoria, setCategoria] = useState('')
  const [orden, setOrden] = useState('')

  let lista = buscarProductos(q)
  if (categoria) lista = lista.filter((p) => p.categoria === categoria)
  if (orden === 'precio-asc') lista = [...lista].sort((a, b) => precioFinal(a) - precioFinal(b))
  if (orden === 'precio-desc') lista = [...lista].sort((a, b) => precioFinal(b) - precioFinal(a))
  if (orden === 'nombre') lista = [...lista].sort((a, b) => a.nombre.localeCompare(b.nombre))

  return (
    <Container>
      <h1>Productos</h1>
      {q && <p className="texto-tenue">Resultados para “{q}”: {lista.length}</p>}
      <Row className="g-2 mb-4">
        <Col xs={12} md={6}>
          <Form.Select aria-label="Filtrar por categoría" value={categoria} onChange={(e) => setCategoria(e.target.value)}>
            <option value="">Todas las categorías</option>
            {obtenerCategorias().map((c) => <option key={c} value={c}>{c}</option>)}
          </Form.Select>
        </Col>
        <Col xs={12} md={6}>
          <Form.Select aria-label="Ordenar" value={orden} onChange={(e) => setOrden(e.target.value)}>
            <option value="">Orden por defecto</option>
            <option value="precio-asc">Precio: menor a mayor</option>
            <option value="precio-desc">Precio: mayor a menor</option>
            <option value="nombre">Nombre A-Z</option>
          </Form.Select>
        </Col>
      </Row>
      <ProductGrid productos={lista} mensajeVacio="No encontramos productos con esos filtros." />
    </Container>
  )
}
