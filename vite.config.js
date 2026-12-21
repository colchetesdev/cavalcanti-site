import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base relativa: funciona em domínio próprio e em subpasta (GitHub Pages)
export default defineConfig({
  base: './',
  plugins: [react()],
})
