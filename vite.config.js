import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  
  // ✅ Base path for local Windows ATM deployment
  base: './',
  
  server: {
    port: 3000,
    open: false, // ATM mein auto-open nahi chahiye
    host: 'localhost',
    strictPort: false // Agar 3000 busy ho to next port use kare
  },
  
  build: {
    outDir: 'dist',
    sourcemap: true, // ✅ RAKHENGE - debugging aur error tracking ke liye
    minify: 'esbuild', // Use esbuild (built-in) instead of terser for better Windows compatibility
    esbuild: {
      drop: [] // Keep console logs for ATM debugging
    },
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor': ['react', 'react-dom', 'react-router-dom'],
          'chakra': ['@chakra-ui/react', '@emotion/react', '@emotion/styled']
        }
      }
    },
    chunkSizeWarningLimit: 500,
    cssCodeSplit: true,
    reportCompressedSize: false
  },
  
  // ✅ Performance optimization for low-resource ATM hardware
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'react-router-dom',
      '@chakra-ui/react',
      '@emotion/react',
      '@emotion/styled'
    ]
  }
})