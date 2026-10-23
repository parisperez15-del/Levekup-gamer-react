/** Ofertas.jsx — Vista nueva: solo productos con precioOferta < precio. */
import { Container } from 'react-bootstrap'
import ProductGrid from '../../components/ProductGrid'
import { obtenerProductosEnOferta } from '../../data/productos'

export default function Ofertas() {
  return (
    <Container>
      <h1>🔥 Ofertas</h1>
      <p className="texto-tenue">Productos con precio rebajado por tiempo limitado.</p>
      <ProductGrid productos={obtenerProductosEnOferta()} mensajeVacio="No hay ofertas vigentes." />
    </Container>
  )
}
