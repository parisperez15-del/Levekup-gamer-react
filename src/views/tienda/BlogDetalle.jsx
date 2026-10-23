/** BlogDetalle.jsx — Detalle blog #1 / #2 (lee :id de la URL). */
import { Container, Alert, Breadcrumb } from 'react-bootstrap'
import { Link, useParams } from 'react-router-dom'
import { obtenerBlog } from '../../data/blogs'

export default function BlogDetalle() {
  const { id } = useParams()
  const blog = obtenerBlog(id)
  if (!blog) return <Container><Alert variant="danger">Blog no encontrado.</Alert></Container>
  return (
    <Container style={{ maxWidth: 800 }}>
      <Breadcrumb>
        <Breadcrumb.Item linkAs={Link} linkProps={{ to: '/blogs' }}>Blog</Breadcrumb.Item>
        <Breadcrumb.Item active>{blog.titulo}</Breadcrumb.Item>
      </Breadcrumb>
      <div className="blog-emoji mb-3">{blog.emoji}</div>
      <h1>{blog.titulo}</h1>
      {blog.contenido.map((p, i) => <p key={i}>{p}</p>)}
    </Container>
  )
}
