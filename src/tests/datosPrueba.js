export const PRODUCTOS_PRUEBA = [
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

export const CATEGORIAS_PRUEBA = [...new Set(PRODUCTOS_PRUEBA.map((p) => p.categoria))].map((nombre, i) => ({
  id: i + 1,
  nombre,
  cantidadProductos: PRODUCTOS_PRUEBA.filter((p) => p.categoria === nombre).length,
}))
