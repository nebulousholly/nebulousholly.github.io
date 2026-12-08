import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// A API de GPS do BRT não libera acesso direto do navegador (sem CORS).
// No computador, o próprio servidor do Vite faz a ponte em /api/gps.
// Publicado, o endereço da ponte vem de VITE_GPS_URL (ver README).
const ponte = {
  '/api/gps': {
    target: 'https://dados.mobilidade.rio',
    changeOrigin: true,
    rewrite: () => '/gps/brt',
  },
}

// base './' para funcionar no GitHub Pages em qualquer endereço
export default defineConfig({
  plugins: [react()],
  base: './',
  server: { proxy: ponte },
  preview: { proxy: ponte },
})
