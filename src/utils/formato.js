/** Formato de precio chileno: 29990 -> "$29.990" */
export function formatoCLP(valor) {
  return '$' + Math.round(Number(valor) || 0).toLocaleString('es-CL')
}
