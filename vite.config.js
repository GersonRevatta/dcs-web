import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig(({ command }) => ({
  plugins: [vue()],
  base: command === 'build' ? '/dcs-web/' : '/',
  server: {
    port: 8080,
    strictPort: true,
  },
}))