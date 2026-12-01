import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/demos/shadcn-vue/',
  build: {
    emptyOutDir: true,
    minify: true,
    outDir: '../../public/demos/shadcn-vue',
  },
  plugins: [vue(), tailwindcss()],
  resolve: {
    // `@/` is the alias shadcn-vue components use to import each other
    alias: { '@': fileURLToPath(new URL('src', import.meta.url)) },
    dedupe: ['vue'],
  },
})
