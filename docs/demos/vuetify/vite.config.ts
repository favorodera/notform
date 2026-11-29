import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/demos/vuetify/',
  build: {
    // the docs site serves everything under public/ as is
    emptyOutDir: true,
    outDir: '../../public/demos/vuetify',
  },
  plugins: [vue()],
  resolve: { dedupe: ['vue'] },
})
