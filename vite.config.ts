import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          flow: ['reactflow'],
          charts: ['recharts'],
          utils: ['html2canvas', 'jspdf']
        }
      }
    }
  },
  server: {
    host: true,
    port: 3000
  }
})