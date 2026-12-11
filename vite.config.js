import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' keeps the built bundle portable (works from a sub-folder or file://)
// __BUILD_TIME__ is printed in the footer so you can always tell two builds apart.
export default defineConfig({
  base: './',
  define: {
    __BUILD_TIME__: JSON.stringify(new Date().toISOString()),
  },
  plugins: [react()],
  build: {
    cssCodeSplit: false,
    assetsInlineLimit: 4096,
    chunkSizeWarningLimit: 1200,
  },
})
