import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          // Core React - se carga primero
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          // GSAP animations - grande pero necesario para Hero
          'gsap': ['gsap', '@gsap/react'],
          // Photoswipe - solo se carga en páginas de galería
          'photoswipe': ['photoswipe'],
          // Icon libraries - solo cuando se necesitan
          'icons': ['react-icons', '@fortawesome/react-fontawesome', '@fortawesome/free-brands-svg-icons'],
          // Otros vendors
          'utils': ['react-scroll-trigger', 'react-countup', 'react-device-detect']
        }
      }
    },
    // Optimizaciones de compresión
    chunkSizeWarningLimit: 600,
    // Generar source maps solo en desarrollo
    sourcemap: false,
    // Minificar CSS
    cssMinify: true,
    // Minificar JS
    minify: 'esbuild',
    // Target moderno para mejor compresión
    target: 'esnext'
  },
  // Optimización de dependencias
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom'],
    exclude: ['photoswipe'] // Lazy loaded
  }
});