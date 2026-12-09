import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/demos/native/',
  build: {
    emptyOutDir: true,
    minify: true,
    outDir: '../../public/demos/native',
  },
  plugins: [ vue(), tailwindcss() ],
  resolve: {
    alias: { '@': fileURLToPath(new URL('src', import.meta.url)) },
    dedupe: [ 'vue' ],
  },
})
