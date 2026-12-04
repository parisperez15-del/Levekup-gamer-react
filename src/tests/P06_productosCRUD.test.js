import { describe, it, expect } from 'vitest'
import {
  obtenerProductos, obtenerProductoPorCodigo, crearProducto, actualizarProducto,
  eliminarProducto, obtenerProductosEnOferta, obtenerProductosCriticos, cargarProductos,
} from '../data/productos'
import { CLAVE_SESION } from '../api/cliente'
import { PRODUCTOS_PRUEBA } from './datosPrueba'
import { simularApi, sesionDePrueba } from './api'

const formulario = { codigo: 'nv001', nombre: 'Nuevo', categoria: 'Mouse', precio: '1000', precioOferta: '', stock: '5', stockCritico: '1' }

describe('P06 · CRUD de productos contra la API', () => {
  it('READ: cargarProductos hace GET /productos y llena la caché', async () => {
    const fetchFalso = simularApi((m, ruta) => (m === 'GET' && ruta === '/productos' ? { body: PRODUCTOS_PRUEBA.slice(0, 3) } : { status: 404 }))
    await cargarProductos()
    expect(fetchFalso).toHaveBeenCalledTimes(1)
    expect(obtenerProductos()).toHaveLength(3)
  })

  it('CREATE: POST con JWT, convierte números y agrega a la caché', async () => {
    localStorage.setItem(CLAVE_SESION, sesionDePrueba({ nombre: 'Admin', tipoUsuario: 'Administrador' }, { token: 'abc.def.ghi' }))
    let enviado, headers
    simularApi((m, ruta, cuerpo, h) => {
      if (m === 'POST' && ruta === '/productos') {
        enviado = cuerpo
        headers = h
        return { status: 201, body: { ...cuerpo, precioFinal: cuerpo.precio, critico: false } }
      }
    })
    const creado = await crearProducto(formulario)
    expect(headers.Authorization).toBe('Bearer abc.def.ghi')
    expect(enviado).toMatchObject({ codigo: 'NV001', precio: 1000, stock: 5, precioOferta: null })
    expect(creado.codigo).toBe('NV001')
    expect(obtenerProductoPorCodigo('NV001')).toBeDefined()
  })

  it('CREATE con código repetido: muestra el mensaje 409 del backend y no toca la caché', async () => {
    simularApi(() => ({ status: 409, body: { mensaje: 'Ya existe un producto con ese código' } }))
    await expect(crearProducto({ ...formulario, codigo: 'JM001' })).rejects.toThrow('Ya existe')
    expect(obtenerProductos()).toHaveLength(PRODUCTOS_PRUEBA.length)
  })

  it('UPDATE (PUT) y DELETE modifican la caché con la respuesta del servidor', async () => {
    simularApi((m, ruta, cuerpo) => {
      if (m === 'PUT' && ruta === '/productos/JM002') return { body: { ...cuerpo, precio: 1 } }
      if (m === 'DELETE' && ruta === '/productos/JM002') return { status: 204 }
      return { status: 404, body: { mensaje: 'Producto no encontrado' } }
    })
    await actualizarProducto('JM002', { precio: 1 })
    expect(obtenerProductoPorCodigo('JM002').precio).toBe(1)
    expect(await eliminarProducto('JM002')).toBe(true)
    expect(obtenerProductoPorCodigo('JM002')).toBeUndefined()
    await expect(actualizarProducto('NOEXISTE', {})).rejects.toThrow('no encontrado')
  })

  it('filtra ofertas y productos críticos desde la caché', () => {
    expect(obtenerProductosEnOferta().every((p) => p.precioOferta < p.precio)).toBe(true)
    expect(obtenerProductosCriticos().map((p) => p.codigo)).toEqual(expect.arrayContaining(['JM003', 'CO001']))
  })

  it('sin conexión con el backend lanza un mensaje entendible', async () => {
    globalThis.fetch = async () => { throw new TypeError('Failed to fetch') }
    await expect(cargarProductos()).rejects.toThrow(/no se pudo conectar/i)
  })
})
