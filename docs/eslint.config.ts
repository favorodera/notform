import { defineConfig } from '@favorodera/eslint-config'
import withNuxt from './.nuxt/eslint.config.mjs'

const config = defineConfig({
  codeInMarkdown: {
    overrides: {
      'css/no-invalid-properties': 'off',
      'vue/no-unused-properties': 'off',
      'vue/no-unused-refs': 'off',
    },
  },
  // Built demo output, and the component sources the shadcn-vue CLI generates.
  ignores: [
    'public/demos/',
    'demos/shadcn-vue/src/components/ui/',
    'demos/*/*.d.ts',
  ],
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
  .append(
    {
      files: [ '**/package.json' ],
      rules: {
        'jsonc/array-bracket-newline': 'off',
      },
    },
    {
      files: [ 'demos/**/*' ],
      rules: {
        'css/no-invalid-at-rules': 'off',
        'tailwind/no-unknown-classes': 'off',
        'unicorn/max-nested-calls': 'off',
      },
    },
    {
      files: [ 'scripts/*' ],
      rules: {
        'no-console': 'off',
      },
    },
  )
