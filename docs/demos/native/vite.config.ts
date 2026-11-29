import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/demos/native/',
  build: {
    // the docs site serves everything under public/ as is
    emptyOutDir: true,
    minify: true,
    outDir: '../../public/demos/native',
  },
  plugins: [vue()],
  resolve: { dedupe: ['vue'] },
})
