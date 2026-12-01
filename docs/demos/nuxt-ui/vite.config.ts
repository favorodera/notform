import ui from '@nuxt/ui/vite'
import vue from '@vitejs/plugin-vue'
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
      // the harness switches the `dark` class from the docs site's theme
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
  resolve: { dedupe: ['vue'] },
})
