import ui from '@nuxt/ui/vite'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/examples/nuxt-ui/',
  build: {
    emptyOutDir: true,
    minify: true,
    outDir: '../../public/examples/nuxt-ui',
  },
  plugins: [
    vue(),
    ui({
      // The docs page sets the `dark` class.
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
    dedupe: [ 'vue' ],
  },
})
