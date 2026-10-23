/**
 * productos.js — "BASE DE DATOS" SIMULADA DE PRODUCTOS + CRUD
 * ------------------------------------------------------------------
 * Requisito del Anexo 1: "Crear un archivo JavaScript que actúe como fuente
 * de datos simulada (similar a una base de datos)" e "implementar funciones
 * para CRUD (Crear, Leer, Actualizar, Eliminar)".
 *
 * Cómo funciona la persistencia:
 *  1. PRODUCTOS_INICIALES es la "semilla" (los datos de fábrica).
 *  2. La primera vez que se lee, se copia a localStorage con la clave
 *     'levelup_productos'.
 *  3. Desde ahí, crear/editar/eliminar trabaja sobre localStorage, así los
 *     cambios del panel admin se ven en la tienda y sobreviven al recargar.
 *
 * Campos (reglas del Anexo 1): codigo (min 3), nombre (max 100),
 * descripcion (max 500, opcional), precio (>= 0), stock (entero >= 0),
 * stockCritico (entero >= 0, opcional), categoria, imagen (opcional),
 * precioOferta (opcional: si existe y es menor al precio, el producto
 * aparece en la vista Ofertas).
 */
import { leer, guardar } from '../utils/storage'
import { obtenerCategorias } from './categorias'

const CLAVE = 'levelup_productos'

/** Ilustración por defecto según categoría (carpeta public/img). */
export const IMAGEN_POR_CATEGORIA = {
  'Juegos de Mesa': '/img/juegos-de-mesa.svg',
  Accesorios: '/img/accesorios.svg',
  Consolas: '/img/consolas.svg',
  'Computadores Gamers': '/img/computadores-gamers.svg',
  'Sillas Gamers': '/img/sillas-gamers.svg',
  Mouse: '/img/mouse.svg',
  Mousepad: '/img/mousepad.svg',
  'Poleras Personalizadas': '/img/poleras-personalizadas.svg',
  'Polerones Gamers Personalizados': '/img/polerones-gamers-personalizados.svg',
  'Servicio Técnico': '/img/servicio-tecnico.svg',
}

export const PRODUCTOS_INICIALES = [
  { codigo: 'JM001', categoria: 'Juegos de Mesa', nombre: 'Catan', precio: 29990, precioOferta: 24990, stock: 18, stockCritico: 4, descripcion: 'Clásico juego de estrategia donde los jugadores compiten por colonizar la isla de Catan. Ideal para 3-4 jugadores.' },
  { codigo: 'JM002', categoria: 'Juegos de Mesa', nombre: 'Carcassonne', precio: 24990, stock: 12, stockCritico: 3, descripcion: 'Juego de colocación de fichas alrededor de la fortaleza medieval de Carcassonne. Para 2-5 jugadores.' },
  { codigo: 'JM003', categoria: 'Juegos de Mesa', nombre: 'Dixit', precio: 27990, stock: 3, stockCritico: 4, descripcion: 'Juego de cartas ilustradas y narración. Para 3-6 jugadores.' },
  { codigo: 'JM004', categoria: 'Juegos de Mesa', nombre: 'Ticket to Ride', precio: 32990, stock: 10, stockCritico: 3, descripcion: 'Conecta ciudades construyendo rutas de tren por el mapa. Para 2-5 jugadores.' },
  { codigo: 'AC001', categoria: 'Accesorios', nombre: 'Controlador Inalámbrico Xbox Series X', precio: 59990, precioOferta: 49990, stock: 25, stockCritico: 5, descripcion: 'Botones mapeables y respuesta táctil mejorada. Compatible con Xbox y PC.' },
  { codigo: 'AC002', categoria: 'Accesorios', nombre: 'Auriculares Gamer HyperX Cloud II', precio: 79990, stock: 14, stockCritico: 3, descripcion: 'Sonido envolvente, micrófono desmontable y almohadillas viscoelásticas.' },
  { codigo: 'CO001', categoria: 'Consolas', nombre: 'PlayStation 5', precio: 549990, precioOferta: 499990, stock: 2, stockCritico: 2, descripcion: 'Consola de última generación de Sony: gráficos impresionantes y carga ultrarrápida.' },
  { codigo: 'CG001', categoria: 'Computadores Gamers', nombre: 'PC Gamer ASUS ROG Strix', precio: 1299990, stock: 4, stockCritico: 1, descripcion: 'Equipo potente con los últimos componentes para un rendimiento excepcional.' },
  { codigo: 'SG001', categoria: 'Sillas Gamers', nombre: 'Silla Gamer Secretlab Titan', precio: 349990, precioOferta: 299990, stock: 9, stockCritico: 2, descripcion: 'Soporte ergonómico y ajustes personalizables para sesiones largas.' },
  { codigo: 'MS001', categoria: 'Mouse', nombre: 'Mouse Gamer Logitech G502 HERO', precio: 49990, stock: 30, stockCritico: 6, descripcion: 'Sensor de alta precisión y botones personalizables.' },
  { codigo: 'MP001', categoria: 'Mousepad', nombre: 'Mousepad Razer Goliathus Extended Chroma', precio: 29990, stock: 20, stockCritico: 4, descripcion: 'Área amplia con iluminación RGB y superficie uniforme.' },
  { codigo: 'PP001', categoria: 'Poleras Personalizadas', nombre: "Polera Gamer Personalizada 'Level-Up'", precio: 14990, stock: 40, stockCritico: 8, descripcion: 'Camiseta cómoda, personalizable con tu gamer tag.' },
  { codigo: 'PG001', categoria: 'Polerones Gamers Personalizados', nombre: "Polerón Gamer Personalizado 'Level-Up'", precio: 24990, stock: 22, stockCritico: 5, descripcion: 'Polerón abrigado y personalizable para maratones de juego.' },
  { codigo: 'ST001', categoria: 'Servicio Técnico', nombre: 'Diagnóstico y Mantención de PC Gamer', precio: 19990, stock: 50, stockCritico: 0, descripcion: 'Revisión, limpieza y optimización de tu equipo por técnicos Level-Up.' },
]

