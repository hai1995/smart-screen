import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/smart-screen/',
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          charts: ['echarts'],
          maps: ['leaflet', 'react-leaflet'],
          twin: ['three'],
        },
      },
    },
  },
})
