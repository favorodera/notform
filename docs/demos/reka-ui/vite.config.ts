import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/demos/reka-ui/',
  /*
   * build: {
   *   emptyOutDir: true,
   *   minify: true,
   *   outDir: '../../public/demos/reka-ui',
   * },
   */
  plugins: [ vue(), tailwindcss() ],
  resolve: {
    dedupe: [ 'vue' ],
  },
})
