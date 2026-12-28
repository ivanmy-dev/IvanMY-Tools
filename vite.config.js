import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  base: './', // Rutas relativas obligatorias para itch.io web
  server: {
    port: 5173,
    open: false,
    watch: {
      ignored: ['**/BMgames/dist-electron/**', '**/BMgames/node_modules/**']
    }
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html')
      }
    }
  }
});
