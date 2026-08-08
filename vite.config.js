import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [
    tailwindcss(),
    react()
  ],
  server: {
    port: 3000,
    open: true
  },
  build: {
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks: {
          // Core React runtime
          'vendor-react': ['react', 'react-dom'],

          // Animation library
          'vendor-motion': ['framer-motion'],

          // Three.js 3D engine + React bindings (bundled together — three is a peer dep of fiber)
          'vendor-three-fiber': ['three', '@react-three/fiber', '@react-three/drei'],

          // PDF export engine
          'vendor-pdf': ['jspdf', 'html2canvas'],

          // Icons
          'vendor-icons': ['lucide-react'],

          // Supabase client
          'vendor-supabase': ['@supabase/supabase-js'],

          // Confetti + utils
          'vendor-misc': ['canvas-confetti', 'clsx', 'tailwind-merge'],
        }
      }
    }
  }
});
