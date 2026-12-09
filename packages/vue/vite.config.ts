/// <reference types="vitest/config" />
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [ vue() ],
  root: './playground',
  test: {
    coverage: {
      enabled: true,
      exclude: [ 'src/types/' ],
      include: [ 'src/**/*.{ts,vue}' ],
    },
    environment: 'happy-dom',
    passWithNoTests: true,
    root: '.',
  },
})
