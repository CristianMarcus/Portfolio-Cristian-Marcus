import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    include: ['tsparticles', '@tsparticles/react'], // Actualizado
  },
  resolve: {
    alias: {
      '@': '/src', // Alias opcional para imports más limpios
    },
  },
});
