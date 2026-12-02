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
    // shadcn-vue components use `@/` for internal imports.
    alias: { '@': fileURLToPath(new URL('src', import.meta.url)) },
    dedupe: ['vue'],
  },
})
