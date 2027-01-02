import { defineConfig } from '@favorodera/eslint-config'

export default defineConfig({
  pnpm: {
    pnpmWorkspace: false,
  },
  tailwind: false,
  typescript: {
    overrides: {
      'typescript/no-explicit-any': 'off',
      'typescript/no-invalid-void-type': 'off',
    },
  },
  vitest: true,
  vue: true,
  yaml: {
    pnpmWorkspace: false,
  },
})
  .append({
    files: [ 'package.json' ],
    rules: {
      'jsonc/array-bracket-newline': 'off',
    },
  })
