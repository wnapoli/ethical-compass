import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// Builds one self-contained index.html (JS + CSS inlined) that runs from a
// file:// double-click, no server needed. Output: standalone/index.html
export default defineConfig({
  base: './',
  plugins: [react(), viteSingleFile()],
  build: {
    outDir: 'standalone',
    assetsInlineLimit: 100000000,
    cssCodeSplit: false
  }
})
