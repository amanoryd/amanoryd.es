import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          ui: ['@fortawesome/react-fontawesome', 'bootstrap', 'react-icons'],
          animations: ['@gsap/react', 'react-scroll-trigger'] // Agrupamos librerías de animación
        }
      }
    },
    chunkSizeWarningLimit: 1000, // Aumentamos el límite de aviso para no molestar con chunks de vendor razonables
  }
});