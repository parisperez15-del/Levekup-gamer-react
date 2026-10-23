/**
 * main.jsx — PUNTO DE ENTRADA
 * 1) Importa el CSS de Bootstrap (grilla responsiva, componentes).
 * 2) Importa nuestros estilos (tema oscuro Level-Up) DESPUÉS, para poder
 *    sobrescribir colores de Bootstrap.
 * 3) Monta <App /> dentro de <div id="root"> del index.html.
 */
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import './styles.css'
import App from './App'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* BrowserRouter habilita la navegación por URL sin recargar la página (SPA) */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
