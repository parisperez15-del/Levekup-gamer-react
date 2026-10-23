# Level-Up Gamer · Frontend React (Evaluación Parcial 2 · DSY1104)

Tienda online gamer migrada de HTML/CSS/JS (Etapa 1) a **React 19 + Vite + React-Bootstrap**, con navegación por **React Router**, "base de datos" simulada con CRUD sobre **localStorage**, y **10 pruebas unitarias con Vitest + React Testing Library**.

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
| Cliente | (regístrate en /registro) | — |

RUN válidos para registrar: `19011029K`, `11111111-1` → escribir `111111111`.

## Estructura

```
src/
├── main.jsx              Punto de entrada (Bootstrap + Router + App)
├── App.jsx               Mapa de rutas (tienda y /admin)
├── styles.css            Tema oscuro Level-Up sobre Bootstrap
├── context/              Estado global: CarritoContext, SesionContext
├── data/                 "Base de datos" simulada + CRUD (productos, usuarios, categorías, órdenes…)
├── utils/                validaciones.js, formato.js, storage.js
├── components/           Componentes reutilizables (ProductCard, ProductGrid, AppNavbar, CampoFormulario…)
├── views/tienda/         Vistas públicas (Home, Productos, Checkout, ResultadoCompra…)
├── views/admin/          Vistas del panel (Dashboard, ProductoForm, Usuarios, Órdenes, Reportes…)
└── tests/                setup.js + P01…P10 (pruebas unitarias)
```

## Despliegue en AWS EC2 (IP pública)

1. En la consola AWS → EC2 → tu instancia → copiar **Public IPv4 address** (ej: `54.123.45.67`).
2. Security Group → *Edit inbound rules* → agregar **Custom TCP, puerto 5173, origen 0.0.0.0/0** (o "My IP").
3. Conectarse y levantar:

```bash
ssh -i "mi-llave.pem" ubuntu@54.123.45.67
sudo apt update && sudo apt install -y git
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
source ~/.bashrc && nvm install 22
git clone https://github.com/USUARIO/levelup-gamer-react.git
cd levelup-gamer-react
npm install
npm run dev          # vite.config.js ya trae host 0.0.0.0
```

4. Abrir en el navegador: `http://54.123.45.67:5173`

Para dejarlo corriendo aunque se cierre la terminal: `npm run build && nohup npm run preview &`.
Para actualizar después de un push: `git pull && npm install`.
