import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
// Fix script src for Vercel: /src/main.jsx fails to resolve, use relative path
function fixEntryPath() {
  return {
    name: 'fix-entry-path',
    transformIndexHtml(html) {
      return html.replace(
        /src=["']\/?src\/main\.jsx["']/g,
        'src="src/main.jsx"'
      )
    }
  }
}

export default defineConfig({
  base: '/',
  root: __dirname,
  plugins: [fixEntryPath(), react()],
  build: {
    outDir: 'dist',
    emptyOutDir: true
  },
  publicDir: 'public',
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true
      }
    }
  }
})