/* ======================= READ (Leer) ======================= */

/** Devuelve TODOS los productos. Si localStorage está vacío, carga la semilla. */
export function obtenerProductos() {
  const productos = leer(CLAVE, null)
  if (productos) return productos
  guardar(CLAVE, PRODUCTOS_INICIALES)
  return [...PRODUCTOS_INICIALES]
}

/** Busca un producto por su código (ej: 'JM001'). */
export function obtenerProductoPorCodigo(codigo) {
  return obtenerProductos().find((p) => p.codigo === codigo)
}

/** Filtra por categoría. */
export function obtenerProductosPorCategoria(categoria) {
  return obtenerProductos().filter((p) => p.categoria === categoria)
}

/** Productos con precio de oferta válido (vista Ofertas). */
export function obtenerProductosEnOferta() {
  return obtenerProductos().filter((p) => p.precioOferta && p.precioOferta < p.precio)
}

/** Productos con stock <= stock crítico (vista admin "Productos críticos"). */
export function obtenerProductosCriticos() {
  return obtenerProductos().filter((p) => p.stockCritico > 0 && p.stock <= p.stockCritico)
}

/** Búsqueda por texto en nombre, código o categoría (barra "Buscar" del navbar). */
export function buscarProductos(texto) {
  const t = (texto || '').trim().toLowerCase()
  if (!t) return obtenerProductos()
  return obtenerProductos().filter(
    (p) =>
      p.nombre.toLowerCase().includes(t) ||
      p.codigo.toLowerCase().includes(t) ||
      p.categoria.toLowerCase().includes(t),
  )
}

/* ======================= CREATE (Crear) ======================= */

/** Agrega un producto nuevo. Lanza error si el código ya existe. */
export function crearProducto(producto) {
  const productos = obtenerProductos()
  if (productos.some((p) => p.codigo === producto.codigo)) {
    throw new Error('Ya existe un producto con ese código')
  }
  const nuevo = normalizar(producto)
  guardar(CLAVE, [...productos, nuevo])
  return nuevo
}

/* ======================= UPDATE (Actualizar) ======================= */

/** Reemplaza los datos de un producto existente (se identifica por código). */
export function actualizarProducto(codigo, cambios) {
  const productos = obtenerProductos()
  const indice = productos.findIndex((p) => p.codigo === codigo)
  if (indice === -1) throw new Error('Producto no encontrado')
  productos[indice] = normalizar({ ...productos[indice], ...cambios, codigo })
  guardar(CLAVE, productos)
  return productos[indice]
}

/** Descuenta stock después de una compra exitosa. */
export function descontarStock(items) {
  const productos = obtenerProductos().map((p) => {
    const item = items.find((i) => i.codigo === p.codigo)
    return item ? { ...p, stock: Math.max(0, p.stock - item.cantidad) } : p
  })
  guardar(CLAVE, productos)
}

/* ======================= DELETE (Eliminar) ======================= */

/** Elimina un producto por código. Devuelve true si eliminó algo. */
export function eliminarProducto(codigo) {
  const productos = obtenerProductos()
  const filtrados = productos.filter((p) => p.codigo !== codigo)
  guardar(CLAVE, filtrados)
  return filtrados.length < productos.length
}

/* ======================= Ayudas ======================= */

/** Precio que realmente se cobra: el de oferta si existe, si no el normal. */
export function precioFinal(producto) {
  return producto.precioOferta && producto.precioOferta < producto.precio
    ? producto.precioOferta
    : producto.precio
}

/** Imagen del producto: la propia o la ilustración de su categoría. */
export function imagenProducto(producto) {
  return producto.imagen || IMAGEN_POR_CATEGORIA[producto.categoria] || '/img/accesorios.svg'
}

/** Convierte los campos numéricos que vienen de un formulario (strings) a números. */
function normalizar(p) {
  return {
    ...p,
    precio: Number(p.precio),
    precioOferta: p.precioOferta ? Number(p.precioOferta) : undefined,
    stock: Number(p.stock),
    stockCritico: p.stockCritico === '' || p.stockCritico === undefined ? 0 : Number(p.stockCritico),
  }
}

/** Reexportado para comodidad de los formularios. */
export { obtenerCategorias }
