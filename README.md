# Level-Up Gamer · Frontend React (EP3 · Desarrollo Fullstack II)

Tienda online gamer en **React 19 + Vite + React-Bootstrap** con **React Router**.

**Novedades EP3** (antes los datos vivían en localStorage):
- Todos los datos (productos, categorías, usuarios, órdenes) vienen de la **API REST Spring Boot** (`levelup-gamer-backend`) mediante `src/api/cliente.js`.
- **Login con JWT**: el backend valida la contraseña (BCrypt) y entrega un token firmado; el front lo envía en `Authorization: Bearer <token>`.
- **Sesión persistente**: `{ token, expiraEn, usuario }` en localStorage → sigue logueado al recargar (F5); se valida con `GET /api/v1/auth/me`, se renueva sola con `POST /api/v1/auth/renovar` cuando faltan menos de 10 minutos, se cierra al expirar o ante un 401, y se sincroniza entre pestañas.
- **Restricciones por rol**: `RutaProtegida` (rutas) + renderizado condicional (botones/menús). Nueva vista **Mis compras** para cualquier usuario logueado.
- **54 pruebas** (14 archivos) con Vitest + React Testing Library (la API se simula con un mock de `fetch`).

## Antes de empezar

1. Levantar el backend (ver su README): `mvn spring-boot:run` → `http://localhost:8080`
2. (Opcional) si la API está en otra URL: copiar `.env.example` como `.env` y cambiar `VITE_API_URL`.

## Comandos

```bash
npm install          # instala dependencias (node_modules no se sube a GitHub)
npm run dev          # servidor de desarrollo -> http://localhost:5173
npm test             # pruebas en modo observación (q para salir)
npm run test:run     # pruebas una sola vez
npm run coverage     # pruebas + informe de cobertura (coverage/index.html)
npm run build        # versión de producción en dist/
npm run preview      # sirve dist/ en el puerto 5173
```

## Cuentas de prueba

| Rol | Correo | Contraseña |
|---|---|---|
| Administrador | admin@duoc.cl | admin123 |
| Vendedor | vendedor@gmail.com | vend123 |
| Cliente | cliente@gmail.com (o regístrate en /registro) | cli123 |

RUN válidos para registrar: `19011029K`, `11111111-1` → escribir `111111111`.

## Estructura

```
src/
├── main.jsx              Punto de entrada (Bootstrap + Router + App)
├── App.jsx               Mapa de rutas (tienda y /admin)
├── styles.css            Tema oscuro Level-Up sobre Bootstrap
├── api/cliente.js        Cliente HTTP: URL base, JSON, header JWT, manejo de errores/401
├── context/              Estado global: SesionContext (JWT), DatosContext (carga inicial), CarritoContext
├── data/                 Acceso a la API + caché en memoria (productos, usuarios, categorías, órdenes)
├── utils/                validaciones.js, formato.js, storage.js
├── components/           Componentes reutilizables (ProductCard, ProductGrid, AppNavbar, CampoFormulario…)
├── views/tienda/         Vistas públicas (Home, Productos, Checkout, ResultadoCompra…)
├── views/admin/          Vistas del panel (Dashboard, ProductoForm, Usuarios, Órdenes, Reportes…)
└── tests/                setup.js, api.js (mock de fetch), datosPrueba.js + P01…P14
```

## Despliegue en AWS EC2

Se despliega junto con el backend usando `instalar-ec2.sh` (carpeta raíz de la entrega):

1. Security Group → abrir puertos **5173** (tienda) y **8080** (API/Swagger).
2. Subir la carpeta de la entrega a la instancia (git clone o `scp -r`).
3. Dentro de la carpeta: `bash instalar-ec2.sh`
4. Abrir `http://<IP-PUBLICA>:5173` y `http://<IP-PUBLICA>:8080/swagger-ui.html`.

El script instala Java 17, Maven, MySQL, Node 22 y pm2, compila ambos proyectos, configura `VITE_API_URL` y `CORS_ORIGINS` con la IP pública y los deja corriendo (se levantan solos si la instancia se reinicia). Si la IP cambia, se vuelve a ejecutar.
