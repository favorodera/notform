import { defineConfig } from 'tsdown'

export default defineConfig({
  dts: { tsc: { vue: true } },
  entry: { index: 'src/index.ts', types: 'src/public-types.ts' },
  exports: true,
  fromVite: true,
  minify: true,
  platform: 'neutral',
})
