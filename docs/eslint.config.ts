import { defineConfig } from '@favorodera/eslint-config'

export default defineConfig({
  codeInMarkdown: {
    overrides: {
      'css/no-invalid-properties': 'off',
      'vue/no-unused-properties': 'off',
      'vue/no-unused-refs': 'off',
    },
  },
  css: {
    overrides: {
      // The tokens are in another file.
      'css/no-invalid-properties': 'off',
      // Older browsers keep their own selection and list colours.
      'css/use-baseline': 'off',
    },
  },
  // Built demo output, and the component sources the shadcn-vue CLI generates.
  ignores: [
    'public/demos/',
    'demos/shadcn-vue/src/components/ui/',
    'demos/*/*.d.ts',
    'src/ui/icons.ts',
  ],
  tailwind: {
    overrides: {
      // Plain CSS of ours: `src/styles/vuesho.css`.
      'tailwind/no-unknown-classes': [ 'error', { ignore: [ 'block-body', 'not-prose', 'prose' ] } ],
    },
    settings: {
      entryPoint: 'src/theme.css',
    },
  },
  typescript: {
    overrides: {
      'typescript/no-explicit-any': 'off',
    },
  },
})
  .append(
    {
      files: [ '**/package.json' ],
      rules: {
        'jsonc/array-bracket-newline': 'off',
      },
    },
    {
      files: [ '{site,src}/**/*.vue' ],
      rules: {
        // They do not know that `RenderNode` renders the text, and take our `Link` for the `<link>` of a head.
        'vue-a11y/aria-unsupported-elements': 'off',
        // Nor that the trigger of a `Select` carries its label.
        'vue-a11y/form-control-has-label': 'off',
        'vue-a11y/heading-has-content': 'off',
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
  )
