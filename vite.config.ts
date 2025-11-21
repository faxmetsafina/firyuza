import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ command }) => ({
  plugins: [react()],
  // Use '/firyuza/' for production build (GitHub Pages), '/' for local dev
  base: command === 'build' ? '/firyuza/' : '/',
}));