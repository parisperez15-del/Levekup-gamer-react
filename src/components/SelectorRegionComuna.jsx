/**
 * SelectorRegionComuna.jsx — Dos <select> encadenados.
 * Al cambiar la región se recalculan las comunas y se limpia la comuna
 * elegida (si no, quedaría una comuna de otra región).
 * PROPS (componente CONTROLADO: el estado vive en el formulario padre):
 *   region, comuna, onCambiar(campo, valor), errores {region, comuna}, deshabilitado
 */
import { Row, Col } from 'react-bootstrap'
import CampoFormulario from './CampoFormulario'
import { REGIONES, obtenerComunas } from '../data/regiones'

export default function SelectorRegionComuna({ region, comuna, onCambiar, errores = {}, deshabilitado = false }) {
  return (
    <Row>
      <Col xs={12} md={6}>
        <CampoFormulario
          id="region"
          etiqueta="Región"
          as="select"
          requerido
          valor={region}
          disabled={deshabilitado}
          error={errores.region}
          onChange={(e) => {
            onCambiar('region', e.target.value)
            onCambiar('comuna', '') // reinicia la comuna al cambiar región
          }}
        >
          <option value="">Seleccione…</option>
          {REGIONES.map((r) => <option key={r.region} value={r.region}>{r.region}</option>)}
        </CampoFormulario>
      </Col>
      <Col xs={12} md={6}>
        <CampoFormulario
          id="comuna"
          etiqueta="Comuna"
          as="select"
          requerido
          valor={comuna}
          disabled={deshabilitado || !region}
          error={errores.comuna}
          onChange={(e) => onCambiar('comuna', e.target.value)}
        >
          <option value="">Seleccione…</option>
          {obtenerComunas(region).map((c) => <option key={c} value={c}>{c}</option>)}
        </CampoFormulario>
      </Col>
    </Row>
  )
}
