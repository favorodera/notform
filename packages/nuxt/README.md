<div align="center">
  <img alt="NotForm logo" src="https://notform.favorodera.dev/logo.svg" width="50" height="50">
  <h1>NotForm for Nuxt</h1>
  <p>Official Nuxt integration for NotForm.</p>
</div>

This module registers NotForm's components and composable so you can use them in any page or component without importing them. The APIs are exactly the ones in the core package.

## Install

```bash
pnpm add @notform/nuxt
```

Register the module in `nuxt.config.ts`:

```ts
export default defineNuxtConfig({
  modules: [ '@notform/nuxt' ],
})
```

## Auto-imports

The module registers `Form`, `Field`, `ArrayField`, `ErrorMessage`, and `useForm`. `FieldError`, the old name of `ErrorMessage`, is registered too.

Public types aren't auto-imported; import them explicitly from the module:

```ts
import type { SchemaInput, SchemaOutput, UseFormInstance } from '@notform/nuxt'
```

Use `notform.aliases` to change selected names:

```ts
export default defineNuxtConfig({
  modules: [ '@notform/nuxt' ],
  notform: {
    aliases: {
      Form: 'AppForm',
      useForm: 'useAppForm',
    },
  },
})
```

See the [Nuxt quick start](https://notform.favorodera.dev/docs/get-started/nuxt) for setup details.

## License

MIT © [Favour Emeka](https://github.com/favorodera)
