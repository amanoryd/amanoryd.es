import { defineConfig } from 'vite'
import reactRefresh from '@vitejs/plugin-react-refresh'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [reactRefresh()],
  
  build: {
    // Enable source maps for debugging (set to false for production)
    sourcemap: false,
    
    // Increase chunk size warning limit
    chunkSizeWarningLimit: 600,
    
    rollupOptions: {
      output: {
        // Manual chunk splitting for better caching
        manualChunks: {
          // React core
          'react-vendor': ['react', 'react-dom'],
          
          // Router
          'router': ['react-router-dom'],
          
          // Auth0
          'auth': ['@auth0/auth0-react'],
          
          // UI Libraries
          'ui-libs': [
            'react-cookie-consent',
            'react-countup',
            'react-scroll-trigger',
            'react-icons'
          ],
          
          // Heavy libraries
          'heavy-libs': [
            'photoswipe',
            '@gsap/react',
            'bootstrap'
          ],
          
          // FontAwesome
          'fontawesome': [
            '@fortawesome/fontawesome-free',
            '@fortawesome/free-brands-svg-icons',
            '@fortawesome/react-fontawesome'
          ]
        },
        
        // Optimize chunk file names
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: 'assets/[ext]/[name]-[hash].[ext]',
      }
    },
    
    // Minification
    minify: 'esbuild',
    
    // Target modern browsers for smaller bundles
    target: 'esnext'
  },
  
  // Optimize dependencies
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'react-router-dom'
    ]
  }
});