import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  define: {
    // Memastikan API_KEY dibungkus stringify agar tidak menyebabkan error sintaks di browser
    'process.env.API_KEY': JSON.stringify(process.env.API_KEY || '')
  },
  build: {
    sourcemap: false,
    outDir: 'dist'
  }
});