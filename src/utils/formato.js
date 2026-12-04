export function formatoCLP(valor) {
  return '$' + Math.round(Number(valor) || 0).toLocaleString('es-CL')
}
