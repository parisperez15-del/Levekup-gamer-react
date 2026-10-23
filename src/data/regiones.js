/** Regiones y comunas para los <select> encadenados (registro, checkout, admin). */
export const REGIONES = [
  { region: 'Región Metropolitana de Santiago', comunas: ['Maipú', 'Santiago', 'Providencia', 'Puente Alto', 'La Florida', 'Cerrillos'] },
  { region: 'Región de Ñuble', comunas: ['Chillán', 'Chillán Viejo', 'San Carlos', 'Bulnes'] },
  { region: 'Región de la Araucanía', comunas: ['Temuco', 'Villarrica', 'Pucón', 'Angol'] },
  { region: 'Región de Valparaíso', comunas: ['Valparaíso', 'Viña del Mar', 'Quilpué', 'San Antonio'] },
]

/** Devuelve las comunas de una región (o [] si no existe). */
export function obtenerComunas(nombreRegion) {
  const r = REGIONES.find((x) => x.region === nombreRegion)
  return r ? r.comunas : []
}
