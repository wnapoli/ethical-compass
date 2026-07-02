import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: './', // relative asset paths so the built app runs from a file:// double-click
  plugins: [react()],
  server: { port: 5175, open: true }
})
