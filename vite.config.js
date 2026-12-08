import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' para funcionar no GitHub Pages em qualquer endereço
export default defineConfig({
  plugins: [react()],
  base: './',
})
