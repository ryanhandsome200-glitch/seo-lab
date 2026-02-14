import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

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
  base: './',
  root: __dirname,
  plugins: [fixEntryPath(), react(), viteSingleFile()],
  build: {
    outDir: 'dist-standalone',
    emptyOutDir: true,
    assetsInlineLimit: 100000000
  },
  publicDir: 'public',
  server: {
    port: 5173
  }
})
