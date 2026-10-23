/** Contenido estático de los blogs (Blogs → Detalle blog #1 / #2). */
export const BLOGS = [
  {
    id: 1,
    titulo: 'El origen del "Level-Up"',
    emoji: '📜',
    resumen: 'De Dungeons & Dragons a los videojuegos: por qué "subir de nivel" se volvió universal.',
    contenido: [
      'Mucho antes de que existieran los videojuegos, los jugadores de rol de mesa como Dungeons & Dragons (1974) ya usaban el concepto de "subir de nivel": acumular experiencia hasta cruzar un umbral que te hacía más fuerte.',
      'Cuando los primeros videojuegos de rol adoptaron ese sistema en los años 80, el término "level up" se popularizó como una forma universal de decir "avanzaste, mejoraste, y ahora puedes más".',
      'En Level-Up Gamer elegimos ese nombre porque resume lo que queremos para nuestra comunidad: que cada compra sea un paso más en tu progreso como gamer.',
    ],
  },
  {
    id: 2,
    titulo: 'Arma tu setup gamer por etapas',
    emoji: '🖥️',
    resumen: 'Qué comprar primero si tienes presupuesto limitado: silla, periféricos y después el equipo.',
    contenido: [
      'Un buen setup no se arma de una vez. La recomendación es partir por lo que usas todas las horas: la silla y el mouse.',
      'Luego vienen los audífonos y el mousepad, que mejoran mucho la experiencia por poco dinero.',
      'Por último, el computador o la consola: ahí conviene esperar ofertas y revisar la sección de Ofertas de la tienda.',
    ],
  },
]

export function obtenerBlog(id) {
  return BLOGS.find((b) => b.id === Number(id))
}
