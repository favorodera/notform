import { defineConfig } from '@favorodera/eslint-config'
import withNuxt from './.nuxt/eslint.config.mjs'

const config = defineConfig({
  codeInMarkdown: {
    overrides: {
      'vue/no-mutating-props': 'off',
    },
  },
  // Built demo output, and the component sources the shadcn-vue CLI generates.
  ignores: ['public/demos/', 'demos/shadcn-vue/src/components/ui/', 'demos/*/*.d.ts'],
  tailwind: {
    settings: {
      entryPoint: 'app/assets/css/index.css',
    },
  },
  typescript: {
    overrides: {
      'typescript/no-explicit-any': 'off',
    },
  },
})

export default withNuxt(config)
