import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
    proxy: { '/api': { target: process.env.VITE_API_TARGET || 'http://127.0.0.1:3000', changeOrigin: true } },
  },
  preview: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
    proxy: { '/api': { target: process.env.VITE_API_TARGET || 'http://127.0.0.1:3000', changeOrigin: true } },
  },
  optimizeDeps: { noDiscovery: true, include: [] },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('/node_modules/react-dom/') || id.includes('/node_modules/react/')) return 'react-vendor';
          if (id.includes('/node_modules/react-router/') || id.includes('/node_modules/react-router-dom/')) return 'router-vendor';
          if (id.includes('/node_modules/lucide-react/')) return 'icons-vendor';
        },
      },
    },
  },
});
