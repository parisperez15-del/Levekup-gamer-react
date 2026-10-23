/**
 * CampoFormulario.jsx — Campo de formulario reutilizable con validación.
 * Envuelve Form.Group + Form.Label + Form.Control + mensaje de error.
 * PROPS: id, etiqueta, valor, onChange, error (texto o vacío), type,
 *        as ('input' | 'textarea' | 'select'), children (para <option>), etc.
 * Si 'error' trae texto, el campo se pinta rojo (isInvalid) y aparece
 * el mensaje debajo (Form.Control.Feedback). Renderizado condicional.
 */
import { Form } from 'react-bootstrap'

export default function CampoFormulario({ id, etiqueta, valor, onChange, error, type = 'text', as, children, requerido, ...resto }) {
  const Control = as === 'select' ? Form.Select : Form.Control
  return (
    <Form.Group className="mb-3" controlId={id}>
      <Form.Label>
        {etiqueta} {requerido && <span className="text-danger">*</span>}
      </Form.Label>
      <Control
        type={as ? undefined : type}
        as={as === 'textarea' ? 'textarea' : undefined}
        name={id}
        value={valor}
        onChange={onChange}
        isInvalid={!!error}
        {...resto}
      >
        {children}
      </Control>
      <Form.Control.Feedback type="invalid">{error}</Form.Control.Feedback>
    </Form.Group>
  )
}
