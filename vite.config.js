import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true
  },
  build: {
    target: 'es2018',
    cssCodeSplit: true,
    sourcemap: false,
    rollupOptions: {
      output: {
        // Split large vendor libs into their own cacheable chunks so
        // a route-code-split page load doesn't re-pull the whole bundle.
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'swiper-vendor': ['swiper', 'swiper/react'],
          'icons-vendor': ['lucide-react'],
        }
      }
    }
  }
})
