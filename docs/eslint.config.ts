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
  // The built example, and the components from the shadcn-vue CLI.
  ignores: [
    'public/examples/',
    'examples/shadcn-vue/',
    'examples/nuxt-ui/*.d.ts',
  ],
  tailwind: {
    overrides: {
      // Plain CSS of ours, in `src/styles`.
      'tailwind/no-unknown-classes': [
        'error',
        {
          ignore: [
            'block-body',
            'example',
            'not-prose',
            'prose',
          ],
        },
      ],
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
      // The build checks the links, and knows the `[#id]` of a heading.
      files: [ 'content/**/*.md' ],
      rules: {
        'markdown/no-missing-label-refs': 'off',
        'markdown/no-missing-link-fragments': 'off',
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
      // Code to read and copy: a schema nests, and a field is an object to write to.
      files: [ 'examples/**/*' ],
      rules: {
        'unicorn/max-nested-calls': 'off',
        // The rules do not know the controls of Reka UI and shadcn-vue, which a label names.
        'vue-a11y/form-control-has-label': 'off',
        'vue-a11y/label-has-for': 'off',
        'vue/no-mutating-props': 'off',
      },
    },
    {
      files: [ 'examples/nuxt-ui/**/*' ],
      rules: {
        'css/no-invalid-at-rules': 'off',
        'tailwind/no-unknown-classes': 'off',
        'unicorn/max-nested-calls': 'off',
        // Nor do the rules know that the label points to the trigger of a select.
        'vue-a11y/form-control-has-label': 'off',
      },
    },
  )
