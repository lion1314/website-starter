import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// 本地开发：前端 5173，后端 3001，/api 由 Vite 代理转发，避免跨域。
// 生产环境：前端部署到 Vercel，通过 import.meta.env.VITE_API_URL 指向 Railway 后端。
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://localhost:3001'
    }
  }
});
