import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/demos/native/',
  build: {
    emptyOutDir: true,
    minify: true,
    outDir: '../../public/demos/native',
  },
  plugins: [vue(), tailwindcss()],
  resolve: { dedupe: ['vue'] },
})
