import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/radar/',
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://194.163.136.132:3333',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
      '/omnidesk-api': {
        target: 'https://app.omnidesk.chat',
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path.replace(/^\/omnidesk-api/, ''),
      },
    },
  },
});
