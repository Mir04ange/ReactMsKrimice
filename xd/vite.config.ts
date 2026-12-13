import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves from /ReactMsKrimice/, Netlify serves from the root
  base: process.env.NETLIFY ? '/' : '/ReactMsKrimice/',
  server: {
    host: true
  },
  preview: {
    host: true
  }
})
