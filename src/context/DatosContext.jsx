import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { Container, Spinner, Alert, Button } from 'react-bootstrap'
import { cargarProductos } from '../data/productos'
import { cargarCategorias } from '../data/categorias'

const DatosContext = createContext(null)

export function DatosProvider({ children }) {
  const [estado, setEstado] = useState('cargando')
  const [error, setError] = useState('')

  const recargarCatalogo = useCallback(async () => {
    await Promise.all([cargarProductos(), cargarCategorias()])
  }, [])

  const iniciar = useCallback(() => {
    setEstado('cargando')
    recargarCatalogo()
      .then(() => setEstado('listo'))
      .catch((e) => { setError(e.message); setEstado('error') })
  }, [recargarCatalogo])

  useEffect(() => { iniciar() }, [iniciar])

  if (estado === 'cargando') {
    return (
      <Container className="py-5 text-center">
        <Spinner animation="border" role="status" />
        <p className="mt-3 texto-tenue">Cargando catálogo desde el servidor…</p>
      </Container>
    )
  }
  if (estado === 'error') {
    return (
      <Container className="py-5" style={{ maxWidth: 640 }}>
        <Alert variant="danger">
          <Alert.Heading>No se pudo cargar la tienda</Alert.Heading>
          <p className="mb-2">{error}</p>
          <Button variant="outline-light" onClick={iniciar}>Reintentar</Button>
        </Alert>
      </Container>
    )
  }
  return <DatosContext.Provider value={{ recargarCatalogo }}>{children}</DatosContext.Provider>
}

export function useDatos() {
  return useContext(DatosContext) || { recargarCatalogo: async () => {} }
}
