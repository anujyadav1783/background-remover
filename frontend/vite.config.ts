import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          if (!id.includes('node_modules')) return undefined
          if (id.includes('react-router-dom') || id.includes('/react/') || id.includes('/react-dom/')) {
            return 'react'
          }
          if (id.includes('@supabase/supabase-js') || id.includes('/supabase/')) {
            return 'supabase'
          }
          if (id.includes('@stripe/stripe-js')) {
            return 'stripe'
          }
          if (id.includes('framer-motion')) {
            return 'motion'
          }
          return 'vendor'
        },
      },
    },
  },
})
