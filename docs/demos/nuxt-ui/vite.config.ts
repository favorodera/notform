import ui from '@nuxt/ui/vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/demos/nuxt-ui/',
  build: {
    emptyOutDir: true,
    minify: true,
    outDir: '../../public/demos/nuxt-ui',
  },
  plugins: [
    vue(),
    ui({
      // The harness controls the `dark` class.
      colorMode: false,
      experimental: {
        componentDetection: true,
      },
      ui: {
        colors: {
          neutral: 'neutral',
        },
      },
    }),
  ],
  resolve: {
    alias: { '@': fileURLToPath(new URL('src', import.meta.url)) },
    dedupe: [ 'vue' ],
  },
})
