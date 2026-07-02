import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    target: 'esnext',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          if (id.includes('node_modules')) {
            if (/react-dom|react-router-dom|\/react\//.test(id)) return 'react-vendor'
            if (/@tanstack\/react-query|axios/.test(id)) return 'query-vendor'
            if (/framer-motion/.test(id)) return 'motion-vendor'
          }
          return undefined
        },
      },
    },
  },
  server: {
    port: 5173,
    open: true,
  },
})
