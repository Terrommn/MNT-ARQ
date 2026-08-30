import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  // GitHub Pages sirve el sitio bajo /MNT-ARQ/
  base: command === 'build' ? '/MNT-ARQ/' : '/',
  plugins: [react()],
  server: {
    allowedHosts: ['.trycloudflare.com'],
  },
}))
