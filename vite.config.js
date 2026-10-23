/**
 * vite.config.js
 * Configuración de Vite (servidor de desarrollo + build) y de Vitest (pruebas).
 *
 * - server.host '0.0.0.0': hace que Vite escuche en TODAS las interfaces de red,
 *   no solo en localhost. Es lo que permite entrar desde afuera a la instancia
 *   AWS EC2 usando su IP PÚBLICA: http://<IP-PUBLICA-EC2>:5173
 * - test: Vitest reutiliza esta misma configuración. 'jsdom' simula un
 *   navegador (document, window, localStorage) dentro de Node, por eso las
 *   pruebas corren sin abrir Chrome (es el rol que en Jasmine cumplía Karma).
 */
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173,
  },
  preview: {
    host: '0.0.0.0',
    port: 5173,
  },
  test: {
    globals: true,                     // describe/it/expect sin importar (estilo Jasmine)
    environment: 'jsdom',              // navegador simulado
    setupFiles: './src/tests/setup.js',
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],      // tabla en consola + carpeta coverage/index.html
      include: ['src/**/*.{js,jsx}'],
      exclude: ['src/main.jsx', 'src/tests/**'],
    },
  },
})
